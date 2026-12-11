import type { Diagnostic, LumiverseRawBlock } from './types.ts';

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
 * Finds dynamic / randomized macros like {{random::a::b}}, {{roll::1d20}}, {{time}}, {{lastMessage}}.
 */
export function findDynamicMacros(
  text: string,
  forbiddenMacros: readonly string[] = DEFAULT_FORBIDDEN_STATIC_MACROS,
): string[] {
  if (!text) return [];
  const forbiddenSet = new Set(forbiddenMacros.map((m) => m.toLowerCase()));
  const found: string[] = [];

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
 * Audits assembled blocks for KV-cache hygiene violations (turn-varying or
 * randomized macros inside static `pre_history` blocks).
 */
export function auditCacheHygiene(
  blocks: readonly LumiverseRawBlock[],
  mode: 'strict' | 'warn' | 'off' = 'warn',
  forbiddenMacros: readonly string[] = DEFAULT_FORBIDDEN_STATIC_MACROS,
): Diagnostic[] {
  if (mode === 'off') return [];
  const level: Diagnostic['level'] = mode === 'strict' ? 'error' : 'warning';
  const diagnostics: Diagnostic[] = [];

  for (const block of blocks) {
    if (block.position === 'pre_history' && block.content) {
      const hits = findDynamicMacros(block.content, forbiddenMacros);
      if (hits.length > 0) {
        const preview = hits
          .map((h) => {
            const singleLine = h.replace(/\s+/g, ' ');
            return singleLine.length > 64 ? `${singleLine.slice(0, 61)}...` : singleLine;
          })
          .join(', ');
        diagnostics.push({
          level,
          code: 'KV_DYNAMIC_MACRO_IN_PRE_HISTORY',
          source: block.name,
          message: `pre_history block "${block.name}" contains dynamic macro(s): ${preview}.`,
        });
      }
    }
  }

  return diagnostics;
}
