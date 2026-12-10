# preset-compiler

A zero-dependency, code-driven, modular prompt preset compiler with declarative hooks, KV-cache hygiene auditing, a balanced-brace macro runtime simulator, and multi-target JSON emitters.

The included proof-of-concept preset in `src/sola/` modularizes **Sola V5.1 Flame Lumi** into composable TypeScript plugins and is verified for **byte-for-byte semantic parity** against the upstream preset JSON.

## Why Modular Code + Hooks?

In raw preset JSON, adding or removing a single tracker or addon requires manually hunting down **6–8 separate blocks** (Block `00` state reset, Category UI `variables[]`, `promptVariables`, kill-switches, tracker assembly, audit sheets, review sheets, and per-turn dice rolls).

Here, every Mind, Craft Module, Tracker, Easel Addon, and Extension is a **self-contained TypeScript plugin** whose declarative hooks automatically wire (or prune) every integration point:

| Hook | Automatically Wires Into |
| :--- | :--- |
| `resetVars` | Block `00` state reset (`{{setvar::<var>::}}`), while protecting UI variables |
| `switchVar` / `categoryVariables` | Parent category `variables[]` + root `promptVariables` |
| `secretDrawer` | Tracker container assembly (`sola_trackers_any` + `<sola_trackers>`) |
| `zeroTrackersVars` / `zeroHtmlVars` | Kill-switch wipe lists (`Zero Trackers`, `Zero HTML`) |
| `hudExempt` | HUD-exemption conditional tree (`sola_box`) |
| `easelChecks` / `easelSectionVar` / `easelFieldVar` | Director Notes audit sheet & output card |
| `reviewMods` | Story Review & Lightning Review modifier groups |
| `blueprint` | Static prefix Blueprint sections (`core`, `prose`, `voice`, `world`, `intimacy`, `presentation`, `model`) |
| `turnRoll` | Per-turn dice roll block (auto-omitted if no dice plugins remain) |

## Repository Layout

```text
├── compiler/                            # Preset-agnostic compiler engine (0 runtime deps)
│   ├── types.ts                         # Preset schema, target & hook DSL types
│   ├── dsl.ts                           # definePreset, defineCategory, defineMind, defineModule, defineTracker, defineEaselAddon, defineExtension
│   ├── assemble.ts                      # Hook-driven preset assembler & Block 00 generator
│   ├── hygiene.ts                       # KV-cache hygiene linter (flags dynamic macros in pre_history)
│   ├── simulator.ts                     # Balanced-brace macro runtime simulator
│   ├── targets/
│   │   ├── lumiverse.ts                 # Lumiverse schemaVersion: 1 emitter
│   │   └── sillytavern.ts               # Flat SillyTavern prompts[] + prompt_order[] emitter
│   └── build.ts                         # CLI (`--entry`, `--slug`, `--target`, `--check`) & buildPreset() API
├── src/
│   └── sola/                            # Sola V5.1 proof-of-concept preset
│       ├── preset.ts                    # Master composition file (add/remove/reorder plugins here)
│       ├── metadata.ts                  # Preset metadata & sampler settings
│       ├── categories.ts                # 18 category declarations
│       ├── minds/                       # 9 modular Mind plugins
│       ├── trackers/                    # 15 modular Tracker plugins via defineTracker()
│       ├── addons/                      # 9 modular HUD, Easel & Extra plugins
│       ├── extensions/                  # 5 modular Extension plugins
│       └── modules/                     # Core, POV, Prose, World, Voice, Authors, Beautification, Intimacy, Explicit, Length, Assembly, Jailbreaks, Reviews
├── reference/
│   └── sola-v5.1-flame-lumi.json        # Upstream reference JSON used by parity tests
├── scripts/
│   └── extract-sola.ts                  # Extractor that decomposed reference JSON into src/sola/
├── tests/
│   ├── sola-parity.test.ts              # 1:1 topology + byte-for-byte semantic parity tests
│   └── modularity.test.ts               # Tear-out, custom plugin injection & KV-cache hygiene tests
└── dist/
    ├── sola-v5.1-flame-lumi.lumiverse.json
    └── sola-v5.1-flame-lumi.sillytavern.json
```

## Quick Start

Requires **Node.js 24+** (native TypeScript execution, zero runtime dependencies).

```bash
npm install

# Compile default entry (src/sola/preset.ts) -> dist/
npm run build

# Compile any custom preset entry module
node compiler/build.ts --entry ./path/to/my-preset.ts --slug my-preset --target all

# Single target builds
npm run build:lumiverse
npm run build:sillytavern

# Validate & audit without emitting files
npm run validate

# Type-check and run test suite
npm run typecheck
npm test
```

## Tearing Out or Adding Trackers & Addons

### Tear out a tracker, addon, or extension
Edit `src/sola/preset.ts` (or compose your own entry file) and filter `trackers`, `addons`, or `extensions`:

```ts
export const myPreset = definePreset({
  ...solaV51Preset,
  slug: 'my-minimal-preset',
  trackers: defaultTrackers.filter((t) => t.key !== 'd20_roleplay_system' && t.key !== 'time_tracker'),
  extensions: defaultExtensions.filter((e) => e.key !== 'now_playing'),
});
```

Running `npm run build` automatically strips its block, UI switch, `promptVariables` entry, Block `00` reset vars, tracker container slot, kill-switch wipe, audit check, review mod, and turn-roll entry.

### Plug in a custom tracker
Write a module using `defineTracker(...)` and append it to `trackers`:

```ts
import { defineTracker } from '../../../compiler/dsl.ts';

export const factionReputationTracker = defineTracker({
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
  turnRoll: {
    guard: '{{getvar::sola_opt_reputation}}',
    label: 'Faction Rumor Roll',
    dice: '1d20',
  },
  content: `{{if::{{var::on_faction_reputation}}}}{{trim}}
{{setvar::mod_reputation::* reputation: reflect faction standing shifts.}}{{trim}}
{{setvar::check_reputation::* reputation: did standing move only on witnessed acts?}}{{trim}}
{{setvar::sola_opt_reputation::
## faction reputation tracker
I append {{getvar::tracker_location}}:
<reputation>Guild: [Standing | Rumor]</reputation>}}{{trim}}{{/if}}`,
});
```

All hook points wire themselves automatically across both output targets.
