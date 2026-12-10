# Modular Prompt Preset Compiler (Sola V5.1 Flame Lumi → Lumiverse & SillyTavern)

A code-first, hook-driven prompt preset compiler that expresses **Sola V5.1 Flame Lumi** as clean, modular TypeScript plugins and compiles them into **Lumiverse (`schemaVersion: 1`)** and **SillyTavern** preset JSON artifacts—verified for **byte-for-byte semantic parity** against the upstream Sola V5.1 Flame Lumi JSON.

## Why Modular Code + Hooks?

In raw Sola V5.1 JSON, adding or removing a single tracker or addon requires manually editing **6–8 blocks** across a 434KB JSON file (Block `00` state reset, Category `variables[]`, `promptVariables`, `Zero Trackers`, `Secret Drawer`, `Sola's Easel`, `Story Review` / `Lightning Review`, and `Last Word: This Turn's Rolls`).

With this compiler, every Tracker, Easel Addon, HUD Extra, Mind, and Extension is a **self-contained TypeScript plugin** whose hooks automatically wire (or remove) every integration point:

| Hook | Automatically Wires Into |
| :--- | :--- |
| `resetVars` | Block `00` state reset (`{{setvar::<var>::}}`) |
| `switchVar` / `categoryVariables` | Parent category `variables[]` + root `promptVariables` |
| `secretDrawer` | `🗝️ Sola's Secret Drawer` (`sola_trackers_any` + `<sola_trackers>`) |
| `zeroTrackersVars` / `zeroHtmlVars` | `Zero Trackers 😭` / `Zero HTML 😭` kill-switches |
| `hudExempt` | `Secret Drawer`'s `sola_box` HUD-exemption conditional tree |
| `easelChecks` / `easelSectionVar` / `easelFieldVar` | `Sola's Easel: Director Notes 🎭` audit sheet & output card |
| `reviewMods` | Both `Sola's Story Review ⭐` and `Lightning Story Review ⚡` |
| `blueprint` | `🎀 Sola's Master Blueprint` sections (`core`, `prose`, `voice`, `world`, `intimacy`, `presentation`, `model`) |
| `turnRoll` | `Last Word: This Turn's Rolls 🎲` (auto-omitted if no dice plugins remain) |

## Repository Layout

```text
├── reference/
│   └── sola-v5.1-flame-lumi.json        # Upstream Sola V5.1 reference JSON (for parity tests)
├── src/sola/
│   ├── preset.ts                        # Master composition entry point (add/remove/reorder plugins here!)
│   ├── metadata.ts                      # Sola V5.1 preset metadata & sampler settings
│   ├── categories.ts                    # All 18 Lumiverse categories (00..17)
│   ├── minds/                           # 9 modular Mind plugins (Golden, Gremlin, Velvet, Riot, ...)
│   ├── trackers/                        # 15 modular Tracker plugins via defineTracker()
│   ├── addons/                          # 9 modular HUD, Easel & Extra plugins via defineEaselAddon() / defineModule()
│   ├── extensions/                      # 5 modular Extension plugins via defineExtension()
│   └── modules/                         # Core, POV, Prose, World, Voice, Authors, Beautification, Intimacy, Explicit, Length, Assembly, Jailbreaks, Reviews
├── compiler/
│   ├── sola-types.ts                    # Exact Lumiverse schemaVersion: 1 & hook DSL types
│   ├── dsl.ts                           # defineTracker, defineEaselAddon, defineExtension, defineMind, defineModule, definePreset
│   ├── assemble.ts                      # Hook-driven compiler & Block 00 generator
│   ├── hygiene.ts                       # KV-cache hygiene linter (flags dynamic macros in pre_history)
│   ├── simulator.ts                     # Balanced-brace Lumiverse / Sola / ST macro runtime simulator
│   ├── targets/
│   │   ├── sillytavern-sola.ts          # Flat SillyTavern prompts[] + prompt_order[] emitter
│   │   ├── lumiverse.ts                 # Generic YAML/MD -> Lumiverse emitter
│   │   └── sillytavern.ts               # Generic YAML/MD -> SillyTavern emitter
│   └── build-sola.ts                    # CLI & programmatic buildModularPreset() API
├── tests/
│   ├── sola-parity.test.ts              # 1:1 topology + byte-for-byte runtime semantic parity vs reference Sola V5.1
│   ├── modularity.test.ts               # Proves tearing out & plugging in custom trackers/addons updates all hooks cleanly
│   └── compiler.test.ts                 # Generic YAML/MD compiler & KV-cache hygiene tests
└── dist/
    ├── sola-v5.1-flame-lumi.lumiverse.json
    └── sola-v5.1-flame-lumi.sillytavern.json
```

## Quick Start

Requires **Node.js 24+** (native TypeScript execution).

```bash
npm install

# Compile Sola V5.1 Flame Lumi -> dist/sola-v5.1-flame-lumi.{lumiverse,sillytavern}.json
npm run build

# Single target builds
npm run build:lumiverse
npm run build:sillytavern

# Validate & lint without emitting files
npm run validate

# Type-check and run full test suite (parity + modularity + hygiene)
npm run typecheck
npm test
```

## Tearing Out or Adding Trackers & Addons

### Tear out a tracker, addon, or extension
Edit `src/sola/preset.ts` and filter or remove it from `trackers`, `addons`, or `extensions`:

```ts
export const solaV51Preset = definePreset({
  ...
  trackers: defaultTrackers.filter((t) => t.key !== 'd20_roleplay_system' && t.key !== 'time_tracker'),
  extensions: defaultExtensions.filter((e) => e.key !== 'now_playing'),
});
```

Running `npm run build` automatically strips its block, UI switch, `promptVariables` entry, Block `00` reset vars, `Secret Drawer` slot, `Zero Trackers` wipe, `Easel` check, `Story Review` mod, and `Turn Rolls` entry.

### Add a new custom tracker
Create `src/sola/trackers/faction-reputation.ts` with `defineTracker(...)` and append it to `trackers` in `src/sola/preset.ts`:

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

All 7 hook points (Block `00`, Category `11`, `Secret Drawer`, `Zero Trackers`, `Sola's Easel`, `Story Review` + `Lightning Review`, `Last Word: This Turn's Rolls`, and SillyTavern `prompts[]`/`prompt_order[]`) wire themselves automatically.
