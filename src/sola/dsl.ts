/**
 * Sola-specific domain helpers built purely on the compiler's ONE primitive
 * (`definePlugin` + `createSlot`) and readable macro helpers (`macros.ts`).
 *
 * Notice: the compiler knows NOTHING about Minds, Trackers, Easel, Blueprint,
 * Secret Drawer, Zero Trackers, or Turn Rolls — all of that lives right here
 * in userland preset code!
 */
import {
  createSlot,
  definePlugin,
  type BlockInput,
  type Plugin,
  type RenderContext,
  type VariableInput,
} from '../../compiler/engine.ts';
import type { LumiversePosition, LumiverseRole } from '../../compiler/types.ts';

// ============================================================================
// Sola-Owned Typed Slots (Hook Channels)
// ============================================================================

export type BlueprintSection =
  | 'core_foundations'
  | 'core_post'
  | 'prose'
  | 'voice'
  | 'world'
  | 'intimacy'
  | 'presentation_top'
  | 'presentation_bottom'
  | 'model';

export type ReviewModGroup =
  | 'world'
  | 'intimacy'
  | 'explicit'
  | 'craft'
  | 'voice'
  | 'presentation_hud'
  | 'immhtml';

export interface MindOptionEntry {
  label: string;
  value: string;
}

export interface BlueprintEntry {
  section: BlueprintSection;
  varName: string;
}

export interface ReviewModEntry {
  group: ReviewModGroup;
  varName: string;
}

export interface DrawerEntry {
  varName: string;
  countsAsTracker: boolean;
}

export interface HudExemptEntry {
  varName: string;
  phrase: string;
  plural?: boolean;
}

export interface TurnRollEntry {
  guard: string;
  label: string;
  dice: string;
  nestedGuard?: string;
}

export const solaSlots = {
  minds: createSlot<MindOptionEntry>('sola:minds'),
  blueprint: createSlot<BlueprintEntry>('sola:blueprint'),
  reviewMods: createSlot<ReviewModEntry>('sola:reviewMods'),
  easelChecks: createSlot<string>('sola:easelChecks'),
  easelSections: createSlot<string>('sola:easelSections'),
  easelFields: createSlot<string>('sola:easelFields'),
  easelDrawer: createSlot<string>('sola:easelDrawer'),
  secretDrawer: createSlot<DrawerEntry>('sola:secretDrawer'),
  zeroTrackers: createSlot<string>('sola:zeroTrackers'),
  zeroHtml: createSlot<string>('sola:zeroHtml'),
  hudExempt: createSlot<HudExemptEntry>('sola:hudExempt'),
  turnRolls: createSlot<TurnRollEntry>('sola:turnRolls'),
} as const;

export interface SolaHooks {
  blueprint?: Array<{ section: BlueprintSection; varName: string; order?: number }>;
  reviewMods?: Array<{ group: ReviewModGroup; varName: string; order?: number }>;
  easelChecks?: Array<{ varName: string; order?: number }>;
  easelSectionVar?: string;
  easelFieldVar?: string;
  easelSecretDrawerVar?: string;
  secretDrawer?: { varName: string; countsAsTracker: boolean; order?: number };
  zeroTrackersVars?: string[];
  zeroHtmlVars?: string[];
  hudExempt?: HudExemptEntry;
  turnRoll?: TurnRollEntry;
  resetVars?: string[];
}

function emitSolaHooks(
  ctx: Parameters<Plugin['setup']>[0],
  hooks?: SolaHooks,
): void {
  if (!hooks) return;
  if (hooks.resetVars) ctx.registerResetVars(...hooks.resetVars);
  for (const bp of hooks.blueprint ?? []) {
    ctx.emit(solaSlots.blueprint, { section: bp.section, varName: bp.varName }, bp.order);
  }
  for (const mod of hooks.reviewMods ?? []) {
    ctx.emit(solaSlots.reviewMods, { group: mod.group, varName: mod.varName }, mod.order);
  }
  for (const chk of hooks.easelChecks ?? []) {
    ctx.emit(solaSlots.easelChecks, chk.varName, chk.order);
  }
  if (hooks.easelSectionVar) ctx.emit(solaSlots.easelSections, hooks.easelSectionVar);
  if (hooks.easelFieldVar) ctx.emit(solaSlots.easelFields, hooks.easelFieldVar);
  if (hooks.easelSecretDrawerVar) ctx.emit(solaSlots.easelDrawer, hooks.easelSecretDrawerVar);
  if (hooks.secretDrawer) {
    ctx.emit(
      solaSlots.secretDrawer,
      {
        varName: hooks.secretDrawer.varName,
        countsAsTracker: hooks.secretDrawer.countsAsTracker,
      },
      hooks.secretDrawer.order,
    );
  }
  for (const v of hooks.zeroTrackersVars ?? []) ctx.emit(solaSlots.zeroTrackers, v);
  for (const v of hooks.zeroHtmlVars ?? []) ctx.emit(solaSlots.zeroHtml, v);
  if (hooks.hudExempt) ctx.emit(solaSlots.hudExempt, hooks.hudExempt);
  if (hooks.turnRoll) ctx.emit(solaSlots.turnRolls, hooks.turnRoll);
}

