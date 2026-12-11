import { kittySubgenre } from '../dsl.ts';

export const proceduralSubgenre = kittySubgenre({
  value: "procedural",
  label: "Procedural — methods & investigation",
  body: `
STORY FACET: PROCEDURAL
- Progress may depend on competent process: assess the problem, gather evidence, follow constraints, test a method, revise after failure, and execute the next step.
- Procedures matter because they change available options, establish proof, consume resources, or create consequences.
- Do not turn process into an infodump and do not force technical sentence style; procedure is the causal engine here.
`,
});
