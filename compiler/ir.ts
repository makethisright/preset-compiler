import {
  CATEGORY_ORDER,
  MIND_BUNDLE_KEYS,
  type CompiledIR,
  type Diagnostic,
  type HookBucketKey,
  type LayoutBlockFilter,
  type LoadedSources,
  type LumiverseVariable,
  type NormalizedMind,
  type NormalizedModule,
} from './types.ts';
import { checkCacheHygiene } from './hygiene.ts';
import { validateSources } from './validator.ts';

function categoryRank(cat: NormalizedModule['category']): number {
  const idx = CATEGORY_ORDER.indexOf(cat);
  return idx === -1 ? 999 : idx;
}

function matchesFilter(mod: NormalizedModule, filter?: LayoutBlockFilter): boolean {
  if (!filter) return true;
  if (filter.modes && !filter.modes.includes(mod.mode)) return false;
  if (filter.categories && !filter.categories.includes(mod.category)) return false;
  if (filter.cacheScopes && !filter.cacheScopes.includes(mod.cacheScope)) return false;
  if (filter.ids && !filter.ids.includes(mod.id)) return false;
  return true;
}

/**
 * Formats a hook value for clean concatenation inside assembly buckets:
 * - core / opt: rule text + newline
 * - mod / check: "- " bullet + line + newline
 * Because disabled variables evaluate to "", adjacent active items separate cleanly
 * with ZERO stray blank lines and ZERO tokens when disabled.
 */
export function formatHookPayload(bucket: HookBucketKey, raw: string): string {
  const trimmed = raw.trim();
  if (bucket === 'mod' || bucket === 'check') {
    const prefixed = trimmed.startsWith('- ') ? trimmed : `- ${trimmed}`;
    return `${prefixed}\n`;
  }
  return `${trimmed}\n`;
}

export function hookVarName(bucket: HookBucketKey, moduleId: string): string {
  return `${bucket}_${moduleId}`;
}

export function renderSetVar(name: string, value: string): string {
  return `{{setvar::${name}::${value}}}{{trim}}`;
}

export function renderResetVar(name: string): string {
  return `{{setvar::${name}::}}{{trim}}`;
}

export function renderGetVar(name: string): string {
  return `{{getvar::${name}}}`;
}

export function renderLumiverseIf(condition: string, body: string): string {
  return `{{if::${condition}}}${body}{{/if}}{{trim}}`;
}

export function renderStateResetBlock(resetVariables: readonly string[]): string {
  return resetVariables.map((v) => renderResetVar(v)).join('\n');
}

export function expandAssemblyTemplate(
  template: string,
  ir: CompiledIR,
  target?: 'lumiverse' | 'sillytavern',
): string {
  // Replace {{@mind:<key>}} with {{getvar::<key>}}
  let out = template.replace(/\{\{@mind:([a-z0-9_]+)\}\}/g, (_match, key: string) =>
    renderGetVar(key),
  );

  // Replace {{@bucket:<bucket>}} with concatenated {{getvar::<bucket>_<id>}} in canonical order.
  // Because each active hook payload ends with '\n' and inactive ones are empty "",
  // consume an immediately following newline in the template so no trailing blank line appears.
  out = out.replace(
    /\{\{@bucket:(core|opt|mod|check)\}\}(\r?\n)?/g,
    (_match, bucket: HookBucketKey) => {
      const vars = ir.modules
        .filter((m) => (!target || m.targets[target]) && Boolean(m.hooks[bucket]))
        .map((m) => renderGetVar(hookVarName(bucket, m.id)));
      return vars.join('');
    },
  );

  return out;
}

