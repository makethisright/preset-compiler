import type { AssembledPreset } from '../assemble.ts';
import type {
  LumiverseRawBlock,
  LumiverseV1Preset,
  ModularPresetDefinition,
} from '../sola-types.ts';
import type { SillyTavernPreset, SillyTavernPrompt, SillyTavernPromptOrderEntry } from '../types.ts';

const ST_MARKER_MAP: Record<string, string> = {
  chat_history: 'chatHistory',
  world_info_after: 'worldInfoAfter',
  world_info_before: 'worldInfoBefore',
};

/**
 * Strips Lumiverse's outer {{if::{{var::...}}}} ... {{/if}} guard from single-toggle blocks
 * when emitting for SillyTavern (where prompt_order[].enabled natively toggles each block!).
 */
function stripOuterLumiverseGuard(
  content: string,
  allUiDefaults: Map<string, string | number>,
): { content: string; inferredEnabled?: boolean } {
  const trimmed = content.trim();
  // Match {{if::{{var::NAME}}}} ... {{/if}} or {{if::{{var::NAME}} == VAL}} ... {{/if}}
  const eqMatch = trimmed.match(/^\{\{if::\{\{var::([a-zA-Z0-9_]+)\}\}\s*==\s*([^}]+)\}\}/);
  const boolMatch = !eqMatch
    ? trimmed.match(/^\{\{if::\{\{var::([a-zA-Z0-9_]+)\}\}\}\}/)
    : null;

  if (!eqMatch && !boolMatch) {
    return { content };
  }

  const varName = (eqMatch?.[1] ?? boolMatch?.[1])!;
  const expectedVal = eqMatch?.[2]?.trim();
  const defaultVal = allUiDefaults.get(varName);
  const inferredEnabled =
    expectedVal !== undefined
      ? String(defaultVal ?? '') === expectedVal
      : Boolean(Number(defaultVal ?? 0));

  // Only unwrap if the closing {{/if}} is at the very end of the block (with optional trailing {{trim}})
  const openTag = (eqMatch?.[0] ?? boolMatch?.[0])!;
  const tailMatch = trimmed.match(/\{\{\/if\}\}(?:\{\{trim\}\})?$/);
  if (!tailMatch) {
    return { content, inferredEnabled };
  }

  // Verify the opening {{if}} matches the final {{/if}} (depth returns to 0 only at end)
  let depth = 0;
  let closesEarly = false;
  for (let i = 0; i < trimmed.length - tailMatch[0].length; i++) {
    if (trimmed.startsWith('{{if::', i) || trimmed.startsWith('{{if ', i)) {
      depth++;
      i += 4;
    } else if (trimmed.startsWith('{{/if}}', i)) {
      depth--;
      if (depth === 0) {
        closesEarly = true;
        break;
      }
      i += 6;
    }
  }

  if (closesEarly || depth !== 1) {
    return { content, inferredEnabled };
  }

  const inner = trimmed.slice(openTag.length, trimmed.length - tailMatch[0].length);
  return { content: `${inner}{{trim}}`, inferredEnabled };
}

/**
 * Emits a SillyTavern Chat Completion preset JSON (`prompts[]` + `prompt_order[]`)
 * directly from the assembled modular Sola preset.
 */
export function emitSillyTavernFromSola(
  assembled: AssembledPreset,
  def: ModularPresetDefinition,
): SillyTavernPreset {
  const lumi: LumiverseV1Preset = assembled.preset;
  const st = def.sillytavern ?? {};

  // Flatten all UI variable defaults for inferring SillyTavern prompt_order toggles
  const uiDefaults = new Map<string, string | number>();
  for (const bag of Object.values(lumi.promptVariables)) {
    for (const [k, v] of Object.entries(bag)) {
      uiDefaults.set(k, v);
    }
  }

  const prompts: SillyTavernPrompt[] = [];
  const order: SillyTavernPromptOrderEntry[] = [];
  let injectionOrder = 100;

  const push = (entry: Omit<SillyTavernPrompt, 'injection_order'>) => {
    prompts.push({ ...entry, injection_order: injectionOrder++ });
    order.push({ identifier: entry.identifier, enabled: entry.enabled });
  };

  for (const b of lumi.blocks as LumiverseRawBlock[]) {
    // Emit native SillyTavern markers (chatHistory, worldInfoAfter, etc.)
    if (b.marker && b.marker !== 'category') {
      const stId = ST_MARKER_MAP[b.marker] ?? b.id;
      push({
        identifier: stId,
        name: b.name,
        system_prompt: false,
        enabled: b.enabled,
        marker: true,
        role: b.role,
        content: '',
        injection_position: 0,
        injection_depth: 0,
        forbid_overrides: false,
      });
      continue;
    }

    // Skip empty category headers in SillyTavern (keep non-empty ones like Block 00, Cat 11 tracker_location, Cat 15 sola_truth)
    if (b.marker === 'category' && !b.content.trim()) {
      continue;
    }

    const { content, inferredEnabled } = stripOuterLumiverseGuard(b.content, uiDefaults);
    const enabled = inferredEnabled ?? b.enabled;
    const injectionPosition: 0 | 1 = b.position === 'in_history' && b.depth > 0 ? 1 : 0;

    push({
      identifier: b.id,
      name: b.name,
      system_prompt: b.position === 'pre_history',
      enabled,
      marker: false,
      role: b.role,
      content,
      injection_position: injectionPosition,
      injection_depth: b.depth,
      forbid_overrides: false,
    });
  }

  return {
    name: lumi.name,
    temperature: st.temperature ?? 1.0,
    top_p: st.top_p ?? 0.95,
    frequency_penalty: 0,
    presence_penalty: 0,
    openai_max_context: st.openai_max_context ?? 128000,
    openai_max_tokens: st.openai_max_tokens ?? 30000,
    prompts,
    prompt_order: [
      {
        character_id: st.characterId ?? 100001,
        order,
      },
    ],
    _meta: {
      generatedBy: 'preset-compiler (modular-sola)',
      presetSlug: 'sola-v5.1-flame-lumi',
      presetVersion: '5.1',
      cacheHygiene: def.cacheHygieneMode === 'strict' ? 'strict' : 'warn',
      resetVariablesCount: assembled.context.resetVars.length,
    },
  };
}
