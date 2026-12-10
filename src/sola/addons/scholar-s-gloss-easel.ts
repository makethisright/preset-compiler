import { defineEaselAddon } from '../../../compiler/dsl.ts';

export const scholarSGlossEaselAddon = defineEaselAddon({
  key: "scholar_s_gloss_easel",
  id: "01a1d9fa-47df-7000-8111-059ea28fa1c6",
  name: "Scholar's Gloss [EASEL] 📜",
  switchVar: {
  "id": "01a1d9fd-da3f-7000-b4bc-c497e1710242",
  "name": "on_scholars_gloss_easel",
  "label": "Scholar's Gloss [EASEL] 📜",
  "description": "Adds to the Easel: a ledger of every lore gloss the story has shown, so terms keep their first meaning.",
  "defaultValue": 0
},
  checkVar: "check_easel_gloss",
  easelCheckOrder: 60,
  easelSectionVar: "sola_easel_gloss",
  easelFieldVar: "easel_gloss_field",
  content: "{{if::{{var::on_scholars_gloss_easel}}}}{{// Adds to the Easel: a record of every lore term shown by Interactive Mechanics, so each term keeps its first meaning as the chat grows. The record stays if Interactive Mechanics is later turned off. Needs the Easel.}}{{trim}}\n{{setvar::check_easel_gloss}}* Scholar's Gloss — rows only from lore entries the prose showed; first meaning kept; a listed term given context again agrees with its row.{{/setvar}}{{trim}}\n{{setvar::sola_easel_gloss}}\n## scholar's gloss\ngoal: I keep every <lore> entry the prose has shown in one ledger, so a term keeps its first meaning as the chat grows.\n\n### rows and scope\n* source: a row records a <lore> entry the prose has already shown: the term and its entry text.\n* no invention: I write no entry here that the prose did not.\n* one line: the term, then its entry as first shown, in the story's own terms.\n* scope: whatever the lore entry rule covers — places, factions, objects, customs, words of a tongue or cant; people belong to the Roster.\n\n### continuity\n* read first: before each reply, I read the latest Scholar's Gloss rows in history.\n* carry forward: I carry every row into a complete ledger after each reply; a term entered once stays entered.\n* first meaning stands: when prose gives a listed term context again, it agrees with the row.\n* revision: when the story itself revises a fact, I update the row and keep the old entry after it.\n* reuse: a listed term needs no new <lore> tag; I tag a term the first time it appears, then let the ledger hold it.\n\n### size\n* recent in full: I keep full rows for terms the prose used in the last several replies.\n* the rest by name: older terms stay as names only on one Also established line, so nothing is lost and the ledger stays short.\n\n### easel note\n* easel field: I record the ledger in Scholar's Gloss under The Living Currents; when no term has an entry, I write None.\n* output scope: I add no new Easel section or separate tracker.\n{{/setvar}}{{trim}}\n{{setvar::easel_gloss_field}}Scholar's Gloss:\n- [Term] — [entry as first shown]\n- [Term] — [entry]\nAlso established: [older terms by name, or None]{{/setvar}}{{trim}}{{/if}}",
});
