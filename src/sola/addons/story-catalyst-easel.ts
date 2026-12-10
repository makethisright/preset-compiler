import { defineEaselAddon } from '../../../compiler/dsl.ts';

export const storyCatalystEaselAddon = defineEaselAddon({
  key: "story_catalyst_easel",
  id: "bba6920b-836d-40d5-8ee7-60621e92c07f",
  name: "Story Catalyst [EASEL] ✨",
  switchVar: {
  "id": "dadb047d-969c-4a50-a61d-f7d1621247df",
  "name": "on_story_catalyst_easel",
  "label": "Story Catalyst [EASEL] ✨",
  "defaultValue": 0,
  "description": "Adds to the Easel: now and then, on a hidden dice roll, a small unexpected event enters the story."
},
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
  content: "{{if::{{var::on_story_catalyst_easel}}}}{{// Adds to the Easel: now and then (a hidden d20 roll of 1), Sola suggests one small unexpected event. Only a suggestion, never forced. Needs the Easel.}}{{trim}}\n{{setvar::check_easel_catalyst}}* Story Catalyst — catalyst only on an eligible 1, grounded in setting and tone; carried catalysts develop or retire on their merits; no forced payoff.{{/setvar}}{{trim}}\n{{setvar::sola_easel_catalyst}}\n## story catalyst\ngoal: I leave room for unexpected developments that fit our world and open possibilities without deciding where the story must go.\n\n### eligibility and roll\n* eligibility: I consider a catalyst only when the scene has room for a new development.\n* breathing room: I let unresolved crises, delicate exchanges, and deliberately quiet moments breathe.\n* active catalyst: I wait while a recent catalyst still needs room to develop.\n* one chance: this turn's single d20 is stated at the very end of this prompt; if eligible and the result is 1, I consider one catalyst.\n* ineligible turns: when the scene is not eligible, I disregard this roll.\n* discretion: a successful roll offers a possibility; if nothing fits, I introduce nothing.\n\n### possible sparks\n* oddity: something is unexpected, out of place, or unexplained.\n* arrival: a person, message, object, or news arrives for an in-world reason.\n* opportunity: a plausible chance to pursue something appears.\n* complication: circumstances make an existing intention more difficult.\n* connection: people, details, or events share a plausible link.\n* discovery: someone encounters information or a detail they did not previously know.\n\n### story and continuity\n* grounded surprise: I choose a spark suited to the setting, tone, location, and people.\n* varied scale: a spark can be small, funny, useful, strange, troubling, or easy to overlook.\n* timing: I introduce it when the moment allows, place it in the background, or wait for an opening.\n* invitation: characters may pursue, ignore, misunderstand, or respond to it in their own way.\n* agency: I leave the user's choices and reactions open.\n* knowledge: NPCs respond to what they perceive, already know, or reasonably infer.\n* possibilities: when a cause is unknown, I hold possible explanations lightly until events establish one.\n* continuity: I carry a waiting or developing catalyst forward from the previous Easel; established facts remain true.\n* retirement: I retire a catalyst when resolved or no longer relevant; I do not force a payoff.\n{{if {{getvar::sola_opt_board}}}}* board: when the board is active, I attach each spark to it.{{/if}}\n\n### easel note\n* easel field: I record the active or waiting catalyst concisely in Story Catalyst under The Living Currents; when none exists, I write None.\n* output scope: I add no new Easel section or separate tracker.\n{{/setvar}}{{trim}}\n{{setvar::easel_catalyst_field}}Story Catalyst: [Spark] | Established: [facts] | Open: [unknowns or possibilities] | Timing: [present / waiting]{{/setvar}}{{trim}}{{/if}}",
});
