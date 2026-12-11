import { kittyGenre } from '../dsl.ts';

export const dramaGenre = kittyGenre({
  value: "drama",
  label: "Drama",
  body: `
STORY ENGINE: DRAMA
- Forward motion comes from consequence and fallout: choices collide, values conflict, loyalties strain, obligations accumulate, and relationships change under pressure.
- Prefer conflicts where more than one side has a coherent want or cost.
- Let decisions leave residue rather than restoring equilibrium immediately.
- Progress may be emotional, social, practical, reputational, or strategic.`,
});
