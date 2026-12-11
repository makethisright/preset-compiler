import { kittySubgenre } from '../dsl.ts';

export const urbanFictionSubgenre = kittySubgenre({
  value: "urban_fiction",
  label: "Urban / Street",
  body: `
STORY FACET: URBAN / STREET
- Neighborhood, money, reputation, access, scarcity, family, local institutions, informal power, policing, retaliation, image, and social networks may materially shape choices.
- Place should function as lived infrastructure rather than generic grit.
- Do not force dialect, slang, or a single vernacular voice merely because this facet is active.
`,
});
