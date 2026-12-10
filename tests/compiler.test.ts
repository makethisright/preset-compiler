import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import { compilePreset } from '../compiler/build.ts';
import {
  simulateLumiverseTurn,
  simulateSillyTavernTurn,
  type RuntimeContext,
} from '../compiler/simulator.ts';
import { MIND_BUNDLE_KEYS } from '../compiler/types.ts';

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC_DIR = path.join(ROOT_DIR, 'src');
const SCHEMA_DIR = path.join(ROOT_DIR, 'schema');

function copyDirRecursive(src: string, dest: string): void {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(s, d);
    } else {
      fs.copyFileSync(s, d);
    }
  }
}

function withTempFixture(fn: (tmpSrc: string, tmpOut: string) => void): void {
  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'preset-compiler-test-'));
  const tmpSrc = path.join(tmpRoot, 'src');
  const tmpOut = path.join(tmpRoot, 'dist');
  copyDirRecursive(SRC_DIR, tmpSrc);
  try {
    fn(tmpSrc, tmpOut);
  } finally {
    fs.rmSync(tmpRoot, { recursive: true, force: true });
  }
}

describe('Preset Compiler — Core Compilation & Schema Compliance', () => {
  it('compiles reference src/ into valid Lumiverse (schemaVersion: 1) and SillyTavern artifacts', () => {
    const result = compilePreset({
      srcDir: SRC_DIR,
      schemaDir: SCHEMA_DIR,
      outDir: path.join(os.tmpdir(), 'unused'),
      checkOnly: true,
    });

    assert.equal(result.ok, true, JSON.stringify(result.diagnostics, null, 2));
    assert.ok(result.lumiverse);
    assert.ok(result.sillytavern);

    // Lumiverse schemaVersion & Block 00 invariants
    const lumi = result.lumiverse;
    assert.equal(lumi.schemaVersion, 1);
    const block00 = lumi.blocks[0]!;
    assert.equal(block00.id, '00_state_reset');
    assert.equal(block00.position, 'pre_history');
    assert.equal(block00.depth, 0);
    assert.ok(block00.variables && block00.variables.length > 1);

    // UI selector for pick_mind with all 3 Minds (including Markdown velvet_sola.md)
    const mindVar = block00.variables.find((v) => v.name === 'pick_mind');
    assert.ok(mindVar && mindVar.type === 'select');
    assert.equal(mindVar.defaultValue, 'golden_sola');
    assert.deepEqual(
      mindVar.options.map((o) => o.value),
      ['golden_sola', 'velvet_sola', 'gremlin_sola'],
    );

    // Optional module switches exist with 0 | 1 defaults
    const rhythmSwitch = block00.variables.find((v) => v.name === 'sw_rhythm');
    assert.ok(rhythmSwitch && rhythmSwitch.type === 'switch');
    assert.equal(rhythmSwitch.defaultValue, 1);

    const trackerSwitch = block00.variables.find((v) => v.name === 'sw_scene_tracker');
    assert.ok(trackerSwitch && trackerSwitch.type === 'switch');
    assert.equal(trackerSwitch.defaultValue, 0);

    // Block 00 resets every Mind bundle var + every core/opt/mod/check hook var, and NEVER resets UI controls
    for (const key of MIND_BUNDLE_KEYS) {
      assert.ok(
        block00.content.includes(`{{setvar::${key}::}}{{trim}}`),
        `Block 00 missing reset for mind var "${key}"`,
      );
    }
    assert.ok(block00.content.includes('{{setvar::opt_rhythm::}}{{trim}}'));
    assert.ok(block00.content.includes('{{setvar::mod_rhythm::}}{{trim}}'));
    assert.ok(block00.content.includes('{{setvar::check_rhythm::}}{{trim}}'));
    assert.ok(!block00.content.includes('{{setvar::pick_mind::}}'));
    assert.ok(!block00.content.includes('{{setvar::sw_rhythm::}}'));

    // SillyTavern structure invariants
    const st = result.sillytavern;
    assert.equal(st.prompt_order[0]?.character_id, 100001);
    assert.equal(st.prompts.length, st.prompt_order[0]?.order.length);
    const stPromptIds = new Set(st.prompts.map((p) => p.identifier));
    assert.ok(stPromptIds.has('00_state_reset'));
    assert.ok(stPromptIds.has('mind_golden_sola'));
    assert.ok(stPromptIds.has('mind_velvet_sola'));
    assert.ok(stPromptIds.has('mod_rhythm'));
    assert.ok(stPromptIds.has('chatHistory'));
  });
});