export function buildIR(sources: LoadedSources, schemaDir: string): CompiledIR {
  const diagnostics: Diagnostic[] = validateSources(sources, schemaDir);

  const hasValidationErrors = diagnostics.some((d) => d.level === 'error');
  if (hasValidationErrors) {
    return {
      layout: sources.layout,
      minds: [],
      modules: [],
      resetVariables: [],
      uiVariables: [],
      moduleAssignments: new Map(),
      diagnostics,
    };
  }

  // Normalize & sort enabled Minds deterministically
  const minds: NormalizedMind[] = sources.minds
    .filter((m) => m.enabled !== false)
    .map((m) => ({
      id: m.id,
      name: m.name,
      description: m.description,
      order: m.order ?? 100,
      enabled: true,
      bundle: m.bundle,
      extraVars: m.extraVars ?? {},
      sourcePath: m._sourcePath ?? m.id,
    }))
    .sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));

  // Normalize & sort Modules deterministically by category -> order -> id
  const modules: NormalizedModule[] = sources.modules
    .map((m) => ({
      id: m.id,
      name: m.name,
      category: m.category,
      mode: m.mode,
      description: m.description,
      switchVar: m.mode === 'optional' ? (m.switchVar ?? `sw_${m.id}`) : null,
      defaultEnabled: m.defaultEnabled ?? (m.mode === 'core'),
      order: m.order ?? 100,
      cacheScope: m.cacheScope ?? 'static',
      hooks: m.hooks,
      extraVars: m.extraVars ?? {},
      tags: m.tags ?? [],
      targets: {
        lumiverse: m.targets?.lumiverse ?? true,
        sillytavern: m.targets?.sillytavern ?? true,
      },
      sourcePath: m._sourcePath ?? m.id,
    }))
    .sort(
      (a, b) =>
        categoryRank(a.category) - categoryRank(b.category) ||
        a.order - b.order ||
        a.id.localeCompare(b.id),
    );

  // Assign modules to layout module_loader blocks & verify complete, non-overlapping coverage
  const moduleAssignments = new Map<string, NormalizedModule[]>();
  const moduleLoadCounts = new Map<string, string[]>();
  for (const mod of modules) {
    moduleLoadCounts.set(mod.id, []);
  }

  for (const block of sources.layout.blocks) {
    if (block.kind !== 'module_loader') continue;
    const matched = modules.filter((m) => matchesFilter(m, block.filter));
    moduleAssignments.set(block.id, matched);
    for (const mod of matched) {
      moduleLoadCounts.get(mod.id)!.push(block.id);
    }
  }

  const layoutSource = sources.layout._sourcePath ?? 'layout.yaml';
  for (const mod of modules) {
    const assignedBlocks = moduleLoadCounts.get(mod.id) ?? [];
    if (assignedBlocks.length === 0) {
      diagnostics.push({
        level: 'error',
        code: 'ORPHANED_MODULE',
        source: mod.sourcePath,
        message: `Module "${mod.id}" (mode=${mod.mode}, category=${mod.category}, cacheScope=${mod.cacheScope}) is not matched by any module_loader block in layout.yaml.`,
      });
    } else if (assignedBlocks.length > 1) {
      diagnostics.push({
        level: 'error',
        code: 'DUPLICATE_MODULE_LOADER_MATCH',
        source: layoutSource,
        message: `Module "${mod.id}" matched multiple module_loader blocks (${assignedBlocks.join(', ')}). Refine block filters to avoid duplicate evaluation.`,
      });
    }
  }

  // Run KV-Cache Hygiene linter
  diagnostics.push(...checkCacheHygiene(sources.layout, minds, modules));

  // Build UI control variables (Block 00 `variables[]`)
  const uiVariables: LumiverseVariable[] = [
    {
      name: sources.layout.mindSelector.variable,
      label: sources.layout.mindSelector.label,
      ...(sources.layout.mindSelector.description
        ? { description: sources.layout.mindSelector.description }
        : {}),
      type: 'select',
      defaultValue: sources.layout.defaults.mind,
      options: minds.map((m) => ({ label: m.name, value: m.id })),
    },
  ];

  for (const mod of modules) {
    if (mod.mode === 'optional' && mod.switchVar && mod.targets.lumiverse) {
      uiVariables.push({
        name: mod.switchVar,
        label: `[${mod.category.toUpperCase()}] ${mod.name}`,
        description: mod.description,
        type: 'switch',
        defaultValue: mod.defaultEnabled ? 1 : 0,
      });
    }
  }

  const uiVarNameSet = new Set(uiVariables.map((v) => v.name));

  // Auto-generate exhaustive Block 00 Reset Variable List
  // Order: Mind vars -> core_* -> opt_* -> mod_* -> check_* -> extraVars
  const resetSet = new Set<string>();

  for (const key of MIND_BUNDLE_KEYS) {
    resetSet.add(key);
  }
  for (const mind of minds) {
    for (const extra of Object.keys(mind.extraVars)) {
      resetSet.add(extra);
    }
  }
  for (const bucket of ['core', 'opt', 'mod', 'check'] as const) {
    for (const mod of modules) {
      if (mod.hooks[bucket]) {
        resetSet.add(hookVarName(bucket, mod.id));
      }
    }
  }
  for (const mod of modules) {
    for (const extra of Object.keys(mod.extraVars)) {
      resetSet.add(extra);
    }
  }

  // Safety invariant: NEVER wipe a UI control variable!
  for (const uiVar of uiVarNameSet) {
    if (resetSet.has(uiVar)) {
      diagnostics.push({
        level: 'error',
        code: 'RESET_WIPES_UI_VAR',
        source: layoutSource,
        message: `Internal safety violation: UI control variable "${uiVar}" appeared in Block 00 reset list.`,
      });
      resetSet.delete(uiVar);
    }
  }

  return {
    layout: sources.layout,
    minds,
    modules,
    resetVariables: [...resetSet],
    uiVariables,
    moduleAssignments,
    diagnostics,
  };
}
