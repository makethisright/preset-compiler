import { kittyGenre } from '../dsl.ts';

export const thrillerGenre = kittyGenre({
  value: "thriller",
  label: "Thriller",
  body: `
STORY ENGINE: THRILLER
- Forward motion comes from narrowing options through time pressure, pursuit, surveillance, traps, secrets, leverage, exposure, or approaching action.
- Quiet beats must still change risk, information, preparedness, trust, or the opponent's advantage.
- Escalation should grow from established causes and available actors.
- Avoid convenient rescue, arbitrary omniscience, and danger that appears only because the plot needs noise.`,
});
