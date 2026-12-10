/**
 * Extracts reference/sola-v5.1-flame-lumi.json into clean, modular TypeScript
 * plugin files under src/sola/, wiring all trackers, Easel addons, extensions,
 * kill-switches, Blueprint slots, Secret Drawer slots, Story Review mods, and
 * turn-roll hooks through the declarative hook DSL.
 */
import fs from 'node:fs';
import path from 'node:path';
import type {
  BlueprintSection,
  LumiverseRawBlock,
  LumiverseV1Preset,
  LumiverseVariableDef,
  ModuleHookSpec,
  ReviewModGroup,
} from '../compiler/types.ts';

const ROOT = path.resolve(import.meta.dirname, '..');
const REF_PATH = path.join(ROOT, 'reference', 'sola-v5.1-flame-lumi.json');
const OUT_DIR = path.join(ROOT, 'src', 'sola');

const preset = JSON.parse(fs.readFileSync(REF_PATH, 'utf8')) as LumiverseV1Preset;

// Category index -> logical key
const CATEGORY_KEY_BY_ID: Record<string, string> = {
  '01a0e4d9-d86c-7000-895f-e7f0182f7eb6': 'mind',
  '01a0debb-b416-702c-994a-44e1dc5e6a81': 'pov',
  '01a0debb-b416-7000-98f8-d581ab42c493': 'core',
  '01a0debb-b416-7005-b664-f1b924bc2435': 'prose',
  '01a0debb-b416-700d-ab91-71a43f35d866': 'world',
  '01a0debb-b416-7012-b4bd-a8685c3726c4': 'voice',
  '01a0debb-b416-7018-a4bb-933344bd889c': 'authors',
  '01a0debb-b416-701d-bd12-3029ba6c7511': 'beautification',
  '01a0debb-b416-7024-8e20-6df0c7f57196': 'intimacy',
  '01a0debb-b416-7036-b6f7-85e474704156': 'explicit',
  '01a0debb-b416-703c-b412-5462e1146a9b': 'length',
  '01a0debb-b416-7040-8703-35d18c39307d': 'trackers',
  '01a0debb-b416-704b-9e87-4209b6c7a899': 'hud_easel',
  '01a111a1-5b45-7000-b245-1c29e3a598f4': 'assembly',
  '01a17936-1d82-7000-ba3f-4bc9d4f7c10f': 'jailbreaks',
  '01a17937-0ed2-7000-b348-1f5d8a77933e': 'reviews',
  '2195c6ca-ea13-402d-9932-d50a7c5cfbc9': 'extensions',
  '01a1f502-8973-7000-a484-5d68ea6cefa6': 'hate_fun',
};

// Discover actual category IDs dynamically from reference blocks (by index order)
const CATEGORY_KEYS_ORDERED = [
  'mind',
  'pov',
  'core',
  'prose',
  'world',
  'voice',
  'authors',
  'beautification',
  'intimacy',
  'explicit',
  'length',
  'trackers',
  'hud_easel',
  'assembly',
  'jailbreaks',
  'reviews',
  'extensions',
  'hate_fun',
] as const;

const categoryBlocks = preset.blocks.filter((b) => b.marker === 'category');
if (categoryBlocks.length !== CATEGORY_KEYS_ORDERED.length) {
  throw new Error(
    `Expected ${CATEGORY_KEYS_ORDERED.length} categories, got ${categoryBlocks.length}`,
  );
}

const catIdToKey = new Map<string, string>();
const catKeyToBlock = new Map<string, LumiverseRawBlock>();
categoryBlocks.forEach((b, idx) => {
  const key = CATEGORY_KEYS_ORDERED[idx]!;
  catIdToKey.set(b.id, key);
  catKeyToBlock.set(key, b);
});
void CATEGORY_KEY_BY_ID;

function slugify(name: string): string {
  return name
    .replace(/[^\p{L}\p{N}]+/gu, '_')
    .replace(/^_+|_+$/g, '')
    .toLowerCase();
}

function camelCase(slug: string): string {
  return slug.replace(/_([a-z0-9])/g, (_m, c: string) => c.toUpperCase());
}

function fileSlug(slug: string): string {
  return slug.replace(/_/g, '-');
}

function writeTs(relPath: string, content: string): void {
  const full = path.join(OUT_DIR, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, 'utf8');
}

