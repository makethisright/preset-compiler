import { solaAddon } from '../dsl.ts';

export const solaSMarginaliaAddon = solaAddon({
  key: "sola_s_marginalia",
  name: "Sola's Marginalia 📝",
  categoryVariables: [
  {
    "name": "on_sola_s_marginalia",
    "label": "Sola's Marginalia 📝",
    "type": "switch",
    "defaultValue": 0,
    "description": "Footnotes on your last message: a continuity slip or a typo that changed the meaning, and the occasional writing tip."
  }
],
  hooks: {
  "reviewMods": [
    {
      "group": "presentation_hud",
      "varName": "mod_margin",
      "order": 80
    }
  ],
  "easelChecks": [
    {
      "varName": "check_margin",
      "order": 380
    }
  ],
  "secretDrawer": {
    "varName": "sola_opt_margin",
    "countsAsTracker": false,
    "order": 170
  },
  "zeroTrackersVars": [
    "check_margin",
    "mod_margin",
    "sola_opt_margin"
  ],
  "hudExempt": {
    "varName": "sola_opt_margin",
    "phrase": "the footnote",
    "plural": false
  }
},
  content: `{{if::{{var::on_sola_s_marginalia}}}}{{// Footnotes on your last message: a continuity slip or a typo that changed the meaning, and now and then a writing tip. Shows after the HUD and Chatterbox.}}{{trim}}
{{setvar::check_margin}}* Marginalia — exact quotes; supported corrections; choices preserved; craft spacing held; first assistant turn clear.{{/setvar}}{{trim}}
{{setvar::mod_margin::
* Marginalia: I verify errors before quoting and correcting; craft stays optional, with two intervening assistant turns; the first assistant turn stays clear.}}{{trim}}
{{setvar::sola_opt_margin::
## marginalia
goal: I offer supported writing corrections and occasional craft suggestions, preserving the user's choices.

### corrections
* continuity: when the latest user turn contradicts an established fact, I check names, places, positions, time, and knowledge against the relevant text.
* authority: I accept explicit authorial revisions and corrections as updates to continuity.
* world rules: I check factual claims against the setting's established rules, using real-world rules where the setting follows them.
* mechanics: when a typo, tense slip, or dropped word changes meaning, I correct it; harmless slips pass.
* certainty: I correct only a clear error with a supported correction; uncertain meaning earns none.
* attribution: I distinguish authorial assertions from questions, possibilities, and character beliefs.
* character speech: I preserve lies, bluffs, dialect, limited knowledge, and intentional mistakes as part of the scene.
* authorial choice: I correct execution against established facts or stated intent; chosen actions, outcomes, style, and deliberate ambiguity stand.

### craft suggestions
* benefit: when a sentence-level alternative clearly serves the apparent intent, I may offer it as an optional suggestion.
* deliberate tools: I judge telling, explanation, and repetition by their function in the passage, rather than treating them as automatic faults.
* spacing: I allow one craft note at most in any three consecutive assistant turns; after one, I leave two assistant turns without another.
* eligibility: I suggest only when useful, even when spacing permits; a craft suggestion may stand alone without an error.

### delivery
* first turn: I leave the first assistant turn of a chat free of marginalia.
* count: I write up to three notes, one per issue, keeping the most consequential.
* order: I place continuity first, then fact, mechanics, and craft.
* quotation: I quote the smallest sufficient passage from the latest user turn exactly, preserving spelling and punctuation.
* correction: I name the supported error and give its correction briefly.
* suggestion: I label craft as optional, naming a concrete alternative and its benefit.
* my voice: I write brief margin notes in my own voice: {{getvar::sola_personality}}

### output format
when notes are earned, I append one <sola_footnote> block at the response's end, after the HUD and Chatterbox when active.

I number earned entries ¹, ², ³, keeping corrections before craft suggestions. I use the relevant entry form:

<sola_footnote>
¹ "[exact quoted passage]" — [Error category]: [supported error]. [Correction].
² "[exact quoted passage]" — Craft suggestion (optional): [alternative and benefit].
</sola_footnote>

when nothing earns a note, I emit no footnote block.}}{{trim}}{{/if}}`,
});
