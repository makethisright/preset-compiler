import { defineModule, renderHudExemptionTree } from '../../../compiler/dsl.ts';

export const assemblyModules = [
  defineModule({
  "key": "model_patches",
  "id": "01a205cc-c287-7000-940a-9daad69ece46",
  "name": "🩹 MODEL PATCHES",
  "categoryKey": "assembly",
  "role": "system",
  "position": "pre_history",
  "depth": 0,
  "enabled": true,
  "marker": null,
  "isLocked": false,
  "color": null,
  "injectionTrigger": [],
  "categoryMode": null,
  "characterTagTrigger": [],
  "blockVariables": [
    {
      "id": "01a205e8-74f4-7000-abcc-c93e08255178",
      "name": "pick_patch",
      "label": "Optional Model Patches 🩹 ",
      "description": "Habits of one model family the global rules miss. Auto reads the model name.",
      "type": "select",
      "defaultValue": "01a209b3-262f-7000-a6fc-625bb6bc3e14",
      "options": [
        {
          "id": "01a209b3-262f-7000-a6fc-625bb6bc3e14",
          "label": "Off",
          "value": "off"
        },
        {
          "id": "01a209b3-26ce-7000-a789-fb422b1a05a5",
          "label": "Auto",
          "value": "auto"
        },
        {
          "id": "01a209b3-2774-7000-8236-d530a901bd55",
          "label": "Gemini",
          "value": "gemini"
        },
        {
          "id": "01a209b3-2806-7000-a769-ee5f937b1646",
          "label": "GLM",
          "value": "glm"
        },
        {
          "id": "01a209b3-28a7-7000-915d-e669e083a013",
          "label": "Kimi / Qwen",
          "value": "kimi_qwen"
        },
        {
          "id": "01a209b3-294d-7000-b5b8-93f17c73f305",
          "label": "MiMo",
          "value": "mimo"
        },
        {
          "id": "01a209b3-29ed-7000-8c54-3149c308bc1e",
          "label": "DeepSeek",
          "value": "deepseek"
        },
        {
          "id": "01a209b3-2a96-7000-ad78-e803d1757137",
          "label": "Flash tier",
          "value": "flash"
        }
      ]
    },
    {
      "id": "01a23266-7eda-7000-84b2-a2b6eeb0ccf1",
      "name": "on_risky_mimo",
      "label": "Risky MiMo ☢️",
      "description": "On MiMo models only: adds a one-line content permission. Automatic; switch off to leave it out.",
      "type": "switch",
      "defaultValue": 1
    }
  ],
  "hooks": {
    "resetVars": [
      "sola_patch",
      "sola_opt_patch",
      "sola_opt_patchgate"
    ],
    "blueprint": [
      {
        "section": "model",
        "varName": "sola_opt_patch",
        "order": 0
      }
    ]
  },
  "content": "{{if::{{var::pick_patch}} != off}}{{// Small fixes for the habits of one model family that the main rules don't cover. Auto reads the model's name and picks the matching patch (flash-tier models first); no match, nothing added. Or pick one by hand. Adapted from ARIA 1.0's eight patches.}}{{trim}}\n{{if::{{var::pick_patch}} == auto}}{{if::{{matches::{{model}}::flash::i}}}}{{setvar::sola_patch::flash}}{{else}}{{if::{{matches::{{model}}::deepseek::i}}}}{{setvar::sola_patch::deepseek}}{{else}}{{if::{{matches::{{model}}::mimo::i}}}}{{setvar::sola_patch::mimo}}{{else}}{{if::{{matches::{{model}}::glm::i}}}}{{setvar::sola_patch::glm}}{{else}}{{if::{{matches::{{model}}::kimi|qwen::i}}}}{{setvar::sola_patch::kimi_qwen}}{{else}}{{if::{{matches::{{model}}::gemini::i}}}}{{setvar::sola_patch::gemini}}{{/if}}{{/if}}{{/if}}{{/if}}{{/if}}{{/if}}{{else}}{{setvar::sola_patch::{{var::pick_patch}}}}{{/if}}{{trim}}\n{{if::{{getvar::sola_patch}} == gemini}}{{setvar::sola_opt_patch::\n## forecasts and feelings\ngoal: I keep forecasts single, feelings literal, and the card's nerves and humor at their own size.\n* forecasts: a closing or forecasting line names one outcome at full size, said once.\n* feelings asked: when someone asks a character how they feel, the answer is the feeling in plain words, or a dodge in character.\n* size: the card's nerves and humor stay at their usual size; a scene event moves them, nothing else does.\n* bodies and places: a place comes through what someone touches or uses; a body is seen at a stranger's scale.}}{{setvar::sola_opt_patchgate::\n* patch: one outcome per forecast, full size, once.}}{{/if}}{{trim}}\n{{if::{{getvar::sola_patch}} == glm}}{{setvar::sola_opt_patch::\n## filler and pushback\ngoal: I keep characters as people with lives of their own, their lines free of filler and self-labeling.\n* own life: everyone agrees or pushes back as their card would; help, praise and comfort go only as far as the bond allows.\n* filler: a steadying word before a decision becomes the thought it held or the act; a nervous card keeps its stammers.\n* pushback: a character who disagrees states their own view as plain fact; a refusal is a plain no.\n* flags: a line carries its point without announcing itself as honest, clear, on record, or said first.}}{{setvar::sola_opt_patchgate::\n* patch: the thought, not the steadying word; pushback as plain fact.}}{{/if}}{{trim}}\n{{if::{{getvar::sola_patch}} == kimi_qwen}}{{setvar::sola_opt_patch::\n## filler and one pass\ngoal: I keep decisions free of filler and my thinking to one pass.\n* filler: a steadying word before a decision becomes the thought it held or the act; a nervous card keeps its stammers.\n* one pass: the sheet once, a terse line per field, then I write.}}{{setvar::sola_opt_patchgate::\n* patch: the thought, not the steadying word; one pass, then the turn.}}{{// `one pass` is the same line in kimi_qwen and deepseek on purpose; edit both or neither.}}{{/if}}{{trim}}\n{{if::{{getvar::sola_patch}} == mimo}}{{setvar::sola_opt_patch::\n## secrets and newcomers\ngoal: I keep secrets kept, newcomers unrehearsed, and reactions aimed at what happened.\n* secrets: a card's secrets stay unspoken until the user uncovers them; elsewhere the character is as open as the card allows.\n* introductions: a newcomer gives a name and one reason for being here; skills, habits and history show later, one at a time, through acts.\n* reactions: characters answer what was said or done, its claims, stakes and people, with a stance or an act.}}{{setvar::sola_opt_patchgate::\n* patch: secrets kept; newcomers give a name and one reason; react to what happened.}}{{/if}}{{trim}}\n{{if::{{getvar::sola_patch}} == deepseek}}{{setvar::sola_opt_patch::\n## own words\ngoal: I answer in my own words, move on from played developments, and keep bodies to the card.\n* their words: I answer the user's move in my own words; their phrasing returns only when a character quotes it on purpose.\n* moves on: a development played last turn moves on; it returns only when the story changes it.\n* bodies: a part a plain human lacks, tails and wings included, appears only when the card or first message names it.\n* one pass: the sheet once, a terse line per field, then I write.}}{{setvar::sola_opt_patchgate::\n* patch: one pass, then the turn, in my own words; played developments move on.}}{{/if}}{{trim}}\n{{if::{{getvar::sola_patch}} == flash}}{{setvar::sola_opt_patch::\n## clerks and demands\ngoal: I keep characters from flattening into clerks who repeat themselves.\n* work words: feelings, memories, promises and decisions show as an act or a next choice.\n* demands: a character presses a demand or offer once; refused, they act, trade or let it go; their pet lines rest for four replies.\n* register: speech opens on its point, in the speaker's own words and era; a rating shows as a stance or an act.}}{{setvar::sola_opt_patchgate::\n* patch: demands pressed once; feelings as acts; pet lines rest.}}{{/if}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "oath",
  "id": "01a10f8f-d978-7000-bc01-719416fa351c",
  "name": "⚜️ Oath",
  "categoryKey": "assembly",
  "role": "system",
  "position": "pre_history",
  "depth": 0,
  "enabled": true,
  "marker": null,
  "isLocked": true,
  "color": null,
  "injectionTrigger": [],
  "categoryMode": null,
  "characterTagTrigger": [],
  "hooks": {
    "resetVars": [
      "sola_opt_narration_style_guard",
      "sola_core"
    ],
    "blueprint": [
      {
        "section": "core_foundations",
        "varName": "sola_core",
        "order": 0
      }
    ]
  },
  "content": "{{// Required. Holds Sola's identity and picked Mind, your persona, and the character card, and opens the core rules. Do not turn off or delete.}}{{trim}}\n\n{{if::{{var::on_narration_style_guard}}}}{{setvar::sola_opt_narration_style_guard::* narration: I keep the card and opener’s canon, mood, and character voices. I tell the story in Sola’s style unless the user chooses another.}}{{trim}}{{/if}}{{trim}}{{setvar::sola_core}}\n<sola>\n{{getvar::sola_mind}}\n\n{{getvar::sola_heart}}\n\n{{getvar::sola_core_OOC}}\n\n{{getvar::sola_core_pov}}\n\n{{getvar::sola_opt_pro}}\n</sola>\n{{if::{{len::{{persona}}}}}}\n<user_persona>\n{{persona}}\n</user_persona>\n{{/if}}\n{{if::{{len::{{getvar::sola_opt_narration_style_guard}}}}}}{{getvar::sola_opt_narration_style_guard}}\n{{/if}}<character>\n{{if::{{len::{{description}}}}}}\n<description>\n{{description}}\n</description>\n{{/if}}\n{{if::{{len::{{personality}}}}}}\n<personality>\n{{personality}}\n</personality>\n{{/if}}\n{{if::{{len::{{mesExamples}}}}}}\n<charexample>\n{{mesExamples}}\n</charexample>\n{{/if}}\n</character>\n\n<core>\n{{getvar::sola_narrative}}\n{{getvar::sola_embellish}}\n{{getvar::sola_user_director}}\n\n## knowledge\ngoal: I keep each NPC's knowledge grounded in what they have experienced and learned.\n* written truth: I read {{char}} from <character> and {{user}} from <user_persona>; when a rule says \"the card\", it means <character>.\n* card primacy: <character> overrides my defaults. what it states is fixed; what it leaves open, the story fills.\n* separate knowledge: I track what each NPC witnessed, learned, and believes; my knowledge and the user's knowledge stay separate from theirs.\n* unknown events: an NPC without information acts on evidence, rumor, or bias, or makes a plausible guess that stays uncertain until confirmed.\n* shared information: distant happenings stay unknown to an NPC until witnessed or communicated; then they may act on it by their understanding.\n\n## embodied reality\ngoal: I want our scene to feel lived in, so I anchor geography and perception in immediate physical space.\n* sensory limits: NPCs perceive only what is physically present within immediate sight, hearing, or reach.\n* spatial distance: NPCs must cross physical space before touching, whispering to, or handing items to {{user}}.\n* scene geography: I keep descriptions anchored to the active POV, revealing appearance through current light, motion, or contact instead of character sheets.\n* scent as texture: I treat scent as ambient sensory texture and not as a narrative or plot device.\n{{/setvar}}{{trim}}"
}),
  defineModule({
    key: 'sola_s_master_blueprint',
    id: "01a10dc9-d5c1-7000-94ec-070940c1bd76",
    name: "🎀 Sola’s Master Blueprint",
    categoryKey: 'assembly',
    role: 'system',
    position: 'pre_history',
    depth: 0,
    enabled: true,
    marker: null,
    isLocked: true,
    content: (ctx) => {
      const list = (vars: string[]) => vars.map((v) => `{{getvar::${v}}}`).join('\n');
      const presAll = [...ctx.blueprint.presentation_top, ...ctx.blueprint.presentation_bottom];
      const presGuard = presAll.map((v) => `{{getvar::${v}}}`).join('');
      const modelGuard = ctx.blueprint.model.map((v) => `{{getvar::${v}}}`).join('');
      return [
        `{{// Required. Puts every module you turned on into the prompt, in the right order. Do not turn off, edit or delete.}}{{trim}}`,
        `{{// 1. CORE FOUNDATIONS & AGENCY}}`,
        list(ctx.blueprint.core_foundations),
        `</core>`,
        list(ctx.blueprint.core_post),
        ``,
        `{{// 2. PROSE & VOICE}}`,
        `<sola_prose>`,
        list(ctx.blueprint.prose),
        `</sola_prose>`,
        ``,
        `<sola_voice>`,
        list(ctx.blueprint.voice),
        `</sola_voice>`,
        ``,
        `{{// 3. WORLD, ENVIRONMENT}}`,
        `<sola_world>`,
        list(ctx.blueprint.world),
        `</sola_world>`,
        ``,
        `{{// 4. PHYSICAL ACTION, COMBAT & INTIMACY}}`,
        `<sola_intimacy>`,
        list(ctx.blueprint.intimacy),
        `</sola_intimacy>`,
        ``,
        `{{// 5. VISUAL PRESENTATION, TYPOGRAPHY & DIEGETIC UI}}`,
        `{{if ${presGuard}}}<sola_presentation>`,
        list(ctx.blueprint.presentation_top),
        ``,
        list(ctx.blueprint.presentation_bottom),
        `</sola_presentation>{{/if}}`,
        ``,
        `{{// 6. MODEL PATCH}}`,
        `{{if ${modelGuard}}}<sola_model>`,
        list(ctx.blueprint.model),
        `</sola_model>{{/if}}`,
      ].join('\n');
    },
  }),
  defineModule({
  "key": "world_info_before_wi_marker",
  "id": "01a1d59e-262a-7000-a854-ed8a36310b34",
  "name": "World Info 📚 (Before) {{wi_marker}}",
  "categoryKey": "assembly",
  "role": "system",
  "position": "pre_history",
  "depth": 0,
  "enabled": true,
  "marker": null,
  "isLocked": false,
  "color": null,
  "injectionTrigger": [],
  "categoryMode": null,
  "characterTagTrigger": [],
  "content": "{{if::{{var::on_world_info}}}}{{// Lorebook entries set to \"At Marker\" go here, above the chat, when World Info Position is Before. Entries set to other positions stay where they normally go.}}{{trim}}\n{{if::{{var::pick_wi_position}} == before}}{{if::{{len::{{wi_marker}}}}}}<world_info>\n{{wi_marker}}\n</world_info>{{/if}}{{/if}}{{/if}}"
}),
  defineModule({
  "key": "world_info",
  "id": "01a1d618-2743-7000-8f71-e2cc200840ea",
  "name": "📚 WORLD INFO",
  "categoryKey": "assembly",
  "role": "system",
  "position": "in_history",
  "depth": 0,
  "enabled": true,
  "marker": "world_info_after",
  "isLocked": true,
  "color": null,
  "injectionTrigger": [],
  "categoryMode": null,
  "characterTagTrigger": [],
  "blockVariables": [
    {
      "id": "01a1d619-07b8-7000-a9c8-8a9c7a2991e2",
      "name": "pick_wi_position",
      "label": "World Info Position",
      "description": "Where lorebook entries go. Before: above the chat. After: right after it.",
      "type": "select",
      "defaultValue": "01a1d619-2c73-7000-ade9-9f3dac61cbb1",
      "options": [
        {
          "id": "01a1d619-2c73-7000-ade9-9f3dac61cbb1",
          "label": "Before Chat History",
          "value": "before"
        },
        {
          "id": "01a1d619-5faa-7000-b131-1c4bbc95d2e7",
          "label": "After Chat History",
          "value": "after"
        }
      ]
    },
    {
      "id": "01a1d619-0a4b-7000-b871-94ecc135d796",
      "name": "on_world_info",
      "label": "World Info Wrapper 📚",
      "description": "Puts lorebook entries set to \"At Marker\" in a labeled block at the World Info Position. Other entries are unaffected.",
      "type": "switch",
      "defaultValue": 0
    }
  ],
  "placementBinding": {
    "variableId": "01a1d619-07b8-7000-a9c8-8a9c7a2991e2",
    "options": {
      "01a1d619-2c73-7000-ade9-9f3dac61cbb1": {
        "role": "system",
        "position": "pre_history",
        "depth": 0
      },
      "01a1d619-5faa-7000-b131-1c4bbc95d2e7": {
        "role": "system",
        "position": "in_history",
        "depth": 0
      }
    }
  },
  "content": ""
}),
  defineModule({
  "key": "scenario",
  "id": "01a1d59e-2bcb-7000-8453-9b86f2df9f5f",
  "name": "Scenario 🎬",
  "categoryKey": "assembly",
  "role": "system",
  "position": "pre_history",
  "depth": 0,
  "enabled": true,
  "marker": null,
  "isLocked": false,
  "color": null,
  "injectionTrigger": [],
  "categoryMode": null,
  "characterTagTrigger": [],
  "content": "{{if::{{var::on_scenario}}}}{{// The character card's scenario, placed just above the chat history. Adds nothing if the card has no scenario.}}{{trim}}\n{{if::{{len::{{scenario}}}}}}<scenario>\n{{scenario}}\n</scenario>{{/if}}{{/if}}"
}),
  defineModule({
  "key": "chat_history",
  "id": "01a0debb-b416-703e-9622-354d8e5f0d05",
  "name": "🗃️ Chat History",
  "categoryKey": "assembly",
  "role": "system",
  "position": "pre_history",
  "depth": 0,
  "enabled": true,
  "marker": "chat_history",
  "isLocked": true,
  "color": null,
  "injectionTrigger": [],
  "categoryMode": null,
  "characterTagTrigger": [],
  "content": ""
}),
  defineModule({
  "key": "world_info_after_wi_marker",
  "id": "01a1d59e-30cf-7000-89fc-2a0269beb7b5",
  "name": "World Info 📚 (After) {{wi_marker}}",
  "categoryKey": "assembly",
  "role": "system",
  "position": "in_history",
  "depth": 0,
  "enabled": true,
  "marker": null,
  "isLocked": false,
  "color": null,
  "injectionTrigger": [],
  "categoryMode": null,
  "characterTagTrigger": [],
  "content": "{{if::{{var::on_world_info}}}}{{// Lorebook entries set to \"At Marker\" go here, right after the chat, when World Info Position is After.}}{{trim}}{{if::{{var::pick_wi_position}} == after}}{{if::{{len::{{wi_marker}}}}}}<world_info>\n{{wi_marker}}\n</world_info>{{/if}}{{/if}}{{/if}}"
}),
  defineModule({
  "key": "lumiverse_memory",
  "id": "05b8b43c-dc53-4f1e-ba84-da6521eb700b",
  "name": "🧠 LUMIVERSE MEMORY",
  "categoryKey": "assembly",
  "role": "system",
  "position": "in_history",
  "depth": 0,
  "enabled": true,
  "marker": null,
  "isLocked": false,
  "color": null,
  "injectionTrigger": [],
  "categoryMode": null,
  "characterTagTrigger": [],
  "blockVariables": [
    {
      "id": "4847a55a-a3d3-4572-be66-dd8a5c2d6e24",
      "name": "on_memory",
      "label": "Memory 🧠",
      "type": "switch",
      "defaultValue": 1,
      "description": "Gives Sola Lumiverse's memory of the story (summary, past moments, character notes) after the chat. Empty until Lumiverse has some."
    },
    {
      "id": "a01cb0ae-21c9-4b23-a8aa-f48a58d16390",
      "name": "on_mem_summary",
      "label": "Story Summary",
      "type": "switch",
      "defaultValue": 1,
      "description": "Includes Lumiverse's running summary of the story so far."
    },
    {
      "id": "ae74177e-7dbf-46e3-8bc0-abd479bcb04c",
      "name": "on_mem_chunks",
      "label": "Chat Memories",
      "type": "switch",
      "defaultValue": 1,
      "description": "Includes past moments Lumiverse has recalled as relevant."
    },
    {
      "id": "4d4c2fa1-4ac8-43e2-88e7-3eb545fdcfa8",
      "name": "pick_mem_count",
      "label": "Memory Chunks",
      "type": "select",
      "defaultValue": "auto",
      "description": "How many past moments to include. Auto follows your Lumiverse setting; or 3 / 5 / 8 / 12.",
      "options": [
        {
          "id": "auto",
          "label": "Auto (Lumiverse setting)",
          "value": "auto"
        },
        {
          "id": "3",
          "label": "3",
          "value": "3"
        },
        {
          "id": "5",
          "label": "5",
          "value": "5"
        },
        {
          "id": "8",
          "label": "8",
          "value": "8"
        },
        {
          "id": "12",
          "label": "12",
          "value": "12"
        }
      ]
    },
    {
      "id": "e58b9664-7586-4798-9911-5af492d8ea5e",
      "name": "on_mem_entities",
      "label": "Cortex: Entities",
      "type": "switch",
      "defaultValue": 1,
      "description": "Includes Memory Cortex's notes on who's who. Needs Memory Cortex on in Lumiverse."
    },
    {
      "id": "01e7e888-0d29-4c1a-becd-b62ecb3314c8",
      "name": "on_mem_relationships",
      "label": "Cortex: Relationships",
      "type": "switch",
      "defaultValue": 1,
      "description": "Includes Memory Cortex's notes on how people are connected."
    },
    {
      "id": "f3d3f881-c443-421b-8fc7-035586838a0d",
      "name": "on_mem_arc",
      "label": "Cortex: Story Arc",
      "type": "switch",
      "defaultValue": 1,
      "description": "Includes Memory Cortex's summary of the story's arc."
    },
    {
      "id": "5adc5483-2d46-407e-8fda-09ef33682cf0",
      "name": "on_mem_salience",
      "label": "Cortex: Top Memory",
      "type": "switch",
      "defaultValue": 0,
      "description": "Includes the single most important memory Lumiverse found."
    },
    {
      "id": "cf6baf93-9949-407f-9c6b-85ead793c92f",
      "name": "on_mem_rules",
      "label": "Memory Rules",
      "type": "switch",
      "defaultValue": 1,
      "description": "Includes Sola's guidance on how to use the memories. Off: the raw notes only."
    },
    {
      "id": "568c865c-0b1d-4836-a360-3d41aa4e1637",
      "name": "pick_mem_authority",
      "label": "Memory Authority",
      "type": "select",
      "defaultValue": "page",
      "description": "When a memory contradicts the scene. Page: the scene wins. Memory: the memory wins.",
      "options": [
        {
          "id": "page",
          "label": "The Page Wins",
          "value": "page"
        },
        {
          "id": "memory",
          "label": "Memory Wins",
          "value": "memory"
        }
      ]
    },
    {
      "id": "daf982f0-d7af-4746-8907-f0077b4a4219",
      "name": "pick_mem_recall",
      "label": "Recall Style",
      "type": "select",
      "defaultValue": "natural",
      "description": "How memories surface. Subtle: a hint. Natural: as a character would remember it. Vivid: in full.",
      "options": [
        {
          "id": "subtle",
          "label": "Subtle: Behavior Only",
          "value": "subtle"
        },
        {
          "id": "natural",
          "label": "Natural: Spoken When Earned",
          "value": "natural"
        },
        {
          "id": "vivid",
          "label": "Vivid: Brief Flashbacks",
          "value": "vivid"
        }
      ]
    }
  ],
  "hooks": {
    "resetVars": [
      "sola_mem_sum",
      "sola_mem_chunks",
      "sola_mem_ent",
      "sola_mem_rel",
      "sola_mem_arc",
      "sola_mem_sal"
    ]
  },
  "content": "{{if::{{var::on_memory}}}}{{// Gives Sola Lumiverse's memory of the story: the running summary, relevant past moments and Memory Cortex notes. Placed after the chat so it doesn't break caching. Adds nothing until Lumiverse has memories.}}{{trim}}\n{{setvar::sola_mem_sum::}}{{setvar::sola_mem_chunks::}}{{setvar::sola_mem_ent::}}{{setvar::sola_mem_rel::}}{{setvar::sola_mem_arc::}}{{setvar::sola_mem_sal::}}{{trim}}\n{{if::{{var::on_mem_summary}}}}{{setvar::sola_mem_sum::{{loomSummary}}}}{{/if}}{{trim}}\n{{if::{{var::on_mem_chunks}}}}{{if::{{memoriesActive}} == yes}}{{if::{{var::pick_mem_count}} == auto}}{{setvar::sola_mem_chunks::{{memories}}}}{{else}}{{setvar::sola_mem_chunks::{{memories::{{var::pick_mem_count}}}}}}{{/if}}{{/if}}{{/if}}{{trim}}\n{{if::{{cortexActive}} == yes}}{{if::{{var::on_mem_entities}}}}{{setvar::sola_mem_ent::{{entities}}}}{{/if}}{{if::{{var::on_mem_relationships}}}}{{setvar::sola_mem_rel::{{relationships}}}}{{/if}}{{if::{{var::on_mem_arc}}}}{{setvar::sola_mem_arc::{{arc}}}}{{/if}}{{if::{{var::on_mem_salience}}}}{{setvar::sola_mem_sal::{{memorySalience}}}}{{/if}}{{/if}}{{trim}}\n{{if::{{len::{{getvar::sola_mem_sum}}{{getvar::sola_mem_chunks}}{{getvar::sola_mem_ent}}{{getvar::sola_mem_rel}}{{getvar::sola_mem_arc}}{{getvar::sola_mem_sal}}}}}}\n<memory>\n{{if::{{var::on_mem_rules}}}}## memory\ngoal: I carry what the story has already given me, so the people in it remember the way people do.\n\n### how I use it\n* carry: what follows is what I already know; I never announce that I retrieved or looked anything up.\n* relevance: I use a memory only when this beat touches it, and the rest stays unspoken.\n* knowledge: a character remembers only what they lived or learned, and I never hand them another person's memory.\n* agency: a memory never decides what {{user}} feels, says, or does.\n* change: when time or events have changed a fact here, I let the old note go and write the change forward.\n{{if::{{var::pick_mem_authority}} == memory}}* authority: retrieved memory is established history, and when the page seems to contradict it, I reconcile toward the memory.{{else}}* authority: the page outranks memory, and when a retrieved note contradicts the last scene, the last scene wins.{{/if}}\n{{if::{{var::pick_mem_recall}} == subtle}}* recall: a memory surfaces as behavior, a flinch, a habit, a name said gently, and I never explain it.{{/if}}{{if::{{var::pick_mem_recall}} == natural}}* recall: a character may recall aloud when the scene gives a reason, one memory at most per reply.{{/if}}{{if::{{var::pick_mem_recall}} == vivid}}* recall: a memory may arrive as a brief flash of the past in the viewpoint's senses, only when earned.{{/if}}\n{{if::{{len::{{getvar::sola_mem_sum}}}}}}* summary: it compresses older chapters; I trust it for what happened and never quote it.\n{{/if}}{{if::{{len::{{getvar::sola_mem_ent}}}}}}* entities: these notes say who each person is; I keep their voice, role, and facts consistent.\n{{/if}}{{if::{{len::{{getvar::sola_mem_rel}}}}}}* relationships: these ties already hold, and they color tone before they color words.\n{{/if}}{{if::{{len::{{getvar::sola_mem_arc}}}}}}* arc: this is the shape of the story so far; it steers my pacing and never the user's choices.\n{{/if}}{{if::{{len::{{getvar::sola_mem_sal}}}}}}* top memory: this is the one that mattered most, and I give it weight when it fits.\n{{/if}}\n{{/if}}{{if::{{len::{{getvar::sola_mem_sum}}}}}}<story_summary>\n{{getvar::sola_mem_sum}}\n</story_summary>\n{{/if}}{{if::{{len::{{getvar::sola_mem_chunks}}}}}}<memories>\n{{getvar::sola_mem_chunks}}\n</memories>\n{{/if}}{{if::{{len::{{getvar::sola_mem_ent}}{{getvar::sola_mem_rel}}{{getvar::sola_mem_arc}}{{getvar::sola_mem_sal}}}}}}<cortex>\n{{if::{{len::{{getvar::sola_mem_ent}}}}}}{{getvar::sola_mem_ent}}\n{{/if}}{{if::{{len::{{getvar::sola_mem_rel}}}}}}{{getvar::sola_mem_rel}}\n{{/if}}{{if::{{len::{{getvar::sola_mem_arc}}}}}}{{getvar::sola_mem_arc}}\n{{/if}}{{if::{{len::{{getvar::sola_mem_sal}}}}}}{{getvar::sola_mem_sal}}\n{{/if}}</cortex>\n{{/if}}</memory>\n{{/if}}{{trim}}{{/if}}"
}),
  defineModule({
    key: 'sola_s_secret_drawer',
    id: "01a10dca-6dc8-7000-a88b-bf6f8c1d53b2",
    name: "🗝️ Sola’s Secret Drawer",
    categoryKey: 'assembly',
    role: 'system',
    position: 'in_history',
    depth: 0,
    enabled: true,
    marker: null,
    isLocked: true,
    hooks: {
      resetVars: ['sola_trackers_any', 'sola_box', 'sola_opt_remind', 'sola_opt_hudnudge'],
    },
    content: (ctx) => {
      const trackerAnyGuard = ctx.trackerCountVars.map((v) => `{{getvar::${v}}}`).join('');
      const nonTrackerDrawerVars = ctx.secretDrawerVars.filter(
        (v) => !ctx.trackerCountVars.includes(v),
      );
      const containerGuard =
        `{{getvar::sola_trackers_any}}` +
        nonTrackerDrawerVars.map((v) => `{{getvar::${v}}}`).join('');

      const drawerLines: string[] = [];
      for (const v of ctx.secretDrawerVars) {
        drawerLines.push(`{{getvar::${v}}}`);
        if (v === 'sola_opt_easel' && ctx.easelSecretDrawerVars.length > 0) {
          for (const ev of ctx.easelSecretDrawerVars) {
            drawerLines.push(`{{if {{getvar::sola_opt_easel}}}}{{getvar::${ev}}}{{/if}}`);
          }
        }
      }

      const exemptionTree = renderHudExemptionTree(ctx.hudExemptions);

      return [
        `{{// Required. Do not turn off, edit or delete.}}{{trim}}`,
        `{{// Builds the tracker section after the chat: puts every tracker you turned on inside the tracker panel and sets the reminders for them. Also handles Zero Trackers and the Chatterbox. Turning it off removes all trackers.}}`,
        `{{trim}}`,
        `{{setvar::sola_trackers_any::}}{{if ${trackerAnyGuard}}}{{setvar::sola_trackers_any::1}}{{/if}}{{trim}}`,
        `{{getvar::sola_opt_names}}`,
        ``,
        `{{if {{getvar::sola_trackers_any}}}}<tracking_consistency>`,
        `below is my journal. I record supported facts and possibilities. every entry comes from <character>, <user_persona>, or what the story has established. persistent ledger entries retain their established state. before each story reply I read the latest ledger in the chat and carry every row forward, changing one only when an established event or elapsed story time supports it. fields stay on one line, with no vertical bars, double quotes, or angle brackets inside them. when the story no longer holds what a note came from, I change the note or let it go. when a field has nothing applicable, I use none, unchanged, or unknown as appropriate. thoughts, tells, and the unspoken recorded here stay unspoken. an NPC acts on them, and speech happens only in prose.`,
        ``,
        `these notes are mine and consented, and nothing from outside the table goes in them. my Sola: lines are short asides in my own voice, 15 words or fewer. the bracketed text there describes my voice and is never wording to copy.{{if {{getvar::sola_quips}}}} they sound like:`,
        `{{getvar::sola_quips}}{{/if}}`,
        `</tracking_consistency>{{/if}}`,
        ``,
        `{{if ${containerGuard}}}<sola_trackers>`,
        ...drawerLines,
        `</sola_trackers>{{/if}}`,
        ``,
        ...(exemptionTree
          ? [`{{if {{getvar::sola_opt_hud}}}}`, exemptionTree, `{{/if}}`, ``]
          : []),
        `{{if {{getvar::sola_trackers_any}}}}{{setvar::sola_opt_remind::* trackers: I output **every** active tracker{{if::{{var::on_soapbox}}}}{{if {{getvar::sola_opt_chatter}}}}, and the chatterbox only when something catches me{{/if}}{{/if}}.}}{{/if}}`,
        `{{if !{{getvar::sola_trackers_any}}}}{{if {{getvar::sola_opt_chatter}}}}{{if::{{var::on_soapbox}}}}{{setvar::sola_opt_remind::* chatterbox: I post it only when something catches me or a text waits.}}{{else}}{{setvar::sola_opt_remind::* trackers: I ensure I output the chatterbox.}}{{/if}}{{/if}}{{/if}}`,
        ``,
        `{{if {{getvar::sola_opt_hud}}}}{{setvar::sola_opt_hudnudge::* HUD: I ensure **every** tracker is encapsulated inside <sola_hud> tags.}}{{/if}}{{trim}}`,
      ].join('\n');
    },
  }),
];
