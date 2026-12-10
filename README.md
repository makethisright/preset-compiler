# preset-compiler

A zero-dependency, code-driven prompt preset compiler built around **one universal primitive** (`Plugin` + typed `Slot<T>`), readable multi-line templates, colocated definitions, compiler-generated deterministic UUIDv5s, content minification, KV-cache hygiene auditing, and multi-target JSON emitters.

## Design Principles

1. **One Primitive (`definePlugin` + `createSlot<T>`)**: The compiler has **zero** domain-specific concepts. Minds, trackers, craft rules, review sheets, kill-switches, and dice rolls are all composed entirely in userland preset code on top of `Plugin` and typed `Slot<T>` channels.
2. **Readable Source, Minified Output**: Write naturally indented multi-line prose with `md\`...\`` and macro helpers (`when`, `setVar`, `getVar`, `uiVar`, `clearVars`, `roll`), then compile with `--minify safe` or `--minify aggressive` to strip comments and redundant whitespace.
3. **Colocated & Deduplicated**: Categories, UI variables, blocks, and slot contributions live together in one place. Block `00` state reset lists (`rt.resetVars()`) and root `promptVariables` are derived automatically.
4. **Stable Deterministic UUIDs**: Every category, block, variable, and select option receives an RFC 4122 UUIDv5 derived from its logical path + preset slug—stable across reorders and edits, with zero hardcoded UUIDs in plugin files (plus an optional `legacyIds` map when migrating an existing preset in-place).

## Quick Example (`src/minimal/preset.ts`)

```ts
import { createSlot, definePlugin, definePreset } from '../../compiler/engine.ts';
import { clearVars, getVar, md, setVar, trim, uiVar, when } from '../../compiler/macros.ts';

const rulesSlot = createSlot<string>('minimal:rules');

const agencyRule = definePlugin('rule:agency', (ctx) => {
  const g = ctx.getGroup('craft');
  g.variable({ name: 'on_agency', label: 'User Agency', type: 'switch', defaultValue: 1 });
  ctx.emit(rulesSlot, 'opt_agency');
  g.block({
    key: 'agency',
    name: 'User Agency',
    content: when(uiVar('on_agency'), setVar('opt_agency', 'Never act or speak for {{user}}.\n')) + trim,
  });
});

export default definePreset({
  slug: 'minimal-story',
  metadata: { name: 'Minimal Story Engine' },
  cacheHygieneMode: 'strict',
  minify: 'safe',
  plugins: [
    definePlugin('core', (ctx) => {
      ctx.group({ key: 'core', name: 'Core', content: (rt) => clearVars(rt.resetVars()) });
    }),
    definePlugin('craft', (ctx) => {
      ctx.group({ key: 'craft', name: 'Craft Rules' }).use(agencyRule);
    }),
    definePlugin('assembly', (ctx) => {
      ctx.group({ key: 'assembly', name: 'Assembly' }).block({
        key: 'system_prefix',
        name: 'System Prefix',
        content: (rt) => md`
          <rules>
          ${rt.read(rulesSlot).map((v) => getVar(v)).join('')}</rules>
        `,
      });
    }),
  ],
});
```

## Repository Layout

```text
├── compiler/                      # Pure, preset-agnostic compiler (0 runtime deps)
│   ├── engine.ts                  # The ONE primitive: createSlot, definePlugin, definePreset, compilePreset
│   ├── uuid.ts                    # Deterministic RFC 4122 UUIDv5 generator
│   ├── macros.ts                  # Readable template & macro DSL (md`...`, when, setVar, getVar, uiVar, clearVars)
│   ├── minify.ts                  # Content minifier ('off' | 'safe' | 'aggressive') & token estimator
│   ├── hygiene.ts                 # KV-cache hygiene auditor
│   ├── simulator.ts               # Balanced-brace macro runtime simulator
│   ├── types.ts                   # Output wire-format DTOs
│   ├── targets/
│   │   ├── lumiverse.ts           # Lumiverse schemaVersion: 1 emitter
│   │   └── sillytavern.ts         # SillyTavern prompts[] + prompt_order[] emitter
│   └── build.ts                   # CLI (--entry, --target, --minify, --stats, --check)
├── src/
│   ├── minimal/                   # Lean (~113-token), strict KV-cache-safe example preset
│   │   └── preset.ts
│   └── sola/                      # Sola V5.1 PoC rebuilt on the single primitive (100% parity)
│       ├── dsl.ts                 # All Sola-specific helpers & slots live in userland here
│       ├── preset.ts              # Composable createSolaPreset() entry point
│       ├── sections/              # 18 colocated category + variable + block sections
│       ├── minds/                 # 9 UUID-free Mind plugins
│       ├── trackers/              # 15 UUID-free Tracker plugins
│       ├── addons/                # 9 UUID-free HUD/Easel/Extra plugins
│       ├── extensions/            # 5 UUID-free Extension plugins
│       └── legacy-ids.json        # Optional upstream UUID map for drop-in upgrade parity
├── reference/
│   └── sola-v5.1-flame-lumi.json  # Upstream reference JSON used by parity tests
├── tests/
│   ├── sola-parity.test.ts        # 1:1 topology, minifier & byte-for-byte semantic parity tests
│   └── modularity.test.ts         # Tear-out, plug-in, UUIDv5 stability, minimal preset & hygiene tests
└── dist/
```

## Usage

Requires **Node.js 24+** (native TypeScript execution, zero runtime dependencies).

```bash
npm install

# Compile default entry (src/sola/preset.ts) with token stats
node compiler/build.ts --stats

# Compile the lean minimal preset with safe minification & token stats
node compiler/build.ts --entry src/minimal/preset.ts --minify safe --stats

# Minify compiled output (strips {{// comments}} & redundant whitespace)
node compiler/build.ts --minify safe
node compiler/build.ts --minify aggressive

# Validate & audit without emitting files
npm run validate

# Type-check and run full test suite
npm run typecheck
npm test
```
