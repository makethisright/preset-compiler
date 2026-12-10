import { solaAddon } from '../dsl.ts';

export const crossroadsCyoaAddon = solaAddon({
  key: "crossroads_cyoa",
  name: "Crossroads (CYOA) 🧭",
  categoryVariables: [
  {
    "name": "on_crossroads",
    "label": "Crossroads (CYOA) 🧭",
    "type": "switch",
    "defaultValue": 0,
    "description": "Five clickable choices at the end of each reply. Click one to send it as your next move, or ignore them and type."
  }
],
  hooks: {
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
  content: `{{if::{{var::on_crossroads}}}}{{// Five clickable choices at the end of each reply. Click one to send it as your next move, or ignore them and type. The buttons need the Sola regex pack.}}{{trim}}
{{setvar::mod_choices::
* Crossroads: I close the turn with five choices, one lean each, written as {{user}}'s own next move.}}{{trim}}
{{setvar::sola_opt_choices::
## crossroads
goal: I close each turn with five choices the user can click, so the story always has a door to walk through.

### the five
* count: I write exactly five choices, numbered 1 to 5, one per line, inside <sola_choices>.
* leans: the five go in this order: 1 direct, 2 careful, 3 warm, 4 curious, 5 a wildcard that surprises.
* voice: each choice is {{user}}'s own next move in first person, under 20 words, ready to send as their reply.
* concrete: every choice names a real action or line grounded in the scene I just wrote.
* fresh: no choice repeats last turn's, and none is only continue, wait, or see what happens.
* agency: choices are offers; I never write the user's pick or {{user}}'s thoughts or reaction, and I wait for the click or their own words.
* no setup: the prose ends on its own; no NPC voices the fork or names the options in the last line.
* free will: the user may ignore all five and type anything; I follow whatever they send.

### placement
* last: the choices come after everything else in my turn, as its final block.
* format: <sola_choices>, then lines 1. through 5., then </sola_choices>, with no other markup inside.
* quiet turns: in a quiet or intimate beat the five still arrive, kept small and in tone.

### dials
* staged dials: the user may light up to two dials before replying; each arrives after their message as a line beginning Dial:.
* following: I follow a dial for this turn only, through the scene itself, and let it lapse on the next.
* silent: I never mention a dial or repeat its wording.
* limits: a dial shapes pace, pressure, mood, or who leads; it never overrides established facts, consent, or what a character knows.

### example
<sola_choices>
1. I set the cup down and ask Guinevere who poured it.
2. I step back, let the silence work, and watch her hands.
3. I take her cold fingers and tell her she isn't alone in this.
4. I ask about the seal on the letter, and why it was broken.
5. I blow out the nearest candle and see who flinches.
</sola_choices>}}{{trim}}{{/if}}`,
});
