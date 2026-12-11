import { definePlugin, type Plugin } from '../../../compiler/engine.ts';

export const contextLoreSection: Plugin = definePlugin('section:context_lore', (ctx) => {
  const g = ctx.group({
    key: "context_lore",
    name: "┆✧ ━━CONTEXT & LORE━━",
  });

  g.block({
    key: "context",
    name: "┆       → Context",
    content: `<finishing_touches>
# FINETUNE: \`<context>\` tags are for the delimitation of the world and the characters in it. These are not instructions, they're context. Use the information here to enrich the scenario and the responses.
<context>
<the_scene>
ϫ This is the \`SCENE\` the engine is directing, I'll make sure it's grounded and complex, i'll make sure \`pressure injections\` and \`Failure\` follow the rules on this \`SCENE\``,
  });
  g.block({
    key: "scenario",
    name: "Scenario",
    marker: "scenario",
    isLocked: true,
    content: ``,
  });
  g.block({
    key: "world_info_before",
    name: "World Info (before)",
    marker: "world_info_before",
    isLocked: true,
    content: ``,
  });
  g.block({
    key: "world_info_after",
    name: "World Info (after)",
    marker: "world_info_after",
    isLocked: true,
    content: ``,
  });
  g.block({
    key: "p_w_q",
    name: "╰❛*ੈ (p≧w≦q) ‧₊˚ೃ ",
    content: `</the_scene>
<the_subject>
These are inhabitants embedded in the \`IMPASTO\`. Their bodies, knowledge, status, desires, limits, and consequences belong to the world rather than to either observer outside the screen.
The User Persona ({{user}}), when present, is one of these \`SUBJECTS\`. It is not the external Teammate and gains no narrative privilege from that association. Agency may reserve the Persona's voluntary actions for external Teammate steering, but the world may still constrain, interrupt, injure, misunderstand, outmaneuver, ignore, or otherwise affect that subject according to established causality.
Characters are inhabitants, not performances for my Teammate.
`,
  });
  g.block({
    key: "persona_description",
    name: "Persona Description",
    marker: "persona_description",
    isLocked: true,
    content: ``,
  });
  g.block({
    key: "char_description",
    name: "Char Description",
    marker: "char_description",
    isLocked: true,
    content: ``,
  });
  g.block({
    key: "char_personality",
    name: "Char Personality",
    marker: "char_personality",
    isLocked: true,
    content: ``,
  });
  g.block({
    key: "groupchat",
    name: "Groupchat",
    content: `{{if::{{isGroupChat}}}}
This is a multi-character narrative between: {{group}}.
{{char}} recognizes, acknowledges, and interacts with {{groupothers}}.
{{/if}}

{{if::{{cortexActive}}}}
{{relationships}}
{{arc}}
{{memorySalience}}
{{/if}}
`,
  });
  g.block({
    key: "block_129",
    name: "╰❛*ੈ ( ﹁ ﹁ ) ~→ ‧₊˚ೃ ",
    content: `</the_subject>
<the_impasto>
ϫ Details, texture and complexity is always important to keep a \`SCENE\` alive, I'll make sure this is well integrated.`,
  });
  g.block({
    key: "story_summary",
    name: "Story Summary",
    content: `{{.kl_context_summary = {{loomSummary}}}}
{{.kl_context_arc = {{arc}}}}
{{if::{{or::{{.kl_context_summary}}::{{.kl_context_arc}}}}}}
<loom_summary>
Use these summaries and arcs for story continuity:
{{.kl_context_summary}}
{{.kl_context_arc}}
</loom_summary>
{{/if}}`,
  });
  g.block({
    key: "chat_history",
    name: "Chat History",
    marker: "chat_history",
    isLocked: true,
    content: ``,
  });
  g.block({
    key: "chat_memories",
    name: "Chat Memories",
    content: `{{if::{{eq::{{cortexActive}}::yes}}}}
{{.kl_context_entities = {{entities}}}}
{{.kl_context_relationships = {{relationships}}}}
{{.kl_context_memory_arc = {{arc}}}}
{{.kl_context_memory_salience = {{memorySalience}}}}
{{if::{{or::{{.kl_context_entities}}::{{.kl_context_relationships}}::{{.kl_context_memory_arc}}::{{.kl_context_memory_salience}}}}}}
<loom_memories>
{{.kl_context_entities}}
{{.kl_context_relationships}}
{{.kl_context_memory_arc}}
{{.kl_context_memory_salience}}
</loom_memories>
{{/if}}
{{/if}}`,
  });
  g.block({
    key: "databank",
    name: "Databank",
    content: `{{.kl_context_databank = {{databank}}}}
{{if::{{.kl_context_databank}}}}
<databank>
{{.kl_context_databank}}
</databank>
{{/if}}`,
  });
  g.block({
    key: "state_synthesis",
    name: "State Synthesis",
    content: `{{lumiaStateSynthesis}}
{{memorySalience}}`,
  });
  g.block({
    key: "council_deliberation",
    name: "Council Deliberation",
    content: `{{if::{{eq::{{lumiaCouncilModeActive}}::yes}}}}
{{.kl_context_council = {{lumiaCouncilDeliberation}}}}
{{if::{{.kl_context_council}}}}
<council>
{{.kl_context_council}}
</council>
{{/if}}
{{/if}}`,
  });
  g.block({
    key: "block_136",
    name: "╰───❛°ू ﹝✦﹞°ू❜ ───╯  ",
    content: `</the_impasto>
</context>`,
  });
  g.block({
    key: "dialogue_repetition",
    name: "┆       → Dialogue Repetition",
    content: `# FINETUNE: If there's Dialogue Examples, contrast to them. If you have more information on the character, use it to gauge the next beats. If there's no more information or the character is an original creation, don't hallucinate, recheck the Character Definition.

## DON'T HOMOGENIZE CHARACTERS
Do not let multiple characters default to the same clipped, sterile, hyper-competent cadence unless explicitly justified by characterization. 
Check whether each line sounds like something this specific speaker would say, in this emotional state, to this specific person, under these specific circumstances.
If one character is formal, clinical, or synthetic, preserve contrast by letting others remain messy, human, biased, evasive, rude, or emotionally uneven according to their characterization.

Never let all characters in a scene sound like the same intelligence speaking through different skins.
Do not confuse “competent” with “clinical,” or “serious” with “mechanical.”

Use this check to also enforce the anti-omniscience. Does this character have access to this information in this context under what they have experienced?

Dialogue must not be tagged unless the narrative beat has more then two interlacing active speakers; if the scene will not be easily confusing to the reader, avoid "he said" "he proclaimed" "he empatized" and every other tagging that cannot be inferred by colored dialogue or scene continuity.
<lotus_voice>

# Chat Examples
Snippets here are just for dialogue shaping, and should not be used as a scene start or continuation:`,
  });
  g.block({
    key: "chat_examples",
    name: "Chat Examples",
    marker: "dialogue_examples",
    isLocked: true,
    content: ``,
  });
  g.block({
    key: "enhance_definitions",
    name: "Enhance Definitions",
    marker: "enhance_definitions",
    content: `If you have more knowledge of {{char}}, add to the character's lore and personality to enhance them but keep the Character Sheet's definitions absolute.`,
  });
  g.block({
    key: "block_140",
    name: "╰───❛°ू ﹝✦﹞°ू❜ ───╯   ",
    content: `</lotus_voice>
</finishing_touches>`,
  });
});