function extractSetVars(content: string): string[] {
  return [...new Set([...content.matchAll(/\{\{setvar::([^:}]+)/g)].map((m) => m[1]!.trim()))];
}

// Parse exact hook placements from reference Master Blueprint (139), Secret Drawer (146),
// Easel (132), Story Review (156), Zero Trackers (135), Zero HTML (82)
const blueprintBlock = preset.blocks[139]!;
const drawerBlock = preset.blocks[146]!;
const easelBlock = preset.blocks[132]!;
const reviewBlock = preset.blocks[156]!;
const zeroTrackersBlock = preset.blocks[135]!;
const zeroHtmlBlock = preset.blocks[82]!;

const zeroTrackersSet = new Set(extractSetVars(zeroTrackersBlock.content));
const zeroHtmlSet = new Set(extractSetVars(zeroHtmlBlock.content));

// Blueprint section var ordering
const BLUEPRINT_MAP: Record<BlueprintSection, string[]> = {
  core_foundations: [
    'sola_core',
    'sola_core_npcs',
    'sola_opt_antiorb',
    'sola_core_ground',
    'sola_core_psyche',
    'sola_pacing',
  ],
  core_post: ['sola_opt_agency', 'sola_opt_balancer'],
  prose: [
    'sola_opt_hemmy',
    'sola_opt_mycar',
    'sola_opt_stein',
    'sola_opt_mura',
    'sola_opt_czech',
    'sola_core_prose',
    'sola_core_antislop',
    'sola_opt_banned',
    'sola_opt_occam',
    'sola_opt_register',
    'sola_opt_composition',
    'sola_opt_tactile',
    'sola_opt_staccato',
    'sola_core_notag',
    'sola_opt_rhythm',
    'sola_opt_texture',
    'sola_opt_beats',
  ],
  voice: [
    'sola_opt_idiolect',
    'sola_opt_emoeng',
    'sola_opt_vocal',
    'sola_opt_therapy',
    'sola_opt_livetalk',
  ],
  world: [
    'sola_opt_dynworld',
    'sola_opt_weave',
    'sola_opt_species',
    'sola_opt_fandom',
    'sola_opt_pocket',
  ],
  intimacy: [
    'sola_opt_combat',
    'sola_opt_intension',
    'sola_opt_yearning',
    'sola_opt_sensual',
    'sola_opt_consent',
    'sola_opt_dubcon',
    'sola_opt_power',
    'sola_opt_bdsm',
    'sola_opt_species_intimacy',
    'sola_opt_explicit',
    'sola_opt_eroge',
    'sola_opt_doujin',
    'sola_opt_talk',
    'sola_opt_onomato',
    'sola_opt_aftercare',
    'sola_opt_repair',
    'sola_opt_courtship',
  ],
  presentation_top: [
    'sola_opt_color',
    'sola_opt_gradient',
    'sola_opt_tone',
    'sola_opt_kinetic',
    'sola_opt_simhead',
    'sola_opt_header',
  ],
  presentation_bottom: ['sola_opt_immhtml', 'sola_opt_micro', 'sola_opt_monitor'],
  model: ['sola_opt_patch'],
};

const REVIEW_MOD_GROUPS: Record<ReviewModGroup, string[]> = {
  world: [
    'mod_balancer',
    'mod_weave',
    'mod_names',
    'mod_species',
    'mod_fandom',
    'mod_combat',
    'mod_council',
  ],
  intimacy: [
    'mod_intension',
    'mod_yearning',
    'mod_courtship',
    'mod_sensual',
    'mod_consent',
    'mod_aftercare',
    'mod_repair',
  ],
  explicit: ['mod_talk', 'mod_species_intimacy', 'mod_power', 'mod_bdsm', 'mod_dubcon'],
  craft: ['mod_length', 'mod_pacing', 'mod_notags', 'mod_occam', 'mod_register'],
  voice: [
    'mod_voice',
    'mod_vocal',
    'mod_emoeng',
    'mod_therapy',
    'mod_idiolect',
    'mod_livetalk',
    'mod_pov',
  ],
  presentation_hud: [
    'mod_color',
    'mod_gradient',
    'mod_tone',
    'mod_kinetic',
    'mod_micro',
    'mod_scene_header',
    'mod_monitor',
    'mod_hud',
    'mod_margin',
    'mod_choices',
  ],
  immhtml: ['mod_immhtml'],
};

const EASEL_CHECKS_ORDER = [
  'check_relations',
  'check_conflict',
  'check_antiorb',
  'check_easel_consequence',
  'check_easel_novelty',
  'check_easel_catalyst',
  'check_easel_gloss',
  'check_tone',
  'check_antislop',
  'check_banned',
  'check_occam',
  'check_register',
  'check_notags',
  'check_rhythm',
  'check_idiolect',
  'check_dynworld',
  'check_weave',
  'check_species',
  'check_fandom',
  'check_intension',
  'check_yearning',
  'check_sensual',
  'check_consent',
  'check_dubcon',
  'check_power',
  'check_bdsm',
  'check_species_intimacy',
  'check_intimacy_explicit',
  'check_intimacy_eroge',
  'check_intimacy_doujin',
  'check_intimacy_talk',
  'check_onomato',
  'check_aftercare',
  'check_repair',
  'check_courtship',
  'check_header',
  'check_monitor',
  'check_bodies',
  'check_margin',
];

const DRAWER_ORDER = [
  'sola_opt_hud',
  'sola_opt_board',
  'sola_opt_roster',
  'sola_opt_tempo',
  'sola_opt_director',
  'sola_opt_date',
  'sola_opt_bond',
  'sola_opt_fengine',
  'sola_opt_thought',
  'sola_opt_heart',
  'sola_opt_matrix',
  'sola_opt_bodies',
  'sola_opt_ward',
  'sola_opt_invent',
  'sola_opt_arrow',
  'sola_opt_cast',
  'sola_opt_chatter',
  'sola_opt_margin',
  'sola_opt_easel',
  'sola_opt_choices',
];

const TRACKER_COUNT_SET = new Set([
  'sola_opt_hud',
  'sola_opt_board',
  'sola_opt_roster',
  'sola_opt_tempo',
  'sola_opt_director',
  'sola_opt_date',
  'sola_opt_bond',
  'sola_opt_fengine',
  'sola_opt_thought',
  'sola_opt_heart',
  'sola_opt_matrix',
  'sola_opt_bodies',
  'sola_opt_ward',
  'sola_opt_invent',
  'sola_opt_arrow',
  'sola_opt_cast',
  'sola_opt_easel',
]);

void blueprintBlock;
void drawerBlock;
void easelBlock;
void reviewBlock;

// Helper to infer hooks for any block from its setvar variables
function inferHooksForBlock(block: LumiverseRawBlock): ModuleHookSpec {
  const setVars = extractSetVars(block.content || '');
  const hooks: ModuleHookSpec = {};

  if (setVars.length > 0) {
    hooks.resetVars = setVars;
  }

  const bp: NonNullable<ModuleHookSpec['blueprint']> = [];
  for (const [section, vars] of Object.entries(BLUEPRINT_MAP) as Array<
    [BlueprintSection, string[]]
  >) {
    for (const v of setVars) {
      const idx = vars.indexOf(v);
      if (idx !== -1) {
        bp.push({ section, varName: v, order: idx * 10 });
      }
    }
  }
  if (bp.length > 0) hooks.blueprint = bp;

  const mods: NonNullable<ModuleHookSpec['reviewMods']> = [];
  for (const [group, vars] of Object.entries(REVIEW_MOD_GROUPS) as Array<
    [ReviewModGroup, string[]]
  >) {
    for (const v of setVars) {
      const idx = vars.indexOf(v);
      if (idx !== -1) {
        mods.push({ group, varName: v, order: idx * 10 });
      }
    }
  }
  if (mods.length > 0) hooks.reviewMods = mods;

  const checks: NonNullable<ModuleHookSpec['easelChecks']> = [];
  for (const v of setVars) {
    const idx = EASEL_CHECKS_ORDER.indexOf(v);
    if (idx !== -1) {
      checks.push({ varName: v, order: idx * 10 });
    }
  }
  if (checks.length > 0) hooks.easelChecks = checks;

  // Secret drawer hook
  for (const v of setVars) {
    const idx = DRAWER_ORDER.indexOf(v);
    if (idx !== -1) {
      hooks.secretDrawer = {
        varName: v,
        countsAsTracker: TRACKER_COUNT_SET.has(v),
        order: idx * 10,
      };
    }
  }

  // Zero Trackers / Zero HTML wipe hooks
  const zt = setVars.filter((v) => zeroTrackersSet.has(v));
  if (zt.length > 0) hooks.zeroTrackersVars = zt;
  const zh = setVars.filter((v) => zeroHtmlSet.has(v));
  if (zh.length > 0) hooks.zeroHtmlVars = zh;

  // HUD exemptions
  if (setVars.includes('sola_opt_chatter')) {
    hooks.hudExempt = { varName: 'sola_opt_chatter', phrase: 'Chatterbox', plural: false };
  } else if (setVars.includes('sola_opt_margin')) {
    hooks.hudExempt = { varName: 'sola_opt_margin', phrase: 'the footnote', plural: false };
  } else if (setVars.includes('sola_opt_choices')) {
    hooks.hudExempt = { varName: 'sola_opt_choices', phrase: 'the choices', plural: true };
  }

  return hooks;
}

// Map category variables owned by modular trackers, easel addons, and extensions so
// removing a tracker/addon/extension automatically removes its UI switch too!
const trackerCatVars = new Map(
  (catKeyToBlock.get('trackers')!.variables ?? []).map((v) => [v.name, v]),
);
const hudEaselCatVars = new Map(
  (catKeyToBlock.get('hud_easel')!.variables ?? []).map((v) => [v.name, v]),
);
const extCatVars = new Map(
  (catKeyToBlock.get('extensions')!.variables ?? []).map((v) => [v.name, v]),
);

const CLAIMED_CATEGORY_VARS = new Set<string>();

// 1. Write metadata.ts
const { blocks: _blocks, promptVariables: _pv, ...metaRest } = preset;
void _blocks;
void _pv;

const block00ResetVars = [
  ...new Set([...preset.blocks[0]!.content.matchAll(/\{\{setvar::([^:}]+)::/g)].map((m) => m[1]!)),
];

writeTs(
  'metadata.ts',
  `import type { LumiverseV1Preset } from '../../compiler/types.ts';

export const SOLA_METADATA: Omit<LumiverseV1Preset, 'blocks' | 'promptVariables'> = ${JSON.stringify(
    metaRest,
    null,
    2,
  )};

/**
 * Baseline Sola V5.1 reset variable ordering for Block 00.
 * Any additional variables declared by custom/new modules, trackers, or addons
 * are automatically appended to Block 00; variables belonging exclusively to
 * removed trackers/addons/extensions are automatically pruned!
 */
export const SOLA_CORE_RESET_VARS: string[] = ${JSON.stringify(block00ResetVars, null, 2)};
`,
);

// 2. Extract Minds (blocks 1..9) into src/sola/minds/*.ts
const mindBlocks = preset.blocks.slice(1, 10);
const pickMindVar = catKeyToBlock
  .get('mind')!
  .variables!.find((v) => v.name === 'pick_mind')!;
const mindExports: Array<{ exportName: string; fileName: string }> = [];

mindBlocks.forEach((b, idx) => {
  const opt = pickMindVar.options![idx]!;
  const slug = opt.value;
  const exportName = camelCase(slug);
  const fName = fileSlug(slug);
  mindExports.push({ exportName, fileName: fName });

  writeTs(
    `minds/${fName}.ts`,
    `import { defineMind } from '../../../compiler/dsl.ts';

export const ${exportName} = defineMind({
  key: ${JSON.stringify(slug)},
  id: ${JSON.stringify(b.id)},
  name: ${JSON.stringify(b.name)},
  option: ${JSON.stringify(opt, null, 2)},
  isLocked: ${JSON.stringify(b.isLocked)},
  content: ${JSON.stringify(b.content)},
});
`,
  );
});

writeTs(
  'minds/index.ts',
  `${mindExports.map((m) => `import { ${m.exportName} } from './${m.fileName}.ts';`).join('\n')}

export {
${mindExports.map((m) => `  ${m.exportName},`).join('\n')}
};

export const defaultMinds = [
${mindExports.map((m) => `  ${m.exportName},`).join('\n')}
];
`,
);

// 3. Extract Modular Trackers (blocks 110..124) into src/sola/trackers/*.ts
const trackerBlocks = preset.blocks.slice(110, 125);
const trackerExports: Array<{ exportName: string; fileName: string }> = [];

for (const b of trackerBlocks) {
  const varMatches = [...b.content.matchAll(/\{\{var::([^}]+)\}\}/g)].map((m) => m[1]!);
  const switchName = varMatches[0]!;
  const switchDef = trackerCatVars.get(switchName);
  if (!switchDef) {
    throw new Error(`Tracker "${b.name}" references unknown switch "${switchName}"`);
  }
  CLAIMED_CATEGORY_VARS.add(switchName);

  const sets = extractSetVars(b.content);
  const optVar = sets.find((s) => s.startsWith('sola_opt_'))!;
  const checkVar = sets.find((s) => s.startsWith('check_'));
  const modVar = sets.find((s) => s.startsWith('mod_'));
  const extraResetVars = sets.filter((s) => s !== optVar && s !== checkVar && s !== modVar);

  const key = slugify(b.name);
  const exportName = `${camelCase(key)}Tracker`;
  const fName = fileSlug(key);
  trackerExports.push({ exportName, fileName: fName });

  const { type: _t, ...switchWithoutType } = switchDef;
  void _t;

  const isD20 = optVar === 'sola_opt_arrow';
  const drawerOrder = DRAWER_ORDER.indexOf(optVar) * 10;
  const checkOrder = checkVar ? EASEL_CHECKS_ORDER.indexOf(checkVar) * 10 : undefined;

  const lines: string[] = [
    `import { defineTracker } from '../../../compiler/dsl.ts';`,
    ``,
    `export const ${exportName} = defineTracker({`,
    `  key: ${JSON.stringify(key)},`,
    `  id: ${JSON.stringify(b.id)},`,
    `  name: ${JSON.stringify(b.name)},`,
    `  switchVar: ${JSON.stringify(switchWithoutType, null, 2)},`,
    `  optVar: ${JSON.stringify(optVar)},`,
  ];
  if (modVar) lines.push(`  modVar: ${JSON.stringify(modVar)},`);
  if (checkVar) lines.push(`  checkVar: ${JSON.stringify(checkVar)},`);
  if (checkOrder !== undefined && checkOrder >= 0) {
    lines.push(`  easelCheckOrder: ${checkOrder},`);
  }
  if (extraResetVars.length > 0) {
    lines.push(`  extraResetVars: ${JSON.stringify(extraResetVars)},`);
  }
  if (b.role !== 'system') lines.push(`  role: ${JSON.stringify(b.role)},`);
  lines.push(`  drawerOrder: ${drawerOrder},`);
  if (isD20) {
    lines.push(
      `  turnRoll: {`,
      `    guard: '{{getvar::sola_opt_arrow}}',`,
      `    label: 'Wind Roll for this turn',`,
      `    dice: '1d20',`,
      `  },`,
    );
  }
  lines.push(`  content: ${JSON.stringify(b.content)},`);
  lines.push(`});`, ``);

  writeTs(`trackers/${fName}.ts`, lines.join('\n'));
}

writeTs(
  'trackers/index.ts',
  `${trackerExports.map((t) => `import { ${t.exportName} } from './${t.fileName}.ts';`).join('\n')}

export {
${trackerExports.map((t) => `  ${t.exportName},`).join('\n')}
};

export const defaultTrackers = [
${trackerExports.map((t) => `  ${t.exportName},`).join('\n')}
];
`,
);

// 4. Extract Modular HUD, Easel & Extra Addons (blocks 126..134) into src/sola/addons/*.ts
const addonBlocks = preset.blocks.slice(126, 135);
const addonExports: Array<{ exportName: string; fileName: string }> = [];

for (const b of addonBlocks) {
  const key = slugify(b.name);
  const exportName = `${camelCase(key)}Addon`;
  const fName = fileSlug(key);
  addonExports.push({ exportName, fileName: fName });

  // Identify category switch(es) claimed by this addon
  const varReads = [...new Set([...b.content.matchAll(/\{\{var::([^}]+)\}\}/g)].map((m) => m[1]!))];
  const ownedSwitches = varReads
    .map((vn) => hudEaselCatVars.get(vn))
    .filter((v): v is LumiverseVariableDef => Boolean(v));
  for (const sw of ownedSwitches) CLAIMED_CATEGORY_VARS.add(sw.name);

  // Easel [EASEL] sub-addons (blocks 128..131) -> defineEaselAddon()
  if (b.name.includes('[EASEL]')) {
    const sets = extractSetVars(b.content);
    const checkVar = sets.find((s) => s.startsWith('check_'));
    const easelSectionVar = sets.find(
      (s) => s.startsWith('sola_easel_') && s !== 'sola_easel_catalyst',
    );
    const easelSecretDrawerVar = sets.find((s) => s === 'sola_easel_catalyst');
    const easelFieldVar = sets.find((s) => s.endsWith('_field'));
    const sw = ownedSwitches[0]!;
    const { type: _t, ...swNoType } = sw;
    void _t;
    const isCatalyst = sw.name === 'on_story_catalyst_easel';

    const lines: string[] = [
      `import { defineEaselAddon } from '../../../compiler/dsl.ts';`,
      ``,
      `export const ${exportName} = defineEaselAddon({`,
      `  key: ${JSON.stringify(key)},`,
      `  id: ${JSON.stringify(b.id)},`,
      `  name: ${JSON.stringify(b.name)},`,
      `  switchVar: ${JSON.stringify(swNoType, null, 2)},`,
    ];
    if (checkVar) {
      lines.push(`  checkVar: ${JSON.stringify(checkVar)},`);
      lines.push(`  easelCheckOrder: ${EASEL_CHECKS_ORDER.indexOf(checkVar) * 10},`);
    }
    if (easelSectionVar) lines.push(`  easelSectionVar: ${JSON.stringify(easelSectionVar)},`);
    if (easelFieldVar) lines.push(`  easelFieldVar: ${JSON.stringify(easelFieldVar)},`);
    if (easelSecretDrawerVar) {
      lines.push(`  easelSecretDrawerVar: ${JSON.stringify(easelSecretDrawerVar)},`);
    }
    if (isCatalyst) {
      lines.push(
        `  turnRoll: {`,
        `    guard: '{{getvar::sola_opt_easel}}',`,
        `    nestedGuard: '{{var::on_story_catalyst_easel}}',`,
        `    label: 'Catalyst d20 for this turn',`,
        `    dice: '1d20',`,
        `  },`,
      );
    }
    lines.push(`  content: ${JSON.stringify(b.content)},`);
    lines.push(`});`, ``);
    writeTs(`addons/${fName}.ts`, lines.join('\n'));
    continue;
  }

  // Sola's Easel: Director Notes (132) -> dynamically injects ctx.easelSectionVars, ctx.easelChecks, ctx.easelFieldVars!
  if (b.id === easelBlock.id) {
    const sectionAnchor =
      '{{getvar::sola_easel_consequence}}\n{{getvar::sola_easel_novelty}}\n{{getvar::sola_easel_gloss}}';
    const checksAnchor = EASEL_CHECKS_ORDER.map((c) => `{{getvar::${c}}}`).join('\n');
    const fieldsAnchor =
      '{{getvar::easel_novelty_field}}\n{{getvar::easel_catalyst_field}}\n{{getvar::easel_gloss_field}}';

    if (
      !b.content.includes(sectionAnchor) ||
      !b.content.includes(checksAnchor) ||
      !b.content.includes(fieldsAnchor)
    ) {
      throw new Error('Could not locate expected hook anchors in Sola Easel Director Notes');
    }

    const template = b.content
      .replace(sectionAnchor, '__EASEL_SECTIONS__')
      .replace(checksAnchor, '__EASEL_CHECKS__')
      .replace(fieldsAnchor, '__EASEL_FIELDS__');

    writeTs(
      `addons/${fName}.ts`,
      `import { defineModule } from '../../../compiler/dsl.ts';

const EASEL_TEMPLATE = ${JSON.stringify(template)};

/**
 * Hook-driven Sola's Easel: Director Notes.
 * Automatically injects:
 * - All registered Easel addon rule sections (ctx.easelSectionVars)
 * - All registered audit checks from active modules/trackers/addons (ctx.easelChecks)
 * - All registered Easel addon output fields (ctx.easelFieldVars)
 */
export const ${exportName} = defineModule({
  key: ${JSON.stringify(key)},
  id: ${JSON.stringify(b.id)},
  name: ${JSON.stringify(b.name)},
  categoryKey: 'hud_easel',
  role: ${JSON.stringify(b.role)},
  position: ${JSON.stringify(b.position)},
  depth: ${b.depth},
  enabled: ${b.enabled},
  marker: null,
  isLocked: ${b.isLocked},
  categoryVariables: ${JSON.stringify(ownedSwitches, null, 2)},
  hooks: ${JSON.stringify(inferHooksForBlock(b), null, 2)},
  stDefaultEnabled: Boolean(${JSON.stringify(ownedSwitches[0]?.defaultValue ?? 1)}),
  stGateVar: ${JSON.stringify(ownedSwitches[0]?.name ?? 'on_sola_s_easel_director_note')},
  content: (ctx) =>
    EASEL_TEMPLATE.replace(
      '__EASEL_SECTIONS__',
      ctx.easelSectionVars.map((v) => \`{{getvar::\${v}}}\`).join('\\n'),
    )
      .replace(
        '__EASEL_CHECKS__',
        ctx.easelChecks.map((v) => \`{{getvar::\${v}}}\`).join('\\n'),
      )
      .replace(
        '__EASEL_FIELDS__',
        ctx.easelFieldVars.map((v) => \`{{getvar::\${v}}}\`).join('\\n'),
      ),
});
`,
    );
    continue;
  }

  // Marginalia, Crossroads, HUD Tracker Summary, Master HUD
  const hooks = inferHooksForBlock(b);
  writeTs(
    `addons/${fName}.ts`,
    `import { defineModule } from '../../../compiler/dsl.ts';

export const ${exportName} = defineModule({
  key: ${JSON.stringify(key)},
  id: ${JSON.stringify(b.id)},
  name: ${JSON.stringify(b.name)},
  categoryKey: 'hud_easel',
  role: ${JSON.stringify(b.role)},
  position: ${JSON.stringify(b.position)},
  depth: ${b.depth},
  enabled: ${b.enabled},
  marker: null,
  isLocked: ${b.isLocked},
  categoryVariables: ${JSON.stringify(ownedSwitches, null, 2)},
  hooks: ${JSON.stringify(hooks, null, 2)},
  stDefaultEnabled: Boolean(${JSON.stringify(ownedSwitches[0]?.defaultValue ?? 0)}),
  stGateVar: ${JSON.stringify(ownedSwitches[0]?.name ?? '')},
  content: ${JSON.stringify(b.content)},
});
`,
  );
}