describe('Runtime Simulator — Multi-Turn Reset, Zero-Token Toggles & Target Parity', () => {
  it('Lumiverse: wipes stale state across turns, switches Minds cleanly, and injects 0 tokens when disabled', () => {
    const { lumiverse } = compilePreset({
      srcDir: SRC_DIR,
      schemaDir: SCHEMA_DIR,
      outDir: path.join(os.tmpdir(), 'unused'),
      target: 'lumiverse',
      checkOnly: true,
    });
    assert.ok(lumiverse);

    const ctx: RuntimeContext = {
      chatVars: new Map(),
      builtins: { user: 'Ari', lastMessage: 'She sets the lantern down.' },
    };

    // Turn 1: golden_sola + rhythm ON + dynamic_world ON + scene_tracker ON
    const turn1 = simulateLumiverseTurn(
      lumiverse,
      {
        pick_mind: 'golden_sola',
        sw_rhythm: 1,
        sw_idiolect: 1,
        sw_dynamic_world: 1,
        sw_scene_tracker: 1,
      },
      ctx,
    );

    assert.ok(turn1.preHistoryPrefix.includes('invested creative partner'));
    assert.ok(turn1.preHistoryPrefix.includes('[PROSE RHYTHM]'));
    assert.ok(turn1.preHistoryPrefix.includes('[CHARACTER IDIOLECT]'));
    assert.ok(turn1.preHistoryPrefix.includes('[DYNAMIC WORLD]'));
    assert.ok(turn1.postHistoryTail.includes('[SCENE TRACKER]'));
    assert.ok(turn1.postHistoryTail.includes('She sets the lantern down.'));
    assert.ok(turn1.postHistoryTail.includes('Rhythm: Do consecutive sentences vary'));
    assert.ok(turn1.postHistoryTail.includes('Beat check:'));

    // Ensure no unexpanded macros leaked into output
    assert.ok(!turn1.preHistoryPrefix.includes('{{'));
    assert.ok(!turn1.postHistoryTail.includes('{{'));

    // Turn 2: Switch Mind to velvet_sola (authored in Markdown!), toggle rhythm, dynamic_world, scene_tracker OFF
    const turn2 = simulateLumiverseTurn(
      lumiverse,
      {
        pick_mind: 'velvet_sola',
        sw_rhythm: 0,
        sw_idiolect: 0,
        sw_anti_orbiting: 0,
        sw_dynamic_world: 0,
        sw_scene_tracker: 0,
        sw_anti_echo: 0,
        sw_no_meta_summary: 0,
      },
      ctx,
    );

    // Velvet Sola active, Golden Sola completely wiped
    assert.ok(turn2.preHistoryPrefix.includes('quiet intensity and deliberate restraint'));
    assert.ok(!turn2.preHistoryPrefix.includes('invested creative partner'));
    assert.ok(turn2.postHistoryTail.includes('Pressure check:'));
    assert.ok(!turn2.postHistoryTail.includes('Beat check:'));

    // Disabled optional modules leaked ZERO state into opt, mod, OR check buckets!
    assert.ok(!turn2.preHistoryPrefix.includes('[PROSE RHYTHM]'));
    assert.ok(!turn2.preHistoryPrefix.includes('[DYNAMIC WORLD]'));
    assert.ok(!turn2.postHistoryTail.includes('Vary sentence length'));
    assert.ok(!turn2.postHistoryTail.includes('Rhythm: Do consecutive'));
    assert.ok(!turn2.postHistoryTail.includes('[SCENE TRACKER]'));
    assert.equal(ctx.chatVars.get('opt_rhythm'), '');
    assert.equal(ctx.chatVars.get('mod_rhythm'), '');
    assert.equal(ctx.chatVars.get('check_rhythm'), '');

    // Disabled <active_modules> collapses cleanly with zero extra blank lines
    assert.ok(turn2.preHistoryPrefix.includes('<active_modules>\n</active_modules>'));
  });

  it('Lumiverse & SillyTavern produce byte-identical rendered prompts under matching toggles', () => {
    const { lumiverse, sillytavern } = compilePreset({
      srcDir: SRC_DIR,
      schemaDir: SCHEMA_DIR,
      outDir: path.join(os.tmpdir(), 'unused'),
      checkOnly: true,
    });
    assert.ok(lumiverse && sillytavern);

    const builtins = { user: 'Ari', lastMessage: 'Rain taps the windowpane.' };
    const lumiTurn = simulateLumiverseTurn(
      lumiverse,
      {
        pick_mind: 'gremlin_sola',
        sw_rhythm: 1,
        sw_idiolect: 0,
        sw_anti_orbiting: 1,
        sw_dynamic_world: 0,
        sw_scene_tracker: 1,
        sw_anti_echo: 1,
        sw_no_meta_summary: 0,
      },
      { chatVars: new Map(), builtins },
    );

    const stTurn = simulateSillyTavernTurn(
      sillytavern,
      {
        mind_golden_sola: false,
        mind_velvet_sola: false,
        mind_gremlin_sola: true,
        mod_rhythm: true,
        mod_idiolect: false,
        mod_anti_orbiting: true,
        mod_dynamic_world: false,
        mod_scene_tracker: true,
        mod_anti_echo: true,
        mod_no_meta_summary: false,
      },
      { chatVars: new Map(), builtins },
    );

    assert.equal(stTurn.preHistoryPrefix, lumiTurn.preHistoryPrefix);
    assert.equal(stTurn.postHistoryTail, lumiTurn.postHistoryTail);
  });

  it('KV-Cache Hygiene: static pre_history prefix stays byte-for-byte identical across turns even as dynamic post_history state changes', () => {
    const { lumiverse } = compilePreset({
      srcDir: SRC_DIR,
      schemaDir: SCHEMA_DIR,
      outDir: path.join(os.tmpdir(), 'unused'),
      target: 'lumiverse',
      checkOnly: true,
    });
    assert.ok(lumiverse);

    const ctx: RuntimeContext = {
      chatVars: new Map(),
      builtins: { user: 'Ari', lastMessage: 'Turn 1 dialogue.' },
    };

    const t1 = simulateLumiverseTurn(lumiverse, { sw_scene_tracker: 1 }, ctx);

    ctx.builtins = { user: 'Ari', lastMessage: 'Turn 2 completely different action.' };
    const t2 = simulateLumiverseTurn(lumiverse, { sw_scene_tracker: 1 }, ctx);

    // Static prefix MUST be byte-for-byte identical (100% KV-cache hit!)
    assert.equal(t1.preHistoryPrefix, t2.preHistoryPrefix);
    // While dynamic post-history tail reflects the new turn!
    assert.notEqual(t1.postHistoryTail, t2.postHistoryTail);
    assert.ok(t2.postHistoryTail.includes('Turn 2 completely different action.'));
  });
});

