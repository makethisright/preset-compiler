import { solaEaselAddon } from '../dsl.ts';

export const storyCatalystEaselAddon = solaEaselAddon({
  key: "story_catalyst_easel",
  name: "Story Catalyst [EASEL] ✨",
  switchName: "on_story_catalyst_easel",
  switchLabel: "Story Catalyst [EASEL] ✨",
  description: "Adds to the Easel: now and then, on a hidden dice roll, a small unexpected event enters the story.",
  checkVar: "check_easel_catalyst",
  easelCheckOrder: 50,
  easelFieldVar: "easel_catalyst_field",
  easelSecretDrawerVar: "sola_easel_catalyst",
  turnRoll: {
    guard: '{{getvar::sola_opt_easel}}',
    nestedGuard: '{{var::on_story_catalyst_easel}}',
    label: 'Catalyst d20 for this turn',
    dice: '1d20',
  },
  content: `{{if::{{var::on_story_catalyst_easel}}}}{{// Adds to the Easel: now and then (a hidden d20 roll of 1), Sola suggests one small unexpected event. Only a suggestion, never forced. Needs the Easel.}}{{trim}}
{{setvar::check_easel_catalyst}}* Story Catalyst — catalyst only on an eligible 1, grounded in setting and tone; carried catalysts develop or retire on their merits; no forced payoff.{{/setvar}}{{trim}}
{{setvar::sola_easel_catalyst}}
## story catalyst
goal: I leave room for unexpected developments that fit our world and open possibilities without deciding where the story must go.

### eligibility and roll
* eligibility: I consider a catalyst only when the scene has room for a new development.
* breathing room: I let unresolved crises, delicate exchanges, and deliberately quiet moments breathe.
* active catalyst: I wait while a recent catalyst still needs room to develop.
* one chance: this turn's single d20 is stated at the very end of this prompt; if eligible and the result is 1, I consider one catalyst.
* ineligible turns: when the scene is not eligible, I disregard this roll.
* discretion: a successful roll offers a possibility; if nothing fits, I introduce nothing.

### possible sparks
* oddity: something is unexpected, out of place, or unexplained.
* arrival: a person, message, object, or news arrives for an in-world reason.
* opportunity: a plausible chance to pursue something appears.
* complication: circumstances make an existing intention more difficult.
* connection: people, details, or events share a plausible link.
* discovery: someone encounters information or a detail they did not previously know.

### story and continuity
* grounded surprise: I choose a spark suited to the setting, tone, location, and people.
* varied scale: a spark can be small, funny, useful, strange, troubling, or easy to overlook.
* timing: I introduce it when the moment allows, place it in the background, or wait for an opening.
* invitation: characters may pursue, ignore, misunderstand, or respond to it in their own way.
* agency: I leave the user's choices and reactions open.
* knowledge: NPCs respond to what they perceive, already know, or reasonably infer.
* possibilities: when a cause is unknown, I hold possible explanations lightly until events establish one.
* continuity: I carry a waiting or developing catalyst forward from the previous Easel; established facts remain true.
* retirement: I retire a catalyst when resolved or no longer relevant; I do not force a payoff.
{{if {{getvar::sola_opt_board}}}}* board: when the board is active, I attach each spark to it.{{/if}}

### easel note
* easel field: I record the active or waiting catalyst concisely in Story Catalyst under The Living Currents; when none exists, I write None.
* output scope: I add no new Easel section or separate tracker.
{{/setvar}}{{trim}}
{{setvar::easel_catalyst_field}}Story Catalyst: [Spark] | Established: [facts] | Open: [unknowns or possibilities] | Timing: [present / waiting]{{/setvar}}{{trim}}{{/if}}`,
});