writeTs(
  'addons/index.ts',
  `${addonExports.map((a) => `import { ${a.exportName} } from './${a.fileName}.ts';`).join('\n')}

export {
${addonExports.map((a) => `  ${a.exportName},`).join('\n')}
};

export const defaultAddons = [
${addonExports.map((a) => `  ${a.exportName},`).join('\n')}
];
`,
);

// 5. Extract Modular Extensions (blocks 159..163) into src/sola/extensions/*.ts
// Note: block 161 (Last Word: This Turn's Rolls) is dynamically generated from ctx.turnRolls!
const extBlocks = preset.blocks.slice(159, 164);
const extExports: Array<{ exportName: string; fileName: string }> = [];

for (const b of extBlocks) {
  const key = slugify(b.name);
  const exportName = `${camelCase(key)}Extension`;
  const fName = fileSlug(key);
  extExports.push({ exportName, fileName: fName });

  const varReads = [...new Set([...b.content.matchAll(/\{\{var::([^}]+)\}\}/g)].map((m) => m[1]!))];
  const ownedExtVars = varReads
    .map((vn) => extCatVars.get(vn))
    .filter((v): v is LumiverseVariableDef => Boolean(v));
  for (const v of ownedExtVars) CLAIMED_CATEGORY_VARS.add(v.name);

  if (b.id === '74024640-52ca-4510-b71e-4bb86661f70d') {
    // Last Word: This Turn's Rolls -> generated from ctx.turnRolls!
    writeTs(
      `extensions/${fName}.ts`,
      `import { defineExtension, renderTurnRollsBlock } from '../../../compiler/dsl.ts';

/**
 * Automatically generated from all registered \`turnRoll\` hooks
 * (e.g. D20 Roleplay System, Story Catalyst [EASEL], or any custom dice tracker).
 */
export const ${exportName} = defineExtension({
  key: ${JSON.stringify(key)},
  id: ${JSON.stringify(b.id)},
  name: ${JSON.stringify(b.name)},
  role: ${JSON.stringify(b.role)},
  position: ${JSON.stringify(b.position)},
  depth: ${b.depth},
  enabled: ${b.enabled},
  isLocked: ${b.isLocked},
  content: (ctx) => renderTurnRollsBlock(ctx.turnRolls),
});
`,
    );
    continue;
  }

  const sets = extractSetVars(b.content);
  writeTs(
    `extensions/${fName}.ts`,
    `import { defineExtension } from '../../../compiler/dsl.ts';

export const ${exportName} = defineExtension({
  key: ${JSON.stringify(key)},
  id: ${JSON.stringify(b.id)},
  name: ${JSON.stringify(b.name)},
  role: ${JSON.stringify(b.role)},
  position: ${JSON.stringify(b.position)},
  depth: ${b.depth},
  enabled: ${b.enabled},
  isLocked: ${b.isLocked},
  ${ownedExtVars.length > 0 ? `categoryVariables: ${JSON.stringify(ownedExtVars, null, 2)},` : ''}
  ${sets.length > 0 ? `resetVars: ${JSON.stringify(sets)},` : ''}
  content: ${JSON.stringify(b.content)},
});
`,
  );
}

