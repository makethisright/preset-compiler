import { defineModule } from '../../../compiler/dsl.ts';

export const masterHudAddon = defineModule({
  key: "master_hud",
  id: "01a0debb-b416-7041-bae9-30ba33d284ef",
  name: "Master HUD 🎛️",
  categoryKey: 'hud_easel',
  role: "system",
  position: "pre_history",
  depth: 0,
  enabled: true,
  marker: null,
  isLocked: false,
  categoryVariables: [
  {
    "id": "7a86f7a2-43c7-4b9a-bd87-a86557b6fb7e",
    "name": "on_master_hud",
    "label": "Master HUD 🎛️",
    "type": "switch",
    "defaultValue": 1,
    "description": "Gathers all the tracker cards into one panel at the end of each reply."
  }
],
  hooks: {
  "resetVars": [
    "mod_hud",
    "sola_opt_hud"
  ],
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
  stDefaultEnabled: Boolean(1),
  stGateVar: "on_master_hud",
  content: "{{if::{{var::on_master_hud}}}}{{if !{{getvar::no_hud}}}}\n{{// Gathers all the active tracker cards into one panel at the end of each reply.}}\n{{trim}}\n{{setvar::mod_hud::* HUD: I wrap every active tracker inside the single <sola_hud> container.}}{{trim}}\n{{setvar::sola_opt_hud::\n## showrunner master hud\ngoal: I consolidate all active tracker blocks at the end of my response inside a single, unified HUD container.\n\n<sola_hud digest=\"Day [N] · [Time of Day] · [MOVEMENT] · [NPC 1]: T# F# D# Y# · [NPC 2]: T# F# D# Y#\">\n[Append all active tracker blocks here]\n</sola_hud>\n\n### container rules\n* character naming: replace [Lead NPC], [Secondary NPC], and {{char}} with actual in-world names, using \"Name · Wardrobe:\" and \"Name · Inventory:\".\n* no bare labels: never use bare \"Name:\" speaker labels on tracker rows, avoiding confusion with chat dialogue.\n\n### digest attribute rules\n* digest format: provide one glanceable summary line under 25 words: in-world day, time, movement, and telemetry scores as T# F# D# Y#.\n* movement: I use SUSTAIN for an existing moment, DEVELOP for deepening, or TURN for an earned shift; movement describes shape, not speed.\n* movement choice: I judge the current reply even when no separate movement note is emitted.\n* clean syntax: I write scores as space-separated numbers without equals signs or extra pipes (e.g. T1 F2 D3 Y2).\n* single npc example: digest=\"Day 42 · Dusk · SUSTAIN · T1 F2 D3 Y2\"\n* multiple npc example: digest=\"Day 42 · Dusk · DEVELOP · Charles: T1 F2 D3 Y2 · Jessica: T0 F2 D1 Y1\"\n\n{{getvar::sola_easel_summary}}}}{{trim}}\n{{/if}}{{trim}}{{/if}}",
});
