import type {
  AssemblyContext,
  BlueprintSection,
  HudExemptHook,
  LumiverseRawBlock,
  LumiverseV1Preset,
  LumiverseVariableDef,
  ModularPresetDefinition,
  PluginBlockSpec,
  ReviewModGroup,
  TurnRollHook,
} from './sola-types.ts';
import type { Diagnostic } from './types.ts';
import { DEFAULT_FORBIDDEN_STATIC_MACROS, findDynamicMacros } from './hygiene.ts';

const BLUEPRINT_SECTIONS: readonly BlueprintSection[] = [
  'core_foundations',
  'core_post',
  'prose',
  'voice',
  'world',
  'intimacy',
  'presentation_top',
  'presentation_bottom',
  'model',
];

const REVIEW_MOD_GROUPS: readonly ReviewModGroup[] = [
  'world',
  'intimacy',
  'explicit',
  'craft',
  'voice',
  'presentation_hud',
  'immhtml',
];

function extractSetVars(content: string): string[] {
  return [...new Set([...content.matchAll(/\{\{setvar::([^:}]+)/g)].map((m) => m[1]!.trim()))];
}

function dedupeOrdered<T extends { varName: string; order: number }>(items: T[]): string[] {
  const sorted = [...items].sort((a, b) => a.order - b.order);
  const seen = new Set<string>();
  const out: string[] = [];
  for (const item of sorted) {
    if (!seen.has(item.varName)) {
      seen.add(item.varName);
      out.push(item.varName);
    }
  }
  return out;
}

export interface AssembledPreset {
  preset: LumiverseV1Preset;
  context: AssemblyContext;
  diagnostics: Diagnostic[];
  allPlugins: PluginBlockSpec[];
}

export function assembleModularPreset(def: ModularPresetDefinition): AssembledPreset {
  const diagnostics: Diagnostic[] = [];

  // Validate defaultMind exists
  const mindValues = new Set(def.minds.map((m) => m.option.value));
  if (!mindValues.has(def.defaultMind)) {
    diagnostics.push({
      level: 'error',
      code: 'INVALID_DEFAULT_MIND',
      message: `defaultMind "${def.defaultMind}" is not in registered minds (${[...mindValues].join(', ')}).`,
    });
  }

  // Convert minds into PluginBlockSpecs in category 'mind'
  const mindPlugins: PluginBlockSpec[] = def.minds.map((m) => ({
    key: `mind_${m.key}`,
    id: m.id,
    name: m.name,
    categoryKey: 'mind',
    role: 'system',
    position: 'pre_history',
    depth: 0,
    enabled: true,
    marker: null,
    isLocked: m.isLocked ?? true,
    hooks: {
      resetVars: extractSetVars(m.content),
    },
    content: m.content,
    stDefaultEnabled: m.option.value === def.defaultMind,
    stGateVar: 'pick_mind',
    stGateValue: m.option.value,
  }));

  // All non-category plugins across the entire preset
  const allPlugins: PluginBlockSpec[] = [
    ...mindPlugins,
    ...def.modules,
    ...def.trackers,
    ...def.addons,
    ...def.extensions,
  ];

  // Check duplicate plugin IDs
  const seenIds = new Set<string>();
  for (const p of allPlugins) {
    if (seenIds.has(p.id)) {
      diagnostics.push({
        level: 'error',
        code: 'DUPLICATE_BLOCK_ID',
        message: `Duplicate block id "${p.id}" on plugin "${p.key}".`,
      });
    }
    seenIds.add(p.id);
  }

  // 1. Collect all hook registrations across every active plugin
  const blueprintItems: Record<BlueprintSection, Array<{ varName: string; order: number }>> = {
    core_foundations: [],
    core_post: [],
    prose: [],
    voice: [],
    world: [],
    intimacy: [],
    presentation_top: [],
    presentation_bottom: [],
    model: [],
  };

  const reviewModItems: Record<ReviewModGroup, Array<{ varName: string; order: number }>> = {
    world: [],
    intimacy: [],
    explicit: [],
    craft: [],
    voice: [],
    presentation_hud: [],
    immhtml: [],
  };

  const easelCheckItems: Array<{ varName: string; order: number }> = [];
  const easelSectionVars: string[] = [];
  const easelFieldVars: string[] = [];
  const easelSecretDrawerVars: string[] = [];
  const trackerCountItems: Array<{ varName: string; order: number }> = [];
  const secretDrawerItems: Array<{ varName: string; order: number }> = [];
  const zeroTrackersSet = new Set<string>();
  const zeroHtmlSet = new Set<string>();
  const hudExemptions: HudExemptHook[] = [];
  const turnRolls: TurnRollHook[] = [];
  const activePluginResetVars = new Set<string>(['sola_mind']);

  // Also include variables written in category headers (e.g. tracker_location in Cat 11, sola_truth in Cat 15)
  for (const cat of def.categories) {
    if (cat.content) {
      for (const v of extractSetVars(cat.content)) {
        activePluginResetVars.add(v);
      }
    }
  }

  let seq = 1000;
  for (const plugin of allPlugins) {
    const h = plugin.hooks;
    if (h?.resetVars) {
      for (const v of h.resetVars) activePluginResetVars.add(v);
    }
    if (typeof plugin.content === 'string') {
      for (const v of extractSetVars(plugin.content)) activePluginResetVars.add(v);
    }
    if (!h) continue;

    if (h.blueprint) {
      for (const entry of h.blueprint) {
        blueprintItems[entry.section].push({
          varName: entry.varName,
          order: entry.order ?? seq++,
        });
      }
    }
    if (h.reviewMods) {
      for (const entry of h.reviewMods) {
        reviewModItems[entry.group].push({
          varName: entry.varName,
          order: entry.order ?? seq++,
        });
      }
    }
    if (h.easelChecks) {
      for (const entry of h.easelChecks) {
        easelCheckItems.push({
          varName: entry.varName,
          order: entry.order ?? seq++,
        });
      }
    }
    if (h.easelSectionVar && !easelSectionVars.includes(h.easelSectionVar)) {
      easelSectionVars.push(h.easelSectionVar);
    }
    if (h.easelFieldVar && !easelFieldVars.includes(h.easelFieldVar)) {
      easelFieldVars.push(h.easelFieldVar);
    }
    if (h.easelSecretDrawerVar && !easelSecretDrawerVars.includes(h.easelSecretDrawerVar)) {
      easelSecretDrawerVars.push(h.easelSecretDrawerVar);
    }
    if (h.secretDrawer) {
      const order = h.secretDrawer.order ?? seq++;
      secretDrawerItems.push({ varName: h.secretDrawer.varName, order });
      if (h.secretDrawer.countsAsTracker) {
        trackerCountItems.push({ varName: h.secretDrawer.varName, order });
      }
    }
    if (h.zeroTrackersVars) {
      for (const v of h.zeroTrackersVars) zeroTrackersSet.add(v);
    }
    if (h.zeroHtmlVars) {
      for (const v of h.zeroHtmlVars) zeroHtmlSet.add(v);
    }
    if (h.hudExempt) {
      hudExemptions.push(h.hudExempt);
    }
    if (h.turnRoll) {
      turnRolls.push(h.turnRoll);
    }
  }

  // Build ordered resetVars: preserve Sola's canonical order for active vars,
  // automatically prune removed plugins' vars, and append any newly added custom plugin vars!
  const resetVarsOrdered: string[] = [];
  const resetVarsSeen = new Set<string>();
  for (const v of def.coreResetVars) {
    if (activePluginResetVars.has(v) && !resetVarsSeen.has(v)) {
      resetVarsSeen.add(v);
      resetVarsOrdered.push(v);
    }
  }
  for (const v of activePluginResetVars) {
    if (!resetVarsSeen.has(v)) {
      resetVarsSeen.add(v);
      resetVarsOrdered.push(v);
    }
  }

  // Preserve canonical order inside Zero Trackers & Zero HTML
  const zeroTrackersCanonical = [
    ...dedupeOrdered(trackerCountItems),
    ...dedupeOrdered(secretDrawerItems),
    ...zeroTrackersSet,
  ].filter((v, idx, arr) => zeroTrackersSet.has(v) && arr.indexOf(v) === idx);

  const zeroHtmlCanonical = [...zeroHtmlSet];

  const blueprint = {} as Record<BlueprintSection, string[]>;
  for (const s of BLUEPRINT_SECTIONS) {
    blueprint[s] = dedupeOrdered(blueprintItems[s]);
  }
  const reviewMods = {} as Record<ReviewModGroup, string[]>;
  for (const g of REVIEW_MOD_GROUPS) {
    reviewMods[g] = dedupeOrdered(reviewModItems[g]);
  }

  const context: AssemblyContext = {
    resetVars: resetVarsOrdered,
    blueprint,
    reviewMods,
    easelChecks: dedupeOrdered(easelCheckItems),
    easelSectionVars,
    easelFieldVars,
    easelSecretDrawerVars,
    trackerCountVars: dedupeOrdered(trackerCountItems),
    secretDrawerVars: dedupeOrdered(secretDrawerItems),
    zeroTrackersVars: zeroTrackersCanonical,
    zeroHtmlVars: zeroHtmlCanonical,
    hudExemptions,
    turnRolls,
    mindOptions: def.minds.map((m) => m.option),
    hasResetVar: (varName: string) => resetVarsSeen.has(varName),
  };

  // 2. Group category variables & plugins by categoryKey in exact canonical order
  const catVarsByCatKey = new Map<string, LumiverseVariableDef[]>();
  for (const cat of def.categories) {
    const baseVars = (cat.variables ?? []).map((v) => {
      if (v.name === 'pick_mind') {
        return {
          ...v,
          defaultValue: def.defaultMind,
          options: context.mindOptions,
        };
      }
      return v;
    });
    catVarsByCatKey.set(cat.key, [...baseVars]);
  }

  for (const plugin of allPlugins) {
    if (!plugin.categoryVariables || plugin.categoryVariables.length === 0) continue;
    const list = catVarsByCatKey.get(plugin.categoryKey);
    if (!list) {
      diagnostics.push({
        level: 'error',
        code: 'UNKNOWN_CATEGORY',
        message: `Plugin "${plugin.key}" references unknown categoryKey "${plugin.categoryKey}".`,
      });
      continue;
    }
    for (const v of plugin.categoryVariables) {
      if (!list.some((existing) => existing.name === v.name)) {
        list.push(v);
      }
    }
  }

  // Sort each category's UI variables according to variableOrder (new custom vars append cleanly!)
  for (const cat of def.categories) {
    const vars = catVarsByCatKey.get(cat.key);
    if (!vars || !cat.variableOrder) continue;
    const orderIdx = new Map(cat.variableOrder.map((name, i) => [name, i]));
    vars.sort((a, b) => {
      const ia = orderIdx.get(a.name) ?? 10000;
      const ib = orderIdx.get(b.name) ?? 10000;
      return ia - ib;
    });
  }

  // Safety invariant: Block 00 must NEVER wipe a UI control variable!
  const allUiVarNames = new Set<string>();
  for (const vars of catVarsByCatKey.values()) {
    for (const v of vars) allUiVarNames.add(v.name);
  }
  for (const plugin of allPlugins) {
    for (const v of plugin.blockVariables ?? []) allUiVarNames.add(v.name);
  }
  const safeResetVars = context.resetVars.filter((v) => {
    if (allUiVarNames.has(v)) {
      diagnostics.push({
        level: 'error',
        code: 'RESET_WIPES_UI_VAR',
        message: `Runtime reset variable "${v}" collides with a UI control variable.`,
      });
      return false;
    }
    return true;
  });

  // Render Block 00 state reset content (+ any core spine content on Category 00, e.g. sola_mind)
  const mindCat = def.categories.find((c) => c.key === 'mind');
  const block00Parts = [
    `{{// Required. Runs first every turn and clears every module's settings, so a module you switch off never lingers from an earlier turn. Do not turn off, move or delete.}}{{trim}}`,
    safeResetVars.map((v) => `{{setvar::${v}::}}`).join('') + `{{trim}}`,
  ];
  if (mindCat?.content?.trim()) {
    block00Parts.push('', mindCat.content.trim());
  }
  const block00Content = block00Parts.join('\n');

  // 3. Emit ordered LumiverseRawBlock[] & root promptVariables map
  const blocks: LumiverseRawBlock[] = [];
  const promptVariables: Record<string, Record<string, string | number>> = {};

  const recordPromptVars = (blockId: string, vars?: LumiverseVariableDef[]) => {
    if (!vars || vars.length === 0) return;
    const bag: Record<string, string | number> = {};
    for (const v of vars) {
      bag[v.name] = v.defaultValue;
    }
    promptVariables[blockId] = bag;
  };

  const toRawBlock = (p: PluginBlockSpec, parentCatId: string): LumiverseRawBlock => {
    const content = typeof p.content === 'function' ? p.content(context) : p.content;
    const block: LumiverseRawBlock = {
      id: p.id,
      name: p.name,
      role: p.role ?? 'system',
      content,
      enabled: p.enabled ?? true,
      position: p.position ?? 'pre_history',
      depth: p.depth ?? 0,
      marker: p.marker ?? null,
      isLocked: p.isLocked ?? false,
      color: p.color ?? null,
      injectionTrigger: p.injectionTrigger ?? [],
      group: parentCatId,
      categoryMode: p.categoryMode ?? null,
      characterTagTrigger: p.characterTagTrigger ?? [],
    };
    if (p.blockVariables && p.blockVariables.length > 0) {
      block.variables = p.blockVariables;
      recordPromptVars(block.id, p.blockVariables);
    }
    if (p.placementBinding) block.placementBinding = p.placementBinding;
    if (p.stashId) block.stashId = p.stashId;
    return block;
  };

  for (const cat of def.categories) {
    const catVars = catVarsByCatKey.get(cat.key) ?? [];
    const catBlock: LumiverseRawBlock = {
      id: cat.id,
      name: cat.name,
      role: cat.role ?? 'system',
      content: cat.key === 'mind' ? block00Content : (cat.content ?? ''),
      enabled: cat.enabled ?? true,
      position: cat.position ?? 'pre_history',
      depth: cat.depth ?? 0,
      marker: 'category',
      isLocked: cat.isLocked ?? false,
      color: null,
      injectionTrigger: [],
      group: null,
      categoryMode: null,
      characterTagTrigger: [],
    };
    if (catVars.length > 0) {
      catBlock.variables = catVars;
      recordPromptVars(catBlock.id, catVars);
    }
    blocks.push(catBlock);

    // Emit plugins belonging to this category in canonical execution order:
    // - mind: minds[] -> modules(mind)
    // - trackers: modules(trackers) [So No HUD] -> trackers[]
    // - hud_easel: addons[] -> modules(hud_easel) [Zero Trackers MUST come last!]
    // - extensions: extensions[] -> modules(extensions)
    // - others: modules(cat.key)
    let orderedPlugins: PluginBlockSpec[];
    if (cat.key === 'mind') {
      orderedPlugins = [
        ...mindPlugins,
        ...def.modules.filter((m) => m.categoryKey === 'mind'),
      ];
    } else if (cat.key === 'trackers') {
      orderedPlugins = [
        ...def.modules.filter((m) => m.categoryKey === 'trackers'),
        ...def.trackers,
      ];
    } else if (cat.key === 'hud_easel') {
      orderedPlugins = [
        ...def.addons,
        ...def.modules.filter((m) => m.categoryKey === 'hud_easel'),
      ];
    } else if (cat.key === 'extensions') {
      orderedPlugins = [
        ...def.extensions,
        ...def.modules.filter((m) => m.categoryKey === 'extensions'),
      ];
    } else {
      orderedPlugins = def.modules.filter((m) => m.categoryKey === cat.key);
    }

    for (const p of orderedPlugins) {
      const raw = toRawBlock(p, cat.id);
      // Skip empty turn-rolls block if all dice-rolling plugins were torn out
      if (p.key === 'last_word_this_turn_s_rolls' && raw.content.trim().length === 0) {
        continue;
      }
      blocks.push(raw);
    }
  }

  // 4. Optional KV-Cache Hygiene audit on pre_history blocks
  const hygieneMode = def.cacheHygieneMode ?? 'warn';
  if (hygieneMode !== 'off') {
    const level: Diagnostic['level'] = hygieneMode === 'strict' ? 'error' : 'warning';
    for (const b of blocks) {
      if (b.position === 'pre_history' && b.content) {
        const hits = findDynamicMacros(b.content, DEFAULT_FORBIDDEN_STATIC_MACROS);
        if (hits.length > 0) {
          diagnostics.push({
            level,
            code: 'KV_DYNAMIC_MACRO_IN_PRE_HISTORY',
            source: b.name,
            message: `pre_history block "${b.name}" contains dynamic macro(s): ${hits.join(', ')}.`,
          });
        }
      }
    }
  }

  const preset: LumiverseV1Preset = {
    ...def.metadata,
    schemaVersion: 1,
    blocks,
    promptVariables,
  };

  return { preset, context, diagnostics, allPlugins };
}
