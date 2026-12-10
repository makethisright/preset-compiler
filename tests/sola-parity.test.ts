import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import { compilePreset } from '../compiler/engine.ts';
import { simulateLumiverseV1Turn, type RuntimeContext } from '../compiler/simulator.ts';
import { emitSillyTavern } from '../compiler/targets/sillytavern.ts';
import type { LumiverseV1Preset } from '../compiler/types.ts';
import { createSolaPreset, solaV51Preset } from '../src/sola/preset.ts';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const REF_PATH = path.join(ROOT, 'reference', 'sola-v5.1-flame-lumi.json');

const referencePreset = JSON.parse(fs.readFileSync(REF_PATH, 'utf8')) as LumiverseV1Preset;
const compiled = compilePreset(solaV51Preset);
const compiledPreset = compiled.preset;

const BASE_BUILTINS: Record<string, string> = {
  user: 'Ari',
  char: 'Gawain',
  persona: 'A tired traveler carrying a brass lantern.',
  description: 'Gawain is a watch captain with steady hands and dry humor.',
  personality: 'Guarded, practical, loyal.',
  mesExamples: 'Gawain: "Keep the lantern low."',
  scenario: 'Dusk on the eastern bridge.',
  spotify_is_playing: 'true',
  spotify_track_name: 'Nocturne in F Minor',
  spotify_artists: 'Chopin',
  spotify_audio_attached: 'false',
  spotify_has_lyrics: 'false',
  pocket_trackers: 'Gold: 12 | Stamina: 8/10',
};

function makeCtx(): RuntimeContext {
  return {
    chatVars: new Map(),
    builtins: { ...BASE_BUILTINS },
    rollFn: () => '14',
    randomFn: (choices) => choices[0] ?? '',
  };
}

function assertSemanticParity(
  label: string,
  overrides: Record<string, string | number>,
  candidate: LumiverseV1Preset = compiledPreset,
): void {
  const refOut = simulateLumiverseV1Turn(referencePreset, overrides, makeCtx());
  const compOut = simulateLumiverseV1Turn(candidate, overrides, makeCtx());

  assert.equal(compOut.messages.length, refOut.messages.length, `[${label}] block count mismatch`);
  assert.equal(compOut.preHistoryPrefix, refOut.preHistoryPrefix, `[${label}] pre_history mismatch`);
  assert.equal(compOut.postHistoryTail, refOut.postHistoryTail, `[${label}] post/in_history mismatch`);
}

