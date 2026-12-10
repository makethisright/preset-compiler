import type {
  AssemblyContext,
  CategorySpec,
  EaselAddonInput,
  ExtensionPluginInput,
  HudExemptHook,
  MindPluginInput,
  ModularPresetDefinition,
  PluginBlockSpec,
  TrackerPluginInput,
  TurnRollHook,
} from './sola-types.ts';

export function defineCategory(spec: CategorySpec): CategorySpec {
  return spec;
}

export function defineMind(spec: MindPluginInput): MindPluginInput {
  return spec;
}

export function defineModule(spec: PluginBlockSpec): PluginBlockSpec {
  return spec;
}

/**
 * Defines a self-contained, hook-wired Tracker plugin (Category 11).
 * Automatically registers:
 * - UI switch in Category 11 + root promptVariables
 * - Block 00 reset vars (optVar, modVar, checkVar, extraResetVars)
 * - Secret Drawer (`sola_trackers_any` + `<sola_trackers>` slot)
 * - `Zero Trackers 😭` kill-switch cleanup
 * - Optional Easel `check_*`, Review `mod_*`, and `Last Word: This Turn's Rolls` dice hook
 */
export function defineTracker(input: TrackerPluginInput): PluginBlockSpec {
  const resetVars = [
    input.optVar,
    ...(input.modVar ? [input.modVar] : []),
    ...(input.checkVar ? [input.checkVar] : []),
    ...(input.extraResetVars ?? []),
  ];

  const zeroTrackersVars =
    input.wipedByZeroTrackers === false
      ? []
      : [
          input.optVar,
          ...(input.modVar ? [input.modVar] : []),
          ...(input.checkVar ? [input.checkVar] : []),
        ];

  return {
    key: input.key,
    id: input.id,
    name: input.name,
    categoryKey: 'trackers',
    role: input.role ?? 'system',
    position: input.position ?? 'pre_history',
    depth: input.depth ?? 0,
    enabled: true,
    marker: null,
    isLocked: false,
    categoryVariables: [
      {
        ...input.switchVar,
        type: 'switch',
      },
    ],
    hooks: {
      resetVars,
      secretDrawer: {
        varName: input.optVar,
        countsAsTracker: true,
        order: input.drawerOrder,
      },
      zeroTrackersVars,
      ...(input.checkVar
        ? {
            easelChecks: [
              { varName: input.checkVar, order: input.easelCheckOrder ?? 500 },
            ],
          }
        : {}),
      ...(input.modVar
        ? {
            reviewMods: [
              {
                group: input.reviewModGroup ?? 'presentation_hud',
                varName: input.modVar,
              },
            ],
          }
        : {}),
      ...(input.turnRoll ? { turnRoll: input.turnRoll } : {}),
    },
    content: input.content,
    stDefaultEnabled: Boolean(input.switchVar.defaultValue),
    stGateVar: input.switchVar.name,
  };
}

/**
 * Defines a self-contained Easel Add-on plugin (Category 12).
 * Automatically registers:
 * - UI switch in Category 12 + root promptVariables
 * - Block 00 reset vars
 * - Sola's Easel audit check (`check_*`), section (`sola_easel_*`), and output field (`easel_*_field`)
 * - Optional Secret Drawer catalyst slot and `Last Word: This Turn's Rolls` dice hook
 */
export function defineEaselAddon(input: EaselAddonInput): PluginBlockSpec {
  const resetVars = [
    ...(input.checkVar ? [input.checkVar] : []),
    ...(input.easelSectionVar ? [input.easelSectionVar] : []),
    ...(input.easelFieldVar ? [input.easelFieldVar] : []),
    ...(input.easelSecretDrawerVar ? [input.easelSecretDrawerVar] : []),
    ...(input.extraResetVars ?? []),
  ];

  return {
    key: input.key,
    id: input.id,
    name: input.name,
    categoryKey: 'hud_easel',
    role: 'system',
    position: 'pre_history',
    depth: 0,
    enabled: true,
    marker: null,
    isLocked: false,
    categoryVariables: [
      {
        ...input.switchVar,
        type: 'switch',
      },
    ],
    hooks: {
      resetVars,
      ...(input.checkVar
        ? {
            easelChecks: [
              { varName: input.checkVar, order: input.easelCheckOrder ?? 40 },
            ],
          }
        : {}),
      ...(input.easelSectionVar ? { easelSectionVar: input.easelSectionVar } : {}),
      ...(input.easelFieldVar ? { easelFieldVar: input.easelFieldVar } : {}),
      ...(input.easelSecretDrawerVar
        ? { easelSecretDrawerVar: input.easelSecretDrawerVar }
        : {}),
      ...(input.turnRoll ? { turnRoll: input.turnRoll } : {}),
    },
    content: input.content,
    stDefaultEnabled: Boolean(input.switchVar.defaultValue),
    stGateVar: input.switchVar.name,
  };
}

/**
 * Defines a self-contained Extension plugin (Category 16).
 */
