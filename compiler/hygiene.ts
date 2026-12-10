import type {
  Diagnostic,
  LayoutConfig,
  MindBundleKey,
  NormalizedMind,
  NormalizedModule,
} from './types.ts';

export const DEFAULT_FORBIDDEN_STATIC_MACROS = [
  'random',
  'pick',
  'roll',
  'time',
  'date',
  'weekday',
  'isotime',
  'isodate',
  'idle_duration',
  'lastMessage',
  'lastMessageId',
  'lastUserMessage',
  'lastCharMessage',
  'timeDiff',
] as const;

/**
 * Finds dynamic / randomized macros like {{random::a::b}}, {{roll:1d20}}, {{time}}, {{lastMessage}}
 */
export function findDynamicMacros(text: string, forbiddenMacros: readonly string[]): string[] {
  if (!text) return [];
  const forbiddenSet = new Set(forbiddenMacros.map((m) => m.toLowerCase()));
  const found: string[] = [];

  // Match {{macroName}} or {{macroName:...}} or {{macroName::...}}
  const regex = /\{\{\s*([a-zA-Z_][a-zA-Z0-9_]*)(?:\s*::?[^}]*)?\s*\}\}/g;
  for (const match of text.matchAll(regex)) {
    const macroName = match[1]!;
    if (forbiddenSet.has(macroName.toLowerCase())) {
      found.push(match[0]);
    }
  }
  return [...new Set(found)];
}

/**
 * Enforces strict KV-Cache Hygiene:
 * 1. All pre_history blocks must precede chatHistory / in_history / post_history blocks.
 * 2. No pre_history block may declare cacheScope="dynamic" unless explicitly allowed.
 * 3. Dynamic modules (cacheScope="dynamic") cannot populate static pre_history hooks (core / opt).
 * 4. Static pre_history content (minds, core/opt hooks, static templates) cannot contain
 *    per-turn or randomized macros that bust cloud API prompt caches.
 */
export function checkCacheHygiene(
  layout: LayoutConfig,
  minds: NormalizedMind[],
  modules: NormalizedModule[],
): Diagnostic[] {
  const strict = layout.cacheHygiene?.strict ?? true;
  const level: Diagnostic['level'] = strict ? 'error' : 'warning';
  const forbiddenMacros =
    layout.cacheHygiene?.forbiddenStaticMacros ?? [...DEFAULT_FORBIDDEN_STATIC_MACROS];
  const allowedDynamicPre = new Set(layout.cacheHygiene?.allowDynamicInPreHistory ?? []);
  const layoutSource = layout._sourcePath ?? 'layout.yaml';

  const diagnostics: Diagnostic[] = [];

  // Rule 1 & Rule 2: Block ordering & pre_history scope isolation
  let seenNonPreHistory = false;
  const mindKeysUsedInPreHistory = new Set<MindBundleKey>();

  for (const block of layout.blocks) {
    if (block.position !== 'pre_history') {
      seenNonPreHistory = true;
    } else {
      if (seenNonPreHistory) {
        diagnostics.push({
          level,
          code: 'KV_PRE_HISTORY_AFTER_DYNAMIC',
          source: layoutSource,
          message: `KV-Cache violation: pre_history block "${block.id}" appears after chat history or post_history blocks.`,
        });
      }

      const scope = block.cacheScope ?? 'static';
      if (scope === 'dynamic' && !allowedDynamicPre.has(block.id)) {
        diagnostics.push({
          level,
          code: 'KV_DYNAMIC_BLOCK_IN_PRE_HISTORY',
          source: layoutSource,
          message: `KV-Cache violation: block "${block.id}" is in pre_history with cacheScope="dynamic". Move it to post_history or in_history to preserve static prefix caching.`,
        });
      }

      // Check block template for forbidden dynamic macros
      if (block.template && !allowedDynamicPre.has(block.id)) {
        const hits = findDynamicMacros(block.template, forbiddenMacros);
        if (hits.length > 0) {
          diagnostics.push({
            level,
            code: 'KV_DYNAMIC_MACRO_IN_STATIC_BLOCK',
            source: layoutSource,
            message: `KV-Cache violation: pre_history block "${block.id}" contains turn-varying/randomized macro(s): ${hits.join(', ')}.`,
          });
        }

        // Track which mind keys are injected in pre_history
        for (const m of block.template.matchAll(/\{\{@mind:([a-z0-9_]+)\}\}/g)) {
          mindKeysUsedInPreHistory.add(m[1]! as MindBundleKey);
        }

        // Prevent pulling dynamic buckets (mod/check) into static pre_history
        if (/\{\{@bucket:(mod|check)\}\}/.test(block.template)) {
          diagnostics.push({
            level,
            code: 'KV_DYNAMIC_BUCKET_IN_PRE_HISTORY',
            source: layoutSource,
            message: `KV-Cache violation: pre_history block "${block.id}" references dynamic bucket (mod/check). Keep mod/check in post_history.`,
          });
        }
      }
    }
  }

  // Rule 3 & Rule 4a: Modules
  for (const mod of modules) {
    if (mod.cacheScope === 'dynamic') {
      if (mod.hooks.core || mod.hooks.opt) {
        diagnostics.push({
          level,
          code: 'KV_DYNAMIC_MODULE_STATIC_HOOK',
          source: mod.sourcePath,
          message: `KV-Cache violation: dynamic module "${mod.id}" (cacheScope="dynamic") cannot define hooks.core or hooks.opt (which inject into static pre_history). Use hooks.mod and hooks.check instead.`,
        });
      }
    }

    // Even if a module says cacheScope="static", inspect hooks.core and hooks.opt for dynamic macros
    for (const staticHookKey of ['core', 'opt'] as const) {
      const hookText = mod.hooks[staticHookKey];
      if (!hookText) continue;
      const hits = findDynamicMacros(hookText, forbiddenMacros);
      if (hits.length > 0) {
        diagnostics.push({
          level,
          code: 'KV_DYNAMIC_MACRO_IN_STATIC_HOOK',
          source: mod.sourcePath,
          message: `KV-Cache violation: module "${mod.id}" hooks.${staticHookKey} contains turn-varying/randomized macro(s): ${hits.join(', ')}. Move to hooks.mod/check with cacheScope="dynamic".`,
        });
      }
    }
  }

  // Rule 4b: Mind bundle fields referenced in pre_history must be cache-static
  for (const mind of minds) {
    for (const key of mindKeysUsedInPreHistory) {
      const text = mind.bundle[key];
      const hits = findDynamicMacros(text, forbiddenMacros);
      if (hits.length > 0) {
        diagnostics.push({
          level,
          code: 'KV_DYNAMIC_MACRO_IN_MIND',
          source: mind.sourcePath,
          message: `KV-Cache violation: mind "${mind.id}" bundle.${key} is injected into pre_history and contains turn-varying/randomized macro(s): ${hits.join(', ')}.`,
        });
      }
    }
  }

  return diagnostics;
}
