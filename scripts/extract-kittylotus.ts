/**
 * Extracts reference/kittylotus-lumiverse-preset.json into clean, modular,
 * readable, UUID-free TypeScript plugins under src/kittylotus/ built purely
 * on the compiler's ONE universal primitive (`definePlugin` + `createSlot<T>`).
 *
 * Modular slot-wired domains extracted into standalone plugins:
 * - src/kittylotus/adapters/     -> 6 Model Adapter plugins (claude, gemini, glm, grok, kimi, deepseek)
 * - src/kittylotus/genres/       -> 9 Story Engine genre plugins
 * - src/kittylotus/subgenres/    -> 16 Story Facet subgenre plugins
 * - src/kittylotus/social/       -> 6 Social Surface plugins (discord, phone, instagram, twitter, tumblr, twitch)
 * - src/kittylotus/locales/      -> 3 NPC Name Lottery locale plugins (en, es, ja)
 * - src/kittylotus/regex-packs/  -> 16 folder-grouped Regex Pack plugins (220 scripts)
 * - src/kittylotus/sections/     -> 19 colocated category plugins + README + tail anchors
 * - src/kittylotus/legacy-ids.json -> optional upstream UUID map for 1:1 upgrade parity
 */
import fs from 'node:fs';
import path from 'node:path';
import type {
  LumiverseRawBlock,
  LumiverseRegexScript,
  LumiverseV1Preset,
  LumiverseVariableDef,
} from '../compiler/types.ts';

const ROOT = path.resolve(import.meta.dirname, '..');
const REF_PATH = path.join(ROOT, 'reference', 'kittylotus-lumiverse-preset.json');
const OUT_DIR = path.join(ROOT, 'src', 'kittylotus');

const preset = JSON.parse(fs.readFileSync(REF_PATH, 'utf8')) as LumiverseV1Preset;

const CATEGORY_KEYS_ORDERED = [
  'always_on',
  'gabrielle',
  'narrative_control',
  'output_shape',
  'style',
  'story_genre',
  'decor_regexes',
  'scene_regexes',
  'visuals_media',
  'character_behavior',
  'eros',
  'thanatos',
  'antagonist',
  'records_state',
  'dnd_mode',
  'extras',
  'context_lore',
  'cot_utilities',
  'rolls',
] as const;

type CategoryKey = (typeof CATEGORY_KEYS_ORDERED)[number];

const categoryBlocks = preset.blocks.filter((b) => b.marker === 'category');
if (categoryBlocks.length !== CATEGORY_KEYS_ORDERED.length) {
  throw new Error(
    `Expected ${CATEGORY_KEYS_ORDERED.length} categories, found ${categoryBlocks.length}`,
  );
}

const catIdToKey = new Map<string, CategoryKey>();
const catKeyToBlock = new Map<CategoryKey, LumiverseRawBlock>();
categoryBlocks.forEach((b, idx) => {
  const key = CATEGORY_KEYS_ORDERED[idx]!;
  catIdToKey.set(b.id, key);
  catKeyToBlock.set(key, b);
});