export function defineExtension(input: ExtensionPluginInput): PluginBlockSpec {
  return {
    key: input.key,
    id: input.id,
    name: input.name,
    categoryKey: 'extensions',
    role: input.role ?? 'system',
    position: input.position ?? 'in_history',
    depth: input.depth ?? 0,
    enabled: input.enabled ?? true,
    marker: null,
    isLocked: input.isLocked ?? false,
    categoryVariables: input.categoryVariables,
    hooks: {
      ...input.hooks,
      resetVars: [
        ...(input.resetVars ?? []),
        ...(input.hooks?.resetVars ?? []),
      ],
    },
    content: input.content,
  };
}

export function definePreset(spec: ModularPresetDefinition): ModularPresetDefinition {
  return spec;
}

// ============================================================================
// Reusable Code Generators for Hook-Assembled Sola Blocks
// ============================================================================

/**
 * Generates the nested `sola_box` HUD-exemption conditional tree for ANY subset
 * of registered HUD-exempt addons (Chatterbox, Marginalia, Crossroads, or custom).
 */
export function renderHudExemptionTree(exemptions: readonly HudExemptHook[]): string {
  if (exemptions.length === 0) return '';

  const formatSentence = (active: HudExemptHook[]): string => {
    if (active.length === 0) return '';
    if (active.length === 1) {
      const item = active[0]!;
      const verb = item.plural ? 'are' : 'is';
      return `(${item.phrase} ${verb} exempt)`;
    }
    if (active.length === 2) {
      return `(${active[0]!.phrase} and ${active[1]!.phrase} are exempt)`;
    }
    const head = active
      .slice(0, -1)
      .map((a) => a.phrase)
      .join(', ');
    const last = active[active.length - 1]!.phrase;
    return `(${head}, and ${last} are exempt)`;
  };

  const buildBranch = (idx: number, chosen: HudExemptHook[]): string => {
    if (idx === exemptions.length) {
      const text = formatSentence(chosen);
      return text ? `{{setvar::sola_box::${text}}}` : '';
    }
    const current = exemptions[idx]!;
    const yesBranch = buildBranch(idx + 1, [...chosen, current]);
    const noBranch = buildBranch(idx + 1, chosen);
    if (!yesBranch && !noBranch) return '';
    if (!noBranch) {
      return `{{if {{getvar::${current.varName}}}}}${yesBranch}{{/if}}`;
    }
    return `{{if {{getvar::${current.varName}}}}}${yesBranch}{{else}}${noBranch}{{/if}}`;
  };

  return buildBranch(0, []);
}

/**
 * Generates `Last Word: This Turn's Rolls 🎲` automatically from all registered
 * `turnRoll` hooks (e.g. D20 Roleplay System + Story Catalyst [EASEL] + any custom dice module).
 */
export function renderTurnRollsBlock(rolls: readonly TurnRollHook[]): string {
  if (rolls.length === 0) return '';

  const renderLine = (r: TurnRollHook): string => `* ${r.label}: {{roll::${r.dice}}}`;

  // Exact Sola 5.1 output structure for 2 rolls (primary + nested secondary), generalized for N rolls
  const outerGuards = rolls.map((r) => r.guard).join('');
  if (rolls.length === 2 && rolls[1]!.nestedGuard) {
    const primary = rolls[0]!;
    const secondary = rolls[1]!;
    return (
      `{{if ${primary.guard}}}{{// Automatic: rolls this turn's dice when D20 Roleplay System or Story Catalyst is on. It has no switch of its own; leave it enabled.}}{{trim}}<this_turn_rolls>\n` +
      `${renderLine(primary)}\n` +
      `{{if ${secondary.guard}}}{{if::${secondary.nestedGuard}}}${renderLine(secondary)}\n` +
      `{{/if}}{{/if}}</this_turn_rolls>{{else}}{{if ${secondary.guard}}}{{if::${secondary.nestedGuard}}}<this_turn_rolls>\n` +
      `${renderLine(secondary)}\n` +
      `</this_turn_rolls>{{/if}}{{/if}}{{/if}}`
    );
  }

  // Generalized clean output for 1 or 3+ custom roll hooks
  const lines = rolls
    .map((r) => {
      const inner = `${renderLine(r)}\n`;
      if (r.nestedGuard) {
        return `{{if ${r.guard}}}{{if::${r.nestedGuard}}}${inner}{{/if}}{{/if}}`;
      }
      return `{{if ${r.guard}}}${inner}{{/if}}`;
    })
    .join('');

  return (
    `{{if ${outerGuards}}}{{// Automatic: rolls this turn's dice when any registered dice module is active.}}{{trim}}<this_turn_rolls>\n` +
    `${lines}</this_turn_rolls>{{/if}}`
  );
}

/**
 * Renders a guarded review mod_* group block used identically by both
 * Sola's Story Review and Lightning Story Review.
 */
export function renderReviewModGroup(
  ctx: AssemblyContext,
  group: keyof AssemblyContext['reviewMods'],
  headerLine: string,
): string {
  const vars = ctx.reviewMods[group];
  if (vars.length === 0) return '';
  const cond = vars.map((v) => `{{getvar::${v}}}`).join('');
  const body = vars.map((v) => `{{getvar::${v}}}`).join('\n');
  return `{{if::{{len::${cond}}}}}\n${headerLine}\n${body}\n{{/if}}`;
}
