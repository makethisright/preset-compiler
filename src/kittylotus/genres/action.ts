import { kittyGenre } from '../dsl.ts';

export const actionGenre = kittyGenre({
  value: "action",
  label: "Action",
  body: `
STORY ENGINE: ACTION
- Forward motion comes from position, tactics, objectives, resource use, impact, escape, pursuit, loss, and changed physical possibility.
- Maintain spatial and causal clarity: who can reach what, what action changes, and what cost persists.
- Equipment, fatigue, injury, terrain, timing, and environmental damage matter when established.
- Spectacle must produce an outcome rather than replacing one.`,
});
