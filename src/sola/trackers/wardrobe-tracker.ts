import { defineTracker } from '../../../compiler/dsl.ts';

export const wardrobeTrackerTracker = defineTracker({
  key: "wardrobe_tracker",
  id: "01a0debb-b416-704b-ba5c-ba0cc6b9c921",
  name: "Wardrobe Tracker 🧥",
  switchVar: {
  "id": "353c631c-dfd4-4f37-9200-339d068739fa",
  "name": "on_wardrobe_tracker",
  "label": "Wardrobe Tracker 🧥",
  "defaultValue": 0,
  "description": "What everyone is wearing, so clothes don't change or reappear by accident."
},
  optVar: "sola_opt_ward",
  drawerOrder: 120,
  content: "{{if::{{var::on_wardrobe_tracker}}}}{{// Tracks what everyone is wearing (clothes, armor, wear and tear) so outfits don't change or reappear by accident.}}\n{{trim}}\n{{setvar::sola_opt_ward::\n## wardrobe tracker\ngoal: I track active clothing, armor condition, and physical fabric wear across turns to prevent phantom attire.\n\n### rules\n* single container: I place all active NPCs and {{user}} within one <wardrobe> container, separated by a blank line.\n* row headings: I format NPC headers using each NPC's actual name and \" · Wardrobe:\", rather than bare speaker names alone.\n\n### output format\nI append the following {{getvar::tracker_location}}:\n\n<wardrobe>\n[Lead NPC] · Wardrobe:\nLayers: [Outer / Upper / Lower / Footwear]\nCondition: [Clean / Soaked / Torn / Mud-splattered / Disheveled / Unbuttoned / Armor Dented]\nTells: [Shivering fabric, heavy damp wool, dust on boots, pulled cloak]\nSola: *[{{getvar::sola_personality}}]*\n\n[Secondary NPC] · Wardrobe:\nLayers: [Outer / Upper / Lower / Footwear]\nCondition: [Clean / Soaked / Torn / Mud-splattered / Disheveled / Unbuttoned / Armor Dented]\nTells: [Shivering fabric, heavy damp wool, dust on boots, pulled cloak]\nSola: *[{{getvar::sola_personality}}]*\n</wardrobe>}}{{trim}}{{/if}}",
});
