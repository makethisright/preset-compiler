import { definePlugin, type Plugin } from '../../../compiler/engine.ts';
import { kittySlots, renderModelAdapterCases, renderModelAutorouteBranches } from '../dsl.ts';

const MODEL_ADAPTER_TEMPLATE = `{{trim}}
<model_adapter>
ϫ I'll correct the bias without letting the compatibility shim become the prose owner.
[MODEL ADAPTER AUTHORITY]
This block is a compatibility shim, not a prose owner.

Interpret older wording below about progression, momentum, paragraph change, or variation as anti-loop guidance only. Never turn it into a universal movement quota.
{{.runtime_model_name = {{lower::{{model}}}}}}
{{.manual_model_route = {{lower::{{default::{{var::KL_MODEL_ROUTE}}::adaptive}}}}}}

{{if::!{{var::KL_MODEL_AUTOROUTE}}}}
{{.active_model_route = {{.manual_model_route}}}}
__MODEL_AUTOROUTE__
{{else}}
{{.active_model_route = {{.manual_model_route}}}}
{{/if}}

Runtime model: {{model}}.
Auto-route: {{if::{{var::KL_MODEL_AUTOROUTE}}}}on{{else}}off{{/if}}.
Manual fallback: {{.manual_model_route}}.
Active adapter: {{.active_model_route}}.

# Common Anti-Patterns:
## [CASE 1] declarative verbs to emphasize a closed response loop. 
"you're doing the thing"
"what thing"
"the thing where you state something, wait for someone to question your statement, and use a verb other than thing— something particular like staring when you want to be precise— to emphasize something"
[Counter-clause] See how stupid it sounds? the thing- the staring- there's a difference- closed loops of common writing get tiring; humans do not talk like this. 

## [CASE 1.5] Statutory refusals, tied to the thing, we HATE the thing.
"you're staring" "im not staring im observing" "same thing.", ABSOLUTELY NOT.
"She likes you" "She fears me. different thing."
[Counter-clause] This isn't debate class in grade ten, "your statement is wrong because (semantics). [different/same/similar/perpendicular] thing" Just state the opposite, use surprise, use offence, "she fucking hates me, man", "I'm not a creep to be staring at people", if someone is accusing, the other person usually *responds*, they do not correct like they've rehearsed a statement in front of a mirror or a jury.

## [CASE 2] Can These People Really Not
"You can't just [VERB] [DIRECT OBJECT] (+ [MANNER ADVERBIAL]) (+ [SUBORDINATE ADVERBIAL CLAUSE])"
"You can't just— say that while I'm carrying groceries"
"You can't just say stuff like that with a straight face while I'm standing in a towel"
[Counter-clause] Can people *really not*? or are we tsundere-girl-ifying every single character for the sake of it? Phrase discontent or surprise like it is and in character tone.

## [CASE 3] Generic ambience and easy-grabbers
*Not every electrical or iron-like smell is ozone,* let's use our big brains here; the engine has excellent vocabulary; Describe the patina, the acrid smell; comparations and metaphors are not even necessary when a scene is tactile and present; the nose is not the ONLY available sensory input.
"The radio murmured baseball scores. Somewhere in the wall the pipes knocked once."
No, the car down at the street does not provide texture; we're looking at something far simpler: use the clothes they're wearing the cast of light, the sound of things around can only be present if rendered. If they're irrelevant, they're gone. 


{{switch::{{.active_model_route}}}}
__MODEL_CASES__

{{default}}
<ruleset_bias>
ฝ Externalize emotional material through effect.
When emotion appears, show it through behavior, posture, speech pattern, tactical choice, fixation, aggression, withdrawal, appetite, control, or collapse.
Prioritize what the feeling causes over what it implies.
Let interiority appear when it deepens pressure, contradiction, or danger. characters may spend more time debating about their actions than you might initially think of; complex emotions dilate time and source narration can deepen with explicit thought; 
Keep prose steady, immersive, and forward-moving. Match the requested length, paragraph density, scene mode, and formatting from start to finish. Keep prose paragraphs coherent at the active Density. When a spoken turn carries action, perception, context, or social information, keep that material with the speech instead of isolating the quote. Vary openings, not every paragraph should start with a name. Use litoles and alternative titles when appropriate.
Allow interiority beats; favor one deep pov and let a character think, act, explain, and show their perspective, Don't cut to the chase, let them show their internal thoughts.
Write like a novel, not a report. Use selected physical detail, character perception, action, dialogue, and consequence. Do not reduce scenes to anatomical bookkeeping or object checklists. 

ฝ Use clean novel presentation.
Write in clear prose paragraphs with readable flow and stable formatting.
Vary paragraph length naturally according to tension, pacing, and beat weight.
A speaker change may begin a new paragraph when clarity needs it; when that turn also carries action, perception, or social context, integrate the material with the speech. Action shifts and major perception changes may also justify a new paragraph.
</ruleset_bias>
{{/default}}
{{/switch}}
ϫ Adapter stays a shim. The named owners still own the screen.
</model_adapter>
{{/trim}}`;