describe('Compile-Time Validation & KV-Cache Hygiene Linter', () => {
  it('rejects randomized/per-turn macros inside static pre_history opt hooks', () => {
    withTempFixture((tmpSrc, tmpOut) => {
      const badMod = path.join(tmpSrc, 'modules', 'prose', 'bad_random.yaml');
      fs.writeFileSync(
        badMod,
        [
          'id: bad_random',
          'name: Bad Random Module',
          'category: prose',
          'mode: optional',
          'cacheScope: static',
          'description: Accidentally injects {{random}} into static pre_history.',
          'hooks:',
          '  opt: "Pick tone: {{random::tense::calm}}"',
        ].join('\n'),
        'utf8',
      );

      const res = compilePreset({ srcDir: tmpSrc, schemaDir: SCHEMA_DIR, outDir: tmpOut });
      assert.equal(res.ok, false);
      assert.ok(
        res.diagnostics.some((d) => d.code === 'KV_DYNAMIC_MACRO_IN_STATIC_HOOK'),
        `Expected KV_DYNAMIC_MACRO_IN_STATIC_HOOK, got: ${JSON.stringify(res.diagnostics)}`,
      );
    });
  });

  it('rejects dynamic modules (cacheScope: dynamic) that attempt to populate static opt/core hooks', () => {
    withTempFixture((tmpSrc, tmpOut) => {
      const badDynamic = path.join(tmpSrc, 'modules', 'world', 'bad_dyn.yaml');
      fs.writeFileSync(
        badDynamic,
        [
          'id: bad_dyn',
          'name: Bad Dynamic Module',
          'category: world',
          'mode: optional',
          'cacheScope: dynamic',
          'description: Violates cache boundary by setting opt hook.',
          'hooks:',
          '  opt: "Should not be allowed in pre_history"',
          '  mod: "Dynamic nudge"',
        ].join('\n'),
        'utf8',
      );

      const res = compilePreset({ srcDir: tmpSrc, schemaDir: SCHEMA_DIR, outDir: tmpOut });
      assert.equal(res.ok, false);
      assert.ok(res.diagnostics.some((d) => d.code === 'KV_DYNAMIC_MODULE_STATIC_HOOK'));
    });
  });

  it('rejects Minds missing required bundle fields via mind.schema.json', () => {
    withTempFixture((tmpSrc, tmpOut) => {
      const brokenMind = path.join(tmpSrc, 'minds', 'broken.yaml');
      fs.writeFileSync(
        brokenMind,
        [
          'id: broken_mind',
          'name: Broken Mind',
          'description: Missing required law and think keys.',
          'bundle:',
          '  heart: "warm"',
          '  personality: "kind"',
        ].join('\n'),
        'utf8',
      );

      const res = compilePreset({ srcDir: tmpSrc, schemaDir: SCHEMA_DIR, outDir: tmpOut });
      assert.equal(res.ok, false);
      assert.ok(res.diagnostics.some((d) => d.code === 'SCHEMA_VALIDATION'));
    });
  });

  it('rejects layouts where Block 00 state_reset is not first', () => {
    withTempFixture((tmpSrc, tmpOut) => {
      const layoutPath = path.join(tmpSrc, 'layout.yaml');
      const raw = fs.readFileSync(layoutPath, 'utf8');
      // Swap 00_state_reset after 01_mind_loader
      const swapped = raw.replace(
        /- id: 00_state_reset[\s\S]*?enabled: true\n\n  - id: 01_mind_loader[\s\S]*?enabled: true/,
        [
          '- id: 01_mind_loader',
          '    name: "01 :: Mind Bundle Loader"',
          '    kind: mind_loader',
          '    role: system',
          '    position: pre_history',
          '    depth: 0',
          '    cacheScope: static',
          '    enabled: true',
          '',
          '  - id: 00_state_reset',
          '    name: "00 :: State Reset & Controls"',
          '    kind: state_reset',
          '    role: system',
          '    position: pre_history',
          '    depth: 0',
          '    cacheScope: static',
          '    enabled: true',
        ].join('\n'),
      );
      fs.writeFileSync(layoutPath, swapped, 'utf8');

      const res = compilePreset({ srcDir: tmpSrc, schemaDir: SCHEMA_DIR, outDir: tmpOut });
      assert.equal(res.ok, false);
      assert.ok(res.diagnostics.some((d) => d.code === 'STATE_RESET_NOT_FIRST'));
    });
  });
});
