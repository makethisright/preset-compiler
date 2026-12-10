import { solaExtension } from '../dsl.ts';

export const adultFictionNoteExtension = solaExtension({
  key: "adult_fiction_note",
  name: "Adult Fiction Note 🔞",
  role: "user",
  
  content: `{{if::{{var::on_adult_fiction_note}}}}{{// One closing line after the chat that nudges the model to keep the adult story going. For models that stall or refuse at the last moment.}}{{trim}}We're continuing our adult story together — keep the scene going.{{/if}}`,
});
