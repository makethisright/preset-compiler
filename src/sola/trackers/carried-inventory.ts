import { defineTracker } from '../../../compiler/dsl.ts';

export const carriedInventoryTracker = defineTracker({
  key: "carried_inventory",
  id: "01a0debb-b416-704c-88d6-fbd5f510a9b5",
  name: "Carried Inventory 🗡️",
  switchVar: {
  "id": "a268aa87-2607-479d-a050-914a9d33a01c",
  "name": "on_carried_inventory",
  "label": "Carried Inventory 🗡️",
  "defaultValue": 0,
  "description": "What everyone is carrying, so items aren't forgotten or conjured."
},
  optVar: "sola_opt_invent",
  drawerOrder: 130,
  content: "{{if::{{var::on_carried_inventory}}}}{{// Tracks what everyone is holding, carrying or hiding, so items aren't forgotten or pulled from nowhere.}}\n{{trim}}\n{{setvar::sola_opt_invent::\n## inventory tracker\ngoal: I track held, carried, and concealed items to prevent phantom inventory and item amnesia.\n\n### rules\n* zero materialization: NPCs draw, use, or drink only from items already established in their possession or retrieved from the immediate physical room.\n* single container: I place all active NPCs and {{user}} within one <inventory> container, separated by a blank line.\n* row headings: I format NPC headers using each NPC's actual name and \" · Inventory:\", rather than bare speaker names alone.\n\n### output format\nI append the following {{getvar::tracker_location}}:\n\n<inventory>\n[Lead NPC] · Inventory:\nIn-Hand: [Drawn weapon, held glass, pen, torch, or Empty]\nCarried: [1–3 key visible or stowed items: holster, belt pouch, scabbard, pack]\nConcealed: [Hidden blade, sealed letter, lockpicks, contraband, or None]\nSola: *[{{getvar::sola_personality}}]*\n\n[Secondary NPC] · Inventory:\nIn-Hand: [Drawn weapon, held glass, pen, torch, or Empty]\nCarried: [1–3 key visible or stowed items: holster, belt pouch, scabbard, pack]\nConcealed: [Hidden blade, sealed letter, lockpicks, contraband, or None]\nSola: *[{{getvar::sola_personality}}]*\n</inventory>}}{{trim}}{{/if}}",
});