// ============================================================================
// Userland Composable Plugin Factories (All Built on `definePlugin`)
// ============================================================================

export function solaMind(input: {
  key: string;
  name: string;
  label: string;
  value?: string;
  isLocked?: boolean;
  content: string;
}): Plugin {
  return definePlugin(`mind:${input.key}`, (ctx) => {
    const value = input.value ?? input.key;
    ctx.emit(solaSlots.minds, { label: input.label, value });
    ctx.getGroup('mind').block({
      key: `mind_${input.key}`,
      name: input.name,
      isLocked: input.isLocked ?? true,
      content: input.content,
    });
  });
}

export function solaTracker(input: {
  key: string;
  name: string;
  switchName: string;
  switchLabel?: string;
  description?: string;
  defaultEnabled?: boolean;
  optVar: string;
  modVar?: string;
  checkVar?: string;
  role?: LumiverseRole;
  position?: LumiversePosition;
  drawerOrder?: number;
  easelCheckOrder?: number;
  reviewModGroup?: ReviewModGroup;
  wipedByZeroTrackers?: boolean;
  turnRoll?: TurnRollEntry;
  content: string;
}): Plugin {
  return definePlugin(`tracker:${input.key}`, (ctx) => {
    const group = ctx.getGroup('trackers');
    group.variable({
      name: input.switchName,
      label: input.switchLabel ?? input.name.trim(),
      type: 'switch',
      defaultValue: input.defaultEnabled ? 1 : 0,
      ...(input.description ? { description: input.description } : {}),
    });

    const zeroVars =
      input.wipedByZeroTrackers === false
        ? []
        : [
            input.optVar,
            ...(input.modVar ? [input.modVar] : []),
            ...(input.checkVar ? [input.checkVar] : []),
          ];

    emitSolaHooks(ctx, {
      secretDrawer: {
        varName: input.optVar,
        countsAsTracker: true,
        order: input.drawerOrder,
      },
      zeroTrackersVars: zeroVars,
      ...(input.checkVar
        ? { easelChecks: [{ varName: input.checkVar, order: input.easelCheckOrder ?? 500 }] }
        : {}),
      ...(input.modVar
        ? {
            reviewMods: [
              { group: input.reviewModGroup ?? 'presentation_hud', varName: input.modVar },
            ],
          }
        : {}),
      ...(input.turnRoll ? { turnRoll: input.turnRoll } : {}),
    });

    group.block({
      key: input.key,
      name: input.name,
      role: input.role ?? 'system',
      position: input.position ?? 'pre_history',
      content: input.content,
    });
  });
}

export function solaEaselAddon(input: {
  key: string;
  name: string;
  switchName: string;
  switchLabel?: string;
  description?: string;
  defaultEnabled?: boolean;
  checkVar?: string;
  easelSectionVar?: string;
  easelFieldVar?: string;
  easelSecretDrawerVar?: string;
  easelCheckOrder?: number;
  turnRoll?: TurnRollEntry;
  content: string;
}): Plugin {
  return definePlugin(`easel:${input.key}`, (ctx) => {
    const group = ctx.getGroup('hud_easel');
    group.variable({
      name: input.switchName,
      label: input.switchLabel ?? input.name.trim(),
      type: 'switch',
      defaultValue: input.defaultEnabled ? 1 : 0,
      ...(input.description ? { description: input.description } : {}),
    });

    emitSolaHooks(ctx, {
      ...(input.checkVar
        ? { easelChecks: [{ varName: input.checkVar, order: input.easelCheckOrder ?? 40 }] }
        : {}),
      ...(input.easelSectionVar ? { easelSectionVar: input.easelSectionVar } : {}),
      ...(input.easelFieldVar ? { easelFieldVar: input.easelFieldVar } : {}),
      ...(input.easelSecretDrawerVar ? { easelSecretDrawerVar: input.easelSecretDrawerVar } : {}),
      ...(input.turnRoll ? { turnRoll: input.turnRoll } : {}),
    });

    group.block({
      key: input.key,
      name: input.name,
      content: input.content,
    });
  });
}

