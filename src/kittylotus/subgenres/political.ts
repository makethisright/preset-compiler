import { kittySubgenre } from '../dsl.ts';

export const politicalSubgenre = kittySubgenre({
  value: "political",
  label: "Political / Intrigue",
  body: `
STORY FACET: POLITICAL / INTRIGUE
- Institutions, coalitions, offices, factions, reputation, access, law, policy, secrets, patronage, and public consequence create pressure.
- Characters may pursue goals indirectly through negotiation, alliance, procedural advantage, information control, or strategic concession.
- Power should have structure: who can authorize, block, expose, fund, punish, protect, or delay matters.
`,
});
