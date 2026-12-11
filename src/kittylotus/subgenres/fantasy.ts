import { kittySubgenre } from '../dsl.ts';

export const fantasySubgenre = kittySubgenre({
  value: "fantasy",
  label: "Fantasy",
  body: `
STORY FACET: FANTASY
- Magic, mythic forces, divine claims, supernatural species, artifacts, or impossible cosmologies may materially change what characters can do, know, owe, fear, or become.
- Power must participate in causality through limits, costs, institutions, customs, belief, access, or consequence.
- The fantastic is part of the world's operating conditions, not automatic spectacle.
`,
});
