import { kittySubgenre } from '../dsl.ts';

export const psychologicalSubgenre = kittySubgenre({
  value: "psychological",
  label: "Psychological",
  body: `
STORY FACET: PSYCHOLOGICAL
- Perception, memory, fixation, self-deception, interpretation, and unstable motive may materially alter decisions and consequences.
- What a character believes about an event may become as consequential as the event itself.
- Do not require more visible thoughts merely because this facet is active; psychological pressure may surface through behavior, omission, contradiction, memory, speech, or action.
`,
});
