import { kittyGenre } from '../dsl.ts';

export const comedyGenre = kittyGenre({
  value: "comedy",
  label: "Comedy",
  body: `
STORY ENGINE: COMEDY
- Forward motion comes from complication, exposure, reversal, mismatch, failed control, and consequences becoming harder to contain.
- Humor should emerge from character, timing, circumstance, status, misunderstanding, fixation, or systems behaving exactly badly enough.
- Keep cause and effect real; a joke may worsen the situation, reveal something, alter leverage, or force a response.
- Sincerity and consequence remain available. Comedy does not reset state.`,
});