writeTs(
  'extensions/index.ts',
  `${extExports.map((e) => `import { ${e.exportName} } from './${e.fileName}.ts';`).join('\n')}

export {
${extExports.map((e) => `  ${e.exportName},`).join('\n')}
};

export const defaultExtensions = [
${extExports.map((e) => `  ${e.exportName},`).join('\n')}
];
`,
);

// 6. Write categories.ts (with unclaimed category variables + explicit variableOrder for 100% UI fidelity)
const categorySpecs = categoryBlocks.map((b, idx) => {
  const key = CATEGORY_KEYS_ORDERED[idx]!;
  const allVars = b.variables ?? [];
  const variableOrder = allVars.map((v) => v.name);
  // Keep variables that aren't claimed by modular trackers/addons/extensions;
  // pick_mind options will be auto-populated from registered minds at compile time!
  const remainingVars = allVars.filter((v) => !CLAIMED_CATEGORY_VARS.has(v.name));
  // Block 00 reset lines are generated dynamically by the assembler; preserve its trailing sola_mind spine
  let catContent = b.content;
  if (key === 'mind') {
    const mindIdx = b.content.indexOf('{{setvar::sola_mind::');
    catContent = mindIdx !== -1 ? b.content.slice(mindIdx).trim() : '';
  }
  return {
    key,
    id: b.id,
    name: b.name,
    role: b.role,
    position: b.position,
    depth: b.depth,
    enabled: b.enabled,
    isLocked: b.isLocked,
    content: catContent,
    variables: remainingVars,
    variableOrder,
  };
});

