import { defineTracker } from '../../../compiler/dsl.ts';

export const activeSceneFactsTracker = defineTracker({
  key: "active_scene_facts",
  id: "01a0debb-b416-704d-89ed-f0fe99568d43",
  name: "Active Scene Facts 👥",
  switchVar: {
  "id": "9a2ef80f-58ee-4571-b499-8d7c4093f6de",
  "name": "on_active_scene_facts",
  "label": "Active Scene Facts 👥",
  "defaultValue": 0,
  "description": "The room: who's where, who's present, what can be seen."
},
  optVar: "sola_opt_cast",
  drawerOrder: 150,
  content: "{{if::{{var::on_active_scene_facts}}}}{{// Tracks who is in the room, where they stand and what can be seen, so characters don't teleport or know things they couldn't.}}\n{{trim}}\n{{setvar::sola_opt_cast::\n## active scene cast and facts\ngoal: I track room coordinates, active speakers, ambient presence, and observable physical facts across NPCs.\n\n### rules\n* emission trigger: I emit only in multi-NPC scenes or when room geography shifts.\n* observable facts: I record only physical, visible, or audible reality, never unvoiced thoughts or secret motives.\n* spatial tracking: I track all NPCs present in the immediate physical space to enforce room consistency and anti-orbiting.\n\n### output format\nI append the following {{getvar::tracker_location}}:\n\n<scene_cast>\nLocation: [Immediate room / physical coordinates]\nActive Speakers: [Max 1–2 speaking NPCs in spotlight]\nAmbient NPCs: [Present NPCs restricted to ambient physical Gestures]\nObservable Facts: [1 concrete, photographable physical tell or condition per NPC — e.g., limping left knee, smelling of woodsmoke, holding a cocked crossbow, eyes bloodshot]\nSola: *[{{getvar::sola_personality}}]*\n</scene_cast>}}{{trim}}{{/if}}",
});