describe('Sola V5.1 Flame Lumi — Exact Structural & Semantic Parity', () => {
  it('matches reference Lumiverse schemaVersion: 1 block topology and UI variables 1:1', () => {
    assert.equal(compiledPreset.schemaVersion, 1);
    assert.equal(compiledPreset.name, referencePreset.name);
    assert.equal(compiledPreset.blocks.length, referencePreset.blocks.length);

    for (let i = 0; i < referencePreset.blocks.length; i++) {
      const refB = referencePreset.blocks[i]!;
      const compB = compiledPreset.blocks[i]!;
      assert.equal(compB.id, refB.id, `Block [${i}] id mismatch`);
      assert.equal(compB.name, refB.name, `Block [${i}] name mismatch`);
      assert.equal(compB.role, refB.role, `Block [${i}] role mismatch`);
      assert.equal(compB.position, refB.position, `Block [${i}] position mismatch`);
      assert.equal(compB.depth, refB.depth, `Block [${i}] depth mismatch`);
      assert.equal(compB.marker, refB.marker, `Block [${i}] marker mismatch`);
      assert.equal(compB.group, refB.group, `Block [${i}] group mismatch`);
      assert.deepEqual(compB.variables ?? [], refB.variables ?? [], `Block [${i}] variables mismatch`);
    }

    for (const refB of referencePreset.blocks) {
      for (const v of refB.variables ?? []) {
        const refEffective = referencePreset.promptVariables?.[refB.id]?.[v.name] ?? v.defaultValue;
        const compEffective = compiledPreset.promptVariables?.[refB.id]?.[v.name] ?? v.defaultValue;
        assert.equal(compEffective, refEffective, `Effective default mismatch for ${refB.name} -> ${v.name}`);
      }
    }
  });

  it('produces byte-identical rendered prompts under default Sola V5.1 settings', () => {
    assertSemanticParity('default', {});
  });

  it('produces byte-identical rendered prompts with Golden Sola + ALL 15 trackers + ALL Easel addons + D20 rolls ON', () => {
    assertSemanticParity('all-trackers-and-easel', {
      pick_mind: 'golden_sola',
      on_npc_roster: 1,
      on_char_matrix: 1,
      on_bond_chemistry: 1,
      on_feeling_engine: 1,
      on_thought_engine: 1,
      on_heart_engine: 1,
      on_bodies: 1,
      on_sola_s_board: 1,
      on_wardrobe_tracker: 1,
      on_carried_inventory: 1,
      on_active_scene_facts: 1,
      on_time_tracker: 1,
      on_director_notebook: 1,
      on_tempo_agitator: 1,
      on_d20_roleplay_system: 1,
      on_master_hud: 1,
      on_hud_tracker_summary: 1,
      on_sola_s_easel_director_note: 1,
      on_easel_open_world: 1,
      on_act_consequence_easel: 1,
      on_story_novelty_easel: 1,
      on_story_catalyst_easel: 1,
      on_scholars_gloss_easel: 1,
      on_sola_s_marginalia: 1,
      on_crossroads: 1,
    });
  });

  it('produces byte-identical rendered prompts under Zero Trackers kill-switch', () => {
    assertSemanticParity('zero-trackers', {
      pick_mind: 'velvet_sola',
      on_zero_trackers: 1,
      on_d20_roleplay_system: 1,
      on_story_catalyst_easel: 1,
      on_sola_s_marginalia: 1,
    });
  });

  it('produces byte-identical rendered prompts under Zero HTML kill-switch', () => {
    assertSemanticParity('zero-html', {
      pick_mind: 'scholar_sola',
      on_zero_html: 1,
    });
  });

  it('produces byte-identical rendered prompts with So No HUD + Marginalia + Crossroads', () => {
    assertSemanticParity('so-no-hud', {
      pick_mind: 'gremlin_sola',
      on_so_no_hud: 1,
      on_master_hud: 0,
      on_sola_s_marginalia: 1,
      on_crossroads: 1,
      on_time_tracker: 1,
    });
  });

  it('produces byte-identical rendered prompts with Lightning Review + Now Playing + Pocket Trackers', () => {
    assertSemanticParity('lightning-and-extensions', {
      pick_mind: 'mystic_sola',
      on_sola_s_story_review: 0,
      on_lightning_story_review: 1,
      on_now_playing: 1,
      pick_music: 'spotify',
      on_pocket_trackers: 1,
    });
  });

  it('safe minification strips comments & redundant whitespace while preserving semantic output', () => {
    const minified = compilePreset(createSolaPreset({ minify: 'safe' }));
    assert.ok(minified.stats.minifiedChars < minified.stats.rawChars);
    // Comments removed from compiled artifact
    assert.ok(!minified.preset.blocks[0]!.content.includes('{{//'));
    // Runtime output remains semantically equivalent (only trailing/redundant blank-line trimming)
    const refOut = simulateLumiverseV1Turn(referencePreset, {}, makeCtx());
    const minOut = simulateLumiverseV1Turn(minified.preset, {}, makeCtx());
    assert.equal(minOut.messages.length, refOut.messages.length);
    assert.equal(
      minOut.preHistoryPrefix.replace(/\n{2,}/g, '\n\n').trim(),
      refOut.preHistoryPrefix.replace(/\n{2,}/g, '\n\n').trim(),
    );
  });

  it('emits a valid SillyTavern preset from the exact same plugin graph', () => {
    const st = emitSillyTavern(compiled, solaV51Preset);
    assert.equal(st.name, referencePreset.name);
    assert.equal(st.prompt_order[0]?.character_id, 100001);
    assert.equal(st.prompts.length, st.prompt_order[0]?.order.length);
    const ids = new Set(st.prompts.map((p) => p.identifier));
    assert.ok(ids.has('chatHistory'));
    assert.ok(ids.has('01a0e4d9-d86c-7000-895f-e7f0182f7eb6'));
  });
});
