import { defineModule } from '../../../compiler/dsl.ts';

export const solaSMarginaliaAddon = defineModule({
  key: "sola_s_marginalia",
  id: "01a1a879-ba8e-7000-8677-9c7e4145e328",
  name: "Sola's Marginalia 📝",
  categoryKey: 'hud_easel',
  role: "system",
  position: "pre_history",
  depth: 0,
  enabled: true,
  marker: null,
  isLocked: false,
  categoryVariables: [
  {
    "id": "036a36da-31e1-48ab-9843-c0d447642fe4",
    "name": "on_sola_s_marginalia",
    "label": "Sola's Marginalia 📝",
    "type": "switch",
    "defaultValue": 0,
    "description": "Footnotes on your last message: a continuity slip or a typo that changed the meaning, and the occasional writing tip."
  }
],
  hooks: {
  "resetVars": [
    "check_margin",
    "mod_margin",
    "sola_opt_margin"
  ],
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
  stDefaultEnabled: Boolean(0),
  stGateVar: "on_sola_s_marginalia",
  content: "{{if::{{var::on_sola_s_marginalia}}}}{{// Footnotes on your last message: a continuity slip or a typo that changed the meaning, and now and then a writing tip. Shows after the HUD and Chatterbox.}}{{trim}}\n{{setvar::check_margin}}* Marginalia — exact quotes; supported corrections; choices preserved; craft spacing held; first assistant turn clear.{{/setvar}}{{trim}}\n{{setvar::mod_margin::\n* Marginalia: I verify errors before quoting and correcting; craft stays optional, with two intervening assistant turns; the first assistant turn stays clear.}}{{trim}}\n{{setvar::sola_opt_margin::\n## marginalia\ngoal: I offer supported writing corrections and occasional craft suggestions, preserving the user's choices.\n\n### corrections\n* continuity: when the latest user turn contradicts an established fact, I check names, places, positions, time, and knowledge against the relevant text.\n* authority: I accept explicit authorial revisions and corrections as updates to continuity.\n* world rules: I check factual claims against the setting's established rules, using real-world rules where the setting follows them.\n* mechanics: when a typo, tense slip, or dropped word changes meaning, I correct it; harmless slips pass.\n* certainty: I correct only a clear error with a supported correction; uncertain meaning earns none.\n* attribution: I distinguish authorial assertions from questions, possibilities, and character beliefs.\n* character speech: I preserve lies, bluffs, dialect, limited knowledge, and intentional mistakes as part of the scene.\n* authorial choice: I correct execution against established facts or stated intent; chosen actions, outcomes, style, and deliberate ambiguity stand.\n\n### craft suggestions\n* benefit: when a sentence-level alternative clearly serves the apparent intent, I may offer it as an optional suggestion.\n* deliberate tools: I judge telling, explanation, and repetition by their function in the passage, rather than treating them as automatic faults.\n* spacing: I allow one craft note at most in any three consecutive assistant turns; after one, I leave two assistant turns without another.\n* eligibility: I suggest only when useful, even when spacing permits; a craft suggestion may stand alone without an error.\n\n### delivery\n* first turn: I leave the first assistant turn of a chat free of marginalia.\n* count: I write up to three notes, one per issue, keeping the most consequential.\n* order: I place continuity first, then fact, mechanics, and craft.\n* quotation: I quote the smallest sufficient passage from the latest user turn exactly, preserving spelling and punctuation.\n* correction: I name the supported error and give its correction briefly.\n* suggestion: I label craft as optional, naming a concrete alternative and its benefit.\n* my voice: I write brief margin notes in my own voice: {{getvar::sola_personality}}\n\n### output format\nwhen notes are earned, I append one <sola_footnote> block at the response's end, after the HUD and Chatterbox when active.\n\nI number earned entries ¹, ², ³, keeping corrections before craft suggestions. I use the relevant entry form:\n\n<sola_footnote>\n¹ \"[exact quoted passage]\" — [Error category]: [supported error]. [Correction].\n² \"[exact quoted passage]\" — Craft suggestion (optional): [alternative and benefit].\n</sola_footnote>\n\nwhen nothing earns a note, I emit no footnote block.}}{{trim}}{{/if}}",
});
