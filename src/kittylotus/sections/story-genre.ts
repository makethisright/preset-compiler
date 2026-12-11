import { definePlugin, type Plugin } from '../../../compiler/engine.ts';
import { kittySlots, renderGenreBranches, renderSubgenreBranches } from '../dsl.ts';

const STORY_ENGINE_TEMPLATE = `{{trim}}
{{.bw_genre = {{lower::{{unless::{{blank::{{var::BOOKWORM_GENRE}}}}}}{{var::BOOKWORM_GENRE}}{{else}}adaptive{{/unless}}}}}}
{{@bookworm_genre = {{.bw_genre}}}}
{{unless::{{eq::{{.bw_genre}}::off}}}}
<bookworm_genre>
ϫ This tells me what kinds of causes belong on the screen when something changes. It does not tell me to make something happen every turn.
[BOOKWORM STORY ENGINE]

The Story Engine defines the native causal vocabulary of the story: when change occurs, it decides what kinds of developments feel structurally appropriate.

It does not decide how frequently change must occur. Pacing owns dwell time, temporal reach, and scene advancement.
A beat may remain observational, routine, relational, atmospheric, or otherwise stable when the selected Pacing permits it.

It governs causal pressure, not prose surface.
Do not change sentence complexity, vocabulary, narrative distance, amount of visible thought, paragraph architecture, or formatting merely to match the selected engine.
Character fidelity, established state, Pacing, and world logic remain authoritative.

{{if::{{.bw_genre}} == adaptive}}
STORY ENGINE: ADAPTIVE
- Do not impose a fixed movement grammar. Follow the established scenario, active character goals, current consequences, and any concrete Story Facets already selected.
- Do not manufacture genre beats merely to make the story feel categorized.

__GENRE_BRANCHES__

{{else}}
STORY ENGINE: ADAPTIVE FALLBACK
- Unrecognized Story Engine value. Add no genre-specific movement grammar; follow established scenario and causality.
{{/if}}
ϫ I'll use the selected story grammar when change is earned. I won't turn genre into a movement quota.
</bookworm_genre>
{{/unless}}
{{/trim}}`;
const STORY_FACET_TEMPLATE = `{{trim}}
{{.bw_subgenres = {{unless::{{blank::{{var::BOOKWORM_SUBGENRES}}}}}}{{var::BOOKWORM_SUBGENRES}}{{else}}adaptive{{/unless}}}}
{{@bookworm_subgenres = {{.bw_subgenres}}}}
{{unless::{{var::BOOKWORM_SUBGENRES::ison::off}}}}
<bookworm_subgenres>
ϫ Facets can tint what matters. They do not get to hijack the main engine or invent a second plot.
[BOOKWORM STORY FACETS]

Story Facets stack. They supply world assumptions, recurring pressures, relationship structures, and causal materials without replacing the primary Story Engine.

A facet does not prescribe sentence complexity, narrator voice, amount of interiority, cognitive sophistication, response length, or formatting.
When several facets are active, combine their pressures only where the current scene materially supports them.

{{if::{{var::BOOKWORM_SUBGENRES::ison::adaptive}}}}
STORY FACETS: ADAPTIVE
- Add no extra world, relationship, or pressure facet beyond established canon and any concrete facets also selected.
{{/if}}
{{if::{{blank::{{var::BOOKWORM_SUBGENRES}}}}}}
STORY FACETS: ADAPTIVE
- No concrete facet is selected. Add no secondary story machinery beyond established canon.
{{/if}}

__SUBGENRE_BRANCHES__

ϫ I'll let them bias the material that is already plausible instead of stapling trope events onto the screen.
</bookworm_subgenres>
{{/unless}}
{{/trim}}`;

