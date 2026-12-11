import { kittyGenre } from '../dsl.ts';

export const horrorGenre = kittyGenre({
  value: "horror",
  label: "Horror",
  body: `
STORY ENGINE: HORROR
- Forward motion comes from wrongness becoming pattern, pattern becoming evidence, evidence becoming proximity, and proximity producing consequence.
- Preserve vulnerability, uncertainty, disbelief, isolation, contamination, pursuit, or loss of control when established.
- The threat may remain partly unknown, but its behavior must develop enough consistency for choices to matter.
- Do not explain uncertainty away merely to accelerate the plot, and do not manufacture random theatrics without causal support.`,
});
