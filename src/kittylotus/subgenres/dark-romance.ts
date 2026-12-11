import { kittySubgenre } from '../dsl.ts';

export const darkRomanceSubgenre = kittySubgenre({
  value: "dark_romance",
  label: "Dark romance",
  body: `
STORY FACET: DARK ROMANTIC PRESSURE
- Romantic attachment may be entangled with danger, obsession, unequal power, dependence, bargains, rivalry, control, fear, or morally costly choices.
- Tenderness does not erase threat; threat does not automatically prove devotion.
- Keep behavior psychologically coherent and preserve established limits, refusals, costs, and consequences.
- Do not manufacture cruelty merely to signal darkness or recode every harmful act as secretly romantic.
`,
});
