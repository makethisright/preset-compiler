import {
  expandAssemblyTemplate,
  formatHookPayload,
  hookVarName,
  renderSetVar,
  renderStateResetBlock,
} from '../ir.ts';
import {
  HOOK_BUCKET_KEYS,
  MIND_BUNDLE_KEYS,
  type CompiledIR,
  type NormalizedMind,
  type NormalizedModule,
  type SillyTavernPreset,
  type SillyTavernPrompt,
  type SillyTavernPromptOrderEntry,
} from '../types.ts';

function renderMindSetters(mind: NormalizedMind): string {
  const lines: string[] = [];
  for (const key of MIND_BUNDLE_KEYS) {
    lines.push(renderSetVar(key, mind.bundle[key].trim()));
  }
  for (const [k, v] of Object.entries(mind.extraVars)) {
    lines.push(renderSetVar(k, v.trim()));
  }
  return lines.join('\n');
}

function renderModuleSetters(mod: NormalizedModule): string {
  const lines: string[] = [];
  for (const bucket of HOOK_BUCKET_KEYS) {
    const raw = mod.hooks[bucket];
    if (!raw) continue;
    lines.push(renderSetVar(hookVarName(bucket, mod.id), formatHookPayload(bucket, raw)));
  }
  for (const [k, v] of Object.entries(mod.extraVars)) {
    lines.push(renderSetVar(k, v.trim()));
  }
  return lines.join('\n');
}

export function emitSillyTavern(ir: CompiledIR): SillyTavernPreset {
  const { layout, minds, resetVariables, moduleAssignments } = ir;
  const st = layout.sillytavern ?? {};

  const prompts: SillyTavernPrompt[] = [];
  const order: SillyTavernPromptOrderEntry[] = [];
  let injectionOrderCounter = 100;

  const pushPrompt = (entry: Omit<SillyTavernPrompt, 'injection_order'>) => {
    prompts.push({
      ...entry,
      injection_order: injectionOrderCounter++,
    });
    order.push({
      identifier: entry.identifier,
      enabled: entry.enabled,
    });
  };

  for (const block of layout.blocks) {
    if (block.targets?.sillytavern === false) continue;

    // Position 1 is in-chat depth injection (non-marker in_history blocks);
    // Position 0 follows exact prompt_order sequence (pre_history & post_history).
    const injectionPosition: 0 | 1 =
      block.position === 'in_history' && block.kind !== 'marker' ? 1 : 0;
    const injectionDepth = block.depth ?? 0;

    switch (block.kind) {
      case 'state_reset': {
        pushPrompt({
          identifier: block.id,
          name: block.name,
          system_prompt: true,
          enabled: true,
          marker: false,
          role: block.role,
          content: renderStateResetBlock(resetVariables),
          injection_position: 0,
          injection_depth: 0,
          forbid_overrides: false,
        });
        break;
      }

      case 'mind_loader': {
        // In SillyTavern, each Mind is emitted as a discrete toggleable prompt entry
        // in prompts[] + prompt_order[] (default mind enabled, others disabled -> 0 tokens).
        for (const mind of minds) {
          pushPrompt({
            identifier: `mind_${mind.id}`,
            name: `Mind :: ${mind.name}`,
            system_prompt: false,
            enabled: mind.id === layout.defaults.mind,
            marker: false,
            role: block.role,
            content: renderMindSetters(mind),
            injection_position: injectionPosition,
            injection_depth: injectionDepth,
            forbid_overrides: false,
          });
        }
        break;
      }

      case 'module_loader': {
        // In SillyTavern, each module becomes an individual toggleable entry in
        // prompts[] + prompt_order[] so users flip modules directly in ST Prompt Manager.
        const assigned = (moduleAssignments.get(block.id) ?? []).filter(
          (m) => m.targets.sillytavern,
        );
        for (const mod of assigned) {
          const prefix =
            mod.mode === 'core' ? 'Core' : `[${mod.category.toUpperCase()}]`;
          pushPrompt({
            identifier: `mod_${mod.id}`,
            name: `${prefix} :: ${mod.name}`,
            system_prompt: mod.mode === 'core',
            enabled: mod.defaultEnabled,
            marker: false,
            role: block.role,
            content: renderModuleSetters(mod),
            injection_position: injectionPosition,
            injection_depth: injectionDepth,
            forbid_overrides: false,
          });
        }
        break;
      }

      case 'assembly': {
        pushPrompt({
          identifier: block.id,
          name: block.name,
          system_prompt: block.position === 'pre_history',
          enabled: block.enabled ?? true,
          marker: false,
          role: block.role,
          content: expandAssemblyTemplate(block.template ?? '', ir, 'sillytavern'),
          injection_position: injectionPosition,
          injection_depth: injectionDepth,
          forbid_overrides: false,
        });
        break;
      }

      case 'marker': {
        const identifier = block.markerType ?? block.id;
        pushPrompt({
          identifier,
          name: block.name,
          system_prompt: false,
          enabled: block.enabled ?? true,
          marker: true,
          role: block.role,
          content: '',
          injection_position: 0,
          injection_depth: 0,
          forbid_overrides: false,
        });
        break;
      }

      case 'custom': {
        pushPrompt({
          identifier: block.id,
          name: block.name,
          system_prompt: block.position === 'pre_history',
          enabled: block.enabled ?? true,
          marker: false,
          role: block.role,
          content: block.template ?? '',
          injection_position: injectionPosition,
          injection_depth: injectionDepth,
          forbid_overrides: false,
        });
        break;
      }
    }
  }

  return {
    name: layout.preset.name,
    temperature: st.temperature ?? 1.0,
    top_p: st.top_p ?? 0.95,
    frequency_penalty: st.frequency_penalty ?? 0,
    presence_penalty: st.presence_penalty ?? 0,
    openai_max_context: st.openai_max_context ?? 131072,
    openai_max_tokens: st.openai_max_tokens ?? 4096,
    prompts,
    prompt_order: [
      {
        character_id: st.characterId ?? 100001,
        order,
      },
    ],
    _meta: {
      generatedBy: 'preset-compiler',
      presetSlug: layout.preset.slug,
      presetVersion: layout.preset.version,
      cacheHygiene: (layout.cacheHygiene?.strict ?? true) ? 'strict' : 'warn',
      resetVariablesCount: resetVariables.length,
    },
  };
}