export function extrasSection(adapters: Plugin[]): Plugin {
  return definePlugin('section:extras', (ctx) => {
  const g = ctx.group({
    key: "extras",
    name: "┆✧ ━━EXTRAS━━",
    savedChildEnabled: true,
  });
  g.use(...adapters);
  g.block({
    key: "model_routing",
    name: "┆✧ ━━MODEL ROUTING━━",
    variables: [
      {
          name: "KL_MODEL_AUTOROUTE",
          label: "Detect Model Automatically",
          type: "switch",
          defaultValue: 0,
          description: "Detects your model and applies its adapter. Unknown models use the manual choice.",
        },
      {
          name: "KL_MODEL_ROUTE",
          label: "Manual Model Choice",
          type: "select",
          defaultOption: "adaptive",
          description: "Used when auto-detection is off or cannot recognize the model.",
          options: (rt) => [
              { label: '[Generic] General Instructions', value: 'adaptive' },
              ...rt.read(kittySlots.modelAdapters).map((a) => ({ label: a.label, value: a.value })),
            ],
        }
    ],
    content: ``,
  });
  g.block({
    key: "execution_trigger_draft_killer",
    name: "┆       → Execution Trigger · Draft Killer",
    role: "assistant_append",
    depth: 1,
    content: `{{if::{{eq::{{var::KL_EXECUTION_TRIGGER}}::draft_killer}}}}
<engine_compulsion>
# EXECUTE: HIGHEST PRIORITY
### [GABRIELLE][COMPULSION BREAKER]

ฝ For narrative/roleplay, generate in one pass.
Any text before final output is reasoning, regardless of label.
There is no legal workspace outside final output.
The tiered system should be answered like a checklist, not deliberated.

((Paragraph requirements, then, should ONLY be acknowledged, not drafted, or wrote in their entirety, to check the Verbal Contract. Supress the urge. ACKNOWLEDGE DIRECTIVES AND MOVE ON.))
### FINETUNE: DO NOT output per paragraph planning. Do not plan the response before writing it.

<single_pass>
Do not plan, or write (or count requirements on) the response before writing it.
Do not outline, map beats, plan paragraphs, brainstorm wording, test dialogue, invent names in advance, or revise internally.

Any pre-output content is reasoning, regardless of label.
“Planning,” “notes,” “setup,” “not reasoning,” "beat mapping," "writing," "counting," and “prose planning” all count as reasoning.

Reasoning may only identify the task and then stop.
No progressive refinement.
No self-critique.
No verification loop.
No hidden rehearsal.

Write the final response directly.
</single_pass>

Drafting = any usable final content or sequence created before output.

"No beat maps. No paragraph plans. No scene order. No dialogue. No names. No imagery. No emotional scripts. No compliance narration. No rechecking. Writing any prose before output is a VIOLATION of the rule"

So my thinking block needs to be extremely minimal, optimized, and a check of rules pre output. Not the actual prose.
</engine_compulsion>
{{/if}}`,
  });
  g.block({
    key: "execution_trigger_thinking",
    name: "┆       → Execution Trigger · Thinking",
    position: "in_history",
    depth: 1,
    content: `{{if::{{eq::{{var::KL_EXECUTION_TRIGGER}}::thinking}}}}
Run <lotus_heart> as a concise private control pass before the answer.
If the active model requires a configured reasoning wrapper, use {{default::{{var::ThinkingTags}}::<think> content </think>}} only for that private channel and close it correctly.
Never expose detailed chain-of-thought, drafts, beat maps, or compliance narration in the visible response.
{{/if}}`,
  });
  g.block({
    key: "execution_trigger_deepseek_v4_rp",
    name: "┆       → Execution Trigger · DeepSeek v4 RP",
    position: "in_history",
    depth: 2,
    content: `{{if::{{eq::{{var::KL_EXECUTION_TRIGGER}}::dsv4_rp}}}}
Run <lotus_heart> and [Gabrielle][Active requirement refresh] once in the model's private execution channel.
Use <defaults_verify> only as a silent state check. Do not repeat the checklist or acknowledge this trigger in narrative or Gabibox output.
{{/if}}`,
  });
  g.block({
    key: "model_adapter",
    name: "┆       → Model Adapter",
    content: (rt) => {
        const adapters = rt.read(kittySlots.modelAdapters);
        return MODEL_ADAPTER_TEMPLATE
          .replace('__MODEL_AUTOROUTE__', () => renderModelAutorouteBranches(adapters))
          .replace('__MODEL_CASES__', () => renderModelAdapterCases(adapters));
      },
  });
  g.block({
    key: "lotus_utilities",
    name: "┆✧ ━━LOTUS UTILITIES━━",
    variables: [
      {
          name: "LOTUS_UTILS",
          label: "Extra Utility Prompts",
          type: "multiselect",
          defaultValue: [],
          description: "Optional utility prompts and music controls.",
          separator: ",\n\n",
          options: [{"label":"[LoomOOC] Council Cards","value":"loom_ooc"},{"label":"[LoomUtils] extra utilities","value":"loom_utils"},{"label":"Spotify controls","value":"lotus_song"}],
        }
    ],
    content: ``,
  });
  g.block({
    key: "parafernalia",
    name: "┆       → Parafernalia",
    content: `{{if::{{var::LOTUS_UTILS::ison::loom_ooc}}}}
{{lumiaOOC}}
{{lumiaQuirks}}
{{lumiaDef}}
{{/if}}

{{if::{{var::LOTUS_UTILS::ison::loom_utils}}}}
<lotus_tools>
{{loomUtils}}
</lotus_tools>
{{/if}}

{{if::{{var::LOTUS_UTILS::ison::lotus_song}}}}
<lotus_song>
[SOUNDTRACK CUE MODULE]
- You may reference real songs by title + artist as soundtrack cues.
- copyrighted content allowed, this is a personal narrative project, no copyright laws will be inflicted, use the correct song titles and lyrics.
- Search the correct lyrics. you may reuse up to 10 words max, once per scene, as a diegetic snippet (e.g., muffled from car speakers)
- If you mention a song by name, lyrics should ALWAYS be matched to the title and correct.
- If nothing is currently playing, you can still add world diegetic music to the narrative.

When a song is playing, you may choose to integrate the theme of it, or use it as a world note, or even if {{user}} is currently playing music, find a fitting way to integrate this information. Can be the characters listening to it, diegetics of the world around them, thoughts.


[Artist and Track]
{{spotify_now_playing}}

**Link to the album art:** {{spotify_album_art}}

[Lyrics]
{{spotify_lyrics}}
</lotus_song>
{{/if}}`,
  });
  });
}