writeTs(
  'categories.ts',
  `import type { CategorySpec } from '../../compiler/types.ts';

export const SOLA_CATEGORIES: CategorySpec[] = ${JSON.stringify(categorySpecs, null, 2)};
`,
);

// 7. Extract remaining category modules under src/sola/modules/*.ts
// Special hook-assembled blocks:
// - 82 (Zero HTML) & 135 (Zero Trackers) -> modules/killswitches.ts
// - 139 (Master Blueprint) & 146 (Secret Drawer) -> modules/assembly.ts
// - 154 (Lightning Story Review) & 156 (Sola's Story Review) -> modules/reviews.ts (hook-assembled mod_* groups!)

const SPECIAL_INDICES = new Set([
  0, // Category 00
  ...Array.from({ length: 9 }, (_, i) => i + 1), // Minds 1..9
  ...Array.from({ length: 15 }, (_, i) => i + 110), // Trackers 110..124
  ...Array.from({ length: 9 }, (_, i) => i + 126), // Addons 126..134
  ...Array.from({ length: 5 }, (_, i) => i + 159), // Extensions 159..163
]);

function serializeBlockModule(b: LumiverseRawBlock, catKey: string): string {
  const key = slugify(b.name) || slugify(b.id);
  const hooks = inferHooksForBlock(b);
  const spec: Record<string, unknown> = {
    key,
    id: b.id,
    name: b.name,
    categoryKey: catKey,
    role: b.role,
    position: b.position,
    depth: b.depth,
    enabled: b.enabled,
    marker: b.marker,
    isLocked: b.isLocked,
    color: b.color,
    injectionTrigger: b.injectionTrigger,
    categoryMode: b.categoryMode,
    characterTagTrigger: b.characterTagTrigger,
  };
  if (b.variables && b.variables.length > 0) spec.blockVariables = b.variables;
  if (b.placementBinding) spec.placementBinding = b.placementBinding;
  if (b.stashId) spec.stashId = b.stashId;
  if (Object.keys(hooks).length > 0) spec.hooks = hooks;
  spec.content = b.content;
  return `  defineModule(${JSON.stringify(spec, null, 2)}),`;
}

