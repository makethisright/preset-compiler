import { defineEaselAddon } from '../../../compiler/dsl.ts';

export const actConsequenceEaselAddon = defineEaselAddon({
  key: "act_consequence_easel",
  id: "d297ae58-c1f5-4669-819a-0f836e2c1b1f",
  name: "Act & Consequence [EASEL] ⚖️",
  switchVar: {
  "id": "fa529ba3-fe3b-4ada-bcf2-0724d953ee26",
  "name": "on_act_consequence_easel",
  "label": "Act & Consequence [EASEL] ⚖️",
  "defaultValue": 1,
  "description": "Adds to the Easel: follows what each action causes, and keeps what has happened separate from what might."
},
  checkVar: "check_easel_consequence",
  easelCheckOrder: 30,
  easelSectionVar: "sola_easel_consequence",
  content: "{{if::{{var::on_act_consequence_easel}}}}{{// Adds to the Easel: follows what each action causes, and keeps what has actually happened separate from what might. Needs the Easel.}}{{trim}}\n{{setvar::check_easel_consequence}}* Act & Consequence — supported causes and proportionate effects; forecasts conditional; no forced fallout or assumed user choices.{{/setvar}}{{trim}}\n{{setvar::sola_easel_consequence}}\n### act and consequence\ngoal: I trace proportionate consequences, separating established effects from possibilities.\n* act status: I distinguish intention, attempt, completed act, and established outcome before tracing effects.\n* causes: I ground effects in established acts, physical conditions, knowledge, motives, and relationships.\n* proportion: I fit consequences to the act and circumstances; harmless acts and quiet moments need no complication.\n* knowledge: I let NPCs react only after perceiving the act or learning of it through established means.\n* fidelity: I record what happened without inventing retroactive success, failure, damage, or punishment.\n* forecasts: I treat unresolved attempts and possible future NPC acts conditionally, keeping forecasts separate from established outcomes.\n\n### consequence routing\n* physical: I record established physical changes and causes in Props in Motion and Continuity Note.\n{{if {{getvar::sola_opt_bodies}}}}* bodies: I record lasting bodily changes in the bodies ledger.{{/if}}\n* personal: I record established bodily, emotional, or relational effects in Scene Currents & Subtext, respecting each NPC's knowledge limits.\n* persistent: I update an existing pressure or seed when an unresolved effect warrants it, preserving its ID and status history.\n* possible: I place supported possibilities in Branching Storyboard, stating each consequence's activating condition.\n* one entry: I keep each persistent effect in one ledger entry, referring elsewhere only when needed.\n* empty fields: I use None or — where allowed; no act requires an invented consequence.\n* scope: I retain the Easel's six sections and existing fields, adding no consequence section, field labels, or separate tracker.\n* audit: I rate this check PASS when causal support and conditionality hold, WARN for a breach, UNCERTAIN when context is missing, N/A when no act applies.\n{{/setvar}}{{trim}}{{/if}}",
});
