import type { CompiledPreset, PresetDefinition } from '../engine.ts';
import type {
  LumiverseRawBlock,
  LumiverseRole,
  LumiverseV1Preset,
  LumiverseVariableValue,
  SillyTavernPreset,
  SillyTavernPrompt,
  SillyTavernPromptOrderEntry,
  SillyTavernRole,
} from '../types.ts';

const ST_MARKER_MAP: Record<string, string> = {
  main_prompt: 'main',
  nsfw_prompt: 'nsfw',
  scenario: 'scenario',
  world_info_before: 'worldInfoBefore',
  world_info_after: 'worldInfoAfter',
  persona_description: 'personaDescription',
  char_description: 'charDescription',
  char_personality: 'charPersonality',
  chat_history: 'chatHistory',
  dialogue_examples: 'dialogueExamples',
  enhance_definitions: 'enhanceDefinitions',
};

function toSillyTavernRole(role: LumiverseRole): SillyTavernRole {
  if (role === 'assistant_append') return 'assistant';
  if (role === 'user_append') return 'user';
  return role;
}

function stripOuterConditionalGuard(
  content: string,
  allUiDefaults: Map<string, LumiverseVariableValue>,
): { content: string; inferredEnabled?: boolean } {
  const trimmed = content.trim();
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
      : Array.isArray(defaultVal)
        ? defaultVal.length > 0
        : Boolean(Number(defaultVal ?? 0));

  const openTag = (eqMatch?.[0] ?? boolMatch?.[0])!;
  const tailMatch = trimmed.match(/\{\{\/if\}\}(?:\{\{trim\}\})?$/);
  if (!tailMatch) {
    return { content };
  }

  let depth = 0;
  let closesEarly = false;
  let hasTopLevelBranch = false;
  for (let i = 0; i < trimmed.length - tailMatch[0].length; i++) {
    if (trimmed.startsWith('{{if::', i) || trimmed.startsWith('{{if ', i)) {
      depth++;
      i += 4;
    } else if (
      depth === 1 &&
      (trimmed.startsWith('{{else}}', i) ||
        trimmed.startsWith('{{elseif::', i) ||
        trimmed.startsWith('{{elseif ', i))
    ) {
      hasTopLevelBranch = true;
      break;
    } else if (trimmed.startsWith('{{/if}}', i)) {
      depth--;
      if (depth === 0) {
        closesEarly = true;
        break;
      }
      i += 6;
    }
  }

  if (closesEarly || hasTopLevelBranch || depth !== 1) {
    return { content };
  }

  const inner = trimmed.slice(openTag.length, trimmed.length - tailMatch[0].length);
  return { content: `${inner}{{trim}}`, inferredEnabled };
}

export function emitSillyTavern(
  compiled: CompiledPreset,
  def: PresetDefinition,
): SillyTavernPreset {
  const preset: LumiverseV1Preset = compiled.preset;
  const st = def.sillytavern ?? {};

  const varDefByName = new Map(
    preset.blocks.flatMap((b) => (b.variables ?? []).map((v) => [v.name, v] as const)),
  );

  const resolveDefault = (name: string, rawVal: LumiverseVariableValue): LumiverseVariableValue => {
    const vDef = varDefByName.get(name);
    if (!vDef?.options) return rawVal;
    if (vDef.type === 'select') {
      const str = String(rawVal);
      const opt = vDef.options.find((o) => o.id === str || o.value === str);
      return opt ? opt.value : str;
    }
    if (vDef.type === 'multiselect' && Array.isArray(rawVal)) {
      return rawVal.map((item) => {
        const opt = vDef.options!.find((o) => o.id === item || o.value === item);
        return opt ? opt.value : item;
      });
    }
    return rawVal;
  };

  const uiDefaults = new Map<string, LumiverseVariableValue>();
  for (const v of varDefByName.values()) {
    uiDefaults.set(v.name, resolveDefault(v.name, v.defaultValue));
  }
  for (const bag of Object.values(preset.promptVariables)) {
    for (const [k, v] of Object.entries(bag)) {
      uiDefaults.set(k, resolveDefault(k, v));
    }
  }

  const prompts: SillyTavernPrompt[] = [];
  const order: SillyTavernPromptOrderEntry[] = [];
  let injectionOrder = 100;

  const push = (entry: Omit<SillyTavernPrompt, 'injection_order'>) => {
    prompts.push({ ...entry, injection_order: injectionOrder++ });
    order.push({ identifier: entry.identifier, enabled: entry.enabled });
  };

  for (const b of preset.blocks as LumiverseRawBlock[]) {
    if (b.marker && b.marker !== 'category') {
      const stId = ST_MARKER_MAP[b.marker] ?? b.id;
      const isPlaceholderMarker = !b.content.trim();
      push({
        identifier: stId,
        name: b.name,
        system_prompt: !isPlaceholderMarker && b.position === 'pre_history',
        enabled: b.enabled,
        marker: isPlaceholderMarker,
        role: toSillyTavernRole(b.role),
        content: isPlaceholderMarker ? '' : b.content,
        injection_position: 0,
        injection_depth: b.depth,
        forbid_overrides: false,
      });
      continue;
    }

    if (b.marker === 'category' && !b.content.trim()) {
      continue;
    }

    const { content, inferredEnabled } = stripOuterConditionalGuard(b.content, uiDefaults);
    const enabled = b.enabled && (inferredEnabled ?? true);
    const injectionPosition: 0 | 1 = b.position === 'in_history' && b.depth > 0 ? 1 : 0;

    push({
      identifier: b.id,
      name: b.name,
      system_prompt: b.position === 'pre_history',
      enabled,
      marker: false,
      role: toSillyTavernRole(b.role),
      content,
      injection_position: injectionPosition,
      injection_depth: b.depth,
      forbid_overrides: false,
    });
  }

  return {
    name: preset.name,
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
      generatedBy: 'preset-compiler',
      presetSlug: def.slug,
      presetVersion: preset.presetVersion ?? '1.0.0',
      cacheHygiene: def.cacheHygieneMode ?? 'warn',
      resetVariablesCount: compiled.resetVars.length,
    },
  };
}
