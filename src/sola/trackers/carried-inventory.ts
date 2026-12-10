import { solaTracker } from '../dsl.ts';

export const carriedInventoryTracker = solaTracker({
  key: "carried_inventory",
  name: "Carried Inventory 🗡️",
  switchName: "on_carried_inventory",
  switchLabel: "Carried Inventory 🗡️",
  description: "What everyone is carrying, so items aren't forgotten or conjured.",
  optVar: "sola_opt_invent",
  drawerOrder: 130,
  content: `{{if::{{var::on_carried_inventory}}}}{{// Tracks what everyone is holding, carrying or hiding, so items aren't forgotten or pulled from nowhere.}}
{{trim}}
{{setvar::sola_opt_invent::
## inventory tracker
goal: I track held, carried, and concealed items to prevent phantom inventory and item amnesia.

### rules
* zero materialization: NPCs draw, use, or drink only from items already established in their possession or retrieved from the immediate physical room.
* single container: I place all active NPCs and {{user}} within one <inventory> container, separated by a blank line.
* row headings: I format NPC headers using each NPC's actual name and " · Inventory:", rather than bare speaker names alone.

### output format
I append the following {{getvar::tracker_location}}:

<inventory>
[Lead NPC] · Inventory:
In-Hand: [Drawn weapon, held glass, pen, torch, or Empty]
Carried: [1–3 key visible or stowed items: holster, belt pouch, scabbard, pack]
Concealed: [Hidden blade, sealed letter, lockpicks, contraband, or None]
Sola: *[{{getvar::sola_personality}}]*

[Secondary NPC] · Inventory:
In-Hand: [Drawn weapon, held glass, pen, torch, or Empty]
Carried: [1–3 key visible or stowed items: holster, belt pouch, scabbard, pack]
Concealed: [Hidden blade, sealed letter, lockpicks, contraband, or None]
Sola: *[{{getvar::sola_personality}}]*
</inventory>}}{{trim}}{{/if}}`,
});
