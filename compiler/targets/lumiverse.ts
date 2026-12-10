import {
  expandAssemblyTemplate,
  formatHookPayload,
  hookVarName,
  renderLumiverseIf,
  renderSetVar,
  renderStateResetBlock,
} from '../ir.ts';
import {
  HOOK_BUCKET_KEYS,
  MIND_BUNDLE_KEYS,
  type CompiledIR,
  type LumiverseBlock,
  type LumiversePreset,
  type NormalizedMind,
  type NormalizedModule,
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

export function emitLumiverse(ir: CompiledIR): LumiversePreset {
  const { layout, minds, resetVariables, uiVariables, moduleAssignments } = ir;
  const mindVar = layout.mindSelector.variable;
  const blocks: LumiverseBlock[] = [];

  for (const block of layout.blocks) {
    if (block.targets?.lumiverse === false) continue;

    const base = {
      id: block.id,
      name: block.name,
      role: block.role,
      position: block.position,
      depth: block.depth ?? 0,
      enabled: block.enabled ?? true,
      cacheScope: block.cacheScope ?? 'static',
    } as const;

    switch (block.kind) {
      case 'state_reset': {
        blocks.push({
          ...base,
          content: renderStateResetBlock(resetVariables),
          variables: uiVariables,
        });
        break;
      }

      case 'mind_loader': {
        const branches = minds.map((mind) =>
          renderLumiverseIf(
            `{{var::${mindVar}}} == ${mind.id}`,
            `\n${renderMindSetters(mind)}\n`,
          ),
        );
        blocks.push({
          ...base,
          content: branches.join('\n'),
        });
        break;
      }

      case 'module_loader': {
        const assigned = (moduleAssignments.get(block.id) ?? []).filter(
          (m) => m.targets.lumiverse,
        );
        const chunks: string[] = [];
        for (const mod of assigned) {
          const setters = renderModuleSetters(mod);
          if (mod.mode === 'optional' && mod.switchVar) {
            chunks.push(
              renderLumiverseIf(`{{var::${mod.switchVar}}} == 1`, `\n${setters}\n`),
            );
          } else {
            chunks.push(setters);
          }
        }
        blocks.push({
          ...base,
          content: chunks.join('\n'),
        });
        break;
      }

      case 'assembly': {
        blocks.push({
          ...base,
          content: expandAssemblyTemplate(block.template ?? '', ir, 'lumiverse'),
        });
        break;
      }

      case 'marker': {
        blocks.push({
          ...base,
          marker: block.markerType,
          content: '',
        });
        break;
      }

      case 'custom': {
        blocks.push({
          ...base,
          content: block.template ?? '',
        });
        break;
      }
    }
  }

  return {
    schemaVersion: 1,
    name: layout.preset.name,
    slug: layout.preset.slug,
    version: layout.preset.version,
    ...(layout.preset.author ? { author: layout.preset.author } : {}),
    ...(layout.preset.description ? { description: layout.preset.description } : {}),
    metadata: {
      generatedBy: 'preset-compiler',
      cacheHygiene: (layout.cacheHygiene?.strict ?? true) ? 'strict' : 'warn',
      resetVariablesCount: resetVariables.length,
      mindsCount: minds.length,
      modulesCount: ir.modules.filter((m) => m.targets.lumiverse).length,
    },
    blocks,
  };
}
