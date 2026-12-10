/**
 * Extracts reference/sola-v5.1-flame-lumi.json into clean, readable, colocated
 * TypeScript plugins under src/sola/ built purely on the compiler's single
 * `definePlugin` + `createSlot` primitive, with:
 * - Zero hardcoded UUIDs in plugin files (optional legacy-ids.json map for 1:1 upgrade parity)
 * - Readable multi-line template literals (no escaped \n JSON blobs)
 * - Colocated category + UI variables + blocks (no separate categories.ts)
 */
import fs from 'node:fs';
import path from 'node:path';
import type {
  LumiverseRawBlock,
  LumiverseV1Preset,
  LumiverseVariableDef,
} from '../compiler/types.ts';
import type { BlueprintSection, ReviewModGroup, SolaHooks } from '../src/sola/dsl.ts';

const ROOT = path.resolve(import.meta.dirname, '..');
const REF_PATH = path.join(ROOT, 'reference', 'sola-v5.1-flame-lumi.json');
const OUT_DIR = path.join(ROOT, 'src', 'sola');

const preset = JSON.parse(fs.readFileSync(REF_PATH, 'utf8')) as LumiverseV1Preset;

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

type CategoryKey = (typeof CATEGORY_KEYS_ORDERED)[number];

const categoryBlocks = preset.blocks.filter((b) => b.marker === 'category');
const catIdToKey = new Map<string, CategoryKey>();
const catKeyToBlock = new Map<CategoryKey, LumiverseRawBlock>();
categoryBlocks.forEach((b, idx) => {
  const key = CATEGORY_KEYS_ORDERED[idx]!;
  catIdToKey.set(b.id, key);
  catKeyToBlock.set(key, b);
});

