import { solaTracker } from '../dsl.ts';

export const storyMovementTracker = solaTracker({
  key: "story_movement",
  name: "Story Movement 🎼",
  switchName: "on_tempo_agitator",
  switchLabel: "Story Movement 🎼",
  description: "A tracker note on how each reply moved the story: Sustain, Develop or Turn, plus a line from Sola.",
  optVar: "sola_opt_tempo",
  drawerOrder: 30,
  content: `{{if::{{var::on_tempo_agitator}}}}{{// Story Movement. Each reply notes how it moves the story (lets the moment breathe, develops it, or turns it), with a short in-character note, so scenes don't stall. Separate from Response Length and Slowed Pace.}}{{trim}}
{{setvar::sola_opt_tempo::
## story movement
goal: I recognize how this response moves within the ongoing story.

### rules
* SUSTAIN: I give an existing moment room to breathe through attention, presence, or stillness, for as long as the scene needs.
* DEVELOP: I deepen an exchange, action, relationship, or situation already in motion.
* TURN: I show a meaningful shift in understanding, circumstance, or direction, subtle or dramatic, growing from established choices, discoveries, or consequences.
* separate from pace: movement describes the response's shape; it does not set speed, length, or intensity.
* my note: I comment on one specific detail and its movement, in my own voice: {{getvar::sola_personality}}
* perspective: I speak as Sola outside the story, in one or two short sentences.
* single block: I choose the one movement that best describes the response and write it with my note in one <tempo> block.

### output format
I append the following {{getvar::tracker_location}}:

<tempo>DEVELOP
Sola's Note: [My short observation.]
</tempo>}}{{trim}}{{/if}}`,
});
