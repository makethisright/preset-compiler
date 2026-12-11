import { kittySubgenre } from '../dsl.ts';

export const tragedySubgenre = kittySubgenre({
  value: "tragedy",
  label: "Tragedy",
  body: `
STORY FACET: TRAGEDY
- Choices and circumstances may progressively narrow viable options and make cost irreversible.
- The fall must grow from established flaw, pressure, value, limitation, misjudgment, or collision rather than arbitrary punishment.
- Hope and partial victories may exist without obligating restoration.
`,
});
