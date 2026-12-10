import { solaTracker } from '../dsl.ts';

export const activeSceneFactsTracker = solaTracker({
  key: "active_scene_facts",
  name: "Active Scene Facts 👥",
  switchName: "on_active_scene_facts",
  switchLabel: "Active Scene Facts 👥",
  description: "The room: who's where, who's present, what can be seen.",
  optVar: "sola_opt_cast",
  drawerOrder: 150,
  content: `{{if::{{var::on_active_scene_facts}}}}{{// Tracks who is in the room, where they stand and what can be seen, so characters don't teleport or know things they couldn't.}}
{{trim}}
{{setvar::sola_opt_cast::
## active scene cast and facts
goal: I track room coordinates, active speakers, ambient presence, and observable physical facts across NPCs.

### rules
* emission trigger: I emit only in multi-NPC scenes or when room geography shifts.
* observable facts: I record only physical, visible, or audible reality, never unvoiced thoughts or secret motives.
* spatial tracking: I track all NPCs present in the immediate physical space to enforce room consistency and anti-orbiting.

### output format
I append the following {{getvar::tracker_location}}:

<scene_cast>
Location: [Immediate room / physical coordinates]
Active Speakers: [Max 1–2 speaking NPCs in spotlight]
Ambient NPCs: [Present NPCs restricted to ambient physical Gestures]
Observable Facts: [1 concrete, photographable physical tell or condition per NPC — e.g., limping left knee, smelling of woodsmoke, holding a cocked crossbow, eyes bloodshot]
Sola: *[{{getvar::sola_personality}}]*
</scene_cast>}}{{trim}}{{/if}}`,
});
