import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { assembleModularPreset } from '../compiler/assemble.ts';
import { definePreset, defineTracker } from '../compiler/dsl.ts';
import { simulateLumiverseV1Turn, type RuntimeContext } from '../compiler/simulator.ts';
import { emitSillyTavern } from '../compiler/targets/sillytavern.ts';
import { solaV51Preset } from '../src/sola/preset.ts';

describe('Modular Trackers, Addons & Extensions — Tear Out & Plug In', () => {
  it('cleanly tears out trackers, Easel addons, and extensions across ALL hook points', () => {
    const stripped = definePreset({
      ...solaV51Preset,
      // Tear out D20 Roleplay + Time Tracker
      trackers: solaV51Preset.trackers.filter(
        (t) => t.key !== 'd20_roleplay_system' && t.key !== 'time_tracker',
      ),
      // Tear out Story Catalyst [EASEL] + Sola's Marginalia
      addons: solaV51Preset.addons.filter(
        (a) => a.key !== 'story_catalyst_easel' && a.key !== 'sola_s_marginalia',
      ),
      // Tear out Now Playing extension
      extensions: solaV51Preset.extensions.filter((e) => e.key !== 'now_playing'),
    });

    const assembled = assembleModularPreset(stripped);
    const errors = assembled.diagnostics.filter((d) => d.level === 'error');
    assert.equal(errors.length, 0, JSON.stringify(errors));

    const { preset, context } = assembled;

    // 1. Removed blocks are gone from blocks[]
    const blockNames = preset.blocks.map((b) => b.name);
    assert.ok(!blockNames.some((n) => n.includes('D20 Roleplay')));
    assert.ok(!blockNames.some((n) => n.includes('Time Tracker')));
    assert.ok(!blockNames.some((n) => n.includes('Story Catalyst')));
    assert.ok(!blockNames.some((n) => n.includes('Marginalia')));
    assert.ok(!blockNames.some((n) => n.includes('Now Playing')));

    // 2. Last Word: This Turn's Rolls auto-removed because zero turnRoll hooks remain!
    assert.equal(context.turnRolls.length, 0);
    assert.ok(!blockNames.some((n) => n.includes('Last Word: This Turn')));

    // 3. UI switches automatically pruned from categories & root promptVariables
    const allUiVarNames = new Set(
      Object.values(preset.promptVariables).flatMap((bag) => Object.keys(bag)),
    );
    assert.ok(!allUiVarNames.has('on_d20_roleplay_system'));
    assert.ok(!allUiVarNames.has('on_time_tracker'));
    assert.ok(!allUiVarNames.has('on_story_catalyst_easel'));
    assert.ok(!allUiVarNames.has('on_sola_s_marginalia'));
    assert.ok(!allUiVarNames.has('on_now_playing'));
    assert.ok(!allUiVarNames.has('pick_music'));

    // 4. Block 00 state reset automatically pruned removed vars
    const block00 = preset.blocks[0]!;
    for (const removedVar of [
      'sola_opt_arrow',
      'sola_opt_date',
      'sola_easel_catalyst',
      'check_easel_catalyst',
      'easel_catalyst_field',
      'sola_opt_margin',
      'mod_margin',
      'check_margin',
      'sola_np_on',
    ]) {
      assert.ok(
        !block00.content.includes(`{{setvar::${removedVar}::}}`),
        `Block 00 should not contain removed var "${removedVar}"`,
      );
    }

    // 5. Secret Drawer, Zero Trackers, Easel, and Story Review updated automatically
    const secretDrawer = preset.blocks.find((b) => b.name.includes('Secret Drawer'))!;
    assert.ok(!secretDrawer.content.includes('sola_opt_date'));
    assert.ok(!secretDrawer.content.includes('sola_opt_arrow'));
    assert.ok(!secretDrawer.content.includes('sola_opt_margin'));
    assert.ok(!secretDrawer.content.includes('the footnote'));
    // Still has Chatterbox & the choices exemptions!
    assert.ok(secretDrawer.content.includes('(Chatterbox and the choices are exempt)'));

    const zeroTrackers = preset.blocks.find((b) => b.name.includes('Zero Trackers'))!;
    assert.ok(!zeroTrackers.content.includes('sola_opt_date'));
    assert.ok(!zeroTrackers.content.includes('sola_opt_arrow'));
    assert.ok(!zeroTrackers.content.includes('sola_opt_margin'));

    const easel = preset.blocks.find((b) => b.name.includes('Director Notes'))!;
    assert.ok(!easel.content.includes('check_easel_catalyst'));
    assert.ok(!easel.content.includes('easel_catalyst_field'));
    assert.ok(!easel.content.includes('check_margin'));

    // 6. Simulates cleanly at runtime with zero errors
    const sim = simulateLumiverseV1Turn(
      preset,
      { on_master_hud: 1, on_sola_chatterbox: 1, on_crossroads: 1 },
      { chatVars: new Map(), builtins: { user: 'Ari', char: 'Gawain' } },
    );
    assert.ok(sim.postHistoryTail.includes('(Chatterbox and the choices are exempt)'));
  });

  it('plugs in a brand-new custom tracker with opt + mod + check + turnRoll hooks automatically', () => {
    const reputationTracker = defineTracker({
      key: 'faction_reputation',
      id: '99990000-0000-7000-8000-000000000001',
      name: 'Faction Reputation 🏛️',
      switchVar: {
        id: '99990000-0000-7000-8000-000000000002',
        name: 'on_faction_reputation',
        label: 'Faction Reputation 🏛️',
        defaultValue: 0,
        description: 'Tracks standing and rumor shifts with major factions.',
      },
      optVar: 'sola_opt_reputation',
      modVar: 'mod_reputation',
      checkVar: 'check_reputation',
      reviewModGroup: 'presentation_hud',
      turnRoll: {
        guard: '{{getvar::sola_opt_reputation}}',
        label: 'Faction Rumor Roll',
        dice: '1d20',
      },
      content: `{{if::{{var::on_faction_reputation}}}}{{trim}}
{{setvar::mod_reputation::* reputation: reflect standing shifts with major factions.}}{{trim}}
{{setvar::check_reputation::* reputation: did faction standing move only on witnessed acts?}}{{trim}}
{{setvar::sola_opt_reputation::
## faction reputation tracker
goal: track standing with major guilds and houses.
I append {{getvar::tracker_location}}:
<reputation>
Guild: [Standing | Rumor]
</reputation>}}{{trim}}{{/if}}`,
    });

    const extended = definePreset({
      ...solaV51Preset,
      trackers: [...solaV51Preset.trackers, reputationTracker],
    });

    const assembled = assembleModularPreset(extended);
    assert.equal(assembled.diagnostics.filter((d) => d.level === 'error').length, 0);

    const { preset } = assembled;

    // Auto-wired into ALL 7 hook points!
    const block00 = preset.blocks[0]!;
    assert.ok(block00.content.includes('{{setvar::sola_opt_reputation::}}'));
    assert.ok(block00.content.includes('{{setvar::mod_reputation::}}'));
    assert.ok(block00.content.includes('{{setvar::check_reputation::}}'));

    const trackersCat = preset.blocks.find((b) => b.name.includes('TELEMETRY'))!;
    assert.ok(trackersCat.variables?.some((v) => v.name === 'on_faction_reputation'));
    assert.equal(preset.promptVariables[trackersCat.id]?.on_faction_reputation, 0);

    const secretDrawer = preset.blocks.find((b) => b.name.includes('Secret Drawer'))!;
    assert.ok(secretDrawer.content.includes('{{getvar::sola_opt_reputation}}'));

    const zeroTrackers = preset.blocks.find((b) => b.name.includes('Zero Trackers'))!;
    assert.ok(zeroTrackers.content.includes('{{setvar::sola_opt_reputation::}}'));
    assert.ok(zeroTrackers.content.includes('{{setvar::mod_reputation::}}'));
    assert.ok(zeroTrackers.content.includes('{{setvar::check_reputation::}}'));

    const easel = preset.blocks.find((b) => b.name.includes('Director Notes'))!;
    assert.ok(easel.content.includes('{{getvar::check_reputation}}'));

    const storyReview = preset.blocks.find((b) => b.name.includes("Sola's Story Review"))!;
    assert.ok(storyReview.content.includes('{{getvar::mod_reputation}}'));

    const turnRolls = preset.blocks.find((b) => b.name.includes('Last Word'))!;
    assert.ok(turnRolls.content.includes('Faction Rumor Roll: {{roll::1d20}}'));

    // Auto-wired into SillyTavern output too!
    const st = emitSillyTavern(assembled, extended);
    assert.ok(st.prompts.some((p) => p.identifier === reputationTracker.id));

    // Runtime simulation across 2 turns: ON on Turn 1 -> OFF on Turn 2 (zero leaked state!)
    const ctx: RuntimeContext = {
      chatVars: new Map(),
      builtins: { user: 'Ari', char: 'Gawain' },
      rollFn: () => '19',
    };

    const turn1 = simulateLumiverseV1Turn(
      preset,
      { on_faction_reputation: 1, on_sola_s_easel_director_note: 1, on_sola_s_story_review: 1 },
      ctx,
    );
    assert.ok(turn1.postHistoryTail.includes('## faction reputation tracker'));
    assert.ok(turn1.postHistoryTail.includes('did faction standing move only on witnessed acts?'));
    assert.ok(turn1.postHistoryTail.includes('reflect standing shifts with major factions.'));
    assert.ok(turn1.postHistoryTail.includes('Faction Rumor Roll: 19'));

    // Turn 2: toggle OFF -> Block 00 wipes every hook var cleanly
    const turn2 = simulateLumiverseV1Turn(
      preset,
      { on_faction_reputation: 0, on_sola_s_easel_director_note: 1, on_sola_s_story_review: 1 },
      ctx,
    );
    assert.ok(!turn2.postHistoryTail.includes('## faction reputation tracker'));
    assert.ok(!turn2.postHistoryTail.includes('did faction standing move only on witnessed acts?'));
    assert.ok(!turn2.postHistoryTail.includes('reflect standing shifts with major factions.'));
    assert.ok(!turn2.postHistoryTail.includes('Faction Rumor Roll'));
  });

  it('enforces KV-cache hygiene errors in strict mode when pre_history contains dynamic macros', () => {
    const strictPreset = definePreset({
      ...solaV51Preset,
      cacheHygieneMode: 'strict',
    });
    const assembled = assembleModularPreset(strictPreset);
    const hygieneErrors = assembled.diagnostics.filter(
      (d) => d.level === 'error' && d.code === 'KV_DYNAMIC_MACRO_IN_PRE_HISTORY',
    );
    assert.ok(hygieneErrors.length >= 1, 'Expected strict KV-cache hygiene error for pre_history {{random}}');
  });

  it('blocks Block 00 state reset from wiping any UI control variable', () => {
    const badTracker = defineTracker({
      key: 'bad_collision',
      id: '99990000-0000-7000-8000-000000000099',
      name: 'Bad Collision Tracker',
      switchVar: {
        id: '99990000-0000-7000-8000-000000000098',
        name: 'on_bad_collision',
        label: 'Bad Collision',
        defaultValue: 0,
      },
      optVar: 'on_bad_collision', // intentionally collides with UI switch name
      content: '{{if::{{var::on_bad_collision}}}}{{setvar::on_bad_collision::oops}}{{/if}}',
    });

    const assembled = assembleModularPreset(
      definePreset({
        ...solaV51Preset,
        trackers: [...solaV51Preset.trackers, badTracker],
      }),
    );
    assert.ok(
      assembled.diagnostics.some(
        (d) => d.level === 'error' && d.code === 'RESET_WIPES_UI_VAR',
      ),
    );
  });
});
