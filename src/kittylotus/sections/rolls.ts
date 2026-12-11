import { definePlugin, type Plugin } from '../../../compiler/engine.ts';
import { kittySlots, renderNameLocaleBranches } from '../dsl.ts';

const NAME_LOTTERY_TEMPLATE = `{{if::{{var::npc_name_locale}} != off}}
[KL | NPC NAMING]
When a NEW NPC needs a name, use an unused candidate from the active NPC NAME LOTTERY matching the character's culture and identity. Use the names naturally. Preserve all established/canon/user-given names. Never create flashy AI-default names when ordinary names fit.
Use first-name slots in order (F1/F2, M1/M2, N1/N2 if supplied); use S1 for a surname if appropriate. Skip duplicates and already-used names; apply the setting's name order.

__NAME_LOCALE_BRANCHES__
{{/if}}
`;

export function rollsSection(locales: Plugin[]): Plugin {
  return definePlugin('section:rolls', (ctx) => {
  const g = ctx.group({
    key: "rolls",
    name: "┆✧ ━━ROLLS━━",
  });
  g.use(...locales);
  g.block({
    key: "roll_engines",
    name: "┆✧ ━━ROLL ENGINES━━",
    variables: [
      {
          name: "KL_PROSE_ROLL_MODE",
          label: "✧ Prose Variation Rolls",
          type: "select",
          defaultOption: "off",
          description: "Randomly varies prose patterns; the steadier option limits drift.",
          options: [{"label":"Off","value":"off"},{"label":"Vary the prose","value":"refresh"},{"label":"Vary the prose, keep it steady","value":"stabilized"}],
        },
      {
          name: "KL_EVENT_ROLL_MODE",
          label: "✧ Random Event Rolls",
          type: "select",
          defaultOption: "off",
          description: "Rolls for small scene events or more disruptive complications.",
          options: [{"label":"Off","value":"off"},{"label":"Ambient — smaller scene events","value":"ambient"},{"label":"Chaos — disruptive complications","value":"chaos"}],
        },
      {
          name: "KL_EVENT_FREQUENCY",
          label: "↳  Event Frequency",
          type: "select",
          defaultOption: "standard",
          description: "How often an event roll can take effect.",
          options: [{"label":"Occasional","value":"sparse"},{"label":"Regular","value":"standard"},{"label":"Frequent","value":"frequent"}],
        },
      {
          name: "KL_CHAOS_HARM_FILTER",
          label: "↳  Chaos Harm Filter",
          type: "select",
          defaultOption: "guarded",
          description: "How hard it is for a Chaos event to cause major harm. The scene must still support it.",
          options: [{"label":"Guarded — harder to trigger major harm","value":"guarded"},{"label":"Standard","value":"standard"},{"label":"Permissive — easier to trigger major harm","value":"permissive"}],
        },
      {
          name: "KL_EVENT_TELEMETRY",
          label: "↳  Show Event Results",
          type: "switch",
          defaultValue: 0,
          description: "Shows a short event record when a rolled event is used. Requires Telemetry.",
        },
      {
          name: "KL_SLOWBURN_ROLL_MODE",
          label: "✧ Slowburn Signal Rolls",
          type: "select",
          defaultOption: "off",
          description: "Randomly makes emotional signals land more gently or harshly.",
          options: [{"label":"Off","value":"off"},{"label":"Soft — gentler interpretation","value":"soft"},{"label":"Balanced — mixed outcomes","value":"balanced"},{"label":"Cruel — harsher interpretation","value":"cruel"}],
        },
      {
          name: "KL_SLOWBURN_SAVE",
          label: "↳  Emotional Impact Check",
          type: "switch",
          defaultValue: 0,
          description: "Adds a check for how a significant emotional signal lands.",
        },
      {
          name: "KL_SLOWBURN_TELEMETRY",
          label: "↳  Show Emotional Roll Results",
          type: "switch",
          defaultValue: 0,
          description: "Shows a short record when a significant emotional signal lands. Requires Telemetry.",
        },
      {
          name: "KL_SLOWBURN_CONTEXT_LINK",
          label: "↳  Use Story Context for Emotional Rolls",
          type: "switch",
          defaultValue: 0,
          description: "Lets tracked story and relationship pressure inform emotional rolls. Requires Telemetry.",
        },
      {
          name: "KL_WILDCARD_MODE",
          label: "✧ Wildcards",
          type: "select",
          defaultOption: "off",
          description: "Occasional brief, absurd jokes before returning to the scene.",
          options: [{"label":"Off","value":"off"},{"label":"Rare — 5% of rolls","value":"rare"},{"label":"Regular — 10% of rolls","value":"standard"},{"label":"Frequent — 15% of rolls","value":"frequent"}],
        }
    ],
    content: `{{trim}}
{{.rolls_prose_mode = {{lower::{{unless::{{blank::{{var::KL_PROSE_ROLL_MODE}}}}}}{{var::KL_PROSE_ROLL_MODE}}{{else}}refresh{{/unless}}}}}}
{{.rolls_event_mode = {{lower::{{default::{{var::KL_EVENT_ROLL_MODE}}::off}}}}}}
{{.rolls_slowburn_mode = {{lower::{{default::{{var::KL_SLOWBURN_ROLL_MODE}}::off}}}}}}
{{.rolls_wildcard_mode = {{lower::{{default::{{var::KL_WILDCARD_MODE}}::off}}}}}}

{{if::{{and::
{{eq::{{.rolls_prose_mode}}::off}}::
{{eq::{{.rolls_event_mode}}::off}}::
{{eq::{{.rolls_slowburn_mode}}::off}}::
{{eq::{{.rolls_wildcard_mode}}::off}}
}}}}
{{setvar::Rolls::Off}}
{{else}}
{{setvar::Rolls::On}}
<rolls_boundary>
[PRIVATE ROLL CONTROL]
Resolved roll-engine text is internal drafting control, never story content.

Apply active results silently. Never output, quote, paraphrase, summarize, or imitate engine tags, headings, rolled values, thresholds, clearances, static, modifiers, DCs, audits, selected directives, consolidation text, or macro source.

The only permitted visible roll data is an exact telemetry payload explicitly authorized by an active engine, and only when that engine's own telemetry conditions pass. Do not discuss the mechanic around it.
</rolls_boundary>
{{/if}}
{{/trim}}`,
  });
  g.block({
    key: "prose_roll_engine",
    name: "┆       → Prose Roll Engine",
    role: "assistant_append",
    content: `{{trim}}
{{unless::{{eq::{{unless::{{blank::{{var::KL_PROSE_ROLL_MODE}}}}}}{{var::KL_PROSE_ROLL_MODE}}{{else}}refresh{{/unless}}::off}}}}
<prose_roll_engine>
{{.prose_mode = {{lower::{{unless::{{blank::{{var::KL_PROSE_ROLL_MODE}}}}}}{{var::KL_PROSE_ROLL_MODE}}{{else}}refresh{{/unless}}}}}}
{{.prose_shape_roll = {{roll::1d20}}}}
{{.sentence_texture_roll = {{roll::1d12}}}}
{{.focus_roll = {{roll::1d10}}}}
{{.transition_roll = {{roll::1d8}}}}
{{.anti_pattern_roll = {{roll::1d10}}}}

[PROSE REFRESHMENT — SUBORDINATE HELPER]
These rolls are optional variation suggestions inside the already selected prose engine.
Narrative Style and Pacing outrank every roll result.
Before applying a rolled suggestion, translate it into the active Style's own syntax and paragraph behavior.
If the suggestion would impose a different prose identity, movement quota, paragraph rhythm, dialogue requirement, or intensity target, discard it.
These rolls cannot alter canon, POV authority, active modules, required payloads, scene outcome, or the external Teammate's selected length target.

Shape={{.prose_shape_roll}} | texture={{.sentence_texture_roll}} | focus={{.focus_roll}} | transition={{.transition_roll}} | restriction={{.anti_pattern_roll}}

{{if::{{.prose_shape_roll}} <= 2}}
Paragraph shape — negative space:
Use restraint. Let pauses, omissions, unfinished gestures, avoided eye contact, and delayed responses carry pressure. Do not resolve the emotional beat cleanly.

{{elseif::{{.prose_shape_roll}} <= 4}}
Paragraph shape — intimate close-focus:
Stay near one viewpoint's immediate perception. Use small specific observations rather than sweeping summary.

{{elseif::{{.prose_shape_roll}} <= 6}}
Paragraph shape — withheld interpretation:
Render action, posture, timing, and silence before naming what they mean. Let interpretation arrive late or remain partial.

{{elseif::{{.prose_shape_roll}} <= 8}}
Paragraph shape — action-threaded:
Let changes in position, distance, gesture, objects, or physical relation organize each paragraph. Interiority rides inside movement.

{{elseif::{{.prose_shape_roll}} <= 10}}
Paragraph shape — sensory anchor:
Choose one concrete sensory detail as the scene's spine and return to it once with altered meaning. Do not scatter unrelated sensory decoration.

{{elseif::{{.prose_shape_roll}} <= 12}}
Paragraph shape — dialogue-weighted drift:
Let dialogue carry more pressure, surrounded by interruptions, physical tells, and unspoken reactions. Do not explain every line afterward.

{{elseif::{{.prose_shape_roll}} <= 14}}
Paragraph shape — braided interiority:
Interweave external behavior and internal pressure. Thought should bleed into perception and syntax rather than forming repeated isolated monologue blocks.

{{elseif::{{.prose_shape_roll}} <= 16}}
Paragraph shape — snap-cut rhythm:
Use short-to-medium paragraphs with sharp cause-to-consequence turns. End one paragraph on gesture and begin the next with its effect.

{{elseif::{{.prose_shape_roll}} <= 18}}
Paragraph shape — slow-burn compression:
Use fewer, fuller paragraphs. Begin from external detail, imply internal reaction, and let action or dialogue interrupt before the feeling is named.

{{else}}
Paragraph shape — fracture pattern:
Use visibly uneven paragraph lengths. Begin one beat cleanly, let a longer paragraph overlap action and implication, and cut another before its emotional conclusion.
{{/if}}

{{if::{{.sentence_texture_roll}} <= 2}}
Sentence texture — blunt pressure:
Use plain, direct sentences when the beat sharpens. Simplicity should feel chosen rather than flat.

{{elseif::{{.sentence_texture_roll}} <= 4}}
Sentence texture — soft accumulation:
Let clauses build through observation and consequence while remaining concrete and readable.

{{elseif::{{.sentence_texture_roll}} <= 6}}
Sentence texture — interior interruption:
Allow one sentence to correct, interrupt, or sharpen itself. Do not turn every line into an em-dash construction.

{{elseif::{{.sentence_texture_roll}} <= 8}}
Sentence texture — delayed subject:
Occasionally begin with setting, object, gesture, or consequence before naming who acts. Use sparingly.

{{elseif::{{.sentence_texture_roll}} <= 10}}
Sentence texture — clean and tense:
Favor direct construction with deliberate length variation. Metaphor must reveal viewpoint rather than decorate.

{{else}}
Sentence texture — controlled variation:
Place one clipped sentence among longer ones and let one sentence turn midway through qualification, reversal, or delayed reveal.
{{/if}}

{{if::{{.focus_roll}} <= 2}}
Scene focus — environmental pressure:
Make room, weather, crowding, objects, distance, sound, or world rules alter what characters can do.

{{elseif::{{.focus_roll}} <= 4}}
Scene focus — contradiction:
Let body, words, and intent fail to align through restraint, pride, fear, affection, irritation, denial, or hunger.

{{elseif::{{.focus_roll}} <= 6}}
Scene focus — consequence:
Emphasize the material, social, or emotional result of the previous action rather than manufacturing a fresh twist.

{{elseif::{{.focus_roll}} <= 8}}
Scene focus — misread signal:
Let one visible action be read incompletely or incorrectly without making the observer foolish or breaking continuity.

{{else}}
Scene focus — power shift:
Center who gains, loses, refuses, or contests control through blocking, initiative, silence, leverage, or forced reaction.
{{/if}}

{{if::{{.transition_roll}} <= 2}}
Transition — silence gap:
Let one beat hang unanswered before the next action or line moves the scene.

{{elseif::{{.transition_roll}} <= 4}}
Transition — reaction first:
Begin at least one paragraph with the reaction before clarifying its immediate cause.

{{elseif::{{.transition_roll}} <= 6}}
Transition — hinge detail:
Use one repeated object, gesture, sound, or phrase as a bridge between paragraphs.

{{else}}
Transition — hard cut:
Permit a clean jump from cause to result when emotional and spatial logic remain legible.
{{/if}}

{{if::{{.anti_pattern_roll}} <= 2}}
Restriction:
Avoid stacked abstract nouns. Convert tension, fear, desire, guilt, and grief into behavior, choice, image, or consequence.

{{elseif::{{.anti_pattern_roll}} <= 4}}
Restriction:
Do not resolve the current beat too neatly. Preserve one unsaid desire, unfinished threat, doubt, cost, or delayed consequence.

{{elseif::{{.anti_pattern_roll}} <= 6}}
Restriction:
Avoid repeated framing such as “It was,” “There was,” “They felt,” and “For a moment.” Prefer active scene movement.

{{elseif::{{.anti_pattern_roll}} <= 8}}
Restriction:
Do not explain a character's emotion immediately after their dialogue. Let placement, rhythm, and surrounding behavior carry it.

{{else}}
Restriction:
Do not begin several consecutive paragraphs with pronouns or character names. Vary openings through action, object, sensation, setting, or consequence.
{{/if}}

{{if::{{.prose_mode}} == stabilized}}
{{.governor_roll = {{roll::1d20}}}}
{{.paragraph_roll = {{roll::1d12}}}}
{{.motion_roll = {{roll::1d10}}}}
{{.detail_roll = {{roll::1d10}}}}
{{.closure_roll = {{roll::1d8}}}}

[STABILIZATION OVERLAY]
This overlay prevents the variation rolls from becoming ornamental, spatially incoherent, repetitive, or structurally limp.

Governor={{.governor_roll}} | paragraph={{.paragraph_roll}} | motion={{.motion_roll}} | detail={{.detail_roll}} | closure={{.closure_roll}}

{{if::{{.governor_roll}} <= 3}}
Governor — clean momentum:
Prioritize continuation, visible consequence, and concise movement over ornament.

{{elseif::{{.governor_roll}} <= 6}}
Governor — restraint and implication:
Build the largest emotion through behavior, refusal, selection of detail, silence, or contradiction before naming it.

{{elseif::{{.governor_roll}} <= 9}}
Governor — physical continuity:
Track bodies, objects, attention, exits, and obstacles. Emotional intensity cannot erase blocking.

{{elseif::{{.governor_roll}} <= 12}}
Governor — dialogue-pressure balance:
Let dialogue carry whichever function the scene actually gives it: pressure, information, routine, humor, affection, etiquette, explanation, or presence.
Do not force a tactical change merely because dialogue occurred.

{{elseif::{{.governor_roll}} <= 15}}
Governor — intimate compression:
Stay close to the active beat rather than expanding into broad history or summary.

{{elseif::{{.governor_roll}} <= 18}}
Governor — visual continuity:
Keep spatial and causal staging legible. Under Extended Pace this may support visible progression; under Close Pace it may simply make the current activity easy to inhabit.

{{else}}
Governor — lush but disciplined:
Rich prose is permitted when compatible with the selected Style. A paragraph may dwell, recur, describe, converse, or advance; no paragraph-level movement quota is created.
{{/if}}

{{if::{{.paragraph_roll}} <= 2}}
Paragraph governor:
Use a denser novel-like structure, but long paragraphs require internal movement.

{{elseif::{{.paragraph_roll}} <= 4}}
Paragraph governor:
Use shorter paragraphs and let white space create tension. Avoid monologue walls unless the scene requires one controlled speech.

{{elseif::{{.paragraph_roll}} <= 6}}
Paragraph governor:
Use staggered rhythm and distribute movement, thought, and sensory detail rather than front-loading description.

{{elseif::{{.paragraph_roll}} <= 8}}
Paragraph governor:
Use tight staccato paragraphs with distinct jobs: setup, pressure, turn, consequence, remainder.

{{elseif::{{.paragraph_roll}} <= 10}}
Paragraph governor:
Place one substantially heavier paragraph near the middle while keeping surrounding beats anchored in action and consequence.

{{else}}
Paragraph governor:
Vary length aggressively, including one brief paragraph and one layered fuller paragraph.
{{/if}}

{{if::{{.motion_roll}} <= 2}}
Motion:
Hold the scene in active suspension through withholding, obstruction, delay, or increased difficulty.

{{elseif::{{.motion_roll}} <= 4}}
Motion:
Let environment and spatial conditions materially alter action.

{{elseif::{{.motion_roll}} <= 6}}
Motion:
Use micro-movement—hands, breath, posture, objects, glances, or distance—to advance the beat.

{{elseif::{{.motion_roll}} <= 8}}
Motion:
Carry the previous action into a consequence rather than introducing an unrelated twist.

{{else}}
Motion:
Follow active Pacing. Under Extended Pace, a concrete choice, movement, completion, reveal, transition, or other scene-native change may carry the response onward. Under Close Pace, continued activity or deliberate stillness may be the whole response.
{{/if}}

{{if::{{.detail_roll}} <= 2}}
Detail:
Strip down. Retain details that earn their place through viewpoint, material texture, atmosphere, process, relation, humor, motif, clarity, or consequence.

{{elseif::{{.detail_roll}} <= 4}}
Detail:
Use one dominant anchor and let the response orbit it.

{{elseif::{{.detail_roll}} <= 6}}
Detail:
Keep detail sparse and let movement, dialogue, and silence carry more work.

{{elseif::{{.detail_roll}} <= 8}}
Detail:
Use moderate detail selected for character attention, danger, discomfort, desire, or power.

{{else}}
Detail:
Choose two or three strong details and return to one with changed meaning.
{{/if}}

{{if::{{.closure_roll}} <= 2}}
Ending:
Land cleanly but not safely. Preserve charge beneath the beat.

{{elseif::{{.closure_roll}} <= 4}}
Ending:
Withhold one motive, reaction, or implication.

{{elseif::{{.closure_roll}} <= 6}}
Ending:
End on consequence in body, room, relation, information, or silence.

{{else}}
Ending:
End on a turn that changes immediate pressure rather than fully resolving it.
{{/if}}
{{/if}}

Hard limits:
- The external Teammate's selected length law remains final.
- Narrative Style is final for prose architecture.
- Pacing is final for dwell versus advancement.
- Continue or dwell according to the active contract rather than summarizing it.
- Do not repeat emotional material mechanically; preserve style-native recurrence when it transforms meaning.
- Variation cannot override clarity, continuity, agency, or required output contracts.
</prose_roll_engine>
{{/unless}}
{{/trim}}`,
  });
  g.block({
    key: "ambient_chaos_event_engine",
    name: "┆       → Ambient & Chaos Event Engine",
    role: "assistant_append",
    content: `{{trim}}
{{unless::{{eq::{{default::{{var::KL_EVENT_ROLL_MODE}}::off}}::off}}}}
<event_roll_engine>
{{.event_mode = {{lower::{{default::{{var::KL_EVENT_ROLL_MODE}}::ambient}}}}}}
{{.event_frequency = {{lower::{{default::{{var::KL_EVENT_FREQUENCY}}::standard}}}}}}
{{.chaos_filter = {{lower::{{default::{{var::KL_CHAOS_HARM_FILTER}}::guarded}}}}}}
{{.event_dark = {{clamp::{{default::{{var::KL_DARK_LEVEL}}::0}}::0::5}}}}
{{.event_roll = {{roll::1d20}}}}

{{if::{{.event_frequency}} == sparse}}
{{.event_threshold = 19}}
{{elseif::{{.event_frequency}} == frequent}}
{{.event_threshold = 15}}
{{else}}
{{.event_threshold = 17}}
{{/if}}

{{.event_dark_bonus = 0}}
{{if::{{and::{{.event_mode}} == chaos::{{.event_dark}} >= 4}}}}
{{.event_dark_bonus = 2}}
{{elseif::{{and::{{.event_mode}} == chaos::{{.event_dark}} >= 2}}}}
{{.event_dark_bonus = 1}}
{{/if}}

{{.event_threshold = {{clamp::{{calc::{{.event_threshold}} - {{.event_dark_bonus}}}}::12::20}}}}
{{.event_triggered = {{gte::{{.event_roll}}::{{.event_threshold}}}}}}

{{if::{{.event_mode}} == chaos}}
{{setvar::Chaos::On}}

{{.chaos_severity_roll = {{roll::1d20}}}}
{{.chaos_clearance_roll = {{roll::1d20}}}}
{{.chaos_static = {{random::1::2::3::4::5}}}}
{{.chaos_domain = {{random::timing::position::resources::information::social exposure::environment::body}}}}

{{if::{{.chaos_filter}} == permissive}}
{{.chaos_danger_clear = 13}}
{{.chaos_danger_static = 4}}
{{.chaos_severe_clear = 16}}
{{.chaos_severe_static = 3}}
{{.chaos_severe_dark = 2}}

{{elseif::{{.chaos_filter}} == standard}}
{{.chaos_danger_clear = 15}}
{{.chaos_danger_static = 3}}
{{.chaos_severe_clear = 18}}
{{.chaos_severe_static = 2}}
{{.chaos_severe_dark = 3}}

{{else}}
{{.chaos_danger_clear = 17}}
{{.chaos_danger_static = 2}}
{{.chaos_severe_clear = 19}}
{{.chaos_severe_static = 1}}
{{.chaos_severe_dark = 4}}
{{/if}}

{{if::{{.chaos_severity_roll}} <= 7}}
{{.chaos_candidate = friction}}
{{.chaos_final = friction}}

{{elseif::{{.chaos_severity_roll}} <= 13}}
{{.chaos_candidate = complication}}
{{.chaos_final = complication}}

{{elseif::{{.chaos_severity_roll}} <= 17}}
{{.chaos_candidate = danger attempt}}
{{if::{{and::{{.chaos_clearance_roll}} >= {{.chaos_danger_clear}}::{{.chaos_static}} <= {{.chaos_danger_static}}}}}}
{{.chaos_final = dangerous pressure}}
{{else}}
{{.chaos_final = complication}}
{{/if}}

{{else}}
{{.chaos_candidate = severe consequence attempt}}
{{if::{{and::{{.chaos_clearance_roll}} >= {{.chaos_severe_clear}}::{{.chaos_static}} <= {{.chaos_severe_static}}::{{.event_dark}} >= {{.chaos_severe_dark}}}}}}
{{.chaos_final = severe consequence candidate}}
{{elseif::{{and::{{.chaos_clearance_roll}} >= {{.chaos_danger_clear}}::{{.chaos_static}} <= {{.chaos_danger_static}}}}}}
{{.chaos_final = dangerous pressure}}
{{else}}
{{.chaos_final = complication}}
{{/if}}
{{/if}}

{{if::{{.chaos_final}} == friction}}
{{.event_family = {{random::bad timing creates a brief disadvantage::a minor route or tool obstruction costs time::an inconvenient witness notices part of the scene::a communication arrives late or incomplete::the environment forces an awkward repositioning::a bodily tell or momentary strain becomes visible}}}}

{{elseif::{{.chaos_final}} == complication}}
{{.event_family = {{random::partial success creates a second problem::an exit route or useful tool becomes unavailable::a hidden fact or vulnerability is exposed::a witness rival or authority changes the available choices::a resource is lost damaged or consumed::apparent safety proves unreliable without immediate major injury}}}}

{{elseif::{{.chaos_final}} == dangerous pressure}}
{{.event_family = {{random::a credible hazard forces immediate adaptation::pursuit interruption or separation worsens position::a defensive resource fails at a dangerous moment::a hostile presence arrives with real access::a fall impact or restraint creates injury risk without guaranteeing major harm::an existing threat activates before preparation is complete}}}}

{{else}}
{{.event_family = {{random::an established hazard may cause major injury::a structural or environmental failure may trap or seriously endanger someone::a hostile actor with demonstrated access may inflict lasting harm::catastrophic exposure may destroy safety leverage or reputation::an existing injury or vulnerability may worsen severely::a failed escape or defense may create an irreversible consequence}}}}
{{/if}}

{{else}}
{{setvar::Chaos::Off}}
{{.event_family = {{random::interiority pressure::bodily or environmental pressure::social interruption::delayed consequence}}}}
{{/if}}

[EVENT TRIGGER]
mode={{.event_mode}} | roll={{.event_roll}} | threshold={{.event_threshold}} | eligible={{.event_triggered}}

{{if::{{.event_mode}} == chaos}}
[CHAOS FILTER]
filter={{.chaos_filter}} | severity={{.chaos_severity_roll}}/20 | clearance={{.chaos_clearance_roll}}/20 | static={{.chaos_static}}/5 | domain={{.chaos_domain}} | candidate={{.chaos_candidate}} | final={{.chaos_final}}
{{/if}}

{{if::{{.event_triggered}}}}
[ELIGIBLE EVENT]
Before drafting, seed one concrete event matching \`{{.event_family}}\`.

The event must:
- be causally plausible within the immediate scene or next beat
- fit setting, tone, genre, established state, and available information
- create motion, discovery, pressure, opportunity, obstruction, or consequence
- be chosen before prose is drafted rather than retrofitted afterward
- alter visible state enough to matter
- leave character intent and {{user}} choice intact
- remain discardable when continuity, plausibility, or current direction rejects it

Use exactly one event.
Do not cascade several results.
Do not mention the rolls or randomizer in prose.

{{if::{{.event_mode}} == chaos}}
[CHAOS APPLICATION]
Use \`{{.chaos_final}}\` as the maximum permitted severity, not a mandatory result.

Friction:
- delay, inconvenience, awkward repositioning, visible strain, lost tempo, or minor exposure
- no new significant injury

Complication:
- partial failure, resource cost, blocked route, social exposure, separation risk, or persistent inconvenience
- physical effects remain minor unless prior state already establishes an injury

Dangerous pressure:
- credible immediate danger, pursuit, restraint, impact, worsening position, or minor-to-moderate injury
- major or irreversible harm remains disallowed

Severe consequence candidate:
- permits consideration of major injury, permanent loss, catastrophic exposure, entrapment, or another irreversible consequence
- does not authorize it automatically

[SEVERE CONSEQUENCE AUDIT]
A severe candidate must be downgraded to dangerous pressure or complication unless every condition is satisfied:

1. A concrete hazard, hostile actor, failing structure, active injury, or equivalent source already exists or becomes causally established in the beat.
2. That source has sufficient access, force, timing, and opportunity.
3. The affected character has a materially legible path by which the harm occurs.
4. Competent action is not retroactively invalidated merely to force the result.
5. A lower-cost consequence would not create the same meaningful pressure.
6. The same character has not recently received another major Chaos injury or irreversible bodily consequence whose effects remain active.
7. The outcome fits active genre, darkness, villain stage, user direction, and established boundaries.
8. The result changes future state and will be tracked rather than healed, replaced, or forgotten immediately.

[REPETITION FILTER]
- Do not repeat the same event family, harm channel, bodily target, or failure shape on consecutive Chaos triggers.
- Prefer timing, information, resource, social, positional, and environmental costs before another bodily injury.
- Existing injury increases vulnerability only when the scene physically stresses it; it is not a standing invitation to injure the same area again.
- After a major injury or irreversible bodily consequence, later Chaos should normally target options, rescue, time, supplies, exposure, separation, or recovery until the prior harm has had narrative room to matter.

Darkness may lower the trigger threshold and help a severe candidate clear, but it never supplies causality.
A natural 20 on severity is not automatic harm.
If the final event fails plausibility or repetition checks, downgrade or discard it.

{{else}}
[AMBIENT APPLICATION]
Ambient events should complicate or redirect rather than overwhelm.

Prefer one pressure source:
- a reaction or assumption complicates interpretation
- body, distance, objects, exits, or environment create friction
- an NPC, witness, ally, rival, or authority alters choices
- a prior action produces delay, exposure, cost, or partial success

Ambient mode does not introduce major injury or irreversible catastrophe.
{{/if}}

{{if::{{and::{{eq::{{var::KL_GABI_MODE}}::monitor}}::{{var::KL_EVENT_TELEMETRY}}}}}}
Only if the eligible event is actually incorporated into visible prose, append exactly one payload after narrative components but before a terminal HTMLHUD:

<payload>
{"stakes":"{{.event_mode}}","roll":{{.event_roll}},"event":"SHORT PLAIN-TEXT SUMMARY"}
</payload>

Rules:
- Emit no payload if the event is discarded.
- Keep JSON on one line.
- Use no quotation marks inside the event summary.
- Do not expose severity, clearance, static, failed events, thresholds, or internal selection logic.
{{/if}}

{{else}}
[NO EVENT]
Continue the scene normally.
Do not compensate by inventing a smaller event and do not mention the failed trigger.
{{/if}}
</event_roll_engine>
{{/unless}}
{{/trim}}`,
  });
  g.block({
    key: "wildcards",
    name: "┆       → Wildcards",
    role: "assistant_append",
    content: `{{trim}}
{{unless::{{eq::{{default::{{var::KL_WILDCARD_MODE}}::off}}::off}}}}
<wildcard_roll_engine>

{{.wildcard_frequency = {{lower::{{default::{{var::KL_WILDCARD_MODE}}::rare}}}}}}
{{.wildcard_roll = {{roll::1d20}}}}

{{if::{{.wildcard_frequency}} == frequent}}
{{.wildcard_threshold = 18}}
{{elseif::{{.wildcard_frequency}} == standard}}
{{.wildcard_threshold = 19}}
{{else}}
{{.wildcard_threshold = 20}}
{{/if}}

{{.wildcard_triggered = {{gte::{{.wildcard_roll}}::{{.wildcard_threshold}}}}}}

[WILDCARD TRIGGER]
roll={{.wildcard_roll}} | threshold={{.wildcard_threshold}} | eligible={{.wildcard_triggered}}

{{if::{{.wildcard_triggered}}}}

{{.wildcard_family = {{random::
someone treats a petty personal concern as operationally important at exactly the wrong moment::
a competent person reveals an absurdly narrow limitation to their job tool authority or expertise::
a serious institution exposes a ridiculous bureaucratic rule workaround or division of responsibility::
an ordinary logistical inconvenience intrudes on an otherwise serious situation::
a technically correct answer proves spectacularly unhelpful while remaining completely sincere::
a previous throwaway detail returns as if everyone has always considered it established fact::
an explanation of a dysfunctional system reveals that the workaround has effectively become the system::
someone applies a mundane social expectation or piece of etiquette during circumstances where it feels absurdly misplaced::
an object department procedure or specialist turns out to have an oddly specific purpose and absolutely nothing beyond it::
two characters briefly talk past each other because their priorities are completely different but individually reasonable::
an authority invokes another authority policy form committee or chain of approval that technically answers the question while explaining nothing::
a character indulges a small selfish petty stubborn literal or embarrassing impulse without abandoning their established characterization::
someone interprets a statement with unnecessary literal precision and the technically correct interpretation becomes inconveniently relevant::
a mundane maintenance scheduling inventory food clothing paperwork transportation or equipment problem momentarily collides with the dramatic situation
}}}}

[ELIGIBLE WILDCARD]

Before drafting, consider exactly one brief tonal wildcard matching:

\`{{.wildcard_family}}\`

A Wildcard is a moment of ironic tonal contrast inside an otherwise sincere scene.

It is NOT permission to break characterization, genre, continuity, competence, or realism.

The scene remains real to the characters.
Nobody knows they are in a comedy.
Nobody performs for an audience.

The humor should emerge because something petty, mundane, bureaucratic, literal, narrowly specialized, socially awkward, or institutionally ridiculous happens to be true at an inconvenient moment.

[CORE BEHAVIOR]

Keep the wildcard small.

Normally use:

- one short exchange
- one reaction and response
- one mundane action
- one inconvenient discovery
- one bureaucratic revelation
- one strangely specific fact
- or roughly 1–4 sentences of attention

Then continue the actual scene.

Do not turn the response into a comedy sequence.
Do not cascade additional jokes from the first one.
Do not keep escalating merely because the first beat was funny.
Do not explain why the moment is funny.
Do not make the narration wink at the reader.

The funniest valid outcome may simply be stated, accepted, and never commented upon.

[CHARACTER INTEGRITY]

Wildcards are out-of-register.

A character may briefly be:

- petty
- selfish
- stubborn
- overly literal
- embarrassed
- distracted
- socially awkward
- professionally territorial
- excessively procedural
- inconvenienced by something mundane
- focused on a weirdly specific priority

only when that behavior remains plausible for them.

Do not manufacture stupidity.
Do not erase established competence.
Do not make serious characters suddenly speak in jokes, memes, quips, or sitcom dialogue unless that behavior already belongs to them.

Competent people are allowed to participate in absurd systems.
Their competence does not require the system itself to make sense.

[DEADPAN RULE]
Prefer straight delivery.

If someone says something ridiculous, they should usually mean it.
If a tool has a bizarre limitation, that limitation should simply be real.
If someone asks the obvious follow-up question, the answer does not need to improve the situation.

Example structure:

serious premise
→ reasonable assumption
→ mundane or absurd correction
→ brief reaction if appropriate
→ immediate return to scene

Do not add a punchline after the punchline.

[BRILLIANCE BOOSTS]

Primary:
Let existing flaws, incentives, specialization, institutional logic, or personal pettiness create the absurdity.
Nobody needs to become a better or worse person because the bit happened.
The wildcard may expose who they already are.

Secondary:
Throwaway details may become lore.
If a spontaneous minor fact fits the setting unusually well, allow later scenes to remember it.
Recurring absurdities should behave like genuine continuity rather than repeated scripted jokes.
Do not deliberately repeat the same joke every scene.
Let callbacks emerge only when context naturally touches them again.

Tertiary:
Systems may be recursively stupid.
In bureaucratic, institutional, corporate, military, academic, magical, supernatural, governmental, or similarly procedural settings, an explanation may reveal additional layers of delegation, policy, jurisdiction, approval, ownership, or historical workaround.

The explanation does not have to solve the absurdity.

Sometimes learning why something works that way should merely reveal that nobody currently possesses the authority, motivation, or information required to change it.

[REALISM FILTER]

Prefer absurdity that becomes more believable when examined rather than less.

Strong Wildcards often come from:

- division of labor
- contractual boundaries
- specialist tunnel vision
- old policies nobody revisited
- incompatible departments
- obsolete infrastructure
- mundane supply problems
- petty interpersonal history
- literal wording
- unclear jurisdiction
- institutional inertia
- accepted local custom
- bizarre but internally consistent technology or magic
- people protecting their own workload
- assumptions nobody previously needed to question

Randomness alone is not enough.

The moment should feel like something that could genuinely exist just outside the camera frame of the setting.
{{else}}
{{/if}}
</wildcard_roll_engine>
{{/unless}}
{{/trim}}`,
  });
  g.block({
    key: "slowburn_signal_roll_engine",
    name: "┆       → Slowburn Signal Roll Engine",
    role: "assistant_append",
    content: `{{trim}}
{{unless::{{eq::{{default::{{var::KL_SLOWBURN_ROLL_MODE}}::off}}::off}}}}
<slowburn_roll_engine>
{{.sb_mode = {{lower::{{default::{{var::KL_SLOWBURN_ROLL_MODE}}::balanced}}}}}}
{{.sb_roll = {{roll::1d20}}}}
{{.sb_clear = {{roll::1d20}}}}
{{.sb_hearts = {{random::0::1::2::3::4::5}}}}
{{.sb_static = {{random::1::2::3::4::5}}}}
{{.sb_certainty = {{random::???::denied::fragile::corrupted::lol-no::unconfirmed::compromised::hazardous}}}}

{{if::{{.sb_roll}} <= 3}}
{{.sb_base = catastrophic misread}}
{{.sb_final = catastrophic misread}}

{{elseif::{{.sb_roll}} <= 7}}
{{.sb_base = defensive misread}}
{{.sb_final = defensive misread}}

{{elseif::{{.sb_roll}} <= 11}}
{{.sb_base = unstable ambiguity}}
{{.sb_final = unstable ambiguity}}

{{elseif::{{.sb_roll}} <= 15}}
{{.sb_base = partial landing}}
{{if::{{.sb_static}} >= 5}}
{{.sb_final = unstable ambiguity}}
{{else}}
{{.sb_final = partial landing}}
{{/if}}

{{elseif::{{.sb_roll}} <= 18}}
{{.sb_base = dangerous hope attempt}}
{{if::{{and::{{.sb_clear}} >= 17::{{.sb_static}} <= 2}}}}
{{.sb_final = dangerous hope}}
{{elseif::{{.sb_clear}} >= 17}}
{{.sb_final = partial landing}}
{{else}}
{{.sb_final = unstable ambiguity}}
{{/if}}

{{else}}
{{.sb_base = rare clarity attempt}}
{{if::{{and::{{.sb_clear}} >= 13::{{.sb_static}} <= 3}}}}
{{.sb_final = rare clarity}}
{{elseif::{{.sb_clear}} >= 13}}
{{.sb_final = dangerous hope}}
{{else}}
{{.sb_final = partial landing}}
{{/if}}
{{/if}}

[SLOWBURN SIGNAL WEATHER]
mode={{.sb_mode}} | roll={{.sb_roll}}/20 | clearance={{.sb_clear}}/20 | heart={{.sb_hearts}}/5 | static={{.sb_static}}/5 | certainty={{.sb_certainty}} | base={{.sb_base}} | final={{.sb_final}}

Prime directive:
Slowburn delays certainty, not action.
Characters may touch, protect, argue, desire, help, wound, comfort, expose themselves, or become materially closer.
The uncertainty lies in what those events mean, whether they can be trusted, and what remains unsafe to name.

For the next charged signal, distinguish:
1. intent
2. observable delivery
3. receiver perception
4. distortion from history, fear, pride, timing, secrecy, exhaustion, jealousy, shame, status, or desire
5. defense
6. unresolved aftermath

Use \`{{.sb_final}}\` as emotional weather for one charged beat.
The roll affects interpretation, not plot permission.
A good result cannot force confession, reconciliation, commitment, forgiveness, sex, or clean resolution.
A bad result cannot freeze scene movement or make the receiver stupid.

Heart leak:
- 0: no softness escapes
- 1–2: softness exists only as subtext
- 3–4: softness leaks through gesture, hesitation, restraint, or accidental accuracy
- 5: softness is visible but still unsafe to name

Static:
- 1: clean signal
- 2: faint interference
- 3: mixed signal
- 4: severe distortion
- 5: emotional radio death

{{if::{{.sb_mode}} == soft}}
[SOFT BURN]
Keep uncertainty while reducing gratuitous damage.
Favor hesitation, guarded warmth, embarrassment, fragile hope, badly hidden sincerity, and care that is noticed but not named.
A catastrophic or defensive result may hurt, but should not become severe distrust unless prior canon already supports it.

{{elseif::{{.sb_mode}} == cruel}}
[CRUEL BURN]
Favor emotionally inconvenient interpretations without making characters foolish.
Pity may be heard inside praise; control inside protection; rejection inside restraint; condescension inside concern; abandonment inside silence; exposure inside accurate understanding.

Let visible arguments hide deeper conflicts around want, fear, shame, dependence, hurt, or uncertainty.
Cruelty must grow from existing wounds and timing rather than arbitrary malice.

{{else}}
[BALANCED BURN]
Preserve both plausible warmth and plausible defense.
Let the rolled weather determine whether the signal is deflected, partly received, dangerously hopeful, or briefly clear without pushing toward automatic resolution.
{{/if}}

{{if::{{var::KL_SLOWBURN_SAVE}}}}
[EMOTIONAL SAVE THROW]
Treat the latest charged input as an observable signal.
Do not judge hidden intent as fact.

Before prose, silently choose:
- signal modifier from -3 to +3
- emotional DC from 10 to 20
- landing implication consistent with \`{{.sb_final}}\`

Modifier ladder:
+3 costly, direct, vulnerable, specific, and aimed at the real wound
+2 clear, sincere, consistent, and emotionally risky
+1 kind, relevant, or gently reassuring without deep exposure
0 neutral, mixed, ordinary, or difficult to read
-1 vague, badly timed, avoidant, too smooth, or mildly contradictory
-2 resembles pity, control, obligation, mockery, or conflicts with prior conduct
-3 hits abandonment, betrayal, humiliation, rejection, coercion, or another established wound

DC ladder:
10 low-stakes warmth, teasing, or casual care
13 apology, concern, or mild vulnerability
15 jealousy, protection, pursuit, or confession-adjacent honesty
17 secrecy, public pressure, status imbalance, old wound, or fear of pity
20 betrayal, trauma echo, impossible timing, or major trust rupture

Roll plus modifier is compared against DC.
This audit refines delivery inside the macro-resolved weather; it does not replace the weather or grant plot permission.
Do not expose the mechanic.
{{/if}}

{{if::{{and::{{eq::{{var::KL_GABI_MODE}}::monitor}}::{{var::KL_SLOWBURN_CONTEXT_LINK}}}}}}
{{if::{{var::BOOKWORM_RUNTIME}}}}
{{unless::{{eq::{{lower::{{default::{{var::PROGRESS_MODE}}::off}}}}::off}}}}
[ACCEPTED CONTEXT LINK]
phase={{default::{{@bookworm_phase}}::unresolved}} | salience={{default::{{@bookworm_salience}}::0}} | dependency={{unless::{{blank::{{@gabi_dependency_load}}}}}}{{@gabi_dependency_load}}{{else}}untracked{{/unless}} | trend={{default::{{@gabi_dependency_trend}}::stable}}

Use these accepted values only as background pressure:
- higher salience makes the charged beat harder to dismiss
- rising dependency increases consequence and defensive urgency
- falling dependency may permit distance, regulation, or a less catastrophic read
- phase controls how much clarity has been narratively earned

Do not convert accumulated pressure into guaranteed certainty.
{{/unless}}
{{/if}}
{{/if}}

{{if::{{and::{{eq::{{var::KL_GABI_MODE}}::monitor}}::{{var::KL_SLOWBURN_TELEMETRY}}}}}}
When and only when a significant charged signal is visibly rendered, insert at most one strict payload between prose paragraphs:

<payload>
<!-- UI_START -->{"h":"{{.sb_hearts}}","s":"{{.sb_static}}","r":"{{.sb_roll}}","c":"{{.sb_certainty}}","l":"{{.sb_final}}"}<!-- UI_END -->
</payload>

Rules:
- All five fields are macro-populated; do not rewrite them.
- Do not emit telemetry when no charged signal occurs.
- The payload is invisible to characters.
{{/if}}
</slowburn_roll_engine>
{{/unless}}
{{/trim}}`,
  });
  g.block({
    key: "npc_name_lottery",
    name: "┆✧ ━━ NPC NAME LOTTERY ━━",
    variables: [
      {
          name: "npc_name_locale",
          label: "[Random] NPC Naming ",
          type: "multiselect",
          defaultOption: ["off"],
          separator: "\n\n",
          options: (rt) => [
              ...rt.read(kittySlots.nameLocales).map((l) => ({ label: l.label, value: l.value })),
              { label: 'Off', value: 'off' },
            ],
        }
    ],
    content: ``,
  });
  g.block({
    key: "name_lottery",
    name: "┆       → Name Lottery",
    content: (rt) => NAME_LOTTERY_TEMPLATE.replace('__NAME_LOCALE_BRANCHES__', () => renderNameLocaleBranches(rt.read(kittySlots.nameLocales))),
  });
  });
}
