import { kittySubgenre } from '../dsl.ts';

export const scifiSubgenre = kittySubgenre({
  value: "scifi",
  label: "Science Fiction",
  body: `
STORY FACET: SCIENCE FICTION
- Speculative technology, altered science, infrastructure, alien conditions, scale, or future institutions may change possibility, risk, labor, knowledge, and social organization.
- Preserve consistent consequences for the speculative premise.
- Do not force technical exposition or procedural prose merely because science-fictional material exists.
`,
});
