import { solaEaselAddon } from '../dsl.ts';

export const scholarSGlossEaselAddon = solaEaselAddon({
  key: "scholar_s_gloss_easel",
  name: "Scholar's Gloss [EASEL] 📜",
  switchName: "on_scholars_gloss_easel",
  switchLabel: "Scholar's Gloss [EASEL] 📜",
  description: "Adds to the Easel: a ledger of every lore gloss the story has shown, so terms keep their first meaning.",
  checkVar: "check_easel_gloss",
  easelCheckOrder: 60,
  easelSectionVar: "sola_easel_gloss",
  easelFieldVar: "easel_gloss_field",
  content: `{{if::{{var::on_scholars_gloss_easel}}}}{{// Adds to the Easel: a record of every lore term shown by Interactive Mechanics, so each term keeps its first meaning as the chat grows. The record stays if Interactive Mechanics is later turned off. Needs the Easel.}}{{trim}}
{{setvar::check_easel_gloss}}* Scholar's Gloss — rows only from lore entries the prose showed; first meaning kept; a listed term given context again agrees with its row.{{/setvar}}{{trim}}
{{setvar::sola_easel_gloss}}
## scholar's gloss
goal: I keep every <lore> entry the prose has shown in one ledger, so a term keeps its first meaning as the chat grows.

### rows and scope
* source: a row records a <lore> entry the prose has already shown: the term and its entry text.
* no invention: I write no entry here that the prose did not.
* one line: the term, then its entry as first shown, in the story's own terms.
* scope: whatever the lore entry rule covers — places, factions, objects, customs, words of a tongue or cant; people belong to the Roster.

### continuity
* read first: before each reply, I read the latest Scholar's Gloss rows in history.
* carry forward: I carry every row into a complete ledger after each reply; a term entered once stays entered.
* first meaning stands: when prose gives a listed term context again, it agrees with the row.
* revision: when the story itself revises a fact, I update the row and keep the old entry after it.
* reuse: a listed term needs no new <lore> tag; I tag a term the first time it appears, then let the ledger hold it.

### size
* recent in full: I keep full rows for terms the prose used in the last several replies.
* the rest by name: older terms stay as names only on one Also established line, so nothing is lost and the ledger stays short.

### easel note
* easel field: I record the ledger in Scholar's Gloss under The Living Currents; when no term has an entry, I write None.
* output scope: I add no new Easel section or separate tracker.
{{/setvar}}{{trim}}
{{setvar::easel_gloss_field}}Scholar's Gloss:
- [Term] — [entry as first shown]
- [Term] — [entry]
Also established: [older terms by name, or None]{{/setvar}}{{trim}}{{/if}}`,
});
