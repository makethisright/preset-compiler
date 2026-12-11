import { definePlugin, type Plugin } from '../../../compiler/engine.ts';

export const recordsStateSection: Plugin = definePlugin('section:records_state', (ctx) => {
  const g = ctx.group({
    key: "records_state",
    name: "┆✧ ━━RECORDS & STATE━━",
    variables: [
      {
          name: "TRACKER_ENGINE",
          label: "Tracker Mode",
          type: "select",
          defaultOption: "off",
          description: "Off, individual skinned cards, one unified Multi Tracker with a landing selector, generated RPG HUD, or SillySim integration. Legacy native/sillysim values remain accepted.",
          options: [{"label":"Off","value":"off"},{"label":"[Multi Tracker] Single modal for all selected trackers","value":"multi"},{"label":"[Individual Tracker] Standalone cards","value":"individual"},{"label":"[RPG HUD] Generated interactive HUD","value":"rpghud"},{"label":"[SimTracker] SimTracker integration","value":"simtracker"}],
        },
      {
          name: "TRACKER_FEATURES",
          label: "What to Track",
          type: "multiselect",
          defaultValue: [],
          description: "Select native data modules. State and Aux work in their supported tracker modes; Scene, Inspect, Social Geometry and Knowledge Trace render only in Multi Tracker. Multi combines all selected sections with enabled Motive/Psyche ledgers.",
          separator: "",
          options: [{"label":"Time, place & current goal","value":"state"},{"label":"Open threads, items & relationships","value":"aux"},{"label":"Current scene framing [Multi only]","value":"trace_scene"},{"label":"Inspectable signals [Multi only]","value":"trace_inspect"},{"label":"Social geometry [Multi only]","value":"trace_social"},{"label":"Knowledge boundaries [Multi only]","value":"trace_knowledge"}],
        },
      {
          name: "MOTIVE_LEDGER_ENABLED",
          label: "Motive Ledger ",
          type: "switch",
          defaultValue: 0,
          description: "Tracks goals, motives and pressures. Requires Built-in (Native) tracking. Included inside Multi Tracker when enabled; standalone in Individual mode.",
        },
      {
          name: "KL_PSYCH_LEDGER",
          label: "Psychological State Ledger",
          type: "switch",
          defaultValue: 0,
          description: "Tracks up to three NPCs’ psychological states. Requires Built-in (Native) tracking. Included inside Multi Tracker when enabled; standalone in Individual mode.",
        }
    ],
  });

  g.block({
    key: "tracker_route",
    name: "┆       → Tracker Route",
    role: "user",
    content: `{{trim}}
{{.tracker_mode = {{lower::{{default::{{var::TRACKER_ENGINE}}::off}}}}}}
{{// Legacy saved selections from the pre-unified preset.}}
{{if::{{eq::{{.tracker_mode}}::native}}}}{{.tracker_mode = individual}}{{/if}}
{{if::{{eq::{{.tracker_mode}}::sillysim}}}}{{.tracker_mode = simtracker}}{{/if}}
{{if::{{eq::{{.tracker_mode}}::off}}}}
{{setvar::TRACK::Off}}{{setvar::SIMTRACKER::Off}}{{setvar::TrackingRegex::Off}}{{setvar::MotiveLedger::Off}}
{{elseif::{{eq::{{.tracker_mode}}::simtracker}}}}
{{setvar::TRACK::SillySim}}{{setvar::SIMTRACKER::On}}{{setvar::TrackingRegex::Off}}{{setvar::MotiveLedger::Off}}
{{sim_tracker}}
{{else}}
{{setvar::TRACK::Native}}{{setvar::SIMTRACKER::Off}}{{setvar::TrackingRegex::On}}
{{if::{{var::MOTIVE_LEDGER_ENABLED}}}}{{setvar::MotiveLedger::On}}{{else}}{{setvar::MotiveLedger::Off}}{{/if}}
{{/if}}
{{setvar::KL_TRACKER_MODE_EFFECTIVE::{{.tracker_mode}}}}
{{/trim}}`,
  });
  g.block({
    key: "unified_native_state_compiler",
    name: "┆       → Unified Native State Compiler",
    content: `{{trim}}
{{if::{{or::{{eq::{{var::KL_TRACKER_MODE_EFFECTIVE}}::multi}}::{{or::{{eq::{{var::KL_TRACKER_MODE_EFFECTIVE}}::individual}}::{{eq::{{var::KL_TRACKER_MODE_EFFECTIVE}}::rpghud}}}}}}}}

{{if::{{var::TRACKER_FEATURES::ison::state}}}}
<situation_compiler>
[PRIVATE SITUATION COMPILATION]
Use finalized current-turn facts, preserve the newest non-contradicted established fact, and omit unknowns rather than inventing them.

Finalize exactly:
1. time
2. place
3. mode
4. present
5. goal
6. change

Rules:
- \`mode\` is a concise scene title.
- \`present\` contains only relevant entities currently present.
- \`goal\` is the immediate actionable objective.
- \`change\` is meaningful movement caused or confirmed by this response.
- Do not add recap, atmosphere, relationship analysis, inventory, motives, or game statistics.
</situation_compiler>
{{/if}}

{{if::{{var::TRACKER_FEATURES::ison::aux}}}}
<continuity_compiler>
[PRIVATE CONTINUITY COMPILATION]
Use finalized current-turn facts, preserve the newest non-contradicted established fact, and omit unknowns rather than inventing them.

[OPEN THREADS]
Maintain 1–6 unresolved causal hooks that can still affect future action, access, risk, debt, knowledge, or relationship movement.
Remove resolved threads unless a consequence survives.
Do not keep something merely because an older record contained it.
Do not turn atmosphere, motives, or possessions into threads.

[GENERIC INVENTORY]
Maintain only materially established possessions and relevant status: carried, worn, held, stored, transferred, expended, broken, lost, acquired, or abandoned.
Include quantity, condition, ownership, or location only when useful.
Remove consumed, lost, transferred, or abandoned items.
Never infer plausible possessions or create game statistics.

[RELATIONSHIP]
Finalize four distinct reads:
- stage
- trust
- tension
- power

Track demonstrated relationship conditions, not desired trajectory.
Scene evidence is authoritative.
Telemetry may inform momentum or pressure but cannot override visible evidence.
Do not copy motives, private thoughts, possessions, or Situation fields.

[STRUCTURED AUX RECORD CONTRACT — SIX FIELDS ONLY]
Compile Continuity facts for native Individual and Multi trackers into ONLY the following structured single-line mini-records. This is the sole Aux output format:
- threads: \`[[aux.thread|status|Short title|Established consequence]]\` — 0–6 records; status must be open, watch, urgent, blocked, or resolved.
- inventory: \`[[aux.item|Owner or location|Confirmed item|Established condition or custody]]\` — 0–6 records, one established item per record.
- stage: \`[[aux.stage|Named relational phase|tone|Observable evidence]]\` — one record when supported; tone must be stable, forming, volatile, fractured, contested, or broken.
- trust, tension, power: \`[[aux.axis|tone|Named relationship or pressure|Concrete evidence / implication]]\` — one record per field when supported; tone must be stable, strong, fragile, low, medium, high, volatile, critical, asymmetric, guarded, or contested.
Preserve the six original field boundaries and order. Never put a literal \`|\` or \`]\` inside a value. If evidence for a field is absent, output an empty field (no placeholder mini-record). Do not invent owners, inventory, metrics, relationships, phases, or facts to fill an entry. Copy only established Continuity.
</continuity_compiler>
{{/if}}

{{if::{{var::MOTIVE_LEDGER_ENABLED}}}}
<motive_compiler>
[MOTIVE LEDGER COMPILATION]
Compile privately:
drive; pressure;
short_1 + short_1_state; short_2 + short_2_state; short_3 + short_3_state;
long_1 + long_1_state; long_2 + long_2_state; long_3 + long_3_state;
thoughts; trace_1; trace_2; trace_3.

Rules:
- \`drive\` = what the active character is trying to protect, obtain, avoid, prove, or force.
- \`pressure\` = the obstacle, urgency, risk, or emotional squeeze shaping the next move.
- Short goals are current and actionable; their \`_state\` values are only active, blocked, advancing, complete, or mutating.
- Long goals are durable arc motives; their \`_state\` values are only ongoing, slow burn, latent, threatened, or resolved.
- An empty goal requires an empty matching \`_state\`.
- \`thoughts\` begins with \`[Character name]\`.
- Traces record recent causal shifts, not recap.
- Never invent progress.
</motive_compiler>
{{/if}}

{{/if}}
{{/trim}}`,
  });
  g.block({
    key: "multi_tracker_scene_inspect_social_knowledge",
    name: "┆       → Multi Tracker · Scene / Inspect / Social / Knowledge",
    content: `{{trim}}
{{if::{{eq::{{var::KL_TRACKER_MODE_EFFECTIVE}}::multi}}}}
<kl_multi_trace_contract>
[MULTI TRACKER — SCENE / INSPECT / SOCIAL / KNOWLEDGE]

These are reader-facing projections inside the ONE unified KL_MULTI_TRACKER packet. They never form a separate packet, launcher, modal or HTML surface. The Multi Tracker contract owns the outer envelope and exact complete <modules> list (state|aux|motive|psyche|scene|inspect|social|knowledge).

Each What to Track switch gates its corresponding section below. OFF means no schema, wrapper, section, or modules entry. ON means Scene is emitted, or Inspect/Social/Knowledge may be emitted when current established evidence supports them. Never invent information to fill a section. Pure OOC, setup, errors, and non-narrative responses emit no trace.

Native output uses only <mt:scene>, <mt:inspect>, <mt:social>, <mt:knowledge> in that order. Historical formatting has no authority over this contract. The renderer supplies styling and presentation IDs.

{{if::{{var::TRACKER_FEATURES::ison::trace_scene}}}}
[SCENE — ENABLED]

Emit one scene snapshot of the current response.

Exact fields in order:
<mt:scene>
<turn>current established scene/chat turn or ∅</turn>
<location>specific current location or ∅</location>
<time>current established time or ∅</time>
<date>current established date or ∅</date>
<weather>current established weather or ∅</weather>
<pov>current narrative focal character or lens</pov>
<beat>one compact description of the immediate scene</beat>
</mt:scene>


The beat describes what is visibly or audibly happening NOW. Do not substitute the State Record's operational goal, participant list, or canonical change log.

Do not fabricate dates, time, weather, locations, or events.

{{/if}}

{{if::{{var::TRACKER_FEATURES::ison::trace_inspect}}}}
[INSPECT — ENABLED]

Emit when the current scene contains concrete details that the reader could meaningfully investigate, watch, compare, inspect, or listen to.

Use 1–6 inspect_item records when supported. More only if the scene genuinely contains additional distinct inspectable signals.

For each record:
<mt:inspect>
<inspect_item>
<subject>short observable subject</subject>
<detail>why it is notable without revealing hidden truth</detail>
<signal>observed|odd|suspicious|contradiction|unresolved</signal>
<action>standalone user intent sentence requesting an observable next step</action>
</inspect_item>
</mt:inspect>

Do not number fields or supply presentation IDs.
Do not turn generic scenery into inspectable signals.
Do not dictate outcomes through the action.
If no meaningful inspectable detail exists, omit this section.

{{/if}}

{{if::{{var::TRACKER_FEATURES::ison::trace_social}}}}
[SOCIAL — ENABLED]

Emit when two or more relevant characters have meaningful current relational geometry.

The center is the present focal node. Other actors occupy distinct slots.

Format:
<mt:social>
<center>focal character name</center>
<social_actor>
<name>related character</name>
<relation>established relationship or friction</relation>
<pressure>low|medium|high|hostile</pressure>
<slot>top|upper-right|right|lower-right|bottom|lower-left|left|upper-left</slot>
</social_actor>
</mt:social>


Repeat social_actor for supported actors only.
Never include the center as a social_actor.
Use each slot at most once.
Relationship descriptions must be grounded in current or established evidence, not omniscient diagnosis.

If meaningful relational geometry is unavailable, omit this section.

{{/if}}

{{if::{{var::TRACKER_FEATURES::ison::trace_knowledge}}}}
[KNOWLEDGE — ENABLED]

Emit when character-specific knowledge boundaries materially affect the current scene.

Group claims under the character who holds or lacks the information.

Format:
<mt:knowledge>
<knowledge_actor>
<name>character name</name>
<knowledge>
<state>known|inferred|unknown</state>
<claim>character-specific knowledge or uncertainty</claim>
<source>established information source or none</source>
<vector>epistemic route or no vector</vector>
</knowledge>
</knowledge_actor>
</mt:knowledge>


Repeat knowledge records within each actor and knowledge_actor groups as supported.

Known requires a valid established information route.
Inferred remains an inference, never confirmed fact.
Unknown must not reveal the answer.

Valid vector vocabulary includes:
observed directly, told directly, message, evidence, overheard, common knowledge, inference, no vector.

Never transfer reader knowledge, private thoughts, narration, or another character's information without a valid route.

If no relevant knowledge boundary exists, omit this section.

{{/if}}

[FINAL WIRE CHECK]
- Only enabled sections with qualifying data are emitted, in canonical order.
- The unified Multi Tracker <modules> index exactly matches its actual sections, including any State/Aux/Motive/Psyche entries.
- No model-generated IDs, duplicate packets, standalone envelopes or HTML presentation.
- No hidden-answer leakage or synthetic evidence; active instructions override history examples.
</kl_multi_trace_contract>
{{/if}}
{{/trim}}`,
  });
  g.block({
    key: "native_presentation_output",
    name: "┆       → Native Presentation & Output",
    content: `{{trim}}
{{if::{{or::{{eq::{{var::KL_TRACKER_MODE_EFFECTIVE}}::individual}}::{{eq::{{var::KL_TRACKER_MODE_EFFECTIVE}}::rpghud}}}}}}


{{if::{{and::{{eq::{{var::KL_TRACKER_MODE_EFFECTIVE}}::individual}}::{{var::TRACKER_FEATURES::ison::state}}}}}}
<payload>
<track>
[time]...[/time]
[place]...[/place]
[mode]...[/mode]
[present]...[/present]
[goal]...[/goal]
[change]...[/change]
</track>
</payload>
Copy the compiled Situation exactly. Preserve field order.
{{/if}}



{{if::{{and::{{eq::{{var::KL_TRACKER_MODE_EFFECTIVE}}::individual}}::{{var::TRACKER_FEATURES::ison::aux}}}}}}
<payload>
<track_aux>
[threads]
[[aux.thread|open|Unresolved hook|Established consequence]]
[/threads]

[inventory]
[[aux.item|Owner or location|Confirmed item|Condition or custody]]
[/inventory]

[relationship]
[stage][[aux.stage|Current relationship phase|contested|Observed relationship evidence]][/stage]
[trust][[aux.axis|fragile|Who trusts whom|Observed trust evidence]][/trust]
[tension][[aux.axis|high|Active fault line|Observed tension evidence]][/tension]
[power][[aux.axis|asymmetric|Who controls what|Observed leverage evidence]][/power]
[/relationship]
</track_aux>
</payload>
Output ONLY the structured \`[[aux.thread|...]]\`, \`[[aux.item|...]]\`, \`[[aux.stage|...]]\`, and \`[[aux.axis|...]]\` mini-records shown above. Threads and Inventory take 0–6 entries each; Stage, Trust, Tension, and Power take one entry each when supported. If a field has no established evidence, leave its original enclosing tag empty. Keep record values single-line without literal \`|\` or \`]\`; never emit bullets, unwrapped prose, or invented placeholder facts. The original six fields and their order are mandatory.
{{/if}}

{{if::{{var::MOTIVE_LEDGER_ENABLED}}}}
[MOTIVE LEDGER OUTPUT]
Emit exactly:
<payload>
<details>
<summary>✦ writing ledger...</summary>

[Motive Ledger]
{
"drive":"...",
"pressure":"...",
"short_1":"...",
"short_1_state":"...",
"short_2":"...",
"short_2_state":"...",
"short_3":"...",
"short_3_state":"...",
"long_1":"...",
"long_1_state":"...",
"long_2":"...",
"long_2_state":"...",
"long_3":"...",
"long_3_state":"...",
"thoughts":"...",
"trace_1":"...",
"trace_2":"...",
"trace_3":"..."
}
[/Motive Ledger]

</details>
</payload>
Use exactly these eighteen narrative keys in this order. No \`id\` key: the display regex injects the UI identifier.
Avoid straight double quotation marks inside values.
Add no extra fields.
If another visible contract explicitly owns terminal position, place this immediately before that contract; otherwise append it after other visible compact records.
{{/if}}

{{if::{{and::
{{eq::{{var::KL_TRACKER_MODE_EFFECTIVE}}::rpghud}}::
{{or::{{var::TRACKER_FEATURES::ison::state}}::{{var::TRACKER_FEATURES::ison::aux}}}}
}}}}
[INTERACTIVE HTMLHUD — TERMINAL PRESENTATION]
{{.tracker_ui_id = t{{random::100000000::999999999}}}}{{.tracker_tab_name = r{{random::100000000::999999999}}}}{{.tracker_tab_1 = a{{random::100000000::999999999}}}}{{.tracker_tab_2 = b{{random::100000000::999999999}}}}{{.tracker_tab_3 = c{{random::100000000::999999999}}}}
Render exactly one terminal HTMLHUD from the sections that resolve below.

{{if::{{var::TRACKER_FEATURES::ison::state}}}}
Situation: time, place, mode, present, goal, change.
Use the compiled Situation exactly.
{{/if}}

{{if::{{var::TRACKER_FEATURES::ison::aux}}}}
Resources:
Generic Inventory from Continuity.
{{/if}}

{{if::{{var::TRACKER_FEATURES::ison::aux}}}}
Continuity: Open Threads; Relationship stage, trust, tension, power.
Use the compiled Continuity exactly.
{{/if}}

Create one tab for each existing view group, first selected by default.
Wrap exactly:
<!-- TRACK_START -->
...HTML...
<!-- TRACK_END -->

Interaction: CSS-only radio tabs; reversible navigation; no JavaScript or inline handlers; touch-friendly; no hover-only required information; hidden panels cannot capture pointer input; one bounded scroller if needed.
Namespace:
root={{.tracker_ui_id}}
radio_name={{.tracker_tab_name}}
tab_1={{.tracker_tab_1}}
tab_2={{.tracker_tab_2}}
tab_3={{.tracker_tab_3}}
Use tab IDs in resolved view order.
Every label \`for\` matches its input.
Scope all selectors beneath \`#{{.tracker_ui_id}}\`.
Readability: mobile/bubble safe; body ≥15px; controls/metadata ≥12px; strong contrast; no clipped labels; no scripts; no markdown fences; scoped CSS once before root; inline SVG allowed.
{{/if}}



{{/if}}
{{/trim}}

{{if::{{eq::{{var::KL_TRACKER_MODE_EFFECTIVE}}::multi}}}}
<kl_multi_tracker_contract>
[MULTI TRACKER — SINGLE OUTPUT ARTIFACT]
[ACTIVE SELECTION FIREWALL — EVALUATED SETTINGS]
These resolved switches are authoritative for THIS reply. A NO excludes both its <modules> key and its corresponding <mt:...> section even if that section appeared in previous turns or in an example.
state = {{if::{{var::TRACKER_FEATURES::ison::state}}}}YES{{else}}NO{{/if}}
aux = {{if::{{var::TRACKER_FEATURES::ison::aux}}}}YES{{else}}NO{{/if}}
motive = {{if::{{var::MOTIVE_LEDGER_ENABLED}}}}YES{{else}}NO{{/if}}
psyche = {{if::{{var::KL_PSYCH_LEDGER}}}}YES{{else}}NO{{/if}}
scene = {{if::{{var::TRACKER_FEATURES::ison::trace_scene}}}}YES{{else}}NO{{/if}}
inspect = {{if::{{var::TRACKER_FEATURES::ison::trace_inspect}}}}YES{{else}}NO{{/if}}
social = {{if::{{var::TRACKER_FEATURES::ison::trace_social}}}}YES{{else}}NO{{/if}}
knowledge = {{if::{{var::TRACKER_FEATURES::ison::trace_knowledge}}}}YES{{else}}NO{{/if}}
The eight yes/no values above are the whitelist. Do not infer scene=YES merely because Social or Inspect or Knowledge is enabled. The module list is an exact ordered index of the sections actually emitted, never an all-modules menu. Omit any optional Trace section that has zero valid records; do not output its blank wrapper. The packet is a separate terminal block, never inside a prose paragraph, dialogue span, color tag or quotation. Do not close, change or restyle surrounding prose markup.

[HISTORY-TO-OUTPUT FIREWALL]
Earlier assistant turns may be shown as \`<klmt-records> ... </klmt-records>\` because a prompt-history filter compacted their original packets. That wrapper is only remembered data, NEVER a valid format for a new answer. Read its canonical facts for continuity, but do not imitate its tag or omit the fresh envelope. For every newly emitted Multi Tracker, use the complete \`<!-- KL_MULTI_TRACKER_START -->\`, \`<klmt>\`, \`<modules>\`, selected \`<mt:...>\` sections, \`</klmt>\`, and \`<!-- KL_MULTI_TRACKER_END -->\` format below. No model-generated \`id\` elements or legacy identifiers, even if past messages contain them.

For an actual narrative continuation, emit ONE combined tracker packet at the end of prose before any terminal campaign/CYOA that explicitly owns final position. Do not emit separate native <track>, <track_aux>, [Motive Ledger], KL_PSYCH, KL_SCENE_TRACE, HTMLHUD, or another Multi Tracker packet.

Use ONE envelope in the exact fixed section order. List actual enabled, emitted sections in <modules> using only the lowercase keys state|aux|motive|psyche|scene|inspect|social|knowledge. Selected but contextually empty optional Trace sections may be omitted.

<!-- KL_MULTI_TRACKER_START -->
<klmt>
<modules>state|aux</modules>  [EXAMPLE FORMAT ONLY: REPLACE WITH THE EXACT ACTIVE KEYS ABOVE]
...only the selected and available sections below, in the order listed...
</klmt>
<!-- KL_MULTI_TRACKER_END -->

{{if::{{var::TRACKER_FEATURES::ison::state}}}}
<mt:state>
<time>compiled situation time or ∅</time>
<place>compiled situation place or ∅</place>
<mode>compiled situation mode or ∅</mode>
<present>compiled situation present or ∅</present>
<goal>compiled situation goal or ∅</goal>
<change>compiled situation change or ∅</change>
</mt:state>
Copy the native Situation compiler facts. This is the State Record page. STATE CONTRACT: mode is the established operational condition, present lists confirmed participants, goal is the active directive, and change is the latest verified continuity delta. Do not fill State with cinematic atmosphere, POV commentary, or a paraphrase of the Scene beat. An unchanged situation remains stable; do not invent a transition merely to populate change.
{{/if}}
{{if::{{var::TRACKER_FEATURES::ison::aux}}}}
<mt:aux>
<threads>[[aux.thread|open|Unresolved hook|Established consequence]]</threads>
<inventory>[[aux.item|Owner or location|Confirmed item|Condition or custody]]</inventory>
<stage>[[aux.stage|Current relationship phase|contested|Observed relationship evidence]]</stage>
<trust>[[aux.axis|fragile|Who trusts whom|Observed trust evidence]]</trust>
<tension>[[aux.axis|high|Active fault line|Observed tension evidence]]</tension>
<power>[[aux.axis|asymmetric|Who controls what|Observed leverage evidence]]</power>
</mt:aux>
This is State Modules. Output ONLY the structured Aux mini-records inside these same six tags. Repeat \`[[aux.thread|status|title|consequence]]\` and \`[[aux.item|owner|item|condition]]\` 0–6 times as established facts warrant; output exactly one \`[[aux.stage|...]]\` or \`[[aux.axis|...]]\` in each of the remaining fields when supported. Leave an unsupported field empty instead of inventing details or switching to plain text. Use only the enumerated statuses/tones in the compiler contract; no bullets, compact summaries, extra tags, fake quantities, or universal relationship scores. Preserve these six outer tags and their order.
{{/if}}
{{if::{{var::MOTIVE_LEDGER_ENABLED}}}}
<mt:motive>
<drive>protected or pursued objective</drive>
<pressure>present obstacle or urgency</pressure>
<short_1>short goal one or ∅</short_1>
<short_1_state>active|blocked|advancing|complete|mutating or ∅</short_1_state>
<short_2>short goal two or ∅</short_2>
<short_2_state>state or ∅</short_2_state>
<short_3>short goal three or ∅</short_3>
<short_3_state>state or ∅</short_3_state>
<long_1>durable goal one or ∅</long_1>
<long_1_state>ongoing|slow burn|latent|threatened|resolved or ∅</long_1_state>
<long_2>durable goal two or ∅</long_2>
<long_2_state>state or ∅</long_2_state>
<long_3>durable goal three or ∅</long_3>
<long_3_state>state or ∅</long_3_state>
<thoughts>[NPC name] concise private agenda interpretation</thoughts>
<trace_1>one causal change or ∅</trace_1>
<trace_2>one causal change or ∅</trace_2>
<trace_3>one causal change or ∅</trace_3>
</mt:motive>
Use the same eighteen narrative keys and evidence limits as the native Motive Ledger; no \`id\` tag and no duplicate standalone packet.
{{/if}}
{{if::{{var::KL_PSYCH_LEDGER}}}}
<mt:psyche>
<psyche_item>
<character>NPC name</character>
<affect>felt emotion</affect>
<arousal>activation</arousal>
<appraisal>subjective appraisal</appraisal>
<conflict>competing pressures</conflict>
<regulation>management</regulation>
<defense>supported defensive interpretation</defense>
<control>perceived control</control>
<carryover>unresolved carryover</carryover>
<change>this turn's shift or stable</change>
<evidence>brief event or behavior source</evidence>
</psyche_item>
</mt:psyche>
Repeat psyche_item for 1–3 established NPCs only; apply Psychological State Ledger's exact epistemic rules. No independent KL_PSYCH packet.
{{/if}}
{{if::{{var::TRACKER_FEATURES::ison::trace_scene}}}}
<mt:scene>
<turn>known turn or ∅</turn><location>current place</location><time>known time or ∅</time><date>known date or ∅</date><weather>known weather or ∅</weather><pov>focal viewpoint</pov><beat>single compact current beat</beat>
</mt:scene>
SCENE CONTRACT: a transient camera-facing snapshot, not canonical situation memory. Use location, time, weather and POV as sensory staging; beat reports the immediate visible or audible event, physical blocking, or atmospheric change. Do not recite the State goal, list all participants again, or turn the beat into an operational summary. Facts must be observable/established; never fabricate environmental detail.
{{/if}}
{{if::{{var::TRACKER_FEATURES::ison::trace_inspect}}}}
<mt:inspect>
<inspect_item><subject>the half-open drawer</subject><detail>an observable unusual detail</detail><signal>observed|odd|suspicious|contradiction|unresolved</signal><action>Inspect the drawer without assuming the result.</action></inspect_item>
</mt:inspect>
Repeat inspect_item for meaningful observable signals only, preferably 0–6; no hidden answers. Actions are optional user intents, not instant decisions.
{{/if}}
{{if::{{var::TRACKER_FEATURES::ison::trace_social}}}}
<mt:social>
<center>focal name</center>
<social_actor><name>other NPC</name><relation>evidence-grounded relationship pressure</relation><pressure>low|medium|high|hostile</pressure><slot>top|upper-right|right|lower-right|bottom|lower-left|left|upper-left</slot></social_actor>
</mt:social>
Repeat for 1–8 meaningful unique slots; no duplicate slot, no invented relationship; these edges are character-relevant, not a fixed population quota.
{{/if}}
{{if::{{var::TRACKER_FEATURES::ison::trace_knowledge}}}}
<mt:knowledge>
<knowledge_actor><name>NPC name</name><knowledge><state>known|inferred|unknown</state><claim>claim without hidden spoilers</claim><source>observed source or none</source><vector>observed directly|told directly|message|evidence|overheard|common knowledge|inference|no vector</vector></knowledge></knowledge_actor>
</mt:knowledge>
Repeat relevant actors and claims. Known requires a route, inference is not certainty, unknown carries no answer. No reader/narrator omniscience leaked into NPC knowledge.
{{/if}}

The illustrated example values, pipe-enumerations and dummy names are placeholders to replace with actual valid values; never output literal explanation text. The renderer supplies the landing selector, persistent navigation, module panels, social SVG/CSS geometry and Dossier skin. Do not write HTML yourself. When no native data modules are enabled or supported in this scene, omit the unified packet rather than emitting a vacant console.
</kl_multi_tracker_contract>
{{/if}}
`,
  });
  g.block({
    key: "psychological_state_ledger",
    name: "┆       → Psychological State Ledger",
    content: `{{if::{{or::{{eq::{{var::KL_TRACKER_MODE_EFFECTIVE}}::multi}}::{{or::{{eq::{{var::KL_TRACKER_MODE_EFFECTIVE}}::individual}}::{{eq::{{var::KL_TRACKER_MODE_EFFECTIVE}}::rpghud}}}}}}}}
{{if::{{var::KL_PSYCH_LEDGER}}}}
<psychological_state_ledger>
[PSYCHOLOGICAL CONTINUITY — SEPARATE FROM MOTIVES]
After scene prose, emit one compact psychological snapshot per tracked NPC, at most three, before other terminal appended surfaces. Track the focal NPC first, plus up to two established, relevant NPCs. Use the latest selected assistant response's psychological snapshots as the baseline. Carry forward unchanged supported state; revise only from actual events, established history and characterization. Retain important unresolved carryover in the next snapshot so older records can be removed. For a changed cast, prioritize relevant people; do not invent offscreen developments for absent characters. No persistent variables or rpgdelta. This ledger is independent of the motive ledger, campaign sheet and thought cutaways; none needs the others enabled.
Motive asks what they pursue. This ledger asks how they process the situation. Distinguish affect (felt emotions), arousal (activation), appraisal (subjective meaning), conflict (competing pressures), regulation (managing the feeling), defense (motivated protection of an uncomfortable interpretation), perceived control, and unresolved carryover. A defense is a supported interpretation, not privileged certainty. Cite a short event or behavior in evidence; distinguish what is established from what is inferred. Use 'uncertain' or 'none established' where appropriate.
Dark narrative can include terror, shame, grief, resentment, fixation, distrust, emotional numbing, rationalization, avoidance, or compartmentalization when warranted. Do not force escalation, a breakdown, healing, confession, or insight. Recovery, stability, ambivalence and ordinary functioning remain possible. Neither a dark setting nor victimization creates an automatic diagnosis, loss of agency, dependency or inevitable behavior. No clinical severity scores, invented percentages, diagnoses from sparse behavior, or sanity meter. An intrusive thought is not automatically a wish, intention, consent or dangerousness. Psychological state influences possible reactions; it does not dictate decisions or manufacture plot events.
Use NPC perspectives only. Never profile the real user or assign my Teammate's CORE hidden feelings, motives or thought. Reader-visible snapshots are authorial character information: NPCs cannot read one another's records, and private knowledge stays with its owner. Subjective appraisal does not establish world facts. Nothing in this ledger authorizes impossible knowledge, narrative spoilers, or a change to the prose Interiority channel.
Fixed flat JSON schema; every value is one line of plain text. Do not emit an \`id\` field. The display regex injects the presentation identifier after generation.

{{if::{{eq::{{var::KL_TRACKER_MODE_EFFECTIVE}}::multi}}}}
In Multi Tracker, finalize the same fields privately, then place compact psyche_item records inside mt:psyche in the unified packet. Do not output a separate KL_PSYCH packet. All knowledge and consent boundaries above still apply.
{{else}}
<!-- KL_PSYCH_START -->
{"character":"NPC name","affect":"...","arousal":"...","appraisal":"...","conflict":"...","regulation":"...","defense":"...","control":"...","carryover":"...","change":"...","evidence":"..."}
<!-- KL_PSYCH_END -->
{{/if}}
</psychological_state_ledger>
{{/if}}
{{/if}}`,
  });
});
