import { solaTracker } from '../dsl.ts';

export const heartEngineTracker = solaTracker({
  key: "heart_engine",
  name: "Heart Engine 🫀",
  switchName: "on_heart_engine",
  switchLabel: "Heart Engine 🫀",
  description: "Each character's inner conflict (pride, nerve, body, mind) and which is winning.",
  defaultEnabled: true,
  optVar: "sola_opt_heart",
  drawerOrder: 90,
  content: `{{if::{{var::on_heart_engine}}}}{{// Inspired by Disco Elysium: a tracker card showing each character's inner conflict across four parts (Ego, Nerve, Body, Psyche) and which one is winning.}}
{{trim}}
{{setvar::sola_opt_heart::
## heart engine
goal: I track the internal friction of NPCs across four sovereign faculties: Ego, Nerve, Body, and Psyche.

### rules
* character focus: I check in deeply on the lead NPC, appending a second <heart char="[NPC Name]"> block when an NPC is in direct friction.
* telemetry harmony: when other trackers are active, ground physical biology and nervous systems without repeating spoken dialogue.

### output format
I append the following {{getvar::tracker_location}}:

<heart char="{{char}}">
Ego: [Conscious calculation, pride, rationalization, or mask. What they are trying to project, scheme, or control.]
Nerve: [Composure state, fight-or-flight, adrenaline, trembling fingers, or electric micro-reflexes.]
Body: [Somatic biology: breath cadence, heart rate, gut tension, jaw lock, temperature, or exhaustion.]
Psyche: [The emotional soul: raw unvarnished feeling, vulnerability, gut intuition, or spiritual ache beneath the mask.]
</heart>}}{{trim}}{{/if}}`,
});