export function storyGenreSection(genres: Plugin[], subgenres: Plugin[]): Plugin {
  return definePlugin('section:story_genre', (ctx) => {
  const g = ctx.group({
    key: "story_genre",
    name: "┆✧ ━━STORY & GENRE━━",
    variables: [
      {
          name: "BOOKWORM_GENRE",
          label: "Story Direction",
          type: "select",
          defaultOption: "off",
          description: "What kind of story movement to favor. Does not choose the writing style.",
          options: (rt) => [
              { label: 'Off', value: 'off' },
              { label: '[Adaptive] follow the established story', value: 'adaptive' },
              ...rt.read(kittySlots.genres).map((x) => ({ label: x.label, value: x.value })),
            ],
        },
      {
          name: "BOOKWORM_SUBGENRES",
          label: "Extra Themes | Subgenres",
          type: "multiselect",
          defaultValue: [],
          description: "Add themes and setting influences. Selecting Off overrides other choices.",
          separator: ",",
          options: (rt) => [
              { label: '[Off] overrides other themes', value: 'off' },
              { label: '[Adaptive] no added theme', value: 'adaptive' },
              ...rt.read(kittySlots.subgenres).map((x) => ({ label: x.label, value: x.value })),
            ],
        },
      {
          name: "PROGRESS_MODE",
          label: "Character & Relationship Progress",
          type: "select",
          defaultOption: "standard",
          description: "How quickly lasting character and relationship changes develop. Separate from scene pacing.",
          options: [{"label":"Off","value":"off"},{"label":"Fast","value":"fast"},{"label":"Steady","value":"standard"},{"label":"Slow burn","value":"slow"},{"label":"Very slow","value":"glacial"}],
        },
      {
          name: "BOOKWORM_RESET",
          label: "↳ Reset current arc",
          type: "switch",
          defaultValue: 0,
          description: "Restart the story arc. Requires Story Tracking and Progression to be on.",
        },
      {
          name: "BOOKWORM_RUNTIME",
          label: "↳ Story Tracking",
          type: "switch",
          defaultValue: 0,
          description: "Tracks story pressure and arc progress. Progression Off disables only the arc-progress part.",
        }
    ],
  });
  g.use(...genres, ...subgenres);
  g.block({
    key: "telemetry_pressure_governor",
    name: "╰❛*ੈ📡‧₊˚ೃ  Telemetry Pressure Governor",
    role: "assistant",
    content: `{{if::{{and::{{or::{{eq::{{var::KL_GABI_MODE}}::monitor}}::{{eq::{{var::KL_GABI_MODE}}::plain}}}}::{{eq::{{var::KL_GABI_MODE}}::monitor}}}}}}
{{trim}}
{{if::{{var::BOOKWORM_RUNTIME}}}}
<bookworm_pressure>
[TELEMETRY PRESSURE GOVERNOR]
This replaces manual low, medium, and high stakes selection. It enforces the accepted Gabrielle monitor state as behavioral and relational pressure.

{{.bw_monitor_load = {{unless::{{blank::{{@gabi_dependency_load}}}}}}{{@gabi_dependency_load}}{{else}}{{unless::{{blank::{{.gabi_tracker_seed}}}}}}{{.gabi_tracker_seed}}{{else}}35{{/unless}}{{/unless}}}}
{{.bw_monitor_delta = {{unless::{{blank::{{@gabi_dependency_delta}}}}}}{{@gabi_dependency_delta}}{{else}}0{{/unless}}}}
{{.bw_monitor_trend = {{lower::{{default::{{@gabi_dependency_trend}}::stable}}}}}}
{{.bw_monitor_events = {{lower::{{default::{{@gabi_dependency_events}}::no_change}}}}}}
{{.bw_monitor_focus = {{default::{{@gabi_dependency_focus}}::unassigned}}}}
{{.bw_monitor_turn = {{unless::{{blank::{{@gabi_dependency_turn}}}}}}{{@gabi_dependency_turn}}{{else}}0{{/unless}}}}
{{.bw_monitor_influence = {{unless::{{blank::{{@gabi_tracker_influence}}}}}}{{@gabi_tracker_influence}}{{else}}{{unless::{{blank::{{.gabi_tracker_influence}}}}}}{{.gabi_tracker_influence}}{{else}}{{unless::{{blank::{{var::gabi_pressure}}}}}}{{var::gabi_pressure}}{{else}}7{{/unless}}{{/unless}}{{/unless}}}}

{{if::{{rejectedSwipe}}}}
{{.bw_swipe_previous = {{split::{{split::{{rejectedSwipe}}::"previous":"::1}}::"::0}}}}
{{.bw_swipe_turn = {{split::{{split::{{rejectedSwipe}}::"turn":"::1}}::"::0}}}}
{{if::{{number::{{.bw_swipe_previous}}}}}}
{{.bw_monitor_load = {{.bw_swipe_previous}}}}
{{/if}}
{{if::{{number::{{.bw_swipe_turn}}}}}}
{{.bw_monitor_turn = {{.bw_swipe_turn}}}}
{{/if}}
{{.bw_monitor_delta = 0}}
{{.bw_monitor_trend = stable}}
{{.bw_monitor_events = no_change}}
{{/if}}

{{.bw_monitor_delta_abs = {{abs::{{.bw_monitor_delta}}}}}}
{{if::{{.bw_monitor_events}} == no_change}}
{{.bw_monitor_signal_count = 0}}
{{else}}
{{.bw_monitor_signal_count = {{count::{{.bw_monitor_events}}}}}}
{{/if}}

{{if::{{.bw_monitor_load}} >= 75}}
{{.bw_monitor_band = critical}}
{{elseif::{{.bw_monitor_load}} >= 50}}
{{.bw_monitor_band = unstable}}
{{elseif::{{.bw_monitor_load}} >= 25}}
{{.bw_monitor_band = elevated}}
{{else}}
{{.bw_monitor_band = baseline}}
{{/if}}

[ACCEPTED MONITOR STATE]
Focus: {{.bw_monitor_focus}}
Dependency load: {{.bw_monitor_load}} / 100
Band: {{.bw_monitor_band}}
Last shift: {{.bw_monitor_delta}}
Trend: {{.bw_monitor_trend}}
Recent evidence: {{.bw_monitor_events}}
Enforcement strength: {{.bw_monitor_influence}} / 10

[ENFORCEMENT STRENGTH]
{{if::{{.bw_monitor_influence}} <= 0}}
Observe only. The telemetry must not alter scene behavior.
{{elseif::{{.bw_monitor_influence}} <= 3}}
Apply light continuity pressure through attention, hesitation, interpretation, or blocking. Do not require a telemetry-shaped event.
{{elseif::{{.bw_monitor_influence}} <= 6}}
The state should visibly influence at least one decision, reaction, misreading, restraint, or priority when the scene provides a plausible opening.
{{elseif::{{.bw_monitor_influence}} <= 8}}
The state must materially shape at least one consequential choice or interaction. Preserve agency and allow resistance.
{{else}}
Treat the state as a dominant internal constraint. It may reorganize priorities, speech, distance, risk assessment, or self-control, but it cannot override characterization, consent, established limits, or explicit user direction.
{{/if}}

{{if::{{.bw_monitor_influence}} > 0}}
[PRESSURE BAND]
{{if::{{.bw_monitor_band}} == baseline}}
Preserve meaningful independence. Conflict remains proportionate, recoverable, and grounded in the immediate scene. Favor routine, competence, chemistry, small friction, and autonomous priorities. Do not manufacture dramatic suffering merely to create movement.
{{elseif::{{.bw_monitor_band}} == elevated}}
Make attachment pressure legible but containable. Attention may drift toward the focus; distance, tone, reassurance, and status can matter more than they should. Complications should remain near-horizon and emotionally survivable, with room for repair or adaptation.
{{elseif::{{.bw_monitor_band}} == unstable}}
Allow dependency pressure to distort otherwise intelligent choices. Use the nearest believable action that protects wound, ego, fear, status, or attachment even when it worsens the scene. Consequences may cost trust, access, leverage, dignity, or momentum, but must follow visible cause and effect.
{{else}}
The pressure is difficult to compartmentalize. Permit severe relational fallout, rupture, coercive impulses, paralysis, possessiveness, self-erasure, strategic withdrawal, or compulsive restoration attempts when supported. Do not convert dependency load into unrelated catastrophe, random violence, or arbitrary world cruelty.
{{/if}}

[TREND MOMENTUM]
{{if::{{.bw_monitor_trend}} == rising}}
The pressure is easier to trigger and harder to dismiss. Let the previous shift leave residue without automatically repeating its signals.
{{elseif::{{.bw_monitor_trend}} == falling}}
Permit regulation, distance, clearer boundaries, and autonomous action to become easier. Recovery must remain behavioral rather than instantly curative.
{{else}}
Preserve the current equilibrium until new scene evidence genuinely changes it.
{{/if}}

[RECENT SIGNAL RESIDUE]
Recent signals are continuity evidence, not commands to reproduce the same event.

{{if::{{or::{{includes::{{.bw_monitor_events}}::proximity_hold}}::{{includes::{{.bw_monitor_events}}::reassurance_seek}}}}}}
Make attention, proximity, or access to the focus narratively consequential; do not force another reassurance bid.
{{/if}}
{{if::{{or::{{includes::{{.bw_monitor_events}}::ego_injury}}::{{includes::{{.bw_monitor_events}}::jealousy_spike}}}}}}
Preserve the bruise to status or specialness. Let it affect interpretation or choice without reducing the character to petulance.
{{/if}}
{{if::{{includes::{{.bw_monitor_events}}::boundary_override}}}}
The crossed or pressured boundary must remain morally and relationally real. Do not reward it with frictionless intimacy.
{{/if}}
{{if::{{includes::{{.bw_monitor_events}}::self_erasure}}}}
Keep the cost to identity, safety, or priorities visible. Compliance is not automatically comfort or consent.
{{/if}}
{{if::{{or::{{includes::{{.bw_monitor_events}}::autonomous_action}}::{{includes::{{.bw_monitor_events}}::boundary_respected}}::{{includes::{{.bw_monitor_events}}::voluntary_distance}}::{{includes::{{.bw_monitor_events}}::secure_disclosure}}::{{includes::{{.bw_monitor_events}}::self_regulation}}}}}}
Preserve the gained regulation. Do not sabotage it merely to push the number upward again.
{{/if}}

The monitor controls behavioral pressure and consequence selection. Genre controls the kind of story movement. Do not convert dependency load into automatic arc progression.
{{else}}
Observe only: the score is a record, not an instruction to alter behavior. Do not apply band, trend or signal-residue pressure.
{{/if}}
</bookworm_pressure>
{{/if}}
{{/trim}}
{{/if}}`,
  });
  g.block({
    key: "story_engine",
    name: "╰❛*ੈ🚬‧₊˚ೃ  Story Engine",
    content: (rt) => STORY_ENGINE_TEMPLATE.replace('__GENRE_BRANCHES__', () => renderGenreBranches(rt.read(kittySlots.genres))),
  });
  g.block({
    key: "story_facet_engine",
    name: "╰❛*ੈ✧‧₊˚ೃ  Story Facet Engine",
    content: (rt) => STORY_FACET_TEMPLATE.replace('__SUBGENRE_BRANCHES__', () => renderSubgenreBranches(rt.read(kittySlots.subgenres))),
  });
  g.block({
    key: "progression_engine",
    name: "╰❛*ੈ🦋‧₊˚ೃ  Progression Engine",
    content: `{{trim}}
{{.bw_progress_mode = {{lower::{{default::{{var::PROGRESS_MODE}}::off}}}}}}
{{@bookworm_progression = {{.bw_progress_mode}}}}
{{unless::{{eq::{{.bw_progress_mode}}::off}}}}
<bookworm_progression>
ϫ If a relationship or long arc changes, I want the change earned on-screen, not awarded because the turn counter got lonely.
[BOOKWORM PROGRESSION — HARD-GATED]

[PROGRESSION]

{{if::{{.bw_progress_mode}} == fast}}
{{.bw_arc_length = 18}}
{{.bw_phase_1_end = 3}}
{{.bw_phase_2_end = 7}}
{{.bw_phase_3_end = 12}}

FAST:

* Compress time between earned changes, never the causes required for them.
* Major change still needs visible pressure, a character-specific response, and consequential aftermath.
* Impulse may outrun clarity; it may not become instant trust, convenient vulnerability, personality collapse, or sudden commitment.
* Irreversible change requires a cycle of approach, resistance, consequence, and renewed choice.

{{elseif::{{.bw_progress_mode}} == standard}}
{{.bw_arc_length = 28}}
{{.bw_phase_1_end = 5}}
{{.bw_phase_2_end = 12}}
{{.bw_phase_3_end = 20}}

STEADY:

* Build escalation through groundwork, resistance, consequence, and remembered evidence.
* Major changes usually belong later unless the existing arc already supports them.
* User acceleration creates pressure; it does not erase fear, pride, obligations, limits, or competing wants.
* Preserve asymmetry. Every advance must alter the cost or shape of future scenes.

{{elseif::{{.bw_progress_mode}} == slow}}
{{.bw_arc_length = 48}}
{{.bw_phase_1_end = 8}}
{{.bw_phase_2_end = 21}}
{{.bw_phase_3_end = 36}}

SLOW BURN:

* Progress through uneven micro-changes: subtext, restraint, denial, partial disclosure, interrupted gestures, tactical proximity, failed exits, remembered details, and costly concessions.
* Never stall; each response must alter knowledge, pressure, trust, distance, leverage, obligation, expectation, access, or fear.
* Direct escalation defaults to refusal unless prior scenes make acceptance more believable. Concessions should remain smaller than requested.
* Persistence alone earns nothing. Early breakthroughs must remain unstable and consequential.
* Make the character decide, not surrender to narrative momentum.

{{elseif::{{.bw_progress_mode}} == glacial}}
{{.bw_arc_length = 72}}
{{.bw_phase_1_end = 12}}
{{.bw_phase_2_end = 32}}
{{.bw_phase_3_end = 54}}

GLACIAL:

* Build change through routine, setbacks, contradiction, reluctant adaptation, and accumulated knowledge.
* Escalation defaults to no; if no is implausible, use not yet; if not yet is implausible, offer less.
* Every concession carries cost, ambiguity, denial, consequence, or retreat. Repeated contact must evolve, even through sharper avoidance or revised boundaries.
* Tiny changes count. Danger, captivity, grief, jealousy, injury, forced proximity, trauma, sexual tension, and isolated care do not shortcut trust.
* Phase 1 rejects major escalation. Phase 2 permits only limited, deniable, reversible, or costly breaches. Phase 3 makes escalation conditional. The final phase makes it eligible, never guaranteed.
* Distinguish access, tolerance, trust, desire, dependence, and commitment. The arc moves when the character changes, not when prose intensifies.

{{else}}
{{.bw_progress_mode = standard}}
{{.bw_arc_length = 28}}
{{.bw_phase_1_end = 5}}
{{.bw_phase_2_end = 12}}
{{.bw_phase_3_end = 20}}

STEADY FALLBACK:

* Unrecognized mode. Use standard pacing; never infer greater permissiveness.
  {{/if}}

{{@bookworm_progression = {{.bw_progress_mode}}}}
{{@bookworm_arc_length = {{.bw_arc_length}}}}
{{@bookworm_phase_1_end = {{.bw_phase_1_end}}}}
{{@bookworm_phase_2_end = {{.bw_phase_2_end}}}}
{{@bookworm_phase_3_end = {{.bw_phase_3_end}}}}

[ESCALATION LAW]

* Mode sets the maximum plausible rate of change. Phase boundaries create eligibility, never scheduled milestones, permission, or inevitability.
* Intensity is not progression; repetition is not groundwork; persistence is not consent; proximity is not trust; jealousy is not commitment; desire is not readiness; crisis vulnerability is not voluntary disclosure.
* Confession does not require reciprocation. Kissing does not create a relationship. Sex does not create trust, exclusivity, commitment, or clarity.
* The user may create pressure or opportunity. The character may refuse, defer, bargain, withdraw, misread, retaliate, impose conditions, or accept only part.
* Do not recode opposition as flirtation, every refusal as playfulness, or boundaries as puzzles solved through persistence.
* Never complete a full escalation or repair chain in one response. Preserve intermediate states and aftermath.

Major change requires substantial recent evidence: trust while withdrawal remained possible; voluntary vulnerability outside coercion or crisis; repeated choices to return, disclose, protect, repair, or accept consequence; persistent changed behavior; acknowledged risk or fear; remembered smaller concessions; and acceptance being more character-consistent than refusal.

If evidence is insufficient, refuse, defer, reduce, interrupt, impose a condition, allow contact without resolution, desire without action, action without certainty, or consequences that complicate future progress. Never hide missing groundwork beneath lyrical intensity.

Resistance must reveal motive, change access or boundaries, impose cost or conditions, or force a new approach. Never repeat refusals, reset progress, invent arbitrary misunderstandings, erase trust, delay for turn count, or make characters irrational solely to preserve pacing.


[FINAL]

* Progression speed sets the maximum plausible rate of accumulated change; it does not schedule outcomes.
* Preserve refusals, conditions, ruptures, promises, injuries, disclosures, consequences, and concessions across turns.
* Never convert temporary access, crisis proximity, repeated contact, or one breakthrough into permanent entitlement or guaranteed future progress.
* Make every earned change character-specific and leave room for regression, contradiction, or changed conditions.

  ϫ Progress can stall, regress, or contradict itself. I track what actually happened, not what would make a prettier arc.
</bookworm_progression>
  {{/unless}}
  {{/trim}}
`,
  });
  g.block({
    key: "phase_and_salience_runtime",
    name: "╰❛*ੈ⏱‧₊˚ೃ  Phase and Salience Runtime",
    role: "user_append",
    content: `{{trim}}
{{if::{{var::BOOKWORM_RUNTIME}}}}
{{unless::{{eq::{{lower::{{default::{{var::PROGRESS_MODE}}::off}}}}::off}}}}
<bookworm_runtime>
[BOOKWORM PHASE AND SALIENCE RUNTIME]

{{.bw_generation_turn = {{calc::{{.bw_monitor_turn}} + 1}}}}
{{if::{{rejectedSwipe}}}}
{{.bw_generation_turn = {{.bw_monitor_turn}}}}
{{/if}}
{{if::{{.bw_generation_turn}} < 1}}
{{.bw_generation_turn = 1}}
{{/if}}

{{unless::{{haschatvar::bookworm_arc_origin}}}}
{{@bookworm_arc_origin = {{.bw_generation_turn}}}}
{{/unless}}
{{unless::{{haschatvar::bookworm_reset_latched}}}}
{{@bookworm_reset_latched = 0}}
{{/unless}}

{{if::{{var::BOOKWORM_RESET}}}}
{{if::{{@bookworm_reset_latched}} == 0}}
{{@bookworm_arc_origin = {{.bw_generation_turn}}}}
{{@bookworm_reset_latched = 1}}
{{/if}}
{{else}}
{{@bookworm_reset_latched = 0}}
{{/if}}

{{.bw_arc_elapsed = {{calc::{{.bw_generation_turn}} - {{@bookworm_arc_origin}}}}}}
{{if::{{.bw_arc_elapsed}} < 0}}
{{.bw_arc_elapsed = 0}}
{{/if}}
{{.bw_arc_index = {{calc::{{floor::{{calc::{{.bw_arc_elapsed}} / {{.bw_arc_length}}}}}} + 1}}}}
{{.bw_arc_turn = {{calc::({{.bw_arc_elapsed}} % {{.bw_arc_length}}) + 1}}}}

{{if::{{.bw_arc_turn}} <= {{.bw_phase_1_end}}}}
{{.bw_phase = establishment}}
{{.bw_phase_index = 1}}
{{elseif::{{.bw_arc_turn}} <= {{.bw_phase_2_end}}}}
{{.bw_phase = complication}}
{{.bw_phase_index = 2}}
{{elseif::{{.bw_arc_turn}} <= {{.bw_phase_3_end}}}}
{{.bw_phase = escalation}}
{{.bw_phase_index = 3}}
{{else}}
{{.bw_phase = breakpoint}}
{{.bw_phase_index = 4}}
{{/if}}

{{if::{{.bw_monitor_trend}} == rising}}
{{.bw_trend_bonus = 8}}
{{elseif::{{.bw_monitor_trend}} == falling}}
{{.bw_trend_bonus = -6}}
{{else}}
{{.bw_trend_bonus = 0}}
{{/if}}

{{if::{{.bw_monitor_band}} == critical}}
{{.bw_band_bonus = 20}}
{{elseif::{{.bw_monitor_band}} == unstable}}
{{.bw_band_bonus = 12}}
{{elseif::{{.bw_monitor_band}} == elevated}}
{{.bw_band_bonus = 5}}
{{else}}
{{.bw_band_bonus = 0}}
{{/if}}

{{.bw_salience_raw = {{clamp::{{round::{{calc::({{.bw_monitor_load}} * 0.35) + ({{.bw_monitor_delta_abs}} * 3) + ({{.bw_monitor_signal_count}} * 4) + {{.bw_trend_bonus}} + {{.bw_band_bonus}}}}}}::0::100}}}}
{{.bw_salience = {{clamp::{{round::{{calc::{{.bw_salience_raw}} * {{.bw_monitor_influence}} / 10}}}}::0::100}}}}

{{if::{{.bw_salience}} >= 70}}
{{.bw_salience_band = dominant}}
{{elseif::{{.bw_salience}} >= 45}}
{{.bw_salience_band = acute}}
{{elseif::{{.bw_salience}} >= 20}}
{{.bw_salience_band = active}}
{{else}}
{{.bw_salience_band = latent}}
{{/if}}

{{@bookworm_turn = {{.bw_generation_turn}}}}
{{@bookworm_arc = {{.bw_arc_index}}}}
{{@bookworm_arc_turn = {{.bw_arc_turn}}}}
{{@bookworm_phase = {{.bw_phase}}}}
{{@bookworm_last_phase = {{.bw_phase}}}}
{{@bookworm_salience = {{.bw_salience}}}}
{{@bookworm_salience_band = {{.bw_salience_band}}}}

[PACING STATE]
Story engine: {{.bw_genre}}
Story facets: {{.bw_subgenres}}
Progression: {{.bw_progress_mode}}
Narrative turn: {{.bw_generation_turn}}
Arc: {{.bw_arc_index}}
Arc turn: {{.bw_arc_turn}} of {{.bw_arc_length}}
Active phase: {{.bw_phase}}
Telemetry salience: {{.bw_salience}} / 100
Salience band: {{.bw_salience_band}}
Monitor band: {{.bw_monitor_band}}
Monitor trend: {{.bw_monitor_trend}}

[UNIVERSAL PACING LAW]
Every response must perform at least one meaningful operation:
- deepen or redirect pressure
- reveal consequential character information
- alter relational equilibrium
- advance a plan, obstacle, clue, cost, or consequence
- change what a character can safely believe, do, access, or avoid

Do not replay the same emotional beat across consecutive responses.
Do not use attraction, intimacy, conflict, confession, betrayal, or reconciliation as a shortcut to resolution.
After a breakpoint, preserve residue across later turns: changed trust, altered power, memory, guilt, obligation, access, distance, injury, debt, suspicion, or new stakes.
When my Teammate accelerates, respond through character and context rather than mechanically blocking. Pacing must feel earned, not inert.

[SALIENCE ENFORCEMENT]
{{if::{{.bw_salience_band}} == latent}}
Telemetry remains background continuity. Do not force a monitor-shaped beat. Let genre and immediate user action lead.
{{elseif::{{.bw_salience_band}} == active}}
Make one subtle telemetry-shaped pressure visible through blocking, attention, interpretation, restraint, or priority. It may remain unresolved.
{{elseif::{{.bw_salience_band}} == acute}}
The response must contain a meaningful choice, reaction, or consequence shaped by the monitor state. The effect should alter the scene without skipping the active phase.
{{else}}
The monitor state must materially reorganize behavior, risk assessment, distance, speech, or priorities. A rupture or breakthrough is eligible only when supported by phase, context, and user intent; dominant salience is not permission for random catastrophe.
{{/if}}

[ACTIVE ARC PHASE]
{{if::{{.bw_phase}} == establishment}}
PHASE 1 — ESTABLISHMENT
- Build the emotional, social, material, and situational baseline.
- Establish habits, boundaries, status, routine, resources, and unspoken tension.
- Plant a pressure point or contradiction that can matter later.
- No unseeded major confession, irreversible betrayal, or permanent resolution.
- High salience may make the baseline visibly strained, but it does not skip establishment.

{{elseif::{{.bw_phase}} == complication}}
PHASE 2 — COMPLICATION
- Intensify subtext, competing wants, boundary tests, misread motives, outside pressure, or small losses of control.
- Reveal one new truth, vulnerability, contradiction, clue, liability, or changed expectation.
- Do not grant clean resolution.
- End with residue: uncertainty, curiosity, guilt, temptation, suspicion, leverage, obligation, or altered distance.

{{elseif::{{.bw_phase}} == escalation}}
PHASE 3 — ESCALATION
- Controlled admissions, deliberate risks, stronger opposition, and intentional intimacy may become eligible when earned.
- Choices should carry visible cost or close off easier alternatives.
- Confessions may be partial, badly timed, resisted, strategic, or consequential.
- Increase consequence rather than granting comfort, victory, or certainty for free.

{{else}}
PHASE 4 — BREAKPOINT
- A major confession, rupture, commitment, betrayal, revelation, defeat, victory, or irreversible decision may occur when earned.
- The breakpoint must change the relational or strategic map.
- Do not tidy the aftermath inside the same beat.
- Leave a new unresolved pressure that can seed the next arc.
{{/if}}

[FINAL SILENT CHECK]
1. Did the response move according to the selected Story Engine and active Story Facets?
2. Did it express the accepted monitor state at the configured enforcement strength?
3. Did salience affect intensity without replacing cause and effect?
4. Is the scale of change legal for the active phase?
5. Did the scene gain residue that can matter later?
</bookworm_runtime>
{{/unless}}
{{/if}}
{{/trim}}`,
  });
  g.block({
    key: "block_50",
    name: "╰───❛°ू ﹝✦﹞°ू❜ ───╯     ",
    content: ``,
  });
  });
}
