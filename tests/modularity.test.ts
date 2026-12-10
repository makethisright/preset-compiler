import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { compilePreset } from '../compiler/engine.ts';
import { getVar, md, setVar, trim, uiVar, when } from '../compiler/macros.ts';
import { simulateLumiverseV1Turn, type RuntimeContext } from '../compiler/simulator.ts';
import { emitSillyTavern } from '../compiler/targets/sillytavern.ts';
import { minimalPreset } from '../src/minimal/preset.ts';
import { defaultAddons } from '../src/sola/addons/index.ts';
import { solaTracker } from '../src/sola/dsl.ts';
import { defaultExtensions } from '../src/sola/extensions/index.ts';
import { createSolaPreset } from '../src/sola/preset.ts';
import { defaultTrackers } from '../src/sola/trackers/index.ts';

const UUID_V5_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-5[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

describe('Single-Primitive Compiler — Modularity, Deterministic UUIDs & Hygiene', () => {
  it('cleanly tears out trackers, Easel addons, and extensions across ALL userland slots', () => {
    const stripped = createSolaPreset({
      trackers: defaultTrackers.filter(
        (t) => t.name !== 'tracker:d20_roleplay_system' && t.name !== 'tracker:time_tracker',
      ),
      addons: defaultAddons.filter(
        (a) => a.name !== 'easel:story_catalyst_easel' && a.name !== 'addon:sola_s_marginalia',
      ),
      extensions: defaultExtensions.filter((e) => e.name !== 'addon:now_playing'),
    });

    const compiled = compilePreset(stripped);
    const errors = compiled.diagnostics.filter((d) => d.level === 'error');
    assert.equal(errors.length, 0, JSON.stringify(errors));

    const { preset } = compiled;
    const blockNames = preset.blocks.map((b) => b.name);
    assert.ok(!blockNames.some((n) => n.includes('D20 Roleplay')));
    assert.ok(!blockNames.some((n) => n.includes('Time Tracker')));
    assert.ok(!blockNames.some((n) => n.includes('Story Catalyst')));
    assert.ok(!blockNames.some((n) => n.includes('Marginalia')));
    assert.ok(!blockNames.some((n) => n.includes('Now Playing')));
    // Last Word: This Turn's Rolls auto-omitted when zero turnRoll hooks remain!
    assert.ok(!blockNames.some((n) => n.includes('Last Word: This Turn')));

    const allUiVarNames = new Set(
      Object.values(preset.promptVariables).flatMap((bag) => Object.keys(bag)),
    );
    assert.ok(!allUiVarNames.has('on_d20_roleplay_system'));
    assert.ok(!allUiVarNames.has('on_time_tracker'));
    assert.ok(!allUiVarNames.has('on_story_catalyst_easel'));
    assert.ok(!allUiVarNames.has('on_sola_s_marginalia'));
    assert.ok(!allUiVarNames.has('on_now_playing'));

    const block00 = preset.blocks[0]!;
    for (const removedVar of ['sola_opt_arrow', 'sola_opt_date', 'sola_easel_catalyst', 'sola_opt_margin']) {
      assert.ok(!block00.content.includes(`{{setvar::${removedVar}::}}`));
    }

    const secretDrawer = preset.blocks.find((b) => b.name.includes('Secret Drawer'))!;
    assert.ok(secretDrawer.content.includes('(Chatterbox and the choices are exempt)'));
    assert.ok(!secretDrawer.content.includes('the footnote'));
  });

  it('plugs in a custom readable tracker with opt + mod + check + turnRoll hooks and ZERO hardcoded UUIDs', () => {
    const reputationTracker = solaTracker({
      key: 'faction_reputation',
      name: 'Faction Reputation 🏛️',
      switchName: 'on_faction_reputation',
      description: 'Tracks standing and rumor shifts with major factions.',
      optVar: 'sola_opt_reputation',
      modVar: 'mod_reputation',
      checkVar: 'check_reputation',
      turnRoll: {
        guard: getVar('sola_opt_reputation'),
        label: 'Faction Rumor Roll',
        dice: '1d20',
      },
      content:
        when(
          uiVar('on_faction_reputation'),
          [
            trim,
            setVar('mod_reputation', '* reputation: reflect standing shifts with major factions.'),
            setVar('check_reputation', '* reputation: did standing move only on witnessed acts?'),
            setVar(
              'sola_opt_reputation',
              '\n' +
                md`
                  ## faction reputation tracker
                  goal: track standing with major guilds and houses.
                  I append ${getVar('tracker_location')}:
                  <reputation>
                  Guild: [Standing | Rumor]
                  </reputation>
                `,
            ),
          ].join('\n'),
        ),
    });

    const extendedDef = createSolaPreset({
      trackers: [...defaultTrackers, reputationTracker],
    });
    const compiled = compilePreset(extendedDef);
    assert.equal(compiled.diagnostics.filter((d) => d.level === 'error').length, 0);

    const { preset } = compiled;

    // Auto-generated deterministic UUIDv5 (no UUID passed in solaTracker!)
    const trackerBlock = preset.blocks.find((b) => b.name === 'Faction Reputation 🏛️')!;
    assert.match(trackerBlock.id, UUID_V5_REGEX);

    // Auto-wired across Block 00, Category 11, Secret Drawer, Zero Trackers, Easel, Story Review, Turn Rolls, SillyTavern!
    assert.ok(preset.blocks[0]!.content.includes('{{setvar::sola_opt_reputation::}}'));
    assert.ok(preset.blocks[0]!.content.includes('{{setvar::mod_reputation::}}'));
    assert.ok(preset.blocks[0]!.content.includes('{{setvar::check_reputation::}}'));

    const trackersCat = preset.blocks.find((b) => b.name.includes('TELEMETRY'))!;
    const repVar = trackersCat.variables!.find((v) => v.name === 'on_faction_reputation')!;
    assert.match(repVar.id, UUID_V5_REGEX);

    const st = emitSillyTavern(compiled, extendedDef);
    assert.ok(st.prompts.some((p) => p.identifier === trackerBlock.id));

    // Multi-turn simulation: ON -> OFF leaves zero leaked state
    const ctx: RuntimeContext = {
      chatVars: new Map(),
      builtins: { user: 'Ari', char: 'Gawain' },
      rollFn: () => '19',
    };
    const t1 = simulateLumiverseV1Turn(
      preset,
      { on_faction_reputation: 1, on_sola_s_easel_director_note: 1, on_sola_s_story_review: 1 },
      ctx,
    );
    assert.ok(t1.postHistoryTail.includes('## faction reputation tracker'));
    assert.ok(t1.postHistoryTail.includes('did standing move only on witnessed acts?'));
    assert.ok(t1.postHistoryTail.includes('reflect standing shifts with major factions.'));
    assert.ok(t1.postHistoryTail.includes('Faction Rumor Roll: 19'));

    const t2 = simulateLumiverseV1Turn(
      preset,
      { on_faction_reputation: 0, on_sola_s_easel_director_note: 1, on_sola_s_story_review: 1 },
      ctx,
    );
    assert.ok(!t2.postHistoryTail.includes('## faction reputation tracker'));
    assert.ok(!t2.postHistoryTail.includes('Faction Rumor Roll'));
  });

  it('generates stable, collision-free deterministic UUIDv5s unaffected by adding/removing unrelated modules', () => {
    const a = compilePreset(createSolaPreset({ useLegacyIds: false }));
    const b = compilePreset(
      createSolaPreset({
        useLegacyIds: false,
        trackers: defaultTrackers.filter((t) => t.name !== 'tracker:time_tracker'),
      }),
    );

    const seen = new Set<string>();
    for (const blk of a.preset.blocks) {
      assert.match(blk.id, UUID_V5_REGEX, `Block "${blk.name}" should have a UUIDv5`);
      assert.ok(!seen.has(blk.id), `Duplicate UUID ${blk.id}`);
      seen.add(blk.id);
    }

    // Unrelated block (Character Matrix) keeps the EXACT same UUID even after Time Tracker is removed
    const cmA = a.preset.blocks.find((x) => x.name.includes('Character Matrix'))!;
    const cmB = b.preset.blocks.find((x) => x.name.includes('Character Matrix'))!;
    assert.equal(cmA.id, cmB.id);
  });

  it('compiles the lean minimal preset with strict KV-cache hygiene, tiny token budget, and clean voice/rule toggling', () => {
    const compiled = compilePreset(minimalPreset);
    assert.equal(compiled.diagnostics.length, 0, JSON.stringify(compiled.diagnostics));

    const ctx: RuntimeContext = { chatVars: new Map(), builtins: { user: 'Ari' } };
    const t1 = simulateLumiverseV1Turn(compiled.preset, {}, ctx);
    assert.ok(t1.preHistoryPrefix.includes('tactile, concrete prose'));
    assert.ok(t1.preHistoryPrefix.includes('Never write dialogue'));
    assert.ok(!t1.preHistoryPrefix.includes('independent motives'));
    assert.ok(t1.postHistoryTail.includes('Did I leave Ari free'));
    // Lean footprint (< 1,500 chars total!)
    assert.ok(t1.preHistoryPrefix.length + t1.postHistoryTail.length < 1500);

    // Switch voice to noir + toggle agency OFF + anti_orbit ON
    const t2 = simulateLumiverseV1Turn(
      compiled.preset,
      { pick_voice: 'noir', on_agency: 0, on_anti_orbit: 1 },
      ctx,
    );
    assert.ok(t2.preHistoryPrefix.includes('sharp, low-lit, unsentimental'));
    assert.ok(!t2.preHistoryPrefix.includes('tactile, concrete prose'));
    assert.ok(!t2.preHistoryPrefix.includes('Never write dialogue'));
    assert.ok(t2.preHistoryPrefix.includes('independent motives'));
  });

  it('enforces KV-cache hygiene errors in strict mode and blocks Block 00 from wiping UI controls', () => {
    const strictSola = compilePreset(createSolaPreset({ cacheHygieneMode: 'strict' }));
    assert.ok(
      strictSola.diagnostics.some(
        (d) => d.level === 'error' && d.code === 'KV_DYNAMIC_MACRO_IN_PRE_HISTORY',
      ),
    );

    const badTracker = solaTracker({
      key: 'bad_collision',
      name: 'Bad Collision',
      switchName: 'on_bad_collision',
      optVar: 'on_bad_collision',
      content: '{{if::{{var::on_bad_collision}}}}{{setvar::on_bad_collision::oops}}{{/if}}',
    });
    const badCompiled = compilePreset(
      createSolaPreset({ trackers: [...defaultTrackers, badTracker] }),
    );
    assert.ok(
      badCompiled.diagnostics.some((d) => d.level === 'error' && d.code === 'RESET_WIPES_UI_VAR'),
    );
  });
});
