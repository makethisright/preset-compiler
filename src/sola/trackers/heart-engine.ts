import { defineTracker } from '../../../compiler/dsl.ts';

export const heartEngineTracker = defineTracker({
  key: "heart_engine",
  id: "01a0c1ff-4ecf-701d-97b3-6626434ed940",
  name: "Heart Engine 🫀",
  switchVar: {
  "id": "1c2442f9-298c-43a5-b0cc-ec313571810a",
  "name": "on_heart_engine",
  "label": "Heart Engine 🫀",
  "defaultValue": 1,
  "description": "Each character's inner conflict (pride, nerve, body, mind) and which is winning."
},
  optVar: "sola_opt_heart",
  drawerOrder: 90,
  content: "{{if::{{var::on_heart_engine}}}}{{// Inspired by Disco Elysium: a tracker card showing each character's inner conflict across four parts (Ego, Nerve, Body, Psyche) and which one is winning.}}\n{{trim}}\n{{setvar::sola_opt_heart::\n## heart engine\ngoal: I track the internal friction of NPCs across four sovereign faculties: Ego, Nerve, Body, and Psyche.\n\n### rules\n* character focus: I check in deeply on the lead NPC, appending a second <heart char=\"[NPC Name]\"> block when an NPC is in direct friction.\n* telemetry harmony: when other trackers are active, ground physical biology and nervous systems without repeating spoken dialogue.\n\n### output format\nI append the following {{getvar::tracker_location}}:\n\n<heart char=\"{{char}}\">\nEgo: [Conscious calculation, pride, rationalization, or mask. What they are trying to project, scheme, or control.]\nNerve: [Composure state, fight-or-flight, adrenaline, trembling fingers, or electric micro-reflexes.]\nBody: [Somatic biology: breath cadence, heart rate, gut tension, jaw lock, temperature, or exhaustion.]\nPsyche: [The emotional soul: raw unvarnished feeling, vulnerability, gut intuition, or spiritual ache beneath the mask.]\n</heart>}}{{trim}}{{/if}}",
});