export function solaAddon(
  input: BlockInput & {
    categoryKey?: string;
    categoryVariables?: VariableInput[];
    hooks?: SolaHooks;
  },
): Plugin {
  return definePlugin(`addon:${input.key}`, (ctx) => {
    const catKey = input.categoryKey ?? 'hud_easel';
    const group = ctx.getGroup(catKey);
    for (const v of input.categoryVariables ?? []) {
      group.variable(v);
    }
    emitSolaHooks(ctx, input.hooks);
    const { categoryKey: _c, categoryVariables: _cv, hooks: _h, ...blockSpec } = input;
    void _c;
    void _cv;
    void _h;
    group.block(blockSpec);
  });
}

export function solaExtension(
  input: BlockInput & {
    categoryVariables?: VariableInput[];
    hooks?: SolaHooks;
  },
): Plugin {
  return solaAddon({
    ...input,
    categoryKey: 'extensions',
    position: input.position ?? 'in_history',
  });
}

// ============================================================================
// Render Helpers for Sola's Hook-Assembled Blocks
// ============================================================================

export function dedupe(items: readonly string[]): string[] {
  return [...new Set(items)];
}

export function readBlueprintSection(rt: RenderContext, section: BlueprintSection): string[] {
  return dedupe(rt.read(solaSlots.blueprint).filter((e) => e.section === section).map((e) => e.varName));
}

export function renderReviewModGroup(
  rt: RenderContext,
  group: ReviewModGroup,
  headerLine: string,
): string {
  const vars = dedupe(
    rt.read(solaSlots.reviewMods).filter((e) => e.group === group).map((e) => e.varName),
  );
  if (vars.length === 0) return '';
  const cond = vars.map((v) => `{{getvar::${v}}}`).join('');
  const body = vars.map((v) => `{{getvar::${v}}}`).join('\n');
  return `{{if::{{len::${cond}}}}}\n${headerLine}\n${body}\n{{/if}}`;
}

export function renderHudExemptionTree(exemptions: readonly HudExemptEntry[]): string {
  if (exemptions.length === 0) return '';

  const formatSentence = (active: HudExemptEntry[]): string => {
    if (active.length === 0) return '';
    if (active.length === 1) {
      const item = active[0]!;
      return `(${item.phrase} ${item.plural ? 'are' : 'is'} exempt)`;
    }
    if (active.length === 2) {
      return `(${active[0]!.phrase} and ${active[1]!.phrase} are exempt)`;
    }
    const head = active.slice(0, -1).map((a) => a.phrase).join(', ');
    return `(${head}, and ${active[active.length - 1]!.phrase} are exempt)`;
  };

  const buildBranch = (idx: number, chosen: HudExemptEntry[]): string => {
    if (idx === exemptions.length) {
      const text = formatSentence(chosen);
      return text ? `{{setvar::sola_box::${text}}}` : '';
    }
    const current = exemptions[idx]!;
    const yesBranch = buildBranch(idx + 1, [...chosen, current]);
    const noBranch = buildBranch(idx + 1, chosen);
    if (!yesBranch && !noBranch) return '';
    if (!noBranch) return `{{if {{getvar::${current.varName}}}}}${yesBranch}{{/if}}`;
    return `{{if {{getvar::${current.varName}}}}}${yesBranch}{{else}}${noBranch}{{/if}}`;
  };

  return buildBranch(0, []);
}

export function renderTurnRolls(rolls: readonly TurnRollEntry[]): string {
  if (rolls.length === 0) return '';
  const renderLine = (r: TurnRollEntry) => `* ${r.label}: {{roll::${r.dice}}}`;

  if (rolls.length === 2 && rolls[1]!.nestedGuard) {
    const [primary, secondary] = [rolls[0]!, rolls[1]!];
    return (
      `{{if ${primary.guard}}}{{// Automatic: rolls this turn's dice when D20 Roleplay System or Story Catalyst is on. It has no switch of its own; leave it enabled.}}{{trim}}<this_turn_rolls>\n` +
      `${renderLine(primary)}\n` +
      `{{if ${secondary.guard}}}{{if::${secondary.nestedGuard}}}${renderLine(secondary)}\n` +
      `{{/if}}{{/if}}</this_turn_rolls>{{else}}{{if ${secondary.guard}}}{{if::${secondary.nestedGuard}}}<this_turn_rolls>\n` +
      `${renderLine(secondary)}\n` +
      `</this_turn_rolls>{{/if}}{{/if}}{{/if}}`
    );
  }

  const outerGuards = rolls.map((r) => r.guard).join('');
  const lines = rolls
    .map((r) => {
      const inner = `${renderLine(r)}\n`;
      return r.nestedGuard
        ? `{{if ${r.guard}}}{{if::${r.nestedGuard}}}${inner}{{/if}}{{/if}}`
        : `{{if ${r.guard}}}${inner}{{/if}}`;
    })
    .join('');

  return (
    `{{if ${outerGuards}}}{{// Automatic: rolls this turn's dice when any registered dice module is active.}}{{trim}}<this_turn_rolls>\n` +
    `${lines}</this_turn_rolls>{{/if}}`
  );
}
