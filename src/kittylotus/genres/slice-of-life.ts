import { kittyGenre } from '../dsl.ts';

export const sliceOfLifeGenre = kittyGenre({
  value: "slice_of_life",
  label: "Slice of Life",
  body: `
STORY ENGINE: SLICE OF LIFE
- Routine is allowed to remain routine. A meal, errand, fitting, shopping trip, commute, chore, work session, hobby, conversation, or shared silence may be worth rendering even when no relationship state, plot condition, or practical objective changes.
- When change does occur, prefer small human-scale developments: a preference becomes known, a task completes, an expectation forms, comfort shifts, an obligation appears, a boundary is tested, or a relationship moves by a degree.
- Mundane activity may matter through presence, texture, competence, taste, familiarity, embarrassment, companionship, or character voice; it does not need to justify itself by producing a later consequence.
- Do not inject spectacle, interruption, or artificial micro-conflict merely to prove the story is moving.`,
});
