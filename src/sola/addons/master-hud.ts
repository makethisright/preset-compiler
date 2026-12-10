import { solaAddon } from '../dsl.ts';

export const masterHudAddon = solaAddon({
  key: "master_hud",
  name: "Master HUD 🎛️",
  categoryVariables: [
  {
    "name": "on_master_hud",
    "label": "Master HUD 🎛️",
    "type": "switch",
    "defaultValue": 1,
    "description": "Gathers all the tracker cards into one panel at the end of each reply."
  }
],
  hooks: {
  "reviewMods": [
    {
      "group": "presentation_hud",
      "varName": "mod_hud",
      "order": 70
    }
  ],
  "secretDrawer": {
    "varName": "sola_opt_hud",
    "countsAsTracker": true,
    "order": 0
  },
  "zeroTrackersVars": [
    "mod_hud",
    "sola_opt_hud"
  ]
},
  content: `{{if::{{var::on_master_hud}}}}{{if !{{getvar::no_hud}}}}
{{// Gathers all the active tracker cards into one panel at the end of each reply.}}
{{trim}}
{{setvar::mod_hud::* HUD: I wrap every active tracker inside the single <sola_hud> container.}}{{trim}}
{{setvar::sola_opt_hud::
## showrunner master hud
goal: I consolidate all active tracker blocks at the end of my response inside a single, unified HUD container.

<sola_hud digest="Day [N] · [Time of Day] · [MOVEMENT] · [NPC 1]: T# F# D# Y# · [NPC 2]: T# F# D# Y#">
[Append all active tracker blocks here]
</sola_hud>

### container rules
* character naming: replace [Lead NPC], [Secondary NPC], and {{char}} with actual in-world names, using "Name · Wardrobe:" and "Name · Inventory:".
* no bare labels: never use bare "Name:" speaker labels on tracker rows, avoiding confusion with chat dialogue.

### digest attribute rules
* digest format: provide one glanceable summary line under 25 words: in-world day, time, movement, and telemetry scores as T# F# D# Y#.
* movement: I use SUSTAIN for an existing moment, DEVELOP for deepening, or TURN for an earned shift; movement describes shape, not speed.
* movement choice: I judge the current reply even when no separate movement note is emitted.
* clean syntax: I write scores as space-separated numbers without equals signs or extra pipes (e.g. T1 F2 D3 Y2).
* single npc example: digest="Day 42 · Dusk · SUSTAIN · T1 F2 D3 Y2"
* multiple npc example: digest="Day 42 · Dusk · DEVELOP · Charles: T1 F2 D3 Y2 · Jessica: T0 F2 D1 Y1"

{{getvar::sola_easel_summary}}}}{{trim}}
{{/if}}{{trim}}{{/if}}`,
});
