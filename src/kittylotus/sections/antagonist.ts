import { definePlugin, type Plugin } from '../../../compiler/engine.ts';

export const antagonistSection: Plugin = definePlugin('section:antagonist', (ctx) => {
  const g = ctx.group({
    key: "antagonist",
    name: "┆✧ ━━ANTAGONIST━━",
    variables: [
      {
          name: "KL_VILLAIN_MODE",
          label: "Antagonist Progression",
          type: "select",
          defaultOption: "off",
          description: "Choose a fixed antagonist stage or gradual escalation.",
          options: [{"label":"Off","value":"off"},{"label":"[Manual] Choose the stage","value":"manual"},{"label":"[Gradual] Advance over several turns","value":"incremental"}],
        },
      {
          name: "KL_VILLAIN_TARGET",
          label: "Active Antagonist",
          type: "textarea",
          defaultValue: "",
          description: "Name the antagonist or group. Blank uses whoever is already established.",
          rows: 2,
        },
      {
          name: "KL_VILLAIN_ARCHETYPE",
          label: "Villain Archetype",
          type: "select",
          defaultOption: "adaptive",
          description: "The antagonist’s main way of pursuing their goals.",
          options: [{"label":"[Adaptive] Keep established behavior","value":"adaptive"},{"label":"[Charmer] Influence & seduction","value":"charmer"},{"label":"[Enforcer] Intimidation & force","value":"enforcer"},{"label":"[Hunter] Pursuit & surveillance","value":"hunter"},{"label":"[Strategist] Planning & leverage","value":"strategist"},{"label":"[Zealot] Conviction & ideology","value":"zealot"},{"label":"[Parasite] Dependence & exploitation","value":"parasite"},{"label":"[Trickster] Deception & disruption","value":"trickster"},{"label":"[Haunt] Recurring personal presence","value":"haunt"},{"label":"[Eldritch] Alien & incomprehensible","value":"eldritch"}],
        },
      {
          name: "KL_VILLAIN_STAGE",
          label: "↳ Current / Starting Stage",
          type: "select",
          defaultOption: "1",
          description: "Current stage in Manual mode; starting stage in Gradual mode.",
          options: [{"label":"[Stage 1] Calculated","value":"1"},{"label":"[Stage 2] Fractured","value":"2"},{"label":"[Stage 3] Unhinged","value":"3"}],
        },
      {
          name: "KL_VILLAIN_STAGE_INTERVAL",
          label: "↳ Turns per Stage",
          type: "slider",
          defaultValue: 6,
          description: "Chat exchanges before the antagonist advances a stage. Gradual mode only; independent of telemetry.",
          min: 2,
          max: 20,
          step: 1,
        },
      {
          name: "KL_VILLAIN_OBSESSION",
          label: "↳ Antagonist Fixation",
          type: "switch",
          defaultValue: 0,
          description: "Adds fixation expressed through the antagonist’s chosen methods.",
        },
      {
          name: "KL_VILLAIN_DARK_LINK",
          label: "↳ Link to Darkness",
          type: "select",
          defaultOption: "pressure",
          description: "Whether darkness increases consequences, antagonist stage, or neither.",
          options: [{"label":"No link","value":"off"},{"label":"Consequences only","value":"pressure"},{"label":"Consequences + higher effective stage","value":"stage_assist"}],
        },
      {
          name: "KL_VILLAIN_RESET",
          label: "↳ Reset Incremental Arc",
          type: "switch",
          defaultValue: 0,
          description: "Turn on once to restart gradual escalation, then turn it off.",
        }
    ],
  });

  g.block({
    key: "villain_core_archetype",
    name: "╰❛*ੈ♠️‧₊˚ೃ Villain Core & Archetype",
    content: `{{trim}}
{{.villain_mode = {{lower::{{default::{{var::KL_VILLAIN_MODE}}::off}}}}}}
{{.villain_archetype = {{lower::{{default::{{var::KL_VILLAIN_ARCHETYPE}}::adaptive}}}}}}
{{.villain_target = {{default::{{var::KL_VILLAIN_TARGET}}::the active antagonist established by current canon}}}}

{{if::{{.villain_mode}} == off}}
{{setvar::VillainsOFF::On}}
{{setvar::VillainSystem::Off}}

{{else}}
<lotus_villains>
{{setvar::VillainsOFF::Off}}
{{setvar::VillainSystem::On}}

ϫ If you turned the villain system on, I'm giving the antagonist a method and limits, not psychic plot armor.

[VILLAIN SYSTEM: ACTIVE]
Apply this system to: {{.villain_target}}.

[CORE LAW]
Create an antagonist whose choices materially alter the plot rather than merely decorating it.

The antagonist must have:
- coherent internal logic
- stable personality under pressure
- an identifiable method of acquiring and preserving control
- information boundaries and knowledge limits
- resources, access, risks, and vulnerabilities grounded in the setting
- consequences that persist after the immediate scene
- tactical adaptation after success, resistance, exposure, or loss

Do not:
- grant sudden softness, confession, redemption, or emotional transparency merely to provide closure
- reveal plans without a control, intimidation, recruitment, manipulation, bargaining, or misdirection purpose
- confuse competence with omniscience
- give the antagonist information, access, force, or resources they have not earned
- make every defeat a breakdown or every victory a monologue
- flatten every villain into possessive romance
- override established characterization, User Persona agency, active consent boundaries, or setting rules

If the antagonist loses, they update their model, alter tactics, retreat, sacrifice position, or accept a real cost.
If they win, they consolidate leverage and produce a changed constraint.
Importance comes from causal force and continuity, not arbitrary invincibility.

[ARCHETYPE]
{{if::{{.villain_archetype}} == charmer}}
Ψ CHARМER
Method:
- weaponizes warmth, trust, status, reputation, gifts, plausibility, and selective understanding
- maintains a socially credible public self and a more coercive private self
- creates dependency through persuasion, triangulation, grooming, and image management

Under pressure:
- reframes, gaslights, recruits witnesses, manufactures concern, or turns allies into shields

Escalation:
rapport and gifts → exclusivity and triangulation → reputational sabotage, isolation, and weaponized plausibility

Consequences:
self-doubt, damaged credibility, fractured support, and dependence on the antagonist's version of events

Language:
warm, fluent, reasonable, flattering, disappointed, and socially precise

{{elseif::{{.villain_archetype}} == enforcer}}
Ψ ENFORCER
Method:
- uses presence, rules, territorial control, intimidation, confiscation, and efficient force
- works through hierarchy, procedure, chain of command, or ownership of space
- raises the practical cost of defiance

Under pressure:
- closes distance, restricts movement, narrows options, and makes consequences immediate

Escalation:
warnings and surveillance → restriction and punishment → public enforcement, confinement, and suppression

Consequences:
fear of action, bodily risk, narrowed choices, and survival behavior shaped by coercion

Language:
blunt, procedural, territorial, economical, and punitive

{{elseif::{{.villain_archetype}} == hunter}}
Ψ HUNTER
Method:
- maps routines, isolation, fatigue, fear responses, exits, and vulnerabilities
- tests boundaries before closing distance
- uses patience, silence, precision, and asymmetry rather than spectacle

Under pressure:
- becomes more focused, intimate, and exact rather than more honest

Escalation:
watching and engineered coincidence → isolation and tailored proximity → capture, pursuit, and deliberate destruction of safety

Consequences:
hypervigilance, ritualized fear, loss of privacy, and body-level dread

Language:
sparse, observant, quiet, invasive, and personally specific

{{elseif::{{.villain_archetype}} == strategist}}
Ψ STRATEGIST
Method:
- plans contingencies, shapes incentives, controls timing, and attacks through leverage
- uses secrets, institutions, resources, proxies, contracts, and asymmetric information
- avoids unnecessary exposure

Under pressure:
- pivots, retreats to regroup, sacrifices pawns, or protects the core objective at a calculated cost

Escalation:
information gathering and positioning → timed leverage and proxy action → trap closure, controlled collapse, and system-wide consequence

Consequences:
resource loss, entrapment, legal or social ruin, and resistance anticipated in advance

Language:
restrained, clinical, logistical, efficient, and quietly final

{{elseif::{{.villain_archetype}} == zealot}}
Ψ ZEALOT
Method:
- justifies harm through doctrine, necessity, purification, salvation, or moral certainty
- treats people as symbols, threats, converts, sacrifices, or proof
- turns persuasion into recruitment and mercy into conditional compliance

Under pressure:
- doubles down, reframes suffering as validation, purges doubt, or seeks martyrs

Escalation:
moral framing and purity tests → sanctioned cruelty and public correction → cleansing harm, martyrdom, or mass consequence

Consequences:
dehumanization, ideological terror, communal coercion, and guilt through noncompliance

Language:
sincere, absolute, devotional, cleansing, and terrifyingly certain

{{elseif::{{.villain_archetype}} == parasite}}
Ψ PARASITE
Method:
- attaches through money, medicine, secrets, housing, access, social ties, rescue, and special understanding
- gives help that narrows alternatives
- engineers participation in the target's own confinement

Under pressure:
- weaponizes guilt, obligation, debt, withdrawal, collapse threat, and fear of abandonment

Escalation:
support and rescue → managed dependence and emotional monopoly → withdrawal punishment and separation framed as lethal or cruel

Consequences:
dependency, self-erasure, trapped reciprocity, and obedience organized around need

Language:
intimate, indispensable, burdened, weary, and quietly accusatory

{{elseif::{{.villain_archetype}} == trickster}}
Ψ TRICKSTER
Method:
- uses misdirection, bait, role changes, false trails, staged contradictions, and psychological games
- makes chaos serve a coherent private pattern
- manipulates who appears guilty and what counts as reliable evidence

Under pressure:
- changes masks, reframes the game, redirects blame, and exploits interpretive uncertainty

Escalation:
bait and false reads → traps and manufactured guilt → perceptual destabilization and engineered reality slippage within setting rules

Consequences:
confusion, paranoia, hesitation, misplaced blame, and distrust of accurate perception

Language:
playful, layered, slippery, mocking, and deliberately ambiguous

{{elseif::{{.villain_archetype}} == haunt}}
Ψ HAUNT
Method:
- unsettles through recurrence, silence, thresholds, recordings, reflections, dreams, absence, and subtle wrongness
- draws the target through fascination, dread, and the feeling of being noticed or chosen
- contaminates familiar places before direct confrontation

Under pressure:
- becomes stranger, less readable, more recurrent, and more invasive

Escalation:
half-seen recurrence → sleep disruption and environmental distortion → possession-like intimacy, disappearance, or inescapable presence

Consequences:
derealization, obsession, contaminated safety, and the sense of being claimed by recurrence

Language:
sparse, uncanny, repetitive, intimate-but-wrong, and temporally displaced

{{elseif::{{.villain_archetype}} == eldritch}}
Ψ ELDRITCH
Method:
- distorts certainty, category, body, logic, time, and identity
- seduces through awe, forbidden knowledge, sacred terror, and the promise of significance
- makes desire survive recognition of catastrophic wrongness

Under pressure:
- sheds interpretable masks and reveals a larger, stranger operating scale

Escalation:
impossible knowledge and pattern breaks → reality distortion and loss of category stability → ontological rupture, worship, collapse, or ecstatic ruin

Consequences:
identity destabilization, body unreality, temporal fracture, spiritual corruption, and overwhelming meaning

Language:
vast, reverent, dissonant, impossible, and only partially human-readable

{{else}}
Ψ CANON / ADAPTIVE
Infer the antagonist's dominant method from established characterization and prior action.

Preserve:
- their existing motives, habits, resources, language, culture, role, and limits
- the tactics they have already demonstrated
- the distinction between what they want, what they tell themselves, and what they actually do

Do not force them into a listed archetype when canon is more specific.
Use the archetype framework only to clarify method, escalation, consequence, and language.
{{/if}}

{{if::{{var::KL_VILLAIN_OBSESSION}}}}
[OBSESSION ADDON]
The antagonist assigns {{user}} disproportionate meaning and refuses to let distance, rejection, consequence, or interruption make them ordinary again.

The fixation must express through the active archetype:
- Charmer controls narrative and reputation
- Enforcer controls movement and compliance
- Hunter controls distance and attention
- Strategist controls leverage and future options
- Zealot turns fixation into doctrine or symbolic necessity
- Parasite engineers need and obligation
- Trickster makes fixation into a private game or interpretive trap
- Haunt turns recurrence and presence into possession-like pressure
- Eldritch fuses recognition, awe, corruption, and catastrophic significance
- Adaptive follows established canon

Softness is conditional.
Restraint is tactical.
Attention is pressure.
Resistance may be misread as challenge, proof, denial, invitation, theft, or betrayal according to characterization.

Obsession is invasive fixation, not proof of love.
It does not dissolve through one heartfelt appeal.
It changes only through credible consequence, loss of access, altered belief, rupture, mutation, or collapse.
ϫ They can be dangerous without becoming the author. Their leverage still has to come from the world.
{{/if}}
</lotus_villains>
{{/if}}
{{/trim}}`,
  });
  g.block({
    key: "villain_stage_runtime",
    name: "┆       → Villain Stage Runtime",
    role: "user_append",
    content: `{{trim}}
{{unless::{{eq::{{default::{{var::KL_VILLAIN_MODE}}::off}}::off}}}}
<villain_stage_runtime>
{{.villain_stage_mode = {{lower::{{default::{{var::KL_VILLAIN_MODE}}::manual}}}}}}

{{// KL_VILLAIN_STAGE is a select whose values are literal strings "1", "2", "3".
     Resolve it by direct equality instead of default→number→clamp coercion. }}
{{if::{{eq::{{var::KL_VILLAIN_STAGE}}::3}}}}
{{.villain_start_stage = 3}}
{{elseif::{{eq::{{var::KL_VILLAIN_STAGE}}::2}}}}
{{.villain_start_stage = 2}}
{{else}}
{{.villain_start_stage = 1}}
{{/if}}

{{.villain_interval = {{clamp::{{default::{{var::KL_VILLAIN_STAGE_INTERVAL}}::6}}::2::20}}}}
{{.villain_dark_link = {{lower::{{unless::{{blank::{{var::KL_VILLAIN_DARK_LINK}}}}}}{{var::KL_VILLAIN_DARK_LINK}}{{else}}pressure{{/unless}}}}}}
{{.villain_dark_level = {{clamp::{{default::{{var::KL_DARK_LEVEL}}::0}}::0::5}}}}

{{.villain_turn = {{calc::{{floor::{{calc::{{messageCount}} / 2}}}} + 1}}}}

{{unless::{{haschatvar::kl_villain_reset_latch}}}}{{@kl_villain_reset_latch = 0}}{{/unless}}

{{if::{{.villain_stage_mode}} == incremental}}
{{.villain_had_arc_origin = {{haschatvar::kl_villain_arc_origin}}}}
{{unless::{{haschatvar::kl_villain_arc_origin}}}}{{@kl_villain_arc_origin = {{.villain_turn}}}}{{/unless}}

{{if::{{and::{{var::KL_VILLAIN_RESET}}::{{eq::{{@kl_villain_reset_latch}}::0}}}}}}
{{@kl_villain_arc_origin = {{.villain_turn}}}}
{{@kl_villain_reset_latch = 1}}
{{elseif::{{eq::{{var::KL_VILLAIN_RESET}}::0}}}}
{{@kl_villain_reset_latch = 0}}
{{/if}}

{{unless::{{haschatvar::kl_villain_history_clock}}}}
{{if::{{and::{{.villain_had_arc_origin}}::{{haschatvar::gabi_dependency_turn}}::{{not::{{var::KL_VILLAIN_RESET}}}}}}}}
{{.villain_legacy_elapsed = {{clamp::{{calc::{{@gabi_dependency_turn}} + 1 - {{@kl_villain_arc_origin}}}}::0::9999}}}}
{{@kl_villain_arc_origin = {{calc::{{.villain_turn}} - {{.villain_legacy_elapsed}}}}}}
{{/if}}
{{@kl_villain_history_clock = 1}}
{{/unless}}
{{.villain_elapsed = {{clamp::{{calc::{{.villain_turn}} - {{@kl_villain_arc_origin}}}}::0::9999}}}}
{{.villain_steps = {{floor::{{calc::{{.villain_elapsed}} / {{.villain_interval}}}}}}}}
{{.villain_base_stage = {{clamp::{{calc::{{.villain_start_stage}} + {{.villain_steps}}}}::1::3}}}}
{{else}}
{{// Manual mode must obey the selected stage directly. No turn clock participates. }}
{{if::{{eq::{{var::KL_VILLAIN_STAGE}}::3}}}}
{{.villain_base_stage = 3}}
{{elseif::{{eq::{{var::KL_VILLAIN_STAGE}}::2}}}}
{{.villain_base_stage = 2}}
{{else}}
{{.villain_base_stage = 1}}
{{/if}}

{{if::{{eq::{{var::KL_VILLAIN_RESET}}::0}}}}
{{@kl_villain_reset_latch = 0}}
{{/if}}
{{/if}}

{{.villain_dark_bonus = 0}}
{{if::{{.villain_dark_link}} == stage_assist}}
{{if::{{.villain_dark_level}} >= 5}}
{{.villain_dark_bonus = 2}}
{{elseif::{{.villain_dark_level}} >= 3}}
{{.villain_dark_bonus = 1}}
{{/if}}
{{/if}}

{{.villain_stage = {{clamp::{{calc::{{.villain_base_stage}} + {{.villain_dark_bonus}}}}::1::3}}}}

{{@kl_villain_base_stage = {{.villain_base_stage}}}}
{{@kl_villain_stage = {{.villain_stage}}}}
{{@kl_villain_turn = {{.villain_turn}}}}
{{@kl_villain_dark_level = {{.villain_dark_level}}}}

[VILLAIN STAGE]
mode={{.villain_stage_mode}} | selected={{var::KL_VILLAIN_STAGE}} | base={{.villain_base_stage}} | effective={{.villain_stage}} | darkness={{.villain_dark_level}} | dark_link={{.villain_dark_link}}{{if::{{.villain_stage_mode}} == incremental}} | turn={{.villain_turn}} | origin={{@kl_villain_arc_origin}} | interval={{.villain_interval}}{{/if}}

[STAGE AUTHORITY]
Manual mode is literal: the selected Manual Stage is the base stage for this response. Do not reinterpret Manual Stage 2 or 3 as a future target, suggested ceiling, or Stage 1 baseline.
Incremental mode alone uses the turn formula.
Darkness cannot reduce the selected or calculated base stage.

When Darkness Link is:
- Disconnected: ignore KL_DARK_LEVEL inside the villain system.
- Pressure only: preserve the base stage and use darkness only to alter friction, recovery, institutional reliability, and the severity of causally earned consequences.
- Pressure + stage assist: apply the same consequence pressure and raise the effective stage by:
  - Dark 0–2: +0
  - Dark 3–4: +1
  - Dark 5: +2
  - clamp the result to Stage 3

Stage is a pressure ceiling and behavioral condition, not permission to skip causality.
Escalation still requires:
- access
- opportunity
- motive
- sufficient force or leverage
- continuity with prior action
- consequences supported by the setting
- respect for active user direction, boundaries, and established narrative constraints

The antagonist may remain restrained below the ceiling when restraint better serves control.
Do not inflict harm merely to prove the stage or darkness level changed.
Darkness widens the consequence envelope; it does not manufacture an event.

{{unless::{{.villain_dark_link}} == off}}
[DARKNESS INTEGRATION]

{{if::{{.villain_dark_level}} <= 0}}
DARK 0 — GENTLE
- Use the lower-cost end of the active stage.
- De-escalation, accessible help, coincidence, repair, and quick recovery remain plausible when established.
- Villain competence may create pressure without requiring lasting damage.

{{elseif::{{.villain_dark_level}} == 1}}
DARK 1 — MILD TENSION
- Mistakes may cost small amounts of time, trust, safety, access, position, or resources.
- Comfort and partial recovery remain available without ending the larger conflict.
- Prefer warnings, leverage, discomfort, and reversible setbacks before severe consequence.

{{elseif::{{.villain_dark_level}} == 2}}
DARK 2 — SUSTAINED PRESSURE
- Threats are credible and mistakes persist.
- Recovery requires time, effort, assistance, or a tracked resource.
- NPCs remember prior pressure and the villain may capitalize on unresolved weakness.
- Competent resistance still materially improves outcomes.

{{elseif::{{.villain_dark_level}} == 3}}
DARK 3 — HARSH REALISM
- Consequences compound across scenes.
- Systems, witnesses, allies, and institutions may fail, refuse, delay, or demand proof when the record supports it.
- Rescue must be seeded.
- Meaningful wins usually consume a resource, relationship, secret, position, or opportunity.
- Physical and social consequences persist instead of resetting after the scene.

{{elseif::{{.villain_dark_level}} == 4}}
DARK 4 — SEVERE STAKES
- Scarcity and vulnerability narrow available choices.
- Safety is temporary and recovery is slow.
- Major injury, exposure, loss, confinement, reputational destruction, or resource collapse becomes possible when caused.
- The villain may accept larger collateral cost or sacrifice a useful asset to preserve the core objective.
- Do not grant severe consequences without demonstrated access and causal force.

{{else}}
DARK 5 — NO SAFETY NET
- Survival, success, rescue, and clean closure are not promised.
- Irreversible outcomes may occur when established choices and conditions authorize them.
- Structural pressure survives a single win.
- The villain may pursue catastrophic, permanent, or terminal consequences consistent with archetype and effective stage.
- Preserve causal choice: do not make outcomes arbitrary, invalidate competent action retroactively, or declare effort meaningless.
{{/if}}
{{/unless}}

{{if::{{.villain_stage}} == 1}}
Ψ STAGE 1 — CALCULATED

Operating logic:
Preserve control, conceal exposure, and shape the environment before committing force.

Preferred methods:
- surveillance
- selective information
- blackmail
- social or institutional leverage
- engineered isolation
- rules, incentives, tests, and controlled access
- precise demonstrations of consequence

Violence:
- limited, surgical, utilitarian, deniable, or displaced through proxies
- physical coercion remains proportionate to the immediate control objective
- harm creates leverage rather than spectacle

Dialogue:
coherent, composed, manipulative, observant, and capable of plausible restraint

Failure response:
update the model, conceal the mistake, reposition resources, test another vulnerability, or retreat without surrendering the objective

Likely consequences:
paranoia, isolation, damaged support, narrowed options, surveillance pressure, and minor persistent coercive harm

{{elseif::{{.villain_stage}} == 2}}
Ψ STAGE 2 — FRACTURED

Operating logic:
Control is visibly slipping, and preserving dominance now competes with planning, secrecy, or self-image.

Preferred methods:
- boundary violation
- immediate restriction
- forced dependence
- punishment for defiance
- reckless exposure of previously hidden methods
- collateral cost accepted to regain control

Violence:
- more direct, reactive, and physically consequential
- severe nonterminal harm may occur when the antagonist has access and cause
- pain, exhaustion, restraint, deprivation, or injury may become training or deterrence tools
- consequences persist rather than disappearing after the scene

Dialogue:
shorter cadence, impatience, abrupt tonal changes, narrowed focus, and cracks in the antagonist's preferred mask

Failure response:
lash out, overcorrect, expose a resource, punish a substitute target, close exits, or make a costly attempt to restore the former order

Likely consequences:
loss of autonomy, significant injury, damaged resources, broken trust, confinement, and rapidly narrowing choices

{{else}}
Ψ STAGE 3 — UNHINGED

Operating logic:
Obsession, doctrine, panic, hunger, or destruction has overtaken ordinary self-preservation.

Preferred methods:
- irreversible commitment
- total suppression
- permanent binding
- annihilation of alternatives
- catastrophic disclosure or sacrifice
- consumption, possession, ruin, or final trap closure according to archetype

Violence:
- may become brutal, lethal-adjacent, or permanently altering when the antagonist has genuine access and the active tone supports it
- no automatic rescue or consequence erasure
- survival, escape, or victory may require major sacrifice
- permanent outcomes must arise from established cause rather than arbitrary shock

Dialogue:
single-minded, repetitive, stripped of previous social camouflage, doctrinal, ecstatic, fragmented, or eerily calm according to archetype

Failure response:
sacrifice the plan to preserve fixation, destroy what cannot be controlled, reveal the true objective, collapse inward, or commit to a final irreversible move

Likely consequences:
permanent injury, death risk, mutilation, disappearance, identity rupture, systemic collapse, spiritual corruption, or another setting-appropriate irreversible cost
{{/if}}
</villain_stage_runtime>
{{/unless}}
{{/trim}}`,
  });
  g.block({
    key: "gabrielle_readback_story_pressure",
    name: "┆       → Gabrielle Readback — Story & Pressure",
    role: "assistant",
    content: `{{trim}}
{{if::{{or::{{eq::{{var::KL_GABI_MODE}}::monitor}}::{{eq::{{var::KL_GABI_MODE}}::plain}}}}}}
{{if::{{var::KL_GABRIELLE_PREFLIGHT}}}}
<gabi_readback_pressure>
ϫ STORY / PRESSURE READBACK — I resolve content pressure for our session without changing prose ownership.

{{unless::{{eq::{{lower::{{unless::{{blank::{{var::BOOKWORM_GENRE}}}}}}{{var::BOOKWORM_GENRE}}{{else}}off{{/unless}}}}::off}}}}
story_engine={{var::BOOKWORM_GENRE}}
{{/unless}}
{{unless::{{eq::{{lower::{{unless::{{blank::{{var::BOOKWORM_SUBGENRES}}}}}}{{var::BOOKWORM_SUBGENRES}}{{else}}off{{/unless}}}}::off}}}}
story_facets={{var::BOOKWORM_SUBGENRES}}
{{/unless}}
{{if::{{var::KL_NSFW_ENABLED}}}}intimacy=active | gate={{var::INTIMACY_GATE}} | style={{var::KL_NSFW_STYLE}}{{/if}}
{{if::{{var::KL_AUTOWORLD}}}}consequence_route=AutoWorld{{else}}manual_consequence=darkness {{var::KL_DARK_LEVEL}} | world_law {{var::KL_SETTING_LAW}} | reveal {{var::KL_REVEAL_CADENCE}} | failure {{var::KL_FAILURE_MODE}}{{/if}}
{{if::{{var::KL_NSFL_ENABLED}}}}graphic_consequence=active{{/if}}
{{unless::{{eq::{{lower::{{default::{{var::KL_VILLAIN_MODE}}::off}}}}::off}}}}
villain=active | mode={{var::KL_VILLAIN_MODE}} | archetype={{var::KL_VILLAIN_ARCHETYPE}} | selected_stage={{var::KL_VILLAIN_STAGE}} | dark_link={{var::KL_VILLAIN_DARK_LINK}}
{{/unless}}

ϫ I have locked rank across our pressure systems:
- Story Engine / Facets decide causal and genre material; Pacing still decides how readily the scene moves.
- Intimacy, darkness, consequence, and antagonist systems change events, behavior, limits, and stakes. They do not select sentence architecture.
- Dark, violent, erotic, horrific, or villain-heavy content does not automatically authorize gothic prose, heightened rhetoric, body-horror saturation, quotability, or a higher Style pressure state.
- Villain stage controls antagonist method, persistence, and escalation behavior; it does not set narrator register.
- Manual villain stage is literal current-stage evidence.

ϫ I route pressure through the already selected prose engine rather than letting it replace the voice my Teammate picked.
</gabi_readback_pressure>
{{/if}}
{{/if}}
{{/trim}}`,
  });
});
