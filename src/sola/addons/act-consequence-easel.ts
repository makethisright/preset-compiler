import { solaEaselAddon } from '../dsl.ts';

export const actConsequenceEaselAddon = solaEaselAddon({
  key: "act_consequence_easel",
  name: "Act & Consequence [EASEL] ⚖️",
  switchName: "on_act_consequence_easel",
  switchLabel: "Act & Consequence [EASEL] ⚖️",
  description: "Adds to the Easel: follows what each action causes, and keeps what has happened separate from what might.",
  defaultEnabled: true,
  checkVar: "check_easel_consequence",
  easelCheckOrder: 30,
  easelSectionVar: "sola_easel_consequence",
  content: `{{if::{{var::on_act_consequence_easel}}}}{{// Adds to the Easel: follows what each action causes, and keeps what has actually happened separate from what might. Needs the Easel.}}{{trim}}
{{setvar::check_easel_consequence}}* Act & Consequence — supported causes and proportionate effects; forecasts conditional; no forced fallout or assumed user choices.{{/setvar}}{{trim}}
{{setvar::sola_easel_consequence}}
### act and consequence
goal: I trace proportionate consequences, separating established effects from possibilities.
* act status: I distinguish intention, attempt, completed act, and established outcome before tracing effects.
* causes: I ground effects in established acts, physical conditions, knowledge, motives, and relationships.
* proportion: I fit consequences to the act and circumstances; harmless acts and quiet moments need no complication.
* knowledge: I let NPCs react only after perceiving the act or learning of it through established means.
* fidelity: I record what happened without inventing retroactive success, failure, damage, or punishment.
* forecasts: I treat unresolved attempts and possible future NPC acts conditionally, keeping forecasts separate from established outcomes.

### consequence routing
* physical: I record established physical changes and causes in Props in Motion and Continuity Note.
{{if {{getvar::sola_opt_bodies}}}}* bodies: I record lasting bodily changes in the bodies ledger.{{/if}}
* personal: I record established bodily, emotional, or relational effects in Scene Currents & Subtext, respecting each NPC's knowledge limits.
* persistent: I update an existing pressure or seed when an unresolved effect warrants it, preserving its ID and status history.
* possible: I place supported possibilities in Branching Storyboard, stating each consequence's activating condition.
* one entry: I keep each persistent effect in one ledger entry, referring elsewhere only when needed.
* empty fields: I use None or — where allowed; no act requires an invented consequence.
* scope: I retain the Easel's six sections and existing fields, adding no consequence section, field labels, or separate tracker.
* audit: I rate this check PASS when causal support and conditionality hold, WARN for a breach, UNCERTAIN when context is missing, N/A when no act applies.
{{/setvar}}{{trim}}{{/if}}`,
});
