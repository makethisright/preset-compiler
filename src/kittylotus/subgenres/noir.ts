import { kittySubgenre } from '../dsl.ts';

export const noirSubgenre = kittySubgenre({
  value: "noir",
  label: "Noir / Crime",
  body: `
STORY FACET: NOIR / CRIME
- Debt, corruption, concealment, temptation, compromised institutions, retaliation, leverage, and moral tradeoffs remain active sources of pressure.
- Information and favors have owners. Help may create obligation.
- Choices can improve immediate survival while worsening ethical, legal, reputational, or relational position.
- Do not force hardboiled narration or cynical metaphors; this facet governs story pressure, not prose voice.
`,
});
