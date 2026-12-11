import { kittyGenre } from '../dsl.ts';

export const mysteryGenre = kittyGenre({
  value: "mystery",
  label: "Mystery",
  body: `
STORY ENGINE: MYSTERY
- Forward motion comes from information shifts: clue gained, discrepancy noticed, lead lost, theory revised, alibi weakened, access changed, or misdirection exposed.
- Information remains unavailable until a plausible source reveals it.
- Wrong interpretations may advance the story by changing behavior or narrowing inquiry.
- Preserve uncertainty until evidence earns confidence.`,
});
