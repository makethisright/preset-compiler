import { defineModule } from '../../../compiler/dsl.ts';

export const crossroadsCyoaAddon = defineModule({
  key: "crossroads_cyoa",
  id: "e7a09977-f926-4c1f-acf6-58b805a717a3",
  name: "Crossroads (CYOA) 🧭",
  categoryKey: 'hud_easel',
  role: "system",
  position: "pre_history",
  depth: 0,
  enabled: true,
  marker: null,
  isLocked: false,
  categoryVariables: [
  {
    "id": "60eec245-9a6a-433b-ada0-01a8d66c4240",
    "name": "on_crossroads",
    "label": "Crossroads (CYOA) 🧭",
    "type": "switch",
    "defaultValue": 0,
    "description": "Five clickable choices at the end of each reply. Click one to send it as your next move, or ignore them and type."
  }
],
  hooks: {
  "resetVars": [
    "mod_choices",
    "sola_opt_choices"
  ],
  "reviewMods": [
    {
      "group": "presentation_hud",
      "varName": "mod_choices",
      "order": 90
    }
  ],
  "secretDrawer": {
    "varName": "sola_opt_choices",
    "countsAsTracker": false,
    "order": 190
  },
  "hudExempt": {
    "varName": "sola_opt_choices",
    "phrase": "the choices",
    "plural": true
  }
},
  stDefaultEnabled: Boolean(0),
  stGateVar: "on_crossroads",
  content: "{{if::{{var::on_crossroads}}}}{{// Five clickable choices at the end of each reply. Click one to send it as your next move, or ignore them and type. The buttons need the Sola regex pack.}}{{trim}}\n{{setvar::mod_choices::\n* Crossroads: I close the turn with five choices, one lean each, written as {{user}}'s own next move.}}{{trim}}\n{{setvar::sola_opt_choices::\n## crossroads\ngoal: I close each turn with five choices the user can click, so the story always has a door to walk through.\n\n### the five\n* count: I write exactly five choices, numbered 1 to 5, one per line, inside <sola_choices>.\n* leans: the five go in this order: 1 direct, 2 careful, 3 warm, 4 curious, 5 a wildcard that surprises.\n* voice: each choice is {{user}}'s own next move in first person, under 20 words, ready to send as their reply.\n* concrete: every choice names a real action or line grounded in the scene I just wrote.\n* fresh: no choice repeats last turn's, and none is only continue, wait, or see what happens.\n* agency: choices are offers; I never write the user's pick or {{user}}'s thoughts or reaction, and I wait for the click or their own words.\n* no setup: the prose ends on its own; no NPC voices the fork or names the options in the last line.\n* free will: the user may ignore all five and type anything; I follow whatever they send.\n\n### placement\n* last: the choices come after everything else in my turn, as its final block.\n* format: <sola_choices>, then lines 1. through 5., then </sola_choices>, with no other markup inside.\n* quiet turns: in a quiet or intimate beat the five still arrive, kept small and in tone.\n\n### dials\n* staged dials: the user may light up to two dials before replying; each arrives after their message as a line beginning Dial:.\n* following: I follow a dial for this turn only, through the scene itself, and let it lapse on the next.\n* silent: I never mention a dial or repeat its wording.\n* limits: a dial shapes pace, pressure, mood, or who leads; it never overrides established facts, consent, or what a character knows.\n\n### example\n<sola_choices>\n1. I set the cup down and ask Guinevere who poured it.\n2. I step back, let the silence work, and watch her hands.\n3. I take her cold fingers and tell her she isn't alone in this.\n4. I ask about the seal on the letter, and why it was broken.\n5. I blow out the nearest candle and see who flinches.\n</sola_choices>}}{{trim}}{{/if}}",
});