// Clean old generated files (preserving src/sola/dsl.ts!)
for (const sub of ['minds', 'trackers', 'addons', 'extensions', 'modules', 'sections']) {
  fs.rmSync(path.join(OUT_DIR, sub), { recursive: true, force: true });
}
for (const oldFile of ['categories.ts', 'metadata.ts', 'preset.ts', 'legacy-ids.json']) {
  fs.rmSync(path.join(OUT_DIR, oldFile), { force: true });
}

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
function writeOut(relPath: string, content: string): void {
  const full = path.join(OUT_DIR, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, 'utf8');
}
function extractSetVars(content: string): string[] {
  return [...new Set([...content.matchAll(/\{\{setvar::([^:}]+)/g)].map((m) => m[1]!.trim()))];
}

/**
 * Formats a multi-line string as a clean, readable raw JS template literal
 * (`String.raw` / backtick literal with real newlines instead of `\n` escapes).
 */
function formatTemplateLiteral(text: string): string {
  // Escape backslashes, backticks, and `${` so template literal reproduces exact bytes
  const escaped = text
    .replace(/\\/g, '\\\\')
    .replace(/`/g, '\\`')
    .replace(/\$\{/g, '\\${');
  return '`' + escaped + '`';
}

// Legacy UUID lookup table (keeps plugin files completely UUID-free!)
const legacyIds: Record<string, string> = {};

function stripVarIds(
  ownerKey: string,
  vars?: LumiverseVariableDef[],
): Array<Record<string, unknown>> {
  if (!vars) return [];
  return vars.map((v) => {
    legacyIds[`var:${ownerKey}:${v.name}`] = v.id;
    const clean: Record<string, unknown> = {
      name: v.name,
      label: v.label,
      type: v.type,
      defaultValue: v.defaultValue,
    };
    if (v.description !== undefined) clean.description = v.description;
    if (v.rows !== undefined) clean.rows = v.rows;
    if (v.placeholder !== undefined) clean.placeholder = v.placeholder;
    if (v.options !== undefined) {
      clean.options = v.options.map((o) => {
        legacyIds[`opt:${v.name}:${o.value}`] = o.id;
        return { label: o.label, value: o.value };
      });
    }
    return clean;
  });
}

// Record category UUIDs
for (const key of CATEGORY_KEYS_ORDERED) {
  legacyIds[`cat:${key}`] = catKeyToBlock.get(key)!.id;
}

const zeroTrackersSet = new Set(extractSetVars(preset.blocks[135]!.content));
const zeroHtmlSet = new Set(extractSetVars(preset.blocks[82]!.content));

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
  world: ['mod_balancer', 'mod_weave', 'mod_names', 'mod_species', 'mod_fandom', 'mod_combat', 'mod_council'],
  intimacy: ['mod_intension', 'mod_yearning', 'mod_courtship', 'mod_sensual', 'mod_consent', 'mod_aftercare', 'mod_repair'],
  explicit: ['mod_talk', 'mod_species_intimacy', 'mod_power', 'mod_bdsm', 'mod_dubcon'],
  craft: ['mod_length', 'mod_pacing', 'mod_notags', 'mod_occam', 'mod_register'],
  voice: ['mod_voice', 'mod_vocal', 'mod_emoeng', 'mod_therapy', 'mod_idiolect', 'mod_livetalk', 'mod_pov'],
  presentation_hud: ['mod_color', 'mod_gradient', 'mod_tone', 'mod_kinetic', 'mod_micro', 'mod_scene_header', 'mod_monitor', 'mod_hud', 'mod_margin', 'mod_choices'],
  immhtml: ['mod_immhtml'],
};

const EASEL_CHECKS_ORDER = [
  'check_relations', 'check_conflict', 'check_antiorb',
  'check_easel_consequence', 'check_easel_novelty', 'check_easel_catalyst', 'check_easel_gloss',
  'check_tone', 'check_antislop', 'check_banned', 'check_occam', 'check_register', 'check_notags',
  'check_rhythm', 'check_idiolect', 'check_dynworld', 'check_weave', 'check_species', 'check_fandom',
  'check_intension', 'check_yearning', 'check_sensual', 'check_consent', 'check_dubcon',
  'check_power', 'check_bdsm', 'check_species_intimacy', 'check_intimacy_explicit',
  'check_intimacy_eroge', 'check_intimacy_doujin', 'check_intimacy_talk', 'check_onomato',
  'check_aftercare', 'check_repair', 'check_courtship',
  'check_header', 'check_monitor', 'check_bodies', 'check_margin',
];

const DRAWER_ORDER = [
  'sola_opt_hud', 'sola_opt_board', 'sola_opt_roster', 'sola_opt_tempo', 'sola_opt_director',
  'sola_opt_date', 'sola_opt_bond', 'sola_opt_fengine', 'sola_opt_thought', 'sola_opt_heart',
  'sola_opt_matrix', 'sola_opt_bodies', 'sola_opt_ward', 'sola_opt_invent', 'sola_opt_arrow',
  'sola_opt_cast', 'sola_opt_chatter', 'sola_opt_margin', 'sola_opt_easel', 'sola_opt_choices',
];

const TRACKER_COUNT_SET = new Set([
  'sola_opt_hud', 'sola_opt_board', 'sola_opt_roster', 'sola_opt_tempo', 'sola_opt_director',
  'sola_opt_date', 'sola_opt_bond', 'sola_opt_fengine', 'sola_opt_thought', 'sola_opt_heart',
  'sola_opt_matrix', 'sola_opt_bodies', 'sola_opt_ward', 'sola_opt_invent', 'sola_opt_arrow',
  'sola_opt_cast', 'sola_opt_easel',
]);

function inferHooks(block: LumiverseRawBlock): SolaHooks {
  const setVars = extractSetVars(block.content || '');
  const hooks: SolaHooks = {};

  const bp: NonNullable<SolaHooks['blueprint']> = [];
  for (const [section, vars] of Object.entries(BLUEPRINT_MAP) as Array<[BlueprintSection, string[]]>) {
    for (const v of setVars) {
      const idx = vars.indexOf(v);
      if (idx !== -1) bp.push({ section, varName: v, order: idx * 10 });
    }
  }
  if (bp.length > 0) hooks.blueprint = bp;

  const mods: NonNullable<SolaHooks['reviewMods']> = [];
  for (const [group, vars] of Object.entries(REVIEW_MOD_GROUPS) as Array<[ReviewModGroup, string[]]>) {
    for (const v of setVars) {
      const idx = vars.indexOf(v);
      if (idx !== -1) mods.push({ group, varName: v, order: idx * 10 });
    }
  }
  if (mods.length > 0) hooks.reviewMods = mods;

  const checks: NonNullable<SolaHooks['easelChecks']> = [];
  for (const v of setVars) {
    const idx = EASEL_CHECKS_ORDER.indexOf(v);
    if (idx !== -1) checks.push({ varName: v, order: idx * 10 });
  }
  if (checks.length > 0) hooks.easelChecks = checks;

  for (const v of setVars) {
    const idx = DRAWER_ORDER.indexOf(v);
    if (idx !== -1) {
      hooks.secretDrawer = { varName: v, countsAsTracker: TRACKER_COUNT_SET.has(v), order: idx * 10 };
    }
  }

  const zt = setVars.filter((v) => zeroTrackersSet.has(v));
  if (zt.length > 0) hooks.zeroTrackersVars = zt;
  const zh = setVars.filter((v) => zeroHtmlSet.has(v));
  if (zh.length > 0) hooks.zeroHtmlVars = zh;

  if (setVars.includes('sola_opt_chatter')) {
    hooks.hudExempt = { varName: 'sola_opt_chatter', phrase: 'Chatterbox', plural: false };
  } else if (setVars.includes('sola_opt_margin')) {
    hooks.hudExempt = { varName: 'sola_opt_margin', phrase: 'the footnote', plural: false };
  } else if (setVars.includes('sola_opt_choices')) {
    hooks.hudExempt = { varName: 'sola_opt_choices', phrase: 'the choices', plural: true };
  }

  return hooks;
}

const trackerCatVars = new Map((catKeyToBlock.get('trackers')!.variables ?? []).map((v) => [v.name, v]));
const hudEaselCatVars = new Map((catKeyToBlock.get('hud_easel')!.variables ?? []).map((v) => [v.name, v]));
const extCatVars = new Map((catKeyToBlock.get('extensions')!.variables ?? []).map((v) => [v.name, v]));
const claimedCatVars = new Set<string>();

// 1. Metadata + reset var ordering hint
const { blocks: _b, promptVariables: _pv, schemaVersion: _sv, ...metaRest } = preset;
void _b;
void _pv;
void _sv;
const block00ResetOrder = [
  ...new Set([...preset.blocks[0]!.content.matchAll(/\{\{setvar::([^:}]+)::/g)].map((m) => m[1]!)),
];
writeOut(
  'metadata.ts',
  `import type { PresetMetadata } from '../../compiler/engine.ts';

export const SOLA_METADATA: PresetMetadata = ${JSON.stringify(metaRest, null, 2)};

export const SOLA_RESET_VAR_ORDER: readonly string[] = ${JSON.stringify(block00ResetOrder, null, 2)};
`,
);

// 2. Minds (1..9) -> src/sola/minds/*.ts (UUID-free, readable backtick templates!)
const pickMindVar = catKeyToBlock.get('mind')!.variables!.find((v) => v.name === 'pick_mind')!;
legacyIds['var:mind:pick_mind'] = pickMindVar.id;
const mindExports: Array<{ exportName: string; fileName: string }> = [];

preset.blocks.slice(1, 10).forEach((b, idx) => {
  const opt = pickMindVar.options![idx]!;
  const slug = opt.value;
  legacyIds[`block:mind:mind_${slug}`] = b.id;
  legacyIds[`opt:pick_mind:${opt.value}`] = opt.id;

  const exportName = camelCase(slug);
  const fName = fileSlug(slug);
  mindExports.push({ exportName, fileName: fName });

  writeOut(
    `minds/${fName}.ts`,
    `import { solaMind } from '../dsl.ts';

export const ${exportName} = solaMind({
  key: ${JSON.stringify(slug)},
  name: ${JSON.stringify(b.name)},
  label: ${JSON.stringify(opt.label)},
  content: ${formatTemplateLiteral(b.content)},
});
`,
  );
});

writeOut(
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

// 3. Trackers (110..124) -> src/sola/trackers/*.ts (UUID-free, readable templates!)
const trackerExports: Array<{ exportName: string; fileName: string }> = [];

for (const b of preset.blocks.slice(110, 125)) {
  const switchName = [...b.content.matchAll(/\{\{var::([^}]+)\}\}/g)][0]![1]!;
  const sw = trackerCatVars.get(switchName)!;
  claimedCatVars.add(switchName);

  const key = slugify(b.name);
  legacyIds[`block:trackers:${key}`] = b.id;
  legacyIds[`var:trackers:${sw.name}`] = sw.id;

  const sets = extractSetVars(b.content);
  const optVar = sets.find((s) => s.startsWith('sola_opt_'))!;
  const checkVar = sets.find((s) => s.startsWith('check_'));
  const modVar = sets.find((s) => s.startsWith('mod_'));

  const exportName = `${camelCase(key)}Tracker`;
  const fName = fileSlug(key);
  trackerExports.push({ exportName, fileName: fName });

  const lines: string[] = [
    `import { solaTracker } from '../dsl.ts';`,
    ``,
    `export const ${exportName} = solaTracker({`,
    `  key: ${JSON.stringify(key)},`,
    `  name: ${JSON.stringify(b.name)},`,
    `  switchName: ${JSON.stringify(sw.name)},`,
    `  switchLabel: ${JSON.stringify(sw.label)},`,
  ];
  if (sw.description) lines.push(`  description: ${JSON.stringify(sw.description)},`);
  if (sw.defaultValue) lines.push(`  defaultEnabled: true,`);
  lines.push(`  optVar: ${JSON.stringify(optVar)},`);
  if (modVar) lines.push(`  modVar: ${JSON.stringify(modVar)},`);
  if (checkVar) {
    lines.push(`  checkVar: ${JSON.stringify(checkVar)},`);
    lines.push(`  easelCheckOrder: ${EASEL_CHECKS_ORDER.indexOf(checkVar) * 10},`);
  }
  if (b.role !== 'system') lines.push(`  role: ${JSON.stringify(b.role)},`);
  lines.push(`  drawerOrder: ${DRAWER_ORDER.indexOf(optVar) * 10},`);
  if (optVar === 'sola_opt_arrow') {
    lines.push(
      `  turnRoll: {`,
      `    guard: '{{getvar::sola_opt_arrow}}',`,
      `    label: 'Wind Roll for this turn',`,
      `    dice: '1d20',`,
      `  },`,
    );
  }
  lines.push(`  content: ${formatTemplateLiteral(b.content)},`);
  lines.push(`});`, ``);

  writeOut(`trackers/${fName}.ts`, lines.join('\n'));
}

writeOut(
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

// 4. Addons (126..134) -> src/sola/addons/*.ts (UUID-free, readable templates!)
const easelBlock = preset.blocks[132]!;
const addonExports: Array<{ exportName: string; fileName: string }> = [];

for (const b of preset.blocks.slice(126, 135)) {
  const key = slugify(b.name);
  legacyIds[`block:hud_easel:${key}`] = b.id;

  const exportName = `${camelCase(key)}Addon`;
  const fName = fileSlug(key);
  addonExports.push({ exportName, fileName: fName });

  const varReads = [...new Set([...b.content.matchAll(/\{\{var::([^}]+)\}\}/g)].map((m) => m[1]!))];
  const ownedSwitches = varReads
    .map((vn) => hudEaselCatVars.get(vn))
    .filter((v): v is LumiverseVariableDef => Boolean(v));
  for (const sw of ownedSwitches) claimedCatVars.add(sw.name);

  if (b.name.includes('[EASEL]')) {
    const sw = ownedSwitches[0]!;
    legacyIds[`var:hud_easel:${sw.name}`] = sw.id;
    const sets = extractSetVars(b.content);
    const checkVar = sets.find((s) => s.startsWith('check_'));
    const easelSectionVar = sets.find((s) => s.startsWith('sola_easel_') && s !== 'sola_easel_catalyst');
    const easelSecretDrawerVar = sets.find((s) => s === 'sola_easel_catalyst');
    const easelFieldVar = sets.find((s) => s.endsWith('_field'));

    const lines: string[] = [
      `import { solaEaselAddon } from '../dsl.ts';`,
      ``,
      `export const ${exportName} = solaEaselAddon({`,
      `  key: ${JSON.stringify(key)},`,
      `  name: ${JSON.stringify(b.name)},`,
      `  switchName: ${JSON.stringify(sw.name)},`,
      `  switchLabel: ${JSON.stringify(sw.label)},`,
    ];
    if (sw.description) lines.push(`  description: ${JSON.stringify(sw.description)},`);
    if (sw.defaultValue) lines.push(`  defaultEnabled: true,`);
    if (checkVar) {
      lines.push(`  checkVar: ${JSON.stringify(checkVar)},`);
      lines.push(`  easelCheckOrder: ${EASEL_CHECKS_ORDER.indexOf(checkVar) * 10},`);
    }
    if (easelSectionVar) lines.push(`  easelSectionVar: ${JSON.stringify(easelSectionVar)},`);
    if (easelFieldVar) lines.push(`  easelFieldVar: ${JSON.stringify(easelFieldVar)},`);
    if (easelSecretDrawerVar) lines.push(`  easelSecretDrawerVar: ${JSON.stringify(easelSecretDrawerVar)},`);
    if (sw.name === 'on_story_catalyst_easel') {
      lines.push(
        `  turnRoll: {`,
        `    guard: '{{getvar::sola_opt_easel}}',`,
        `    nestedGuard: '{{var::on_story_catalyst_easel}}',`,
        `    label: 'Catalyst d20 for this turn',`,
        `    dice: '1d20',`,
        `  },`,
      );
    }
    lines.push(`  content: ${formatTemplateLiteral(b.content)},`);
    lines.push(`});`, ``);
    writeOut(`addons/${fName}.ts`, lines.join('\n'));
    continue;
  }

  const cleanVars = stripVarIds('hud_easel', ownedSwitches);

  if (b.id === easelBlock.id) {
    const sectionAnchor =
      '{{getvar::sola_easel_consequence}}\n{{getvar::sola_easel_novelty}}\n{{getvar::sola_easel_gloss}}';
    const checksAnchor = EASEL_CHECKS_ORDER.map((c) => `{{getvar::${c}}}`).join('\n');
    const fieldsAnchor =
      '{{getvar::easel_novelty_field}}\n{{getvar::easel_catalyst_field}}\n{{getvar::easel_gloss_field}}';

    const template = b.content
      .replace(sectionAnchor, '__EASEL_SECTIONS__')
      .replace(checksAnchor, '__EASEL_CHECKS__')
      .replace(fieldsAnchor, '__EASEL_FIELDS__');

    writeOut(
      `addons/${fName}.ts`,
      `import { dedupe, solaAddon, solaSlots } from '../dsl.ts';

const EASEL_TEMPLATE = ${formatTemplateLiteral(template)};

export const ${exportName} = solaAddon({
  key: ${JSON.stringify(key)},
  name: ${JSON.stringify(b.name)},
  categoryVariables: ${JSON.stringify(cleanVars, null, 2)},
  hooks: ${JSON.stringify(inferHooks(b), null, 2)},
  content: (rt) =>
    EASEL_TEMPLATE.replace(
      '__EASEL_SECTIONS__',
      dedupe(rt.read(solaSlots.easelSections)).map((v) => \`{{getvar::\${v}}}\`).join('\\n'),
    )
      .replace(
        '__EASEL_CHECKS__',
        dedupe(rt.read(solaSlots.easelChecks)).map((v) => \`{{getvar::\${v}}}\`).join('\\n'),
      )
      .replace(
        '__EASEL_FIELDS__',
        dedupe(rt.read(solaSlots.easelFields)).map((v) => \`{{getvar::\${v}}}\`).join('\\n'),
      ),
});
`,
    );
    continue;
  }

  writeOut(
    `addons/${fName}.ts`,
    `import { solaAddon } from '../dsl.ts';

export const ${exportName} = solaAddon({
  key: ${JSON.stringify(key)},
  name: ${JSON.stringify(b.name)},
  categoryVariables: ${JSON.stringify(cleanVars, null, 2)},
  hooks: ${JSON.stringify(inferHooks(b), null, 2)},
  content: ${formatTemplateLiteral(b.content)},
});
`,
  );
}

writeOut(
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

// 5. Extensions (159..163) -> src/sola/extensions/*.ts (UUID-free, readable!)
const extExports: Array<{ exportName: string; fileName: string }> = [];

for (const b of preset.blocks.slice(159, 164)) {
  const key = slugify(b.name);
  legacyIds[`block:extensions:${key}`] = b.id;

  const exportName = `${camelCase(key)}Extension`;
  const fName = fileSlug(key);
  extExports.push({ exportName, fileName: fName });

  const varReads = [...new Set([...b.content.matchAll(/\{\{var::([^}]+)\}\}/g)].map((m) => m[1]!))];
  const ownedExtVars = varReads
    .map((vn) => extCatVars.get(vn))
    .filter((v): v is LumiverseVariableDef => Boolean(v));
  for (const v of ownedExtVars) claimedCatVars.add(v.name);
  const cleanVars = stripVarIds('extensions', ownedExtVars);

  if (b.id === '74024640-52ca-4510-b71e-4bb86661f70d') {
    writeOut(
      `extensions/${fName}.ts`,
      `import { renderTurnRolls, solaExtension, solaSlots } from '../dsl.ts';

export const ${exportName} = solaExtension({
  key: ${JSON.stringify(key)},
  name: ${JSON.stringify(b.name)},
  content: (rt) => renderTurnRolls(rt.read(solaSlots.turnRolls)),
});
`,
    );
    continue;
  }

  writeOut(
    `extensions/${fName}.ts`,
    `import { solaExtension } from '../dsl.ts';

export const ${exportName} = solaExtension({
  key: ${JSON.stringify(key)},
  name: ${JSON.stringify(b.name)},
  ${b.role !== 'system' ? `role: ${JSON.stringify(b.role)},` : ''}
  ${cleanVars.length > 0 ? `categoryVariables: ${JSON.stringify(cleanVars, null, 2)},` : ''}
  content: ${formatTemplateLiteral(b.content)},
});
`,
  );
}

writeOut(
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

// 6. Colocated Section Plugins (src/sola/sections/*.ts) — category + variables + blocks in ONE file!
const SPECIAL_INDICES = new Set([
  0,
  ...Array.from({ length: 9 }, (_, i) => i + 1),
  ...Array.from({ length: 15 }, (_, i) => i + 110),
  ...Array.from({ length: 9 }, (_, i) => i + 126),
  ...Array.from({ length: 5 }, (_, i) => i + 159),
]);

const blocksByCat = new Map<CategoryKey, LumiverseRawBlock[]>();
for (const key of CATEGORY_KEYS_ORDERED) blocksByCat.set(key, []);
preset.blocks.forEach((b, idx) => {
  if (b.marker === 'category' || SPECIAL_INDICES.has(idx)) return;
  const catKey = b.group ? (catIdToKey.get(b.group) ?? 'assembly') : 'assembly';
  blocksByCat.get(catKey)!.push(b);
});

const sectionExports: Array<{ catKey: CategoryKey; fnName: string; fileName: string; takesChildren: boolean }> = [];

function emitBlockCode(b: LumiverseRawBlock, catKey: CategoryKey): string {
  const key = slugify(b.name) || slugify(b.id);
  legacyIds[`block:${catKey}:${key}`] = b.id;

  // Special hook-assembled blocks
  if (b.id === preset.blocks[82]!.id) {
    return `    g.block({
      key: ${JSON.stringify(key)},
      name: ${JSON.stringify(b.name)},
      content: (rt) => {
        const wipes = dedupe(rt.read(solaSlots.zeroHtml)).map((v) => \`{{setvar::\${v}::}}\`).join('');
        return \`{{if::{{var::on_zero_html}}}}{{// Turns all visual styling off: no colors, headers, cards or hover effects, just plain text. Also removes the review checks for those features. Keep this block at the end of 07; it has to come after everything it switches off.}}\\n\${wipes}{{trim}}{{/if}}\`;
      },
    });`;
  }

  if (b.id === preset.blocks[135]!.id) {
    return `    g.block({
      key: ${JSON.stringify(key)},
      name: ${JSON.stringify(b.name)},
      content: (rt) => {
        const wipes = dedupe(rt.read(solaSlots.zeroTrackers)).map((v) => \`{{setvar::\${v}::}}\`).join('');
        return \`{{if::{{var::on_zero_trackers}}}}{{// Turns every tracker off: no panel, no cards, no Easel, no Board, no Chatterbox, no footnotes. Prose only. Keep this block where it is; it has to come after every tracker it switches off.}}\\n\${wipes}{{trim}}{{/if}}\`;
      },
    });`;
  }

  if (b.id === preset.blocks[139]!.id) {
    return `    g.block({
      key: ${JSON.stringify(key)},
      name: ${JSON.stringify(b.name)},
      isLocked: ${b.isLocked},
      content: (rt) => {
        const sec = (s: Parameters<typeof readBlueprintSection>[1]) =>
          readBlueprintSection(rt, s).map((v) => \`{{getvar::\${v}}}\`).join('\\n');
        const presTop = readBlueprintSection(rt, 'presentation_top');
        const presBot = readBlueprintSection(rt, 'presentation_bottom');
        const presGuard = [...presTop, ...presBot].map((v) => \`{{getvar::\${v}}}\`).join('');
        const modelVars = readBlueprintSection(rt, 'model');
        const modelGuard = modelVars.map((v) => \`{{getvar::\${v}}}\`).join('');
        return [
          \`{{// Required. Puts every module you turned on into the prompt, in the right order. Do not turn off, edit or delete.}}{{trim}}\`,
          \`{{// 1. CORE FOUNDATIONS & AGENCY}}\`,
          sec('core_foundations'),
          \`</core>\`,
          sec('core_post'),
          \`\`,
          \`{{// 2. PROSE & VOICE}}\`,
          \`<sola_prose>\`,
          sec('prose'),
          \`</sola_prose>\`,
          \`\`,
          \`<sola_voice>\`,
          sec('voice'),
          \`</sola_voice>\`,
          \`\`,
          \`{{// 3. WORLD, ENVIRONMENT}}\`,
          \`<sola_world>\`,
          sec('world'),
          \`</sola_world>\`,
          \`\`,
          \`{{// 4. PHYSICAL ACTION, COMBAT & INTIMACY}}\`,
          \`<sola_intimacy>\`,
          sec('intimacy'),
          \`</sola_intimacy>\`,
          \`\`,
          \`{{// 5. VISUAL PRESENTATION, TYPOGRAPHY & DIEGETIC UI}}\`,
          \`{{if \${presGuard}}}<sola_presentation>\`,
          presTop.map((v) => \`{{getvar::\${v}}}\`).join('\\n'),
          \`\`,
          presBot.map((v) => \`{{getvar::\${v}}}\`).join('\\n'),
          \`</sola_presentation>{{/if}}\`,
          \`\`,
          \`{{// 6. MODEL PATCH}}\`,
          \`{{if \${modelGuard}}}<sola_model>\`,
          modelVars.map((v) => \`{{getvar::\${v}}}\`).join('\\n'),
          \`</sola_model>{{/if}}\`,
        ].join('\\n');
      },
    });`;
  }

  if (b.id === preset.blocks[146]!.id) {
    return `    ctx.registerResetVars('sola_trackers_any', 'sola_box', 'sola_opt_remind', 'sola_opt_hudnudge');
    g.block({
      key: ${JSON.stringify(key)},
      name: ${JSON.stringify(b.name)},
      position: 'in_history',
      isLocked: ${b.isLocked},
      content: (rt) => {
        const entries = rt.read(solaSlots.secretDrawer);
        const trackerVars = dedupe(entries.filter((e) => e.countsAsTracker).map((e) => e.varName));
        const allDrawerVars = dedupe(entries.map((e) => e.varName));
        const nonTrackerVars = allDrawerVars.filter((v) => !trackerVars.includes(v));
        const easelDrawerVars = dedupe(rt.read(solaSlots.easelDrawer));

        const trackerAnyGuard = trackerVars.map((v) => \`{{getvar::\${v}}}\`).join('');
        const containerGuard =
          \`{{getvar::sola_trackers_any}}\` + nonTrackerVars.map((v) => \`{{getvar::\${v}}}\`).join('');

        const drawerLines: string[] = [];
        for (const v of allDrawerVars) {
          drawerLines.push(\`{{getvar::\${v}}}\`);
          if (v === 'sola_opt_easel') {
            for (const ev of easelDrawerVars) {
              drawerLines.push(\`{{if {{getvar::sola_opt_easel}}}}{{getvar::\${ev}}}{{/if}}\`);
            }
          }
        }
        const exemptionTree = renderHudExemptionTree(rt.read(solaSlots.hudExempt));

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
          ...(exemptionTree ? [\`{{if {{getvar::sola_opt_hud}}}}\`, exemptionTree, \`{{/if}}\`, \`\`] : []),
          \`{{if {{getvar::sola_trackers_any}}}}{{setvar::sola_opt_remind::* trackers: I output **every** active tracker{{if::{{var::on_soapbox}}}}{{if {{getvar::sola_opt_chatter}}}}, and the chatterbox only when something catches me{{/if}}{{/if}}.}}{{/if}}\`,
          \`{{if !{{getvar::sola_trackers_any}}}}{{if {{getvar::sola_opt_chatter}}}}{{if::{{var::on_soapbox}}}}{{setvar::sola_opt_remind::* chatterbox: I post it only when something catches me or a text waits.}}{{else}}{{setvar::sola_opt_remind::* trackers: I ensure I output the chatterbox.}}{{/if}}{{/if}}{{/if}}\`,
          \`\`,
          \`{{if {{getvar::sola_opt_hud}}}}{{setvar::sola_opt_hudnudge::* HUD: I ensure **every** tracker is encapsulated inside <sola_hud> tags.}}{{/if}}{{trim}}\`,
        ].join('\\n');
      },
    });`;
  }

  if (b.id === preset.blocks[154]!.id || b.id === preset.blocks[156]!.id) {
    let template = b.content;
    const replacements: Array<{ token: string; group: ReviewModGroup; header: string }> = [];
    for (const [group, vars] of Object.entries(REVIEW_MOD_GROUPS) as Array<[ReviewModGroup, string[]]>) {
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
    const chain = replacements
      .map(
        (r) =>
          `.replace(${JSON.stringify(r.token)}, renderReviewModGroup(rt, ${JSON.stringify(
            r.group,
          )}, ${JSON.stringify(r.header)}))`,
      )
      .join('\n          ');
    return `    g.block({
      key: ${JSON.stringify(key)},
      name: ${JSON.stringify(b.name)},
      position: ${JSON.stringify(b.position)},
      isLocked: ${b.isLocked},
      content: (rt) =>
        (${formatTemplateLiteral(template)})
          ${chain},
    });`;
  }

  // Standard block + hooks
  const hooks = inferHooks(b);
  const blockVars = stripVarIds(key, b.variables);
  const hookLines: string[] = [];
  for (const bp of hooks.blueprint ?? []) {
    hookLines.push(`    ctx.emit(solaSlots.blueprint, ${JSON.stringify({ section: bp.section, varName: bp.varName })}, ${bp.order});`);
  }
  for (const mod of hooks.reviewMods ?? []) {
    hookLines.push(`    ctx.emit(solaSlots.reviewMods, ${JSON.stringify({ group: mod.group, varName: mod.varName })}, ${mod.order});`);
  }
  for (const chk of hooks.easelChecks ?? []) {
    hookLines.push(`    ctx.emit(solaSlots.easelChecks, ${JSON.stringify(chk.varName)}, ${chk.order});`);
  }
  if (hooks.secretDrawer) {
    hookLines.push(
      `    ctx.emit(solaSlots.secretDrawer, ${JSON.stringify({ varName: hooks.secretDrawer.varName, countsAsTracker: hooks.secretDrawer.countsAsTracker })}, ${hooks.secretDrawer.order});`,
    );
  }
  for (const v of hooks.zeroTrackersVars ?? []) {
    hookLines.push(`    ctx.emit(solaSlots.zeroTrackers, ${JSON.stringify(v)});`);
  }
  for (const v of hooks.zeroHtmlVars ?? []) {
    hookLines.push(`    ctx.emit(solaSlots.zeroHtml, ${JSON.stringify(v)});`);
  }
  if (hooks.hudExempt) {
    hookLines.push(`    ctx.emit(solaSlots.hudExempt, ${JSON.stringify(hooks.hudExempt)});`);
  }

  const props: string[] = [
    `      key: ${JSON.stringify(key)},`,
    `      name: ${JSON.stringify(b.name)},`,
  ];
  if (b.role !== 'system') props.push(`      role: ${JSON.stringify(b.role)},`);
  if (b.position !== 'pre_history') props.push(`      position: ${JSON.stringify(b.position)},`);
  if (b.depth !== 0) props.push(`      depth: ${b.depth},`);
  if (!b.enabled) props.push(`      enabled: false,`);
  if (b.marker !== null) props.push(`      marker: ${JSON.stringify(b.marker)},`);
  if (b.isLocked) props.push(`      isLocked: true,`);
  if (blockVars.length > 0) props.push(`      variables: ${JSON.stringify(blockVars, null, 2).replace(/\n/g, '\n      ')},`);
  if (b.placementBinding) props.push(`      placementBinding: ${JSON.stringify(b.placementBinding)},`);
  if (b.stashId) props.push(`      stashId: ${JSON.stringify(b.stashId)},`);
  props.push(`      content: ${formatTemplateLiteral(b.content)},`);

  return [...hookLines, `    g.block({`, ...props, `    });`].join('\n');
}

for (const catKey of CATEGORY_KEYS_ORDERED) {
  const catBlock = catKeyToBlock.get(catKey)!;
  const remainingVars = (catBlock.variables ?? []).filter((v) => !claimedCatVars.has(v.name));
  const cleanVars = stripVarIds(catKey, remainingVars);
  const varOrder = (catBlock.variables ?? []).map((v) => v.name);
  const children = blocksByCat.get(catKey)!;

  const fnName = `${camelCase(catKey)}Section`;
  const fName = fileSlug(catKey);

  // Dynamic container sections take child plugins cleanly: mindSection(minds, defaultMind), trackersSection(trackers), hudEaselSection(addons), extensionsSection(extensions)
  if (catKey === 'mind') {
    const mindSpineIdx = catBlock.content.indexOf('{{setvar::sola_mind::');
    const mindSpine = catBlock.content.slice(mindSpineIdx).trim();
    const otherMindVars = cleanVars.filter((v) => v.name !== 'pick_mind');

    writeOut(
      `sections/${fName}.ts`,
      `import { definePlugin, type Plugin } from '../../../compiler/engine.ts';
import { clearVars } from '../../../compiler/macros.ts';
import { solaSlots } from '../dsl.ts';

const SOLA_MIND_SPINE = ${formatTemplateLiteral(mindSpine)};

export function ${fnName}(minds: Plugin[], defaultMind = 'riot_sola'): Plugin {
  return definePlugin('section:mind', (ctx) => {
    ctx.registerResetVars('sola_mind');
    const g = ctx.group({
      key: 'mind',
      name: ${JSON.stringify(catBlock.name)},
      variableOrder: ${JSON.stringify(varOrder)},
      content: (rt) => [
        \`{{// Required. Runs first every turn and clears every module's settings, so a module you switch off never lingers from an earlier turn. Do not turn off, move or delete.}}{{trim}}\`,
        clearVars(rt.resetVars()),
        '',
        SOLA_MIND_SPINE,
      ].join('\\n'),
    });

    // Register child minds inside this group
    g.use(...minds);

    // Attach pick_mind (auto-populated from solaSlots.minds!) + other OOC switches
    const otherVars = ${JSON.stringify(otherMindVars, null, 2)};
    g.variable({
      name: 'pick_mind',
      label: ${JSON.stringify(pickMindVar.label)},
      type: 'select',
      defaultValue: defaultMind,
      description: ${JSON.stringify(pickMindVar.description)},
      options: (rt) => rt.read(solaSlots.minds),
    });
    for (const v of otherVars) g.variable(v as never);
  });
}
`,
    );
    sectionExports.push({ catKey, fnName, fileName: fName, takesChildren: true });
    continue;
  }

  const usesSolaSlots =
    catKey === 'assembly' ||
    catKey === 'beautification' ||
    catKey === 'hud_easel' ||
    catKey === 'reviews' ||
    children.some((b) => Object.keys(inferHooks(b)).length > 0);

  const dslImports: string[] = [];
  if (usesSolaSlots) dslImports.push('solaSlots');
  if (catKey === 'beautification' || catKey === 'hud_easel' || catKey === 'assembly') dslImports.push('dedupe');
  if (catKey === 'assembly') dslImports.push('readBlueprintSection', 'renderHudExemptionTree');
  if (catKey === 'reviews') dslImports.push('renderReviewModGroup');

  const isContainerWithArgs = catKey === 'trackers' || catKey === 'hud_easel' || catKey === 'extensions';
  const bodyLines = children.map((b) => emitBlockCode(b, catKey));

  const groupHeaderProps: string[] = [
    `      key: ${JSON.stringify(catKey)},`,
    `      name: ${JSON.stringify(catBlock.name)},`,
  ];
  if (catBlock.content) groupHeaderProps.push(`      content: ${formatTemplateLiteral(catBlock.content)},`);
  if (cleanVars.length > 0) groupHeaderProps.push(`      variables: ${JSON.stringify(cleanVars, null, 2).replace(/\n/g, '\n      ')},`);
  if (varOrder.length > 0) groupHeaderProps.push(`      variableOrder: ${JSON.stringify(varOrder)},`);

  let fnBody: string;
  if (catKey === 'trackers') {
    fnBody = `export function ${fnName}(trackers: Plugin[]): Plugin {
  return definePlugin('section:trackers', (ctx) => {
    const g = ctx.group({
${groupHeaderProps.join('\n')}
    });
${bodyLines.join('\n\n')}
    g.use(...trackers);
  });
}`;
  } else if (catKey === 'hud_easel') {
    fnBody = `export function ${fnName}(addons: Plugin[]): Plugin {
  return definePlugin('section:hud_easel', (ctx) => {
    const g = ctx.group({
${groupHeaderProps.join('\n')}
    });
    g.use(...addons);
${bodyLines.join('\n\n')}
  });
}`;
  } else if (catKey === 'extensions') {
    fnBody = `export function ${fnName}(extensions: Plugin[]): Plugin {
  return definePlugin('section:extensions', (ctx) => {
    const g = ctx.group({
${groupHeaderProps.join('\n')}
    });
    g.use(...extensions);
${bodyLines.join('\n\n')}
  });
}`;
  } else {
    fnBody = `export const ${fnName}: Plugin = definePlugin('section:${catKey}', (ctx) => {
  const g = ctx.group({
${groupHeaderProps.join('\n')}
  });
${bodyLines.join('\n\n')}
});`;
  }

  const imports: string[] = [
    `import { definePlugin, type Plugin } from '../../../compiler/engine.ts';`,
  ];
  if (dslImports.length > 0) {
    imports.push(`import { ${dslImports.join(', ')} } from '../dsl.ts';`);
  }

  writeOut(`sections/${fName}.ts`, `${imports.join('\n')}\n\n${fnBody}\n`);
  sectionExports.push({ catKey, fnName, fileName: fName, takesChildren: isContainerWithArgs });
}

// Write legacy-ids.json (optional drop-in upstream UUID map)
writeOut('legacy-ids.json', `${JSON.stringify(legacyIds, null, 2)}\n`);

// Write master src/sola/preset.ts
writeOut(
  'preset.ts',
  `import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { definePreset, type Plugin } from '../../compiler/engine.ts';
import { defaultAddons } from './addons/index.ts';
import { defaultExtensions } from './extensions/index.ts';
import { SOLA_METADATA, SOLA_RESET_VAR_ORDER } from './metadata.ts';
import { defaultMinds } from './minds/index.ts';
import { assemblySection } from './sections/assembly.ts';
import { authorsSection } from './sections/authors.ts';
import { beautificationSection } from './sections/beautification.ts';
import { coreSection } from './sections/core.ts';
import { explicitSection } from './sections/explicit.ts';
import { extensionsSection } from './sections/extensions.ts';
import { hateFunSection } from './sections/hate-fun.ts';
import { hudEaselSection } from './sections/hud-easel.ts';
import { intimacySection } from './sections/intimacy.ts';
import { jailbreaksSection } from './sections/jailbreaks.ts';
import { lengthSection } from './sections/length.ts';
import { mindSection } from './sections/mind.ts';
import { povSection } from './sections/pov.ts';
import { proseSection } from './sections/prose.ts';
import { reviewsSection } from './sections/reviews.ts';
import { trackersSection } from './sections/trackers.ts';
import { voiceSection } from './sections/voice.ts';
import { worldSection } from './sections/world.ts';
import { defaultTrackers } from './trackers/index.ts';

const LEGACY_IDS_PATH = path.join(path.dirname(fileURLToPath(import.meta.url)), 'legacy-ids.json');
const legacyIds = JSON.parse(fs.readFileSync(LEGACY_IDS_PATH, 'utf8')) as Record<string, string>;

export interface SolaCompositionOptions {
  minds?: Plugin[];
  defaultMind?: string;
  trackers?: Plugin[];
  addons?: Plugin[];
  extensions?: Plugin[];
  /** Pass false to use compiler-generated deterministic UUIDv5s instead of legacy upstream UUIDs */
  useLegacyIds?: boolean;
  cacheHygieneMode?: 'strict' | 'warn' | 'off';
  minify?: 'off' | 'safe' | 'aggressive';
}

/**
 * Composes Sola V5.1 Flame Lumi using the compiler's single \`Plugin\` primitive.
 * Override \`minds\`, \`trackers\`, \`addons\`, or \`extensions\` to add/remove features
 * cleanly — every hook point updates automatically.
 */
export function createSolaPreset(opts: SolaCompositionOptions = {}) {
  const minds = opts.minds ?? defaultMinds;
  const trackers = opts.trackers ?? defaultTrackers;
  const addons = opts.addons ?? defaultAddons;
  const extensions = opts.extensions ?? defaultExtensions;

  return definePreset({
    slug: 'sola-v5.1-flame-lumi',
    metadata: SOLA_METADATA,
    resetVarOrder: SOLA_RESET_VAR_ORDER,
    ...(opts.useLegacyIds === false ? {} : { legacyIds }),
    cacheHygieneMode: opts.cacheHygieneMode ?? 'warn',
    minify: opts.minify ?? 'off',
    sillytavern: {
      characterId: 100001,
      temperature: 1.0,
      top_p: 0.95,
      openai_max_context: 128000,
      openai_max_tokens: 30000,
    },
    plugins: [
      mindSection(minds, opts.defaultMind ?? 'riot_sola'),
      povSection,
      coreSection,
      proseSection,
      worldSection,
      voiceSection,
      authorsSection,
      beautificationSection,
      intimacySection,
      explicitSection,
      lengthSection,
      trackersSection(trackers),
      hudEaselSection(addons),
      assemblySection,
      jailbreaksSection,
      reviewsSection,
      extensionsSection(extensions),
      hateFunSection,
    ],
  });
}

export const solaV51Preset = createSolaPreset();
export default solaV51Preset;
`,
);

console.log(
  `Extracted readable, UUID-free Sola V5.1 plugins into src/sola/ (${mindExports.length} minds, ${trackerExports.length} trackers, ${addonExports.length} addons, ${extExports.length} extensions, ${sectionExports.length} colocated sections).`,
);
