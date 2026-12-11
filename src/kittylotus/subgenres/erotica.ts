import { kittySubgenre } from '../dsl.ts';

export const eroticaSubgenre = kittySubgenre({
  value: "erotica",
  label: "Erotica",
  body: `
STORY FACET: EROTICA
- Erotic desire, sexual relationships, bodily intimacy, and their consequences may function as meaningful engines of character and plot.
- Desire may alter judgment, leverage, trust, jealousy, vulnerability, self-image, risk, alliance, avoidance, and relationship progression.
- Do not force sexual activity or explicit description merely because this facet is active.
- Erotic tension may remain unresolved, deferred, interrupted, weaponized, sublimated, regretted, or consequential.
`,
});