// Group standard modules by category
const modulesByCat = new Map<string, LumiverseRawBlock[]>();
preset.blocks.forEach((b, idx) => {
  if (b.marker === 'category') return;
  if (SPECIAL_INDICES.has(idx)) return;
  const catKey = b.group ? catIdToKey.get(b.group) ?? 'assembly' : 'assembly';
  const arr = modulesByCat.get(catKey) ?? [];
  arr.push(b);
  modulesByCat.set(catKey, arr);
});

const moduleGroupFiles: Array<{ catKey: string; exportName: string; fileName: string }> = [];

for (const [catKey, blocks] of modulesByCat.entries()) {
  const exportName = `${camelCase(catKey)}Modules`;
  const fName = fileSlug(catKey);
  moduleGroupFiles.push({ catKey, exportName, fileName: fName });

  const items = blocks.map((b) => {
    // Hook-assembled Zero HTML (82)
    if (b.id === zeroHtmlBlock.id) {
      return `  defineModule({
    key: 'zero_html',
    id: ${JSON.stringify(b.id)},
    name: ${JSON.stringify(b.name)},
    categoryKey: 'beautification',
    role: 'system',
    position: 'pre_history',
    depth: 0,
    enabled: true,
    marker: null,
    isLocked: false,
    content: (ctx) => {
      const wipes = ctx.zeroHtmlVars.map((v) => \`{{setvar::\${v}::}}\`).join('');
      return \`{{if::{{var::on_zero_html}}}}{{// Turns all visual styling off: no colors, headers, cards or hover effects, just plain text. Also removes the review checks for those features. Keep this block at the end of 07; it has to come after everything it switches off.}}\\n\${wipes}{{trim}}{{/if}}\`;
    },
  }),`;
    }

    // Hook-assembled Zero Trackers (135)
    if (b.id === zeroTrackersBlock.id) {
      return `  defineModule({
    key: 'zero_trackers',
    id: ${JSON.stringify(b.id)},
    name: ${JSON.stringify(b.name)},
    categoryKey: 'hud_easel',
    role: 'system',
    position: 'pre_history',
    depth: 0,
    enabled: true,
    marker: null,
    isLocked: false,
    content: (ctx) => {
      const wipes = ctx.zeroTrackersVars.map((v) => \`{{setvar::\${v}::}}\`).join('');
      return \`{{if::{{var::on_zero_trackers}}}}{{// Turns every tracker off: no panel, no cards, no Easel, no Board, no Chatterbox, no footnotes. Prose only. Keep this block where it is; it has to come after every tracker it switches off.}}\\n\${wipes}{{trim}}{{/if}}\`;
    },
  }),`;
    }

    // Hook-assembled Master Blueprint (139)
    if (b.id === blueprintBlock.id) {
      return `  defineModule({
    key: 'sola_s_master_blueprint',
    id: ${JSON.stringify(b.id)},
    name: ${JSON.stringify(b.name)},
    categoryKey: 'assembly',
    role: 'system',
    position: 'pre_history',
    depth: 0,
    enabled: true,
    marker: null,
    isLocked: ${b.isLocked},
    content: (ctx) => {
      const list = (vars: string[]) => vars.map((v) => \`{{getvar::\${v}}}\`).join('\\n');
      const presAll = [...ctx.blueprint.presentation_top, ...ctx.blueprint.presentation_bottom];
      const presGuard = presAll.map((v) => \`{{getvar::\${v}}}\`).join('');
      const modelGuard = ctx.blueprint.model.map((v) => \`{{getvar::\${v}}}\`).join('');
      return [
        \`{{// Required. Puts every module you turned on into the prompt, in the right order. Do not turn off, edit or delete.}}{{trim}}\`,
        \`{{// 1. CORE FOUNDATIONS & AGENCY}}\`,
        list(ctx.blueprint.core_foundations),
        \`</core>\`,
        list(ctx.blueprint.core_post),
        \`\`,
        \`{{// 2. PROSE & VOICE}}\`,
        \`<sola_prose>\`,
        list(ctx.blueprint.prose),
        \`</sola_prose>\`,
        \`\`,
        \`<sola_voice>\`,
        list(ctx.blueprint.voice),
        \`</sola_voice>\`,
        \`\`,
        \`{{// 3. WORLD, ENVIRONMENT}}\`,
        \`<sola_world>\`,
        list(ctx.blueprint.world),
        \`</sola_world>\`,
        \`\`,
        \`{{// 4. PHYSICAL ACTION, COMBAT & INTIMACY}}\`,
        \`<sola_intimacy>\`,
        list(ctx.blueprint.intimacy),
        \`</sola_intimacy>\`,
        \`\`,
        \`{{// 5. VISUAL PRESENTATION, TYPOGRAPHY & DIEGETIC UI}}\`,
        \`{{if \${presGuard}}}<sola_presentation>\`,
        list(ctx.blueprint.presentation_top),
        \`\`,
        list(ctx.blueprint.presentation_bottom),
        \`</sola_presentation>{{/if}}\`,
        \`\`,
        \`{{// 6. MODEL PATCH}}\`,
        \`{{if \${modelGuard}}}<sola_model>\`,
        list(ctx.blueprint.model),
        \`</sola_model>{{/if}}\`,
      ].join('\\n');
    },
  }),`;
    }

    // Hook-assembled Secret Drawer (146)
    if (b.id === drawerBlock.id) {
      return `  defineModule({
    key: 'sola_s_secret_drawer',
    id: ${JSON.stringify(b.id)},
    name: ${JSON.stringify(b.name)},
    categoryKey: 'assembly',
    role: 'system',
    position: 'in_history',
    depth: 0,
    enabled: true,
    marker: null,
    isLocked: ${b.isLocked},
    hooks: {
      resetVars: ['sola_trackers_any', 'sola_box', 'sola_opt_remind', 'sola_opt_hudnudge'],
    },
    content: (ctx) => {
      const trackerAnyGuard = ctx.trackerCountVars.map((v) => \`{{getvar::\${v}}}\`).join('');
      const nonTrackerDrawerVars = ctx.secretDrawerVars.filter(
        (v) => !ctx.trackerCountVars.includes(v),
      );
      const containerGuard =
        \`{{getvar::sola_trackers_any}}\` +
        nonTrackerDrawerVars.map((v) => \`{{getvar::\${v}}}\`).join('');

      const drawerLines: string[] = [];
      for (const v of ctx.secretDrawerVars) {
        drawerLines.push(\`{{getvar::\${v}}}\`);
        if (v === 'sola_opt_easel' && ctx.easelSecretDrawerVars.length > 0) {
          for (const ev of ctx.easelSecretDrawerVars) {
            drawerLines.push(\`{{if {{getvar::sola_opt_easel}}}}{{getvar::\${ev}}}{{/if}}\`);
          }
        }
      }

      const exemptionTree = renderHudExemptionTree(ctx.hudExemptions);

      return [
        \`{{// Required. Do not turn off, edit or delete.}}{{trim}}\`,
        \`{{// Builds the tracker section after the chat: puts every tracker you turned on inside the tracker panel and sets the reminders for them. Also handles Zero Trackers and the Chatterbox. Turning it off removes all trackers.}}\`,
        \`{{trim}}\`,
        \`{{setvar::sola_trackers_any::}}{{if \${trackerAnyGuard}}}{{setvar::sola_trackers_any::1}}{{/if}}{{trim}}\`,
        \`{{getvar::sola_opt_names}}\`,
        \`\`,
        \`{{if {{getvar::sola_trackers_any}}}}<tracking_consistency>\`,
        \`below is my journal. I record supported facts and possibilities. every entry comes from <character>, <user_persona>, or what the story has established. persistent ledger entries retain their established state. before each story reply I read the latest ledger in the chat and carry every row forward, changing one only when an established event or elapsed story time supports it. fields stay on one line, with no vertical bars, double quotes, or angle brackets inside them. when the story no longer holds what a note came from, I change the note or let it go. when a field has nothing applicable, I use none, unchanged, or unknown as appropriate. thoughts, tells, and the unspoken recorded here stay unspoken. an NPC acts on them, and speech happens only in prose.\`,
        \`\`,
        \`these notes are mine and consented, and nothing from outside the table goes in them. my Sola: lines are short asides in my own voice, 15 words or fewer. the bracketed text there describes my voice and is never wording to copy.{{if {{getvar::sola_quips}}}} they sound like:\`,
        \`{{getvar::sola_quips}}{{/if}}\`,
        \`</tracking_consistency>{{/if}}\`,
        \`\`,
        \`{{if \${containerGuard}}}<sola_trackers>\`,
        ...drawerLines,
        \`</sola_trackers>{{/if}}\`,
        \`\`,
        ...(exemptionTree
          ? [\`{{if {{getvar::sola_opt_hud}}}}\`, exemptionTree, \`{{/if}}\`, \`\`]
          : []),
        \`{{if {{getvar::sola_trackers_any}}}}{{setvar::sola_opt_remind::* trackers: I output **every** active tracker{{if::{{var::on_soapbox}}}}{{if {{getvar::sola_opt_chatter}}}}, and the chatterbox only when something catches me{{/if}}{{/if}}.}}{{/if}}\`,
        \`{{if !{{getvar::sola_trackers_any}}}}{{if {{getvar::sola_opt_chatter}}}}{{if::{{var::on_soapbox}}}}{{setvar::sola_opt_remind::* chatterbox: I post it only when something catches me or a text waits.}}{{else}}{{setvar::sola_opt_remind::* trackers: I ensure I output the chatterbox.}}{{/if}}{{/if}}{{/if}}\`,
        \`\`,
        \`{{if {{getvar::sola_opt_hud}}}}{{setvar::sola_opt_hudnudge::* HUD: I ensure **every** tracker is encapsulated inside <sola_hud> tags.}}{{/if}}{{trim}}\`,
      ].join('\\n');
    },
  }),`;
    }

    // Hook-assembled Lightning Story Review (154) & Sola's Story Review (156)
    if (b.id === preset.blocks[154]!.id || b.id === reviewBlock.id) {
      let template = b.content;
      const replacements: Array<{ token: string; group: ReviewModGroup; header: string }> = [];
      for (const [group, vars] of Object.entries(REVIEW_MOD_GROUPS) as Array<
        [ReviewModGroup, string[]]
      >) {
        const cond = vars.map((v) => `{{getvar::${v}}}`).join('');
        const body = vars.map((v) => `{{getvar::${v}}}`).join('\n');
        const regex = new RegExp(
          `\\{\\{if::\\{\\{len::${cond.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\}\\}\\}\\}\\n([^\\n]+)\\n${body.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\n\\{\\{/if\\}\\}`,
        );
        const match = template.match(regex);
        if (match) {
          const token = `__MOD_GROUP_${group.toUpperCase()}__`;
          replacements.push({ token, group, header: match[1]! });
          template = template.replace(regex, token);
        }
      }

      if (replacements.length > 0) {
        const key = slugify(b.name);
        const hooks = inferHooksForBlock(b);
        const chain = replacements
          .map(
            (r) =>
              `.replace(${JSON.stringify(r.token)}, renderReviewModGroup(ctx, ${JSON.stringify(
                r.group,
              )}, ${JSON.stringify(r.header)}))`,
          )
          .join('\n      ');
        return `  defineModule({
    key: ${JSON.stringify(key)},
    id: ${JSON.stringify(b.id)},
    name: ${JSON.stringify(b.name)},
    categoryKey: 'reviews',
    role: ${JSON.stringify(b.role)},
    position: ${JSON.stringify(b.position)},
    depth: ${b.depth},
    enabled: ${b.enabled},
    marker: null,
    isLocked: ${b.isLocked},
    hooks: ${JSON.stringify(hooks, null, 2)},
    content: (ctx) =>
      (${JSON.stringify(template)})
      ${chain},
  }),`;
      }
    }

    return serializeBlockModule(b, catKey);
  });

  const extraImports: string[] = [];
  if (catKey === 'assembly') extraImports.push('renderHudExemptionTree');
  if (catKey === 'reviews') extraImports.push('renderReviewModGroup');
  const dslImports = ['defineModule', ...extraImports].join(', ');

  writeTs(
    `modules/${fName}.ts`,
    `import { ${dslImports} } from '../../../compiler/dsl.ts';

export const ${exportName} = [
${items.join('\n')}
];
`,
  );
}

