import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import { compilePreset } from '../compiler/engine.ts';
import { simulateLumiverseV1Turn, type RuntimeContext } from '../compiler/simulator.ts';
import { emitSillyTavern } from '../compiler/targets/sillytavern.ts';
import type { LumiverseV1Preset, LumiverseVariableValue } from '../compiler/types.ts';
import { defaultModelAdapters } from '../src/kittylotus/adapters/index.ts';
import {
  kittyGenre,
  kittyModelAdapter,
  kittyNameLocale,
  kittyRegexPack,
  kittySocialPlatform,
} from '../src/kittylotus/dsl.ts';
import { defaultGenres } from '../src/kittylotus/genres/index.ts';
import { defaultNameLocales } from '../src/kittylotus/locales/index.ts';
import { createKittyLotusPreset, kittyLotusPreset } from '../src/kittylotus/preset.ts';
import { defaultRegexPacks } from '../src/kittylotus/regex-packs/index.ts';
import { defaultSocialPlatforms } from '../src/kittylotus/social/index.ts';
import { defaultSubgenres } from '../src/kittylotus/subgenres/index.ts';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const REF_PATH = path.join(ROOT, 'reference', 'kittylotus-lumiverse-preset.json');
const UUID_V5_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-5[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

const referencePreset = JSON.parse(fs.readFileSync(REF_PATH, 'utf8')) as LumiverseV1Preset;
const compiled = compilePreset(kittyLotusPreset);
const compiledPreset = compiled.preset;

const BASE_BUILTINS: Record<string, string> = {
  user: 'Ari',
  char: 'Gawain',
  model: 'claude-opus-4',
  messageCount: '6',
  lastCharMessage: 'Gawain set the brass lantern on the stone parapet.',
  personality: 'Guarded, practical, dry humor.',
  isGroupChat: '',
  group: '',
  groupothers: '',
  isNarrator: 'no',
  cortexActive: '',
  loomSummary: '',
  entities: '',
  relationships: '',
  arc: '',
  memorySalience: '',
  databank: '',
  lumiaStateSynthesis: '',
  lumiaCouncilModeActive: 'no',
  lumiaCouncilDeliberation: '',
  rejectedSwipe: '',
  groupCardMode: 'solo',
  charGroupFocused: '',
  sim_tracker: '',
  char_profile: '',
  user_profile: '',
  last_genned: '',
};

function makeCtx(extra: Partial<RuntimeContext> = {}): RuntimeContext {
  return {
    chatVars: new Map(extra.chatVars ?? []),
    builtins: { ...BASE_BUILTINS, ...(extra.builtins ?? {}) },
    messages: extra.messages ?? [
      { role: 'user', content: 'Ari steps onto the eastern bridge.' },
      { role: 'assistant', content: 'Gawain raises the lantern without a word.' },
    ],
    characterTags: extra.characterTags ?? [],
    rollFn: extra.rollFn ?? (() => '14'),
    randomFn: extra.randomFn ?? ((choices) => choices[0] ?? ''),
  };
}

function assertSemanticParity(
  label: string,
  overrides: Record<string, LumiverseVariableValue>,
  candidate: LumiverseV1Preset = compiledPreset,
  ctxExtra: Partial<RuntimeContext> = {},
): ReturnType<typeof simulateLumiverseV1Turn> {
  const refOut = simulateLumiverseV1Turn(referencePreset, overrides, makeCtx(ctxExtra));
  const compOut = simulateLumiverseV1Turn(candidate, overrides, makeCtx(ctxExtra));

  assert.equal(compOut.messages.length, refOut.messages.length, `[${label}] block count mismatch`);
  for (let i = 0; i < refOut.messages.length; i++) {
    assert.equal(compOut.messages[i]!.role, refOut.messages[i]!.role, `[${label}] msg[${i}] role`);
    assert.equal(
      compOut.messages[i]!.position,
      refOut.messages[i]!.position,
      `[${label}] msg[${i}] position`,
    );
    assert.equal(
      compOut.messages[i]!.depth,
      refOut.messages[i]!.depth,
      `[${label}] msg[${i}] depth`,
    );
  }
  assert.equal(compOut.preHistoryPrefix, refOut.preHistoryPrefix, `[${label}] pre_history mismatch`);
  assert.equal(compOut.postHistoryTail, refOut.postHistoryTail, `[${label}] post/in_history mismatch`);
  return compOut;
}

describe('KittyLotus — Exact Structural, Semantic & Feature Parity', () => {
  it('matches reference Lumiverse schemaVersion: 1 topology, all 7 variable types, placementBinding, and 220 regex scripts 1:1', () => {
    assert.equal(compiledPreset.schemaVersion, 1);
    assert.equal(compiledPreset.name, referencePreset.name);
    assert.equal(compiledPreset.blocks.length, referencePreset.blocks.length);
    assert.equal(compiled.diagnostics.filter((d) => d.level === 'error').length, 0);

    for (let i = 0; i < referencePreset.blocks.length; i++) {
      const refB = referencePreset.blocks[i]!;
      const compB = compiledPreset.blocks[i]!;
      assert.equal(compB.id, refB.id, `Block [${i}] id mismatch`);
      assert.equal(compB.name, refB.name, `Block [${i}] name mismatch`);
      assert.equal(compB.role, refB.role, `Block [${i}] role mismatch`);
      assert.equal(compB.position, refB.position, `Block [${i}] position mismatch`);
      assert.equal(compB.depth, refB.depth, `Block [${i}] depth mismatch`);
      assert.equal(compB.enabled, refB.enabled, `Block [${i}] enabled mismatch`);
      assert.equal(compB.marker, refB.marker, `Block [${i}] marker mismatch`);
      assert.equal(compB.isLocked, refB.isLocked, `Block [${i}] isLocked mismatch`);
      assert.equal(compB.color, refB.color, `Block [${i}] color mismatch`);
      assert.equal(compB.group ?? null, refB.group ?? null, `Block [${i}] group mismatch`);
      assert.equal(compB.content, refB.content, `Block [${i}] content mismatch`);
      assert.deepEqual(compB.characterTagTrigger, refB.characterTagTrigger, `Block [${i}] tags`);
      assert.deepEqual(compB.placementBinding ?? null, refB.placementBinding ?? null, `Block [${i}] placementBinding`);
      assert.deepEqual(compB.variables ?? [], refB.variables ?? [], `Block [${i}] variables mismatch`);
      // Verify savedChildEnabled: exact match for clean categories; Block 141 in upstream
      // retains one stale entry pointing to ungrouped Block 157 ("Model-Specific Control Mode").
      if (refB.savedChildEnabled) {
        const refLiveChildren = Object.fromEntries(
          Object.entries(refB.savedChildEnabled).filter(
            ([childId]) => referencePreset.blocks.find((x) => x.id === childId)?.group === refB.id,
          ),
        );
        assert.deepEqual(compB.savedChildEnabled, refLiveChildren, `Block [${i}] savedChildEnabled mismatch`);
      } else {
        assert.equal(compB.savedChildEnabled, undefined, `Block [${i}] unexpected savedChildEnabled`);
      }
    }

    // Effective promptVariables defaults (including saved overrides cot_config & KL_GABI_TUTORIAL)
    for (const refB of referencePreset.blocks) {
      for (const v of refB.variables ?? []) {
        const refEffective = referencePreset.promptVariables?.[refB.id]?.[v.name] ?? v.defaultValue;
        const compEffective = compiledPreset.promptVariables?.[refB.id]?.[v.name] ?? v.defaultValue;
        assert.deepEqual(compEffective, refEffective, `Effective default mismatch for ${refB.name} -> ${v.name}`);
      }
    }

    // All 220 regex_scripts + mirrored extensions.regex_scripts match 1:1
    assert.equal(compiledPreset.regex_scripts?.length, 220);
    assert.deepEqual(compiledPreset.regex_scripts, referencePreset.regex_scripts);
    assert.deepEqual(compiledPreset.extensions?.regex_scripts, referencePreset.extensions?.regex_scripts);
  });

  it('simulates default & guided COT settings accurately (placementBinding, rcounter, setvar->.local bridge, Vars Enforcement)', () => {
    const out = simulateLumiverseV1Turn(compiledPreset, {}, makeCtx());
    const cotMsg = out.messages.find((m) => m.name?.includes('COT POSITIONING'));
    assert.ok(cotMsg);
    // Saved initialOption places COT POSITIONING at in_history depth 0 via placementBinding
    assert.equal(cotMsg.position, 'in_history');
    assert.equal(cotMsg.role, 'system');
    assert.equal(cotMsg.depth, 0);
    // {{setvar::Reasoning::...}} bridges cleanly into {{.Reasoning}} inside COT POSITIONING
    assert.ok(cotMsg.content.includes('# important!: Use one bounded private control pass inside <think>...</think>.'));
    // {{setvar::gabi_tsundere::...}} bridges cleanly into {{.gabi_tsundere}} in Gabrielle runtime prompt
    assert.ok(out.preHistoryPrefix.includes('tsundere interference: 6'));
    // Bare `{{if .DontImpersonate}}` / `{{if .NSFL}}` do NOT spuriously fire when unset
    const varsEnf = out.messages.find((m) => m.name?.includes('Vars Enforcement'))!;
    assert.ok(!varsEnf.content.includes('[AGENCY — HARD]'));
    assert.ok(!varsEnf.content.includes('[GRAPHIC CONSEQUENCE]'));

    // Guided COT mode exercises dynamic sequential {{rcounter::kl_cot_tier}} numbering:
    // skipped conditional tiers (rolls/payloads off) renumber seamlessly!
    const guidedOut = simulateLumiverseV1Turn(
      compiledPreset,
      { KL_CONTROL_MODE: 'guided' },
      makeCtx(),
    );
    const guidedCot = guidedOut.messages.find((m) => m.name?.includes('COT POSITIONING'))!;
    assert.ok(guidedCot.content.includes('**Tier 1: Signal & Request Resolution**'));
    assert.ok(guidedCot.content.includes('**Tier 5: Active Payloads & Surface Contracts**'));
    assert.ok(guidedCot.content.includes('**Tier 6: Fidelity Patch & Immediate Commit**'));
  });

  it('simulates Style stack + Bookworm Story Engine + Multi-Select Story Facets', () => {
    const out = simulateLumiverseV1Turn(
      compiledPreset,
      {
        KL_BASE_STYLE: 'procedural_analytical',
        KL_NARRATIVE_STYLE: 'psychological_omissive',
        KL_PROSE_LEVEL: '3',
        INTERIORITY_MODE: 'embedded',
        BOOKWORM_GENRE: 'thriller',
        BOOKWORM_SUBGENRES: ['noir', 'psychological', 'survival'],
        PROGRESS_MODE: 'fast',
        BOOKWORM_RUNTIME: 1,
      },
      makeCtx(),
    );
    assert.ok(out.preHistoryPrefix.includes('STORY ENGINE: THRILLER'));
    assert.ok(out.preHistoryPrefix.includes('STORY FACET: NOIR'));
    assert.ok(out.preHistoryPrefix.includes('STORY FACET: PSYCHOLOGICAL'));
    assert.ok(out.preHistoryPrefix.includes('STORY FACET: SURVIVAL'));
  });

  it('simulates Social Payloads + Swarm Studio + Decor & Scene Regexes', () => {
    const out = simulateLumiverseV1Turn(
      compiledPreset,
      {
        KL_SOCIAL_MODE: ['discord', 'phone', 'twitch'],
        KL_SOCIAL_SHELL: 1,
        KL_SOCIAL_ACTIONS: 1,
        KL_SWARM_STUDIO: 1,
        KL_SWARM_FEATURES: ['social', 'reuse'],
        KL_BRANCH_MODE: 'regex',
        KL_CHAPTER_MODE: 'regex',
        KL_WEATHER_HEADER: 1,
        KL_FOOTNOTES: 1,
        KL_SUBTEXT_SPECTROMETER: 1,
      },
      makeCtx(),
    );
    assert.ok(out.preHistoryPrefix.includes('<discord_payload_contract>'));
    assert.ok(out.preHistoryPrefix.includes('<phone_payload_contract>'));
    assert.ok(out.preHistoryPrefix.includes('<twitch_payload_contract>'));
    assert.ok(!out.preHistoryPrefix.includes('<instagram_payload_contract>'));
  });

  it('simulates Eros switch/case + Antagonist + DnD Mode + Chaos/Slowburn Roll Engines + Name Lottery', () => {
    const out = simulateLumiverseV1Turn(
      compiledPreset,
      {
        KL_NSFW_ENABLED: 1,
        KL_NSFW_STYLE: 'lewd',
        KL_NSFW_SFX: 1,
        INTIMACY_GATE: 'open',
        KL_VILLAIN_MODE: 'manual',
        KL_VILLAIN_ARCHETYPE: 'strategist',
        KL_VILLAIN_STAGE: '2',
        KL_DM_ENABLED: 1,
        KL_DM_SHEET: 1,
        KL_DM_PATHS: 1,
        KL_DM_DICE: 1,
        KL_PROSE_ROLL_MODE: 'stabilized',
        KL_EVENT_ROLL_MODE: 'chaos',
        KL_SLOWBURN_ROLL_MODE: 'balanced',
        KL_WILDCARD_MODE: 'rare',
        npc_name_locale: ['en', 'ja'],
      },
      makeCtx(),
    );
    assert.ok(out.preHistoryPrefix.includes('[CITRUS: Lewd]'));
    assert.ok(out.preHistoryPrefix.includes('STRATEGIST'));
    assert.ok(out.preHistoryPrefix.includes('<prose_roll_engine>'));
    assert.ok(out.preHistoryPrefix.includes('<event_roll_engine>'));
    assert.ok(out.preHistoryPrefix.includes('<slowburn_roll_engine>'));
    assert.ok(out.preHistoryPrefix.includes('F1: Tamara'));
    assert.ok(out.preHistoryPrefix.includes('F1: Momoka'));
    assert.ok(!out.preHistoryPrefix.includes('F1: Constanza'));
  });

  it('simulates model autorouting, characterTagTrigger, placementBinding switching, and foreach loops', () => {
    const out = simulateLumiverseV1Turn(
      compiledPreset,
      {
        KL_MODEL_AUTOROUTE: 1,
        KL_ANTHRO_REALISM: 1,
        cot_config: 'user_post_history',
        KL_CONSOLIDATION_MODE: 'always',
      },
      makeCtx({
        builtins: { model: 'deepseek-r1-0528', messageCount: '12' },
        characterTags: ['anthro'],
        chatVars: new Map([
          ['inv_lantern', '1|brass lantern'],
          ['inv_coin', '5|silver coins'],
        ]),
      }),
    );
    assert.ok(out.preHistoryPrefix.includes('Active adapter: deepseek'));
    // Bare `{{if .active_model_route == deepseek}}` fires in Vars Enforcement!
    const varsEnf = out.messages.find((m) => m.name?.includes('Vars Enforcement'))!;
    assert.ok(varsEnf.content.includes('[MODEL ROUTE]\nUse only contracts that actually resolved.'));
    // Character tag trigger activated Anthro Realism
    assert.ok(out.messages.some((m) => m.name?.includes('Anthro Realism')));
    // placementBinding dynamically moved COT POSITIONING to user post_history
    const cotMsg = out.messages.find((m) => m.name?.includes('COT POSITIONING'))!;
    assert.equal(cotMsg.role, 'user');
    assert.equal(cotMsg.position, 'post_history');
    // foreachMessage rendered recent history inside Consolidator
    assert.ok(out.preHistoryPrefix.includes('[USER 1] Ari steps onto the eastern bridge.'));

    // Without 'anthro' tag, Anthro Realism is skipped even when KL_ANTHRO_REALISM is ON
    const noTagOut = simulateLumiverseV1Turn(
      compiledPreset,
      { KL_ANTHRO_REALISM: 1 },
      makeCtx({ characterTags: [] }),
    );
    assert.ok(!noTagOut.messages.some((m) => m.name?.includes('Anthro Realism')));
  });

  it('produces byte-identical rendered prompts under pure compiler-generated deterministic UUIDv5 mode (useLegacyIds: false)', () => {
    const fresh = compilePreset(createKittyLotusPreset({ useLegacyIds: false }));
    assert.equal(fresh.diagnostics.filter((d) => d.level === 'error').length, 0);

    // Every block, variable, option, placementBinding, savedChildEnabled, and regex script gets a valid UUIDv5!
    const seenIds = new Set<string>();
    for (const blk of fresh.preset.blocks) {
      assert.match(blk.id, UUID_V5_REGEX, `Block "${blk.name}" should have a UUIDv5`);
      assert.ok(!seenIds.has(blk.id), `Duplicate block UUID ${blk.id}`);
      seenIds.add(blk.id);
      for (const v of blk.variables ?? []) {
        assert.match(v.id, UUID_V5_REGEX, `Variable "${v.name}" should have a UUIDv5`);
        for (const o of v.options ?? []) {
          assert.match(o.id, UUID_V5_REGEX, `Option "${v.name}:${o.value}" should have a UUIDv5`);
        }
      }
      if (blk.placementBinding) {
        assert.match(blk.placementBinding.variableId, UUID_V5_REGEX);
        for (const optId of Object.keys(blk.placementBinding.options)) {
          assert.match(optId, UUID_V5_REGEX);
        }
      }
    }
    for (const rx of fresh.preset.regex_scripts ?? []) {
      assert.match(rx.script_id, UUID_V5_REGEX, `Regex "${rx.name}" should have a UUIDv5`);
    }

    // Semantic output is STILL 100% byte-identical to upstream reference!
    assertSemanticParity('uuidv5-default', {}, fresh.preset);
    assertSemanticParity(
      'uuidv5-rich',
      {
        BOOKWORM_GENRE: 'mystery',
        BOOKWORM_SUBGENRES: ['noir'],
        KL_SOCIAL_MODE: ['discord', 'twitter'],
        cot_config: 'assistant_post_history',
        npc_name_locale: ['es'],
      },
      fresh.preset,
    );
  });

  it('safe minification strips README comments & extra whitespace while preserving paired {{trim}}...{{/trim}} semantics', () => {
    const minified = compilePreset(createKittyLotusPreset({ minify: 'safe' }));
    assert.ok(minified.stats.minifiedChars < minified.stats.rawChars);
    // 18KB README guide comment stripped cleanly while preserving the trailing {{setvar::...::}} resets
    assert.ok(!minified.preset.blocks[0]!.content.includes('{{//'));
    assert.ok(minified.preset.blocks[0]!.content.length < 300);
    assert.ok(minified.preset.blocks[0]!.content.includes('{{setvar::TRACK::}}'));
    const refOut = simulateLumiverseV1Turn(referencePreset, {}, makeCtx());
    const minOut = simulateLumiverseV1Turn(minified.preset, {}, makeCtx());
    const norm = (s: string) => s.replace(/[ \t]+$/gm, '').replace(/\n{2,}/g, '\n\n').trim();
    assert.equal(norm(minOut.preHistoryPrefix), norm(refOut.preHistoryPrefix));
    assert.equal(norm(minOut.postHistoryTail), norm(refOut.postHistoryTail));
  });

  it('emits a valid SillyTavern preset with canonical ST markers and base roles from the same plugin graph', () => {
    const st = emitSillyTavern(compiled, kittyLotusPreset);
    assert.equal(st.name, referencePreset.name);
    assert.equal(st.prompts.length, st.prompt_order[0]?.order.length);
    const ids = new Set(st.prompts.map((p) => p.identifier));
    assert.ok(ids.has('main'));
    assert.ok(ids.has('nsfw'));
    assert.ok(ids.has('chatHistory'));
    assert.ok(ids.has('worldInfoBefore'));
    assert.ok(ids.has('worldInfoAfter'));
    assert.ok(ids.has('enhanceDefinitions'));
    // Every role normalized to ST's 3 valid base roles (no assistant_append/user_append)
    for (const p of st.prompts) {
      assert.ok(
        p.role === 'system' || p.role === 'user' || p.role === 'assistant',
        `Unexpected ST role: ${p.role}`,
      );
    }
  });
});

describe('KittyLotus — Modularity on the Single Plugin + Slot Primitive', () => {
  it('cleanly tears out adapters, genres, subgenres, social platforms, locales, and regex packs across ALL slots', () => {
    const stripped = createKittyLotusPreset({
      useLegacyIds: false,
      adapters: defaultModelAdapters.filter((a) => a.name !== 'adapter:deepseek'),
      genres: defaultGenres.filter((g) => g.name !== 'genre:horror'),
      subgenres: defaultSubgenres.filter((s) => s.name !== 'subgenre:xianxia'),
      socialPlatforms: defaultSocialPlatforms.filter((p) => p.name !== 'social:twitch'),
      locales: defaultNameLocales.filter((l) => l.name !== 'locale:ja'),
      regexPacks: defaultRegexPacks.filter((r) => r.name !== 'regexPack:social_media_v2'),
    });

    const res = compilePreset(stripped);
    assert.equal(res.diagnostics.filter((d) => d.level === 'error').length, 0);

    // Regex pack torn out cleanly: 220 - 29 Social Media v2 scripts = 191
    assert.equal(res.preset.regex_scripts?.length, 191);

    // Dropdown & multiselect options updated automatically
    const modelRouting = res.preset.blocks.find((b) => b.name.includes('MODEL ROUTING'))!;
    const routeOpts = modelRouting.variables!.find((v) => v.name === 'KL_MODEL_ROUTE')!.options!;
    assert.ok(!routeOpts.some((o) => o.value === 'deepseek'));

    const decor = res.preset.blocks.find((b) => b.name.includes('DECOR & INTERACTION'))!;
    const socialOpts = decor.variables!.find((v) => v.name === 'KL_SOCIAL_MODE')!.options!;
    assert.ok(!socialOpts.some((o) => o.value === 'twitch'));

    // Cross-block guards and resolvers updated automatically
    const payloadWire = res.preset.blocks.find((b) => b.name.includes('Payload Wire Discipline'))!;
    assert.ok(!payloadWire.content.includes('KL_SOCIAL_MODE::ison::twitch'));

    const socialResolver = res.preset.blocks.find((b) => b.name.includes('Social Payload Resolver'))!;
    assert.ok(!socialResolver.content.includes('<twitch_payload_contract>'));

    const modelAdapter = res.preset.blocks.find((b) => b.name.includes('Model Adapter'))!;
    assert.ok(!modelAdapter.content.includes('{{case::deepseek}}'));

    const nameLottery = res.preset.blocks.find((b) => b.name.includes('Name Lottery'))!;
    assert.ok(!nameLottery.content.includes('::ison::ja'));
  });

  it('plugs in brand-new custom adapter, genre, social platform, name locale, and regex pack with ZERO hardcoded UUIDs', () => {
    const qwenAdapter = kittyModelAdapter({
      value: 'qwen',
      label: '[Qwen] Direct Prose Shim',
      matchPattern: 'qwen',
      body: '\n<ruleset_bias>\n[ANTI QWENISH]\nKeep prose direct and unsentimental.\n</ruleset_bias>\n',
    });

    const heistGenre = kittyGenre({
      value: 'heist',
      label: 'Heist',
      body: '\nSTORY ENGINE: HEIST\n- Every complication arises from timing, security, and crew friction.\n',
    });

    const redditSocial = kittySocialPlatform({
      value: 'reddit',
      label: 'Reddit thread',
      body: '\n<reddit_payload_contract>\n[REDDIT]\n[rdpost]body[/rdpost]\n</reddit_payload_contract>\n',
    });

    const deLocale = kittyNameLocale({
      value: 'de',
      label: 'Deutsch',
      body: '\nF1: {{random::Clara::Greta::Hanna}}\nM1: {{random::Lukas::Felix::Jonas}}\n',
    });

    const customPack = kittyRegexPack({
      key: 'custom_reddit_renderer',
      scripts: [
        {
          key: 'reddit_post_card',
          name: 'Reddit Post Card',
          find_regex: '\\[rdpost\\]([\\s\\S]*?)\\[/rdpost\\]',
          replace_string: '<article class="rd-post">$1</article>',
          flags: 'g',
          placement: ['ai_output'],
          disabled: false,
          folder: 'Custom Reddit',
          scope: 'global',
        },
      ],
    });

    const extended = createKittyLotusPreset({
      useLegacyIds: false,
      adapters: [...defaultModelAdapters, qwenAdapter],
      genres: [...defaultGenres, heistGenre],
      socialPlatforms: [...defaultSocialPlatforms, redditSocial],
      locales: [...defaultNameLocales, deLocale],
      regexPacks: [...defaultRegexPacks, customPack],
    });

    const res = compilePreset(extended);
    assert.equal(res.diagnostics.filter((d) => d.level === 'error').length, 0);
    assert.equal(res.preset.regex_scripts?.length, 221);
    const customRx = res.preset.regex_scripts!.find((r) => r.name === 'Reddit Post Card')!;
    assert.match(customRx.script_id, UUID_V5_REGEX);

    // Verify all 4 newly plugged modules fire live in simulation!
    const sim = simulateLumiverseV1Turn(
      res.preset,
      {
        KL_MODEL_AUTOROUTE: 1,
        BOOKWORM_GENRE: 'heist',
        KL_SOCIAL_MODE: ['reddit'],
        npc_name_locale: ['de'],
      },
      makeCtx({ builtins: { model: 'qwen-3-72b' } }),
    );
    assert.ok(sim.preHistoryPrefix.includes('Active adapter: qwen'));
    assert.ok(sim.preHistoryPrefix.includes('[ANTI QWENISH]'));
    assert.ok(sim.preHistoryPrefix.includes('STORY ENGINE: HEIST'));
    assert.ok(sim.preHistoryPrefix.includes('<reddit_payload_contract>'));
    assert.ok(sim.preHistoryPrefix.includes('F1: Clara'));
  });
});