// Clean previously generated folders (preserving src/kittylotus/dsl.ts!)
for (const sub of [
  'adapters',
  'genres',
  'subgenres',
  'social',
  'locales',
  'regex-packs',
  'sections',
]) {
  fs.rmSync(path.join(OUT_DIR, sub), { recursive: true, force: true });
}
for (const oldFile of ['metadata.ts', 'preset.ts', 'legacy-ids.json']) {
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
function formatTemplateLiteral(text: string): string {
  const escaped = text
    .replace(/\\/g, '\\\\')
    .replace(/`/g, '\\`')
    .replace(/\$\{/g, '\\${');
  return '`' + escaped + '`';
}

const legacyIds: Record<string, string> = {};

// Unique block key generator per scope (handles decorative footer blocks with identical names)
const usedBlockKeys = new Map<string, number>();
function allocBlockKey(scopeKey: string, rawName: string, fallbackIndex: number): string {
  const base = slugify(rawName) || `block_${fallbackIndex}`;
  const fullBase = `${scopeKey}:${base}`;
  const count = usedBlockKeys.get(fullBase) ?? 0;
  usedBlockKeys.set(fullBase, count + 1);
  return count === 0 ? base : `${base}_${count + 1}`;
}

// Record category UUIDs
for (const key of CATEGORY_KEYS_ORDERED) {
  legacyIds[`cat:${key}`] = catKeyToBlock.get(key)!.id;
}

/**
 * Strips all UUIDs from a block's VariableDefs, recording them in `legacyIds`
 * and replacing any option-ID-referenced defaultValue / promptVariables override
 * with logical `defaultOption` / `initialOption` / `initialValue`!
 */
function cleanVariables(
  ownerKey: string,
  blockId: string,
  vars?: LumiverseVariableDef[],
  dynamicOptionVarNames: ReadonlySet<string> = new Set(),
): Array<Record<string, unknown>> {
  if (!vars) return [];
  const savedBag = preset.promptVariables?.[blockId];

  return vars.map((v) => {
    legacyIds[`var:${ownerKey}:${v.name}`] = v.id;
    const opts = v.options ?? [];
    const optIdToVal = new Map(opts.map((o) => [o.id, o.value]));

    for (const o of opts) {
      legacyIds[`opt:${v.name}:${o.value}`] = o.id;
    }

    const clean: Record<string, unknown> = {
      name: v.name,
      label: v.label,
      type: v.type,
    };

    // Determine if defaultValue references option ID(s) -> emit logical `defaultOption`
    const dv = v.defaultValue;
    if (v.type === 'select' && typeof dv === 'string' && optIdToVal.has(dv)) {
      clean.defaultOption = optIdToVal.get(dv)!;
    } else if (v.type === 'multiselect' && Array.isArray(dv) && dv.length > 0) {
      clean.defaultOption = dv.map((id) => optIdToVal.get(id) ?? id);
    } else {
      clean.defaultValue = dv;
    }

    // Check if saved promptVariables differs from defaultValue
    if (savedBag && v.name in savedBag) {
      const sv = savedBag[v.name]!;
      if (JSON.stringify(sv) !== JSON.stringify(dv)) {
        if (v.type === 'select' && typeof sv === 'string' && optIdToVal.has(sv)) {
          clean.initialOption = optIdToVal.get(sv)!;
        } else if (v.type === 'multiselect' && Array.isArray(sv)) {
          clean.initialOption = sv.map((id) => optIdToVal.get(id) ?? id);
        } else {
          clean.initialValue = sv;
        }
      }
    }

    if (v.description !== undefined) clean.description = v.description;
    if (v.min !== undefined) clean.min = v.min;
    if (v.max !== undefined) clean.max = v.max;
    if (v.step !== undefined) clean.step = v.step;
    if (v.separator !== undefined) clean.separator = v.separator;
    if (v.rows !== undefined) clean.rows = v.rows;
    if (v.placeholder !== undefined) clean.placeholder = v.placeholder;

    if (v.options !== undefined && !dynamicOptionVarNames.has(v.name)) {
      clean.options = opts.map((o) => ({ label: o.label, value: o.value }));
    }

    return clean;
  });
}

// ============================================================================
// 1. Metadata
// ============================================================================
const {
  blocks: _b,
  promptVariables: _pv,
  schemaVersion: _sv,
  regex_scripts: _rx,
  extensions: _ext,
  ...metaRest
} = preset;
void _b;
void _pv;
void _sv;
void _rx;
void _ext;

writeOut(
  'metadata.ts',
  `import type { PresetMetadata } from '../../compiler/engine.ts';

export const KITTYLOTUS_METADATA: PresetMetadata = ${JSON.stringify(metaRest, null, 2)};
`,
);

// ============================================================================
// 2. Model Adapters (from block 112 var `KL_MODEL_ROUTE` + block 116 `Model Adapter`)
// ============================================================================
const modelRoutingBlock = preset.blocks[112]!;
const modelAdapterBlock = preset.blocks[116]!;
const modelRouteVar = modelRoutingBlock.variables!.find((v) => v.name === 'KL_MODEL_ROUTE')!;
const modelAdapterContent = modelAdapterBlock.content;

const adapterEntries: Array<{
  value: string;
  label: string;
  matchPattern: string;
  body: string;
  exportName: string;
  fileName: string;
}> = [];

for (const opt of modelRouteVar.options!) {
  legacyIds[`opt:KL_MODEL_ROUTE:${opt.value}`] = opt.id;
  if (opt.value === 'adaptive') continue;

  const autoRe = new RegExp(
    `\\{\\{elseif::\\{\\{matches::\\{\\{\\.runtime_model_name\\}\\}::([^:}]+)::i\\}\\}\\}\\}\\n\\{\\{\\.active_model_route = ${opt.value}\\}\\}`,
  );
  const autoMatch = modelAdapterContent.match(autoRe);
  if (!autoMatch) throw new Error(`Missing autoroute pattern for adapter ${opt.value}`);

  const caseStart = modelAdapterContent.indexOf(`{{case::${opt.value}}}`);
  const caseEnd = modelAdapterContent.indexOf(`{{/case}}`, caseStart);
  if (caseStart === -1 || caseEnd === -1) {
    throw new Error(`Missing case block for adapter ${opt.value}`);
  }
  const body = modelAdapterContent.slice(caseStart + `{{case::${opt.value}}}`.length, caseEnd);

  const exportName = `${camelCase(opt.value)}Adapter`;
  const fileName = fileSlug(opt.value);
  adapterEntries.push({
    value: opt.value,
    label: opt.label,
    matchPattern: autoMatch[1]!,
    body,
    exportName,
    fileName,
  });

  writeOut(
    `adapters/${fileName}.ts`,
    `import { kittyModelAdapter } from '../dsl.ts';

export const ${exportName} = kittyModelAdapter({
  value: ${JSON.stringify(opt.value)},
  label: ${JSON.stringify(opt.label)},
  matchPattern: ${JSON.stringify(autoMatch[1]!)},
  body: ${formatTemplateLiteral(body)},
});
`,
  );
}

writeOut(
  'adapters/index.ts',
  `${adapterEntries.map((a) => `import { ${a.exportName} } from './${a.fileName}.ts';`).join('\n')}

export {
${adapterEntries.map((a) => `  ${a.exportName},`).join('\n')}
};

export const defaultModelAdapters = [
${adapterEntries.map((a) => `  ${a.exportName},`).join('\n')}
];
`,
);

// Build template for Model Adapter block
const firstAutoIdx = modelAdapterContent.indexOf('{{elseif::{{matches::{{.runtime_model_name}}');
const autoElseIdx = modelAdapterContent.indexOf('\n{{else}}\n{{.active_model_route', firstAutoIdx);
const firstCaseIdx = modelAdapterContent.indexOf('{{case::claude}}');
const lastCaseEndIdx =
  modelAdapterContent.lastIndexOf('{{/case}}') + '{{/case}}'.length;

const MODEL_ADAPTER_TEMPLATE =
  modelAdapterContent.slice(0, firstAutoIdx) +
  '__MODEL_AUTOROUTE__' +
  modelAdapterContent.slice(autoElseIdx, firstCaseIdx) +
  '__MODEL_CASES__' +
  modelAdapterContent.slice(lastCaseEndIdx);

// ============================================================================
// 3. Story Engine Genres (block 44 var `BOOKWORM_GENRE` + block 46 `Story Engine`)
// ============================================================================
const storyCatBlock = catKeyToBlock.get('story_genre')!;
const genreVar = storyCatBlock.variables!.find((v) => v.name === 'BOOKWORM_GENRE')!;
const storyEngineContent = preset.blocks[46]!.content;

const genreEntries: Array<{
  value: string;
  label: string;
  body: string;
  exportName: string;
  fileName: string;
}> = [];

const genreKeys = genreVar.options!
  .map((o) => {
    legacyIds[`opt:BOOKWORM_GENRE:${o.value}`] = o.id;
    return o;
  })
  .filter((o) => o.value !== 'off' && o.value !== 'adaptive');

for (let idx = 0; idx < genreKeys.length; idx++) {
  const opt = genreKeys[idx]!;
  const tag = `{{elseif::{{.bw_genre}} == ${opt.value}}}`;
  const start = storyEngineContent.indexOf(tag);
  if (start === -1) throw new Error(`Missing genre branch for ${opt.value}`);
  const bodyStart = start + tag.length;
  const nextMarker =
    idx + 1 < genreKeys.length
      ? `\n\n{{elseif::{{.bw_genre}} == ${genreKeys[idx + 1]!.value}}}`
      : `\n\n{{else}}\nSTORY ENGINE: ADAPTIVE FALLBACK`;
  const end = storyEngineContent.indexOf(nextMarker, bodyStart);
  if (end === -1) throw new Error(`Missing end marker for genre ${opt.value}`);
  const body = storyEngineContent.slice(bodyStart, end);

  const exportName = `${camelCase(opt.value)}Genre`;
  const fileName = fileSlug(opt.value);
  genreEntries.push({ value: opt.value, label: opt.label, body, exportName, fileName });

  writeOut(
    `genres/${fileName}.ts`,
    `import { kittyGenre } from '../dsl.ts';

export const ${exportName} = kittyGenre({
  value: ${JSON.stringify(opt.value)},
  label: ${JSON.stringify(opt.label)},
  body: ${formatTemplateLiteral(body)},
});
`,
  );
}

writeOut(
  'genres/index.ts',
  `${genreEntries.map((g) => `import { ${g.exportName} } from './${g.fileName}.ts';`).join('\n')}

export {
${genreEntries.map((g) => `  ${g.exportName},`).join('\n')}
};

export const defaultGenres = [
${genreEntries.map((g) => `  ${g.exportName},`).join('\n')}
];
`,
);

const firstGenreIdx = storyEngineContent.indexOf(
  `{{elseif::{{.bw_genre}} == ${genreKeys[0]!.value}}}`,
);
const genreElseIdx = storyEngineContent.indexOf(
  `\n\n{{else}}\nSTORY ENGINE: ADAPTIVE FALLBACK`,
  firstGenreIdx,
);
const STORY_ENGINE_TEMPLATE =
  storyEngineContent.slice(0, firstGenreIdx) +
  '__GENRE_BRANCHES__' +
  storyEngineContent.slice(genreElseIdx);

// ============================================================================
// 4. Story Facet Subgenres (block 44 var `BOOKWORM_SUBGENRES` + block 47 `Story Facet Engine`)
// ============================================================================
const subgenreVar = storyCatBlock.variables!.find((v) => v.name === 'BOOKWORM_SUBGENRES')!;
const facetEngineContent = preset.blocks[47]!.content;

const subgenreEntries: Array<{
  value: string;
  label: string;
  body: string;
  exportName: string;
  fileName: string;
}> = [];

const subgenreOpts = subgenreVar.options!
  .map((o) => {
    legacyIds[`opt:BOOKWORM_SUBGENRES:${o.value}`] = o.id;
    return o;
  })
  .filter((o) => o.value !== 'off' && o.value !== 'adaptive');

let prevSubEnd = -1;
for (const opt of subgenreOpts) {
  const tag = `{{if::{{var::BOOKWORM_SUBGENRES::ison::${opt.value}}}}}`;
  const start = facetEngineContent.indexOf(tag);
  if (start === -1) throw new Error(`Missing subgenre branch for ${opt.value}`);
  const leadingSeparator =
    prevSubEnd !== -1 ? facetEngineContent.slice(prevSubEnd, start) : undefined;
  const bodyStart = start + tag.length;
  const end = facetEngineContent.indexOf('{{/if}}', bodyStart);
  if (end === -1) throw new Error(`Missing {{/if}} for subgenre ${opt.value}`);
  const body = facetEngineContent.slice(bodyStart, end);
  prevSubEnd = end + '{{/if}}'.length;

  const exportName = `${camelCase(opt.value)}Subgenre`;
  const fileName = fileSlug(opt.value);
  subgenreEntries.push({ value: opt.value, label: opt.label, body, exportName, fileName });

  const sepLine =
    leadingSeparator && leadingSeparator !== '\n\n'
      ? `  leadingSeparator: ${JSON.stringify(leadingSeparator)},\n`
      : '';

  writeOut(
    `subgenres/${fileName}.ts`,
    `import { kittySubgenre } from '../dsl.ts';

export const ${exportName} = kittySubgenre({
  value: ${JSON.stringify(opt.value)},
  label: ${JSON.stringify(opt.label)},
${sepLine}  body: ${formatTemplateLiteral(body)},
});
`,
  );
}

writeOut(
  'subgenres/index.ts',
  `${subgenreEntries.map((s) => `import { ${s.exportName} } from './${s.fileName}.ts';`).join('\n')}

export {
${subgenreEntries.map((s) => `  ${s.exportName},`).join('\n')}
};

export const defaultSubgenres = [
${subgenreEntries.map((s) => `  ${s.exportName},`).join('\n')}
];
`,
);

const firstSubIdx = facetEngineContent.indexOf(
  `{{if::{{var::BOOKWORM_SUBGENRES::ison::${subgenreOpts[0]!.value}}}}}`,
);
const lastSubTag = `{{if::{{var::BOOKWORM_SUBGENRES::ison::${subgenreOpts[subgenreOpts.length - 1]!.value}}}}}`;
const lastSubStart = facetEngineContent.indexOf(lastSubTag);
const lastSubEnd = facetEngineContent.indexOf('{{/if}}', lastSubStart) + '{{/if}}'.length;
const STORY_FACET_TEMPLATE =
  facetEngineContent.slice(0, firstSubIdx) +
  '__SUBGENRE_BRANCHES__' +
  facetEngineContent.slice(lastSubEnd);

// ============================================================================
// 5. Social Platforms (block 51 var `KL_SOCIAL_MODE` + block 6 + block 59)
// ============================================================================
const decorCatBlock = catKeyToBlock.get('decor_regexes')!;
const socialModeVar = decorCatBlock.variables!.find((v) => v.name === 'KL_SOCIAL_MODE')!;
const payloadWireContent = preset.blocks[6]!.content;
const socialResolverContent = preset.blocks[59]!.content;

function findBalancedIfEnd(text: string, bodyStart: number): number {
  let depth = 1;
  for (let i = bodyStart; i < text.length; i++) {
    if (text.startsWith('{{if::', i) || text.startsWith('{{if ', i)) {
      depth++;
      i += 4;
    } else if (text.startsWith('{{/if}}', i)) {
      depth--;
      if (depth === 0) return i;
      i += 6;
    }
  }
  return -1;
}

const socialEntries: Array<{
  value: string;
  label: string;
  body: string;
  exportName: string;
  fileName: string;
}> = [];

for (const opt of socialModeVar.options!) {
  legacyIds[`opt:KL_SOCIAL_MODE:${opt.value}`] = opt.id;
  const tag = `{{if::{{var::KL_SOCIAL_MODE::ison::${opt.value}}}}}`;
  const start = socialResolverContent.indexOf(tag);
  if (start === -1) throw new Error(`Missing social resolver branch for ${opt.value}`);
  const bodyStart = start + tag.length;
  const end = findBalancedIfEnd(socialResolverContent, bodyStart);
  if (end === -1) throw new Error(`Unclosed social resolver branch for ${opt.value}`);
  const body = socialResolverContent.slice(bodyStart, end);

  const exportName = `${camelCase(opt.value)}Social`;
  const fileName = fileSlug(opt.value);
  socialEntries.push({ value: opt.value, label: opt.label, body, exportName, fileName });

  writeOut(
    `social/${fileName}.ts`,
    `import { kittySocialPlatform } from '../dsl.ts';

export const ${exportName} = kittySocialPlatform({
  value: ${JSON.stringify(opt.value)},
  label: ${JSON.stringify(opt.label)},
  body: ${formatTemplateLiteral(body)},
});
`,
  );
}

writeOut(
  'social/index.ts',
  `${socialEntries.map((s) => `import { ${s.exportName} } from './${s.fileName}.ts';`).join('\n')}

export {
${socialEntries.map((s) => `  ${s.exportName},`).join('\n')}
};

export const defaultSocialPlatforms = [
${socialEntries.map((s) => `  ${s.exportName},`).join('\n')}
];
`,
);

const exactPayloadSocialGuard =
  '{{or::{{or::{{var::KL_SOCIAL_MODE::ison::discord}}::{{var::KL_SOCIAL_MODE::ison::phone}}::{{var::KL_SOCIAL_MODE::ison::instagram}}}}::{{or::{{var::KL_SOCIAL_MODE::ison::twitter}}::{{var::KL_SOCIAL_MODE::ison::tumblr}}::{{var::KL_SOCIAL_MODE::ison::twitch}}}}}}';
if (!payloadWireContent.includes(exactPayloadSocialGuard)) {
  throw new Error('Expected exact social guard in Payload Wire Discipline');
}
const PAYLOAD_WIRE_TEMPLATE = payloadWireContent.replace(
  exactPayloadSocialGuard,
  '__SOCIAL_WIRE_GUARD__',
);

const exactResolverSocialGuard =
  '{{or::{{var::KL_SOCIAL_MODE::ison::discord}}::{{var::KL_SOCIAL_MODE::ison::phone}}::{{var::KL_SOCIAL_MODE::ison::instagram}}::{{var::KL_SOCIAL_MODE::ison::twitter}}::{{var::KL_SOCIAL_MODE::ison::tumblr}}::{{var::KL_SOCIAL_MODE::ison::twitch}}}}';
if (!socialResolverContent.includes(exactResolverSocialGuard)) {
  throw new Error('Expected exact social guard in Social Payload Resolver');
}
const firstSocStart = socialResolverContent.indexOf(
  '{{if::{{var::KL_SOCIAL_MODE::ison::discord}}}}',
);
const lastSocTag = '{{if::{{var::KL_SOCIAL_MODE::ison::twitch}}}}';
const lastSocStart = socialResolverContent.indexOf(lastSocTag);
const lastSocEnd =
  findBalancedIfEnd(socialResolverContent, lastSocStart + lastSocTag.length) + '{{/if}}'.length;
const SOCIAL_RESOLVER_TEMPLATE = (
  socialResolverContent.slice(0, firstSocStart) +
  '__SOCIAL_PLATFORM_BRANCHES__' +
  socialResolverContent.slice(lastSocEnd)
).replace(exactResolverSocialGuard, '__SOCIAL_RESOLVER_GUARD__');

// ============================================================================
// 6. NPC Name Lottery Locales (block 154 var `npc_name_locale` + block 155 `Name Lottery`)
// ============================================================================
const nameLotteryCtrlBlock = preset.blocks[154]!;
const nameLocaleVar = nameLotteryCtrlBlock.variables!.find((v) => v.name === 'npc_name_locale')!;
const nameLotteryContent = preset.blocks[155]!.content;

const localeEntries: Array<{
  value: string;
  label: string;
  body: string;
  exportName: string;
  fileName: string;
}> = [];

for (const opt of nameLocaleVar.options!) {
  legacyIds[`opt:npc_name_locale:${opt.value}`] = opt.id;
  if (opt.value === 'off') continue;
  const tag = `{{if::{{var::npc_name_locale}}::ison::${opt.value}}}`;
  const start = nameLotteryContent.indexOf(tag);
  if (start === -1) throw new Error(`Missing locale branch for ${opt.value}`);
  const bodyStart = start + tag.length;
  const end = nameLotteryContent.indexOf('{{/if}}', bodyStart);
  const body = nameLotteryContent.slice(bodyStart, end);

  const exportName = `${camelCase(opt.value)}Locale`;
  const fileName = fileSlug(opt.value);
  localeEntries.push({ value: opt.value, label: opt.label, body, exportName, fileName });

  writeOut(
    `locales/${fileName}.ts`,
    `import { kittyNameLocale } from '../dsl.ts';

export const ${exportName} = kittyNameLocale({
  value: ${JSON.stringify(opt.value)},
  label: ${JSON.stringify(opt.label)},
  body: ${formatTemplateLiteral(body)},
});
`,
  );
}

writeOut(
  'locales/index.ts',
  `${localeEntries.map((l) => `import { ${l.exportName} } from './${l.fileName}.ts';`).join('\n')}

export {
${localeEntries.map((l) => `  ${l.exportName},`).join('\n')}
};

export const defaultNameLocales = [
${localeEntries.map((l) => `  ${l.exportName},`).join('\n')}
];
`,
);

const firstLocaleStart = nameLotteryContent.indexOf('{{if::{{var::npc_name_locale}}::ison::en}}');
const lastLocaleStart = nameLotteryContent.indexOf('{{if::{{var::npc_name_locale}}::ison::ja}}');
const lastLocaleEnd =
  nameLotteryContent.indexOf('{{/if}}', lastLocaleStart) + '{{/if}}'.length;
const NAME_LOTTERY_TEMPLATE =
  nameLotteryContent.slice(0, firstLocaleStart) +
  '__NAME_LOCALE_BRANCHES__' +
  nameLotteryContent.slice(lastLocaleEnd);

// ============================================================================
// 7. Regex Script Packs (220 scripts grouped by folder into 16 modular plugins)
// ============================================================================
const allRegex = preset.regex_scripts ?? [];
const folderOrder: string[] = [];
const regexByFolder = new Map<string, Array<{ script: LumiverseRegexScript; origIdx: number }>>();

allRegex.forEach((script, origIdx) => {
  const folder = script.folder ?? 'Ungrouped';
  if (!regexByFolder.has(folder)) {
    folderOrder.push(folder);
    regexByFolder.set(folder, []);
  }
  regexByFolder.get(folder)!.push({ script, origIdx });
});

const packExports: Array<{ exportName: string; key: string; fileName: string; count: number; order: number }> = [];

folderOrder.forEach((folder, folderIdx) => {
  const items = regexByFolder.get(folder)!;
  const rawSlug = slugify(folder) || `pack_${folderIdx}`;
  const key = rawSlug.replace(/_illarin(?:_\d+)?$/, '') || rawSlug;
  const fName = fileSlug(key);
  const exportName = `${camelCase(key)}RegexPack`;

  // Preserve original global ordering via sort index per script; strip script_id into legacyIds
  const cleaned = items.map(({ script, origIdx }, localIdx) => {
    const scriptKey = `${key}:${slugify(script.name) || 'script'}_${localIdx}`;
    legacyIds[`regex:${scriptKey}`] = script.script_id;
    const { script_id: _sid, ...rest } = script;
    void _sid;
    return { key: scriptKey, _origOrder: origIdx, ...rest };
  });

  writeOut(`regex-packs/data/${fName}.json`, `${JSON.stringify(cleaned, null, 2)}\n`);
  packExports.push({
    exportName,
    key,
    fileName: fName,
    count: cleaned.length,
    order: folderIdx,
  });
});

writeOut(
  'regex-packs/index.ts',
  `import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { definePlugin, type Plugin, type RegexScriptInput } from '../../../compiler/engine.ts';
import { kittySlots } from '../dsl.ts';

const DATA_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), 'data');

type StoredRegexEntry = RegexScriptInput & { _origOrder: number };

function loadPack(key: string, fileName: string): Plugin {
  const raw = JSON.parse(
    fs.readFileSync(path.join(DATA_DIR, \`\${fileName}.json\`), 'utf8'),
  ) as StoredRegexEntry[];

  return definePlugin(\`regexPack:\${key}\`, (ctx) => {
    for (const entry of raw) {
      const { _origOrder, ...script } = entry;
      ctx.emit(kittySlots.regexScripts, script, _origOrder);
    }
  });
}

${packExports.map((p) => `export const ${p.exportName} = loadPack(${JSON.stringify(p.key)}, ${JSON.stringify(p.fileName)});`).join('\n')}

export const defaultRegexPacks: Plugin[] = [
${packExports.map((p) => `  ${p.exportName},`).join('\n')}
];
`,
);

// ============================================================================
// 8. Sections: README (block 0), 19 Colocated Category Sections, Tail Anchors (156..158)
// ============================================================================

function formatVarLiteral(
  varObj: Record<string, unknown>,
  dynamicOptionsCode?: string,
): string {
  const entries = Object.entries(varObj).map(
    ([k, v]) => `    ${k}: ${JSON.stringify(v)},`,
  );
  if (dynamicOptionsCode) {
    entries.push(`    options: ${dynamicOptionsCode},`);
  }
  return `{\n${entries.join('\n')}\n  }`;
}

function renderBlockObject(
  b: LumiverseRawBlock,
  scopeKey: string,
  blockIdx: number,
  opts?: {
    contentCode?: string;
    dynamicOptionMap?: Record<string, string>;
  },
): string {
  const key = allocBlockKey(scopeKey, b.name, blockIdx);
  const idScope = scopeKey === '_top' ? key : `${scopeKey}:${key}`;
  legacyIds[`block:${idScope}`] = b.id;

  const lines: string[] = [];
  lines.push(`    key: ${JSON.stringify(key)},`);
  lines.push(`    name: ${JSON.stringify(b.name)},`);
  if (b.role !== 'system') lines.push(`    role: ${JSON.stringify(b.role)},`);
  if (b.position !== 'pre_history') lines.push(`    position: ${JSON.stringify(b.position)},`);
  if (b.depth !== 0) lines.push(`    depth: ${b.depth},`);
  if (b.enabled !== true) lines.push(`    enabled: ${b.enabled},`);
  if (b.marker !== null) lines.push(`    marker: ${JSON.stringify(b.marker)},`);
  if (b.isLocked) lines.push(`    isLocked: true,`);
  if (b.color !== null) lines.push(`    color: ${JSON.stringify(b.color)},`);
  if (b.injectionTrigger.length > 0) {
    lines.push(`    injectionTrigger: ${JSON.stringify(b.injectionTrigger)},`);
  }
  if (b.categoryMode !== null) lines.push(`    categoryMode: ${JSON.stringify(b.categoryMode)},`);
  if (b.characterTagTrigger.length > 0) {
    lines.push(`    characterTagTrigger: ${JSON.stringify(b.characterTagTrigger)},`);
  }

  if (b.variables && b.variables.length > 0) {
    const dynSet = new Set(Object.keys(opts?.dynamicOptionMap ?? {}));
    const cleaned = cleanVariables(key, b.id, b.variables, dynSet);
    const renderedVars = cleaned.map((vObj) => {
      const name = String(vObj.name);
      return formatVarLiteral(vObj, opts?.dynamicOptionMap?.[name]);
    });
    lines.push(`    variables: [\n${renderedVars.map((rv) => '      ' + rv.replace(/\n/g, '\n      ')).join(',\n')}\n    ],`);
  }

  if (b.placementBinding) {
    const boundVar = (b.variables ?? []).find((v) => v.id === b.placementBinding!.variableId);
    if (!boundVar) throw new Error(`Could not resolve placementBinding variable on ${b.name}`);
    const optIdToVal = new Map((boundVar.options ?? []).map((o) => [o.id, o.value]));
    const logicalOpts: Record<string, unknown> = {};
    for (const [optId, placement] of Object.entries(b.placementBinding.options)) {
      logicalOpts[optIdToVal.get(optId) ?? optId] = placement;
    }
    lines.push(
      `    placementBinding: {\n      variableName: ${JSON.stringify(boundVar.name)},\n      options: ${JSON.stringify(logicalOpts, null, 2).replace(/\n/g, '\n      ')},\n    },`,
    );
  }

  if (opts?.contentCode) {
    lines.push(`    content: ${opts.contentCode},`);
  } else {
    lines.push(`    content: ${formatTemplateLiteral(b.content)},`);
  }

  return `{\n${lines.join('\n')}\n  }`;
}

// 8a. Top-level README block (index 0)
writeOut(
  'sections/readme.ts',
  `import { definePlugin, type Plugin } from '../../../compiler/engine.ts';

export const readmeSection: Plugin = definePlugin('section:readme', (ctx) => {
  ctx.block(${renderBlockObject(preset.blocks[0]!, '_top', 0)});
});
`,
);

// 8b. 19 Colocated Category Sections
const blocksByCat = new Map<CategoryKey, Array<{ block: LumiverseRawBlock; idx: number }>>();
for (const key of CATEGORY_KEYS_ORDERED) blocksByCat.set(key, []);

preset.blocks.forEach((b, idx) => {
  if (idx === 0 || idx >= 156) return;
  if (b.marker === 'category') return;
  const catKey = b.group ? catIdToKey.get(b.group) : undefined;
  if (!catKey) throw new Error(`Block [${idx}] "${b.name}" has unexpected group ${b.group}`);
  blocksByCat.get(catKey)!.push({ block: b, idx });
});

const sectionMeta: Array<{
  catKey: CategoryKey;
  exportName: string;
  fileName: string;
  paramSignature?: string;
}> = [];

for (const catKey of CATEGORY_KEYS_ORDERED) {
  const catBlock = catKeyToBlock.get(catKey)!;
  const children = blocksByCat.get(catKey)!;
  const fName = fileSlug(catKey);
  const exportName = `${camelCase(catKey)}Section`;

  const extraImports: string[] = [];
  const extraConsts: string[] = [];
  let paramSig: string | undefined;
  let useLine = '';

  const catDynOpts: Record<string, string> = {};
  if (catKey === 'story_genre') {
    paramSig = 'genres: Plugin[], subgenres: Plugin[]';
    useLine = '  g.use(...genres, ...subgenres);\n';
    extraImports.push(
      `import { kittySlots, renderGenreBranches, renderSubgenreBranches } from '../dsl.ts';`,
    );
    extraConsts.push(
      `const STORY_ENGINE_TEMPLATE = ${formatTemplateLiteral(STORY_ENGINE_TEMPLATE)};`,
      `const STORY_FACET_TEMPLATE = ${formatTemplateLiteral(STORY_FACET_TEMPLATE)};`,
    );
    catDynOpts['BOOKWORM_GENRE'] = `(rt) => [
        { label: 'Off', value: 'off' },
        { label: '[Adaptive] follow the established story', value: 'adaptive' },
        ...rt.read(kittySlots.genres).map((x) => ({ label: x.label, value: x.value })),
      ]`;
    catDynOpts['BOOKWORM_SUBGENRES'] = `(rt) => [
        { label: '[Off] overrides other themes', value: 'off' },
        { label: '[Adaptive] no added theme', value: 'adaptive' },
        ...rt.read(kittySlots.subgenres).map((x) => ({ label: x.label, value: x.value })),
      ]`;
  } else if (catKey === 'decor_regexes') {
    paramSig = 'socialPlatforms: Plugin[]';
    useLine = '  g.use(...socialPlatforms);\n';
    extraImports.push(
      `import { kittySlots, renderSocialOrGuard, renderSocialPlatformBranches } from '../dsl.ts';`,
    );
    extraConsts.push(
      `const SOCIAL_RESOLVER_TEMPLATE = ${formatTemplateLiteral(SOCIAL_RESOLVER_TEMPLATE)};`,
    );
    catDynOpts['KL_SOCIAL_MODE'] = `(rt) => rt.read(kittySlots.socialPlatforms).map((p) => ({ label: p.label, value: p.value }))`;
  } else if (catKey === 'always_on') {
    extraImports.push(
      `import { kittySlots, renderPayloadWireSocialGuard } from '../dsl.ts';`,
    );
    extraConsts.push(
      `const PAYLOAD_WIRE_TEMPLATE = ${formatTemplateLiteral(PAYLOAD_WIRE_TEMPLATE)};`,
    );
  } else if (catKey === 'extras') {
    paramSig = 'adapters: Plugin[]';
    useLine = '  g.use(...adapters);\n';
    extraImports.push(
      `import { kittySlots, renderModelAdapterCases, renderModelAutorouteBranches } from '../dsl.ts';`,
    );
    extraConsts.push(
      `const MODEL_ADAPTER_TEMPLATE = ${formatTemplateLiteral(MODEL_ADAPTER_TEMPLATE)};`,
    );
  } else if (catKey === 'rolls') {
    paramSig = 'locales: Plugin[]';
    useLine = '  g.use(...locales);\n';
    extraImports.push(
      `import { kittySlots, renderNameLocaleBranches } from '../dsl.ts';`,
    );
    extraConsts.push(
      `const NAME_LOTTERY_TEMPLATE = ${formatTemplateLiteral(NAME_LOTTERY_TEMPLATE)};`,
    );
  }

  // Group header spec
  const groupLines: string[] = [
    `    key: ${JSON.stringify(catKey)},`,
    `    name: ${JSON.stringify(catBlock.name)},`,
  ];
  if (catBlock.role !== 'system') groupLines.push(`    role: ${JSON.stringify(catBlock.role)},`);
  if (catBlock.position !== 'pre_history') {
    groupLines.push(`    position: ${JSON.stringify(catBlock.position)},`);
  }
  if (catBlock.depth !== 0) groupLines.push(`    depth: ${catBlock.depth},`);
  if (catBlock.enabled !== true) groupLines.push(`    enabled: ${catBlock.enabled},`);
  if (catBlock.isLocked) groupLines.push(`    isLocked: true,`);
  if (catBlock.color !== null) groupLines.push(`    color: ${JSON.stringify(catBlock.color)},`);
  if (catBlock.savedChildEnabled) groupLines.push(`    savedChildEnabled: true,`);
  if (catBlock.content) {
    groupLines.push(`    content: ${formatTemplateLiteral(catBlock.content)},`);
  }
  if (catBlock.variables && catBlock.variables.length > 0) {
    const dynSet = new Set(Object.keys(catDynOpts));
    const cleaned = cleanVariables(catKey, catBlock.id, catBlock.variables, dynSet);
    const renderedVars = cleaned.map((vObj) => {
      const name = String(vObj.name);
      return formatVarLiteral(vObj, catDynOpts[name]);
    });
    groupLines.push(
      `    variables: [\n${renderedVars.map((rv) => '      ' + rv.replace(/\n/g, '\n      ')).join(',\n')}\n    ],`,
    );
  }

  // Render children
  const childSnippets = children.map(({ block, idx }) => {
    if (idx === 6) {
      return `  g.block(${renderBlockObject(block, catKey, idx, {
        contentCode: `(rt) => PAYLOAD_WIRE_TEMPLATE.replace('__SOCIAL_WIRE_GUARD__', () => renderPayloadWireSocialGuard(rt.read(kittySlots.socialPlatforms)))`,
      })});`;
    }
    if (idx === 46) {
      return `  g.block(${renderBlockObject(block, catKey, idx, {
        contentCode: `(rt) => STORY_ENGINE_TEMPLATE.replace('__GENRE_BRANCHES__', () => renderGenreBranches(rt.read(kittySlots.genres)))`,
      })});`;
    }
    if (idx === 47) {
      return `  g.block(${renderBlockObject(block, catKey, idx, {
        contentCode: `(rt) => STORY_FACET_TEMPLATE.replace('__SUBGENRE_BRANCHES__', () => renderSubgenreBranches(rt.read(kittySlots.subgenres)))`,
      })});`;
    }
    if (idx === 59) {
      return `  g.block(${renderBlockObject(block, catKey, idx, {
        contentCode: `(rt) => {
        const platforms = rt.read(kittySlots.socialPlatforms);
        return SOCIAL_RESOLVER_TEMPLATE
          .replace('__SOCIAL_RESOLVER_GUARD__', () => renderSocialOrGuard(platforms))
          .replace('__SOCIAL_PLATFORM_BRANCHES__', () => renderSocialPlatformBranches(platforms));
      }`,
      })});`;
    }
    if (idx === 112) {
      return `  g.block(${renderBlockObject(block, catKey, idx, {
        dynamicOptionMap: {
          KL_MODEL_ROUTE: `(rt) => [
        { label: '[Generic] General Instructions', value: 'adaptive' },
        ...rt.read(kittySlots.modelAdapters).map((a) => ({ label: a.label, value: a.value })),
      ]`,
        },
      })});`;
    }
    if (idx === 116) {
      return `  g.block(${renderBlockObject(block, catKey, idx, {
        contentCode: `(rt) => {
        const adapters = rt.read(kittySlots.modelAdapters);
        return MODEL_ADAPTER_TEMPLATE
          .replace('__MODEL_AUTOROUTE__', () => renderModelAutorouteBranches(adapters))
          .replace('__MODEL_CASES__', () => renderModelAdapterCases(adapters));
      }`,
      })});`;
    }
    if (idx === 154) {
      return `  g.block(${renderBlockObject(block, catKey, idx, {
        dynamicOptionMap: {
          npc_name_locale: `(rt) => [
        ...rt.read(kittySlots.nameLocales).map((l) => ({ label: l.label, value: l.value })),
        { label: 'Off', value: 'off' },
      ]`,
        },
      })});`;
    }
    if (idx === 155) {
      return `  g.block(${renderBlockObject(block, catKey, idx, {
        contentCode: `(rt) => NAME_LOTTERY_TEMPLATE.replace('__NAME_LOCALE_BRANCHES__', () => renderNameLocaleBranches(rt.read(kittySlots.nameLocales)))`,
      })});`;
    }
    return `  g.block(${renderBlockObject(block, catKey, idx)});`;
  });

  const decl = paramSig
    ? `export function ${exportName}(${paramSig}): Plugin {\n  return definePlugin('section:${catKey}', (ctx) => {`
    : `export const ${exportName}: Plugin = definePlugin('section:${catKey}', (ctx) => {`;
  const closer = paramSig ? `  });\n}` : `});`;

  const fileContent = [
    `import { definePlugin, type Plugin } from '../../../compiler/engine.ts';`,
    ...extraImports,
    ...(extraConsts.length > 0 ? ['', ...extraConsts] : []),
    '',
    decl,
    `  const g = ctx.group({\n${groupLines.join('\n')}\n  });`,
    useLine ? useLine.trimEnd() : '',
    ...childSnippets,
    closer,
    '',
  ]
    .filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''))
    .join('\n');

  writeOut(`sections/${fName}.ts`, fileContent);
  sectionMeta.push({ catKey, exportName, fileName: fName, paramSignature: paramSig });
}

// 8c. Top-level Tail Anchor blocks (156..158)
const tailSnippets = preset.blocks
  .slice(156)
  .map((b, offset) => `  ctx.block(${renderBlockObject(b, '_top', 156 + offset)});`);

writeOut(
  'sections/anchors.ts',
  `import { definePlugin, type Plugin } from '../../../compiler/engine.ts';

export const anchorsSection: Plugin = definePlugin('section:anchors', (ctx) => {
${tailSnippets.join('\n')}
});
`,
);

// ============================================================================
// 9. Legacy IDs map & Composable Entry Point (src/kittylotus/preset.ts)
// ============================================================================
writeOut('legacy-ids.json', `${JSON.stringify(legacyIds, null, 2)}\n`);

const sectionImports = [
  `import { readmeSection } from './sections/readme.ts';`,
  ...sectionMeta.map((s) => `import { ${s.exportName} } from './sections/${s.fileName}.ts';`),
  `import { anchorsSection } from './sections/anchors.ts';`,
].join('\n');

const pluginCalls = [
  `      readmeSection,`,
  ...sectionMeta.map((s) => {
    if (s.catKey === 'story_genre') return `      ${s.exportName}(genres, subgenres),`;
    if (s.catKey === 'decor_regexes') return `      ${s.exportName}(socialPlatforms),`;
    if (s.catKey === 'extras') return `      ${s.exportName}(adapters),`;
    if (s.catKey === 'rolls') return `      ${s.exportName}(locales),`;
    return `      ${s.exportName},`;
  }),
  `      anchorsSection,`,
  `      ...regexPacks,`,
].join('\n');

writeOut(
  'preset.ts',
  `import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { definePreset, type Plugin } from '../../compiler/engine.ts';
import { defaultModelAdapters } from './adapters/index.ts';
import { kittySlots } from './dsl.ts';
import { defaultGenres } from './genres/index.ts';
import { defaultNameLocales } from './locales/index.ts';
import { KITTYLOTUS_METADATA } from './metadata.ts';
import { defaultRegexPacks } from './regex-packs/index.ts';
${sectionImports}
import { defaultSocialPlatforms } from './social/index.ts';
import { defaultSubgenres } from './subgenres/index.ts';

const LEGACY_IDS_PATH = path.join(path.dirname(fileURLToPath(import.meta.url)), 'legacy-ids.json');
const legacyIds = JSON.parse(fs.readFileSync(LEGACY_IDS_PATH, 'utf8')) as Record<string, string>;

export interface KittyLotusCompositionOptions {
  adapters?: Plugin[];
  genres?: Plugin[];
  subgenres?: Plugin[];
  socialPlatforms?: Plugin[];
  locales?: Plugin[];
  regexPacks?: Plugin[];
  /** Pass false to use compiler-generated deterministic UUIDv5s instead of legacy upstream UUIDs */
  useLegacyIds?: boolean;
  cacheHygieneMode?: 'strict' | 'warn' | 'off';
  minify?: 'off' | 'safe' | 'aggressive';
}

/**
 * Composes KittyLotus using the compiler's ONE universal primitive
 * (\`definePlugin\` + \`createSlot<T>\`). Override \`adapters\`, \`genres\`,
 * \`subgenres\`, \`socialPlatforms\`, \`locales\`, or \`regexPacks\` to cleanly
 * add or remove modules — every dropdown, resolver branch, guard expression,
 * and regex pack updates automatically!
 */
export function createKittyLotusPreset(opts: KittyLotusCompositionOptions = {}) {
  const adapters = opts.adapters ?? defaultModelAdapters;
  const genres = opts.genres ?? defaultGenres;
  const subgenres = opts.subgenres ?? defaultSubgenres;
  const socialPlatforms = opts.socialPlatforms ?? defaultSocialPlatforms;
  const locales = opts.locales ?? defaultNameLocales;
  const regexPacks = opts.regexPacks ?? defaultRegexPacks;

  return definePreset({
    slug: 'kittylotus-lumiverse',
    metadata: KITTYLOTUS_METADATA,
    ...(opts.useLegacyIds === false ? {} : { legacyIds }),
    cacheHygieneMode: opts.cacheHygieneMode ?? 'warn',
    minify: opts.minify ?? 'off',
    regexScripts: (rt) => rt.read(kittySlots.regexScripts),
    sillytavern: {
      characterId: 100001,
      temperature: 1.0,
      top_p: 0.95,
      openai_max_context: 128000,
      openai_max_tokens: 30000,
    },
    plugins: [
${pluginCalls}
    ],
  });
}

export const kittyLotusPreset = createKittyLotusPreset();
export default kittyLotusPreset;
`,
);

console.log(
  `Extracted KittyLotus into src/kittylotus/:\n` +
    `  - ${adapterEntries.length} model adapters\n` +
    `  - ${genreEntries.length} story genres\n` +
    `  - ${subgenreEntries.length} story facets (subgenres)\n` +
    `  - ${socialEntries.length} social platforms\n` +
    `  - ${localeEntries.length} NPC name locales\n` +
    `  - ${packExports.length} regex packs (${allRegex.length} regex scripts)\n` +
    `  - ${sectionMeta.length + 2} sections (${preset.blocks.length} blocks total)\n` +
    `  - ${Object.keys(legacyIds).length} legacy IDs mapped`,
);
