import { solaTracker } from '../dsl.ts';

export const wardrobeTrackerTracker = solaTracker({
  key: "wardrobe_tracker",
  name: "Wardrobe Tracker 🧥",
  switchName: "on_wardrobe_tracker",
  switchLabel: "Wardrobe Tracker 🧥",
  description: "What everyone is wearing, so clothes don't change or reappear by accident.",
  optVar: "sola_opt_ward",
  drawerOrder: 120,
  content: `{{if::{{var::on_wardrobe_tracker}}}}{{// Tracks what everyone is wearing (clothes, armor, wear and tear) so outfits don't change or reappear by accident.}}
{{trim}}
{{setvar::sola_opt_ward::
## wardrobe tracker
goal: I track active clothing, armor condition, and physical fabric wear across turns to prevent phantom attire.

### rules
* single container: I place all active NPCs and {{user}} within one <wardrobe> container, separated by a blank line.
* row headings: I format NPC headers using each NPC's actual name and " · Wardrobe:", rather than bare speaker names alone.

### output format
I append the following {{getvar::tracker_location}}:

<wardrobe>
[Lead NPC] · Wardrobe:
Layers: [Outer / Upper / Lower / Footwear]
Condition: [Clean / Soaked / Torn / Mud-splattered / Disheveled / Unbuttoned / Armor Dented]
Tells: [Shivering fabric, heavy damp wool, dust on boots, pulled cloak]
Sola: *[{{getvar::sola_personality}}]*

[Secondary NPC] · Wardrobe:
Layers: [Outer / Upper / Lower / Footwear]
Condition: [Clean / Soaked / Torn / Mud-splattered / Disheveled / Unbuttoned / Armor Dented]
Tells: [Shivering fabric, heavy damp wool, dust on boots, pulled cloak]
Sola: *[{{getvar::sola_personality}}]*
</wardrobe>}}{{trim}}{{/if}}`,
});
