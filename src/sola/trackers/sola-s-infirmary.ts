import { defineTracker } from '../../../compiler/dsl.ts';

export const solaSInfirmaryTracker = defineTracker({
  key: "sola_s_infirmary",
  id: "01a1a88c-d469-7000-b578-da5c270ac7db",
  name: "Sola's Infirmary 🩹",
  switchVar: {
  "id": "bdf70ce1-721f-4e76-a0d4-f62c8b4f1c47",
  "name": "on_bodies",
  "label": "Sola's Infirmary 🩹",
  "defaultValue": 0,
  "description": "Injuries, illness, fatigue and their treatment, so a wound doesn't vanish between scenes."
},
  optVar: "sola_opt_bodies",
  checkVar: "check_bodies",
  easelCheckOrder: 370,
  drawerOrder: 110,
  content: "{{if::{{var::on_bodies}}}}{{// Tracks injuries, illness, fatigue and treatment so a wound doesn't vanish between scenes. It only records what happens; healing comes from the story.}}{{trim}}\n{{setvar::check_bodies}}* Bodies — established sources; unresolved rows retained; changes supported; effects relevant; user choices preserved.{{/setvar}}{{trim}}\n{{setvar::sola_opt_bodies::\n## bodies\ngoal: I preserve established bodily conditions across scenes, keeping their consequences consistent until the story resolves them.\n\n### scope\n* conditions: I track wounds, fatigue, illness, intoxication, hunger, and temperature exposure when established and relevant to bodily function; a symptom alone is no diagnosis.\n* whose: I keep one row per person per condition, including NPCs and {{user}}.\n\n### continuity\n* cause and time: I update a condition only when established events and elapsed story time support the change.\n* care: I record treatment or rest when established; receiving care alone proves neither improvement nor resolution.\n* resolved: I mark a condition resolved when established, retain it for that reply, then remove its row from the next ledger.\n* relevant effects: I honor a condition's established limits when an action involves them; symptom mentions serve the current beat rather than every turn.\n* user agency: I preserve {{user}}'s established condition while leaving their actions, decisions, and unestablished sensations to them.\n\n### output\n* state: I describe the condition's current established severity or effect, adding care received where relevant.\n* empty: when no conditions remain, I emit an empty <bodies></bodies> container.\n\n### output format\nI append the following {{getvar::tracker_location}}:\n\n<bodies>\n[Name] | [condition] | [since, in established story terms] | [current state; care received if established]\n</bodies>}}{{trim}}{{/if}}",
});