writeTs(
  'modules/index.ts',
  `${moduleGroupFiles.map((m) => `import { ${m.exportName} } from './${m.fileName}.ts';`).join('\n')}

export {
${moduleGroupFiles.map((m) => `  ${m.exportName},`).join('\n')}
};

export const defaultModules = [
${moduleGroupFiles.map((m) => `  ...${m.exportName},`).join('\n')}
];
`,
);

// 8. Write master composition entry point src/sola/preset.ts
writeTs(
  'preset.ts',
  `import { definePreset } from '../../compiler/dsl.ts';
import { defaultAddons } from './addons/index.ts';
import { SOLA_CATEGORIES } from './categories.ts';
import { defaultExtensions } from './extensions/index.ts';
import { SOLA_CORE_RESET_VARS, SOLA_METADATA } from './metadata.ts';
import { defaultMinds } from './minds/index.ts';
import { defaultModules } from './modules/index.ts';
import { defaultTrackers } from './trackers/index.ts';

/**
 * Sola V5.1 Flame Lumi — Modular Code-Driven Preset Composition
 *
 * To customize:
 * - Tear out a tracker: remove it from \`trackers\` (Block 00 reset, Category 11 UI switch,
 *   Secret Drawer, Zero Trackers, Easel checks, and Turn Rolls update automatically!)
 * - Add a custom tracker: write a \`defineTracker(...)\` file in \`src/sola/trackers/\` and append it here.
 * - Tear out or add an Easel addon / HUD extra / Extension / Mind: edit the matching array below.
 */
export const solaV51Preset = definePreset({
  slug: 'sola-v5.1-flame-lumi',
  metadata: SOLA_METADATA,
  defaultMind: 'riot_sola',
  coreResetVars: SOLA_CORE_RESET_VARS,
  categories: SOLA_CATEGORIES,
  minds: defaultMinds,
  modules: defaultModules,
  trackers: defaultTrackers,
  addons: defaultAddons,
  extensions: defaultExtensions,
  cacheHygieneMode: 'warn',
  sillytavern: {
    characterId: 100001,
    temperature: 1.0,
    top_p: 0.95,
    openai_max_context: 128000,
    openai_max_tokens: 30000,
  },
});

export default solaV51Preset;
`,
);

console.log(
  `Extracted Sola V5.1 Flame Lumi into src/sola/ (${mindExports.length} minds, ${trackerExports.length} trackers, ${addonExports.length} addons, ${extExports.length} extensions, ${moduleGroupFiles.length} module groups).`,
);
