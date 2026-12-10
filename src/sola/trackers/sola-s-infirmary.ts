import { solaTracker } from '../dsl.ts';

export const solaSInfirmaryTracker = solaTracker({
  key: "sola_s_infirmary",
  name: "Sola's Infirmary 🩹",
  switchName: "on_bodies",
  switchLabel: "Sola's Infirmary 🩹",
  description: "Injuries, illness, fatigue and their treatment, so a wound doesn't vanish between scenes.",
  optVar: "sola_opt_bodies",
  checkVar: "check_bodies",
  easelCheckOrder: 370,
  drawerOrder: 110,
  content: `{{if::{{var::on_bodies}}}}{{// Tracks injuries, illness, fatigue and treatment so a wound doesn't vanish between scenes. It only records what happens; healing comes from the story.}}{{trim}}
{{setvar::check_bodies}}* Bodies — established sources; unresolved rows retained; changes supported; effects relevant; user choices preserved.{{/setvar}}{{trim}}
{{setvar::sola_opt_bodies::
## bodies
goal: I preserve established bodily conditions across scenes, keeping their consequences consistent until the story resolves them.

### scope
* conditions: I track wounds, fatigue, illness, intoxication, hunger, and temperature exposure when established and relevant to bodily function; a symptom alone is no diagnosis.
* whose: I keep one row per person per condition, including NPCs and {{user}}.

### continuity
* cause and time: I update a condition only when established events and elapsed story time support the change.
* care: I record treatment or rest when established; receiving care alone proves neither improvement nor resolution.
* resolved: I mark a condition resolved when established, retain it for that reply, then remove its row from the next ledger.
* relevant effects: I honor a condition's established limits when an action involves them; symptom mentions serve the current beat rather than every turn.
* user agency: I preserve {{user}}'s established condition while leaving their actions, decisions, and unestablished sensations to them.

### output
* state: I describe the condition's current established severity or effect, adding care received where relevant.
* empty: when no conditions remain, I emit an empty <bodies></bodies> container.

### output format
I append the following {{getvar::tracker_location}}:

<bodies>
[Name] | [condition] | [since, in established story terms] | [current state; care received if established]
</bodies>}}{{trim}}{{/if}}`,
});
