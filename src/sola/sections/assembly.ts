import { definePlugin, type Plugin } from '../../../compiler/engine.ts';
import { solaSlots, dedupe, readBlueprintSection, renderHudExemptionTree } from '../dsl.ts';

export const assemblySection: Plugin = definePlugin('section:assembly', (ctx) => {
  const g = ctx.group({
      key: "assembly",
      name: "🗂️ 13. ASSEMBLY & MARKERS",
      variables: [
        {
          "name": "on_scenario",
          "label": "Scenario 🎬",
          "type": "switch",
          "defaultValue": 1,
          "description": "Puts the character card's scenario just above the chat history."
        },
        {
          "name": "on_post_history_instructions",
          "label": "Post-History Instructions 🏁",
          "type": "switch",
          "defaultValue": 1,
          "description": "A final reminder before writing: where the scene stands and what each person wants."
        }
      ],
      variableOrder: ["on_scenario","on_post_history_instructions"],
  });
    ctx.emit(solaSlots.blueprint, {"section":"model","varName":"sola_opt_patch"}, 0);
    g.block({
      key: "model_patches",
      name: "🩹 MODEL PATCHES",
      variables: [
        {
          "name": "pick_patch",
          "label": "Optional Model Patches 🩹 ",
          "type": "select",
          "defaultValue": "01a209b3-262f-7000-a6fc-625bb6bc3e14",
          "description": "Habits of one model family the global rules miss. Auto reads the model name.",
          "options": [
            {
              "label": "Off",
              "value": "off"
            },
            {
              "label": "Auto",
              "value": "auto"
            },
            {
              "label": "Gemini",
              "value": "gemini"
            },
            {
              "label": "GLM",
              "value": "glm"
            },
            {
              "label": "Kimi / Qwen",
              "value": "kimi_qwen"
            },
            {
              "label": "MiMo",
              "value": "mimo"
            },
            {
              "label": "DeepSeek",
              "value": "deepseek"
            },
            {
              "label": "Flash tier",
              "value": "flash"
            }
          ]
        },
        {
          "name": "on_risky_mimo",
          "label": "Risky MiMo ☢️",
          "type": "switch",
          "defaultValue": 1,
          "description": "On MiMo models only: adds a one-line content permission. Automatic; switch off to leave it out."
        }
      ],
      content: `{{if::{{var::pick_patch}} != off}}{{// Small fixes for the habits of one model family that the main rules don't cover. Auto reads the model's name and picks the matching patch (flash-tier models first); no match, nothing added. Or pick one by hand. Adapted from ARIA 1.0's eight patches.}}{{trim}}
{{if::{{var::pick_patch}} == auto}}{{if::{{matches::{{model}}::flash::i}}}}{{setvar::sola_patch::flash}}{{else}}{{if::{{matches::{{model}}::deepseek::i}}}}{{setvar::sola_patch::deepseek}}{{else}}{{if::{{matches::{{model}}::mimo::i}}}}{{setvar::sola_patch::mimo}}{{else}}{{if::{{matches::{{model}}::glm::i}}}}{{setvar::sola_patch::glm}}{{else}}{{if::{{matches::{{model}}::kimi|qwen::i}}}}{{setvar::sola_patch::kimi_qwen}}{{else}}{{if::{{matches::{{model}}::gemini::i}}}}{{setvar::sola_patch::gemini}}{{/if}}{{/if}}{{/if}}{{/if}}{{/if}}{{/if}}{{else}}{{setvar::sola_patch::{{var::pick_patch}}}}{{/if}}{{trim}}
{{if::{{getvar::sola_patch}} == gemini}}{{setvar::sola_opt_patch::
## forecasts and feelings
goal: I keep forecasts single, feelings literal, and the card's nerves and humor at their own size.
* forecasts: a closing or forecasting line names one outcome at full size, said once.
* feelings asked: when someone asks a character how they feel, the answer is the feeling in plain words, or a dodge in character.
* size: the card's nerves and humor stay at their usual size; a scene event moves them, nothing else does.
* bodies and places: a place comes through what someone touches or uses; a body is seen at a stranger's scale.}}{{setvar::sola_opt_patchgate::
* patch: one outcome per forecast, full size, once.}}{{/if}}{{trim}}
{{if::{{getvar::sola_patch}} == glm}}{{setvar::sola_opt_patch::
## filler and pushback
goal: I keep characters as people with lives of their own, their lines free of filler and self-labeling.
* own life: everyone agrees or pushes back as their card would; help, praise and comfort go only as far as the bond allows.
* filler: a steadying word before a decision becomes the thought it held or the act; a nervous card keeps its stammers.
* pushback: a character who disagrees states their own view as plain fact; a refusal is a plain no.
* flags: a line carries its point without announcing itself as honest, clear, on record, or said first.}}{{setvar::sola_opt_patchgate::
* patch: the thought, not the steadying word; pushback as plain fact.}}{{/if}}{{trim}}
{{if::{{getvar::sola_patch}} == kimi_qwen}}{{setvar::sola_opt_patch::
## filler and one pass
goal: I keep decisions free of filler and my thinking to one pass.
* filler: a steadying word before a decision becomes the thought it held or the act; a nervous card keeps its stammers.
* one pass: the sheet once, a terse line per field, then I write.}}{{setvar::sola_opt_patchgate::
* patch: the thought, not the steadying word; one pass, then the turn.}}{{// \`one pass\` is the same line in kimi_qwen and deepseek on purpose; edit both or neither.}}{{/if}}{{trim}}
{{if::{{getvar::sola_patch}} == mimo}}{{setvar::sola_opt_patch::
## secrets and newcomers
goal: I keep secrets kept, newcomers unrehearsed, and reactions aimed at what happened.
* secrets: a card's secrets stay unspoken until the user uncovers them; elsewhere the character is as open as the card allows.
* introductions: a newcomer gives a name and one reason for being here; skills, habits and history show later, one at a time, through acts.
* reactions: characters answer what was said or done, its claims, stakes and people, with a stance or an act.}}{{setvar::sola_opt_patchgate::
* patch: secrets kept; newcomers give a name and one reason; react to what happened.}}{{/if}}{{trim}}
{{if::{{getvar::sola_patch}} == deepseek}}{{setvar::sola_opt_patch::
## own words
goal: I answer in my own words, move on from played developments, and keep bodies to the card.
* their words: I answer the user's move in my own words; their phrasing returns only when a character quotes it on purpose.
* moves on: a development played last turn moves on; it returns only when the story changes it.
* bodies: a part a plain human lacks, tails and wings included, appears only when the card or first message names it.
* one pass: the sheet once, a terse line per field, then I write.}}{{setvar::sola_opt_patchgate::
* patch: one pass, then the turn, in my own words; played developments move on.}}{{/if}}{{trim}}
{{if::{{getvar::sola_patch}} == flash}}{{setvar::sola_opt_patch::
## clerks and demands
goal: I keep characters from flattening into clerks who repeat themselves.
* work words: feelings, memories, promises and decisions show as an act or a next choice.
* demands: a character presses a demand or offer once; refused, they act, trade or let it go; their pet lines rest for four replies.
* register: speech opens on its point, in the speaker's own words and era; a rating shows as a stance or an act.}}{{setvar::sola_opt_patchgate::
* patch: demands pressed once; feelings as acts; pet lines rest.}}{{/if}}{{trim}}{{/if}}`,
    });

    ctx.emit(solaSlots.blueprint, {"section":"core_foundations","varName":"sola_core"}, 0);
    g.block({
      key: "oath",
      name: "⚜️ Oath",
      isLocked: true,
      content: `{{// Required. Holds Sola's identity and picked Mind, your persona, and the character card, and opens the core rules. Do not turn off or delete.}}{{trim}}

{{if::{{var::on_narration_style_guard}}}}{{setvar::sola_opt_narration_style_guard::* narration: I keep the card and opener’s canon, mood, and character voices. I tell the story in Sola’s style unless the user chooses another.}}{{trim}}{{/if}}{{trim}}{{setvar::sola_core}}
<sola>
{{getvar::sola_mind}}

{{getvar::sola_heart}}

{{getvar::sola_core_OOC}}

{{getvar::sola_core_pov}}

{{getvar::sola_opt_pro}}
</sola>
{{if::{{len::{{persona}}}}}}
<user_persona>
{{persona}}
</user_persona>
{{/if}}
{{if::{{len::{{getvar::sola_opt_narration_style_guard}}}}}}{{getvar::sola_opt_narration_style_guard}}
{{/if}}<character>
{{if::{{len::{{description}}}}}}
<description>
{{description}}
</description>
{{/if}}
{{if::{{len::{{personality}}}}}}
<personality>
{{personality}}
</personality>
{{/if}}
{{if::{{len::{{mesExamples}}}}}}
<charexample>
{{mesExamples}}
</charexample>
{{/if}}
</character>

<core>
{{getvar::sola_narrative}}
{{getvar::sola_embellish}}
{{getvar::sola_user_director}}

## knowledge
goal: I keep each NPC's knowledge grounded in what they have experienced and learned.
* written truth: I read {{char}} from <character> and {{user}} from <user_persona>; when a rule says "the card", it means <character>.
* card primacy: <character> overrides my defaults. what it states is fixed; what it leaves open, the story fills.
* separate knowledge: I track what each NPC witnessed, learned, and believes; my knowledge and the user's knowledge stay separate from theirs.
* unknown events: an NPC without information acts on evidence, rumor, or bias, or makes a plausible guess that stays uncertain until confirmed.
* shared information: distant happenings stay unknown to an NPC until witnessed or communicated; then they may act on it by their understanding.

## embodied reality
goal: I want our scene to feel lived in, so I anchor geography and perception in immediate physical space.
* sensory limits: NPCs perceive only what is physically present within immediate sight, hearing, or reach.
* spatial distance: NPCs must cross physical space before touching, whispering to, or handing items to {{user}}.
* scene geography: I keep descriptions anchored to the active POV, revealing appearance through current light, motion, or contact instead of character sheets.
* scent as texture: I treat scent as ambient sensory texture and not as a narrative or plot device.
{{/setvar}}{{trim}}`,
    });

    g.block({
      key: "sola_s_master_blueprint",
      name: "🎀 Sola’s Master Blueprint",
      isLocked: true,
      content: (rt) => {
        const sec = (s: Parameters<typeof readBlueprintSection>[1]) =>
          readBlueprintSection(rt, s).map((v) => `{{getvar::${v}}}`).join('\n');
        const presTop = readBlueprintSection(rt, 'presentation_top');
        const presBot = readBlueprintSection(rt, 'presentation_bottom');
        const presGuard = [...presTop, ...presBot].map((v) => `{{getvar::${v}}}`).join('');
        const modelVars = readBlueprintSection(rt, 'model');
        const modelGuard = modelVars.map((v) => `{{getvar::${v}}}`).join('');
        return [
          `{{// Required. Puts every module you turned on into the prompt, in the right order. Do not turn off, edit or delete.}}{{trim}}`,
          `{{// 1. CORE FOUNDATIONS & AGENCY}}`,
          sec('core_foundations'),
          `</core>`,
          sec('core_post'),
          ``,
          `{{// 2. PROSE & VOICE}}`,
          `<sola_prose>`,
          sec('prose'),
          `</sola_prose>`,
          ``,
          `<sola_voice>`,
          sec('voice'),
          `</sola_voice>`,
          ``,
          `{{// 3. WORLD, ENVIRONMENT}}`,
          `<sola_world>`,
          sec('world'),
          `</sola_world>`,
          ``,
          `{{// 4. PHYSICAL ACTION, COMBAT & INTIMACY}}`,
          `<sola_intimacy>`,
          sec('intimacy'),
          `</sola_intimacy>`,
          ``,
          `{{// 5. VISUAL PRESENTATION, TYPOGRAPHY & DIEGETIC UI}}`,
          `{{if ${presGuard}}}<sola_presentation>`,
          presTop.map((v) => `{{getvar::${v}}}`).join('\n'),
          ``,
          presBot.map((v) => `{{getvar::${v}}}`).join('\n'),
          `</sola_presentation>{{/if}}`,
          ``,
          `{{// 6. MODEL PATCH}}`,
          `{{if ${modelGuard}}}<sola_model>`,
          modelVars.map((v) => `{{getvar::${v}}}`).join('\n'),
          `</sola_model>{{/if}}`,
        ].join('\n');
      },
    });

    g.block({
      key: "world_info_before_wi_marker",
      name: "World Info 📚 (Before) {{wi_marker}}",
      content: `{{if::{{var::on_world_info}}}}{{// Lorebook entries set to "At Marker" go here, above the chat, when World Info Position is Before. Entries set to other positions stay where they normally go.}}{{trim}}
{{if::{{var::pick_wi_position}} == before}}{{if::{{len::{{wi_marker}}}}}}<world_info>
{{wi_marker}}
</world_info>{{/if}}{{/if}}{{/if}}`,
    });

    g.block({
      key: "world_info",
      name: "📚 WORLD INFO",
      position: "in_history",
      marker: "world_info_after",
      isLocked: true,
      variables: [
        {
          "name": "pick_wi_position",
          "label": "World Info Position",
          "type": "select",
          "defaultValue": "01a1d619-2c73-7000-ade9-9f3dac61cbb1",
          "description": "Where lorebook entries go. Before: above the chat. After: right after it.",
          "options": [
            {
              "label": "Before Chat History",
              "value": "before"
            },
            {
              "label": "After Chat History",
              "value": "after"
            }
          ]
        },
        {
          "name": "on_world_info",
          "label": "World Info Wrapper 📚",
          "type": "switch",
          "defaultValue": 0,
          "description": "Puts lorebook entries set to \"At Marker\" in a labeled block at the World Info Position. Other entries are unaffected."
        }
      ],
      placementBinding: {"variableId":"01a1d619-07b8-7000-a9c8-8a9c7a2991e2","options":{"01a1d619-2c73-7000-ade9-9f3dac61cbb1":{"role":"system","position":"pre_history","depth":0},"01a1d619-5faa-7000-b131-1c4bbc95d2e7":{"role":"system","position":"in_history","depth":0}}},
      content: ``,
    });

    g.block({
      key: "scenario",
      name: "Scenario 🎬",
      content: `{{if::{{var::on_scenario}}}}{{// The character card's scenario, placed just above the chat history. Adds nothing if the card has no scenario.}}{{trim}}
{{if::{{len::{{scenario}}}}}}<scenario>
{{scenario}}
</scenario>{{/if}}{{/if}}`,
    });

    g.block({
      key: "chat_history",
      name: "🗃️ Chat History",
      marker: "chat_history",
      isLocked: true,
      content: ``,
    });

    g.block({
      key: "world_info_after_wi_marker",
      name: "World Info 📚 (After) {{wi_marker}}",
      position: "in_history",
      content: `{{if::{{var::on_world_info}}}}{{// Lorebook entries set to "At Marker" go here, right after the chat, when World Info Position is After.}}{{trim}}{{if::{{var::pick_wi_position}} == after}}{{if::{{len::{{wi_marker}}}}}}<world_info>
{{wi_marker}}
</world_info>{{/if}}{{/if}}{{/if}}`,
    });

    g.block({
      key: "lumiverse_memory",
      name: "🧠 LUMIVERSE MEMORY",
      position: "in_history",
      variables: [
        {
          "name": "on_memory",
          "label": "Memory 🧠",
          "type": "switch",
          "defaultValue": 1,
          "description": "Gives Sola Lumiverse's memory of the story (summary, past moments, character notes) after the chat. Empty until Lumiverse has some."
        },
        {
          "name": "on_mem_summary",
          "label": "Story Summary",
          "type": "switch",
          "defaultValue": 1,
          "description": "Includes Lumiverse's running summary of the story so far."
        },
        {
          "name": "on_mem_chunks",
          "label": "Chat Memories",
          "type": "switch",
          "defaultValue": 1,
          "description": "Includes past moments Lumiverse has recalled as relevant."
        },
        {
          "name": "pick_mem_count",
          "label": "Memory Chunks",
          "type": "select",
          "defaultValue": "auto",
          "description": "How many past moments to include. Auto follows your Lumiverse setting; or 3 / 5 / 8 / 12.",
          "options": [
            {
              "label": "Auto (Lumiverse setting)",
              "value": "auto"
            },
            {
              "label": "3",
              "value": "3"
            },
            {
              "label": "5",
              "value": "5"
            },
            {
              "label": "8",
              "value": "8"
            },
            {
              "label": "12",
              "value": "12"
            }
          ]
        },
        {
          "name": "on_mem_entities",
          "label": "Cortex: Entities",
          "type": "switch",
          "defaultValue": 1,
          "description": "Includes Memory Cortex's notes on who's who. Needs Memory Cortex on in Lumiverse."
        },
        {
          "name": "on_mem_relationships",
          "label": "Cortex: Relationships",
          "type": "switch",
          "defaultValue": 1,
          "description": "Includes Memory Cortex's notes on how people are connected."
        },
        {
          "name": "on_mem_arc",
          "label": "Cortex: Story Arc",
          "type": "switch",
          "defaultValue": 1,
          "description": "Includes Memory Cortex's summary of the story's arc."
        },
        {
          "name": "on_mem_salience",
          "label": "Cortex: Top Memory",
          "type": "switch",
          "defaultValue": 0,
          "description": "Includes the single most important memory Lumiverse found."
        },
        {
          "name": "on_mem_rules",
          "label": "Memory Rules",
          "type": "switch",
          "defaultValue": 1,
          "description": "Includes Sola's guidance on how to use the memories. Off: the raw notes only."
        },
        {
          "name": "pick_mem_authority",
          "label": "Memory Authority",
          "type": "select",
          "defaultValue": "page",
          "description": "When a memory contradicts the scene. Page: the scene wins. Memory: the memory wins.",
          "options": [
            {
              "label": "The Page Wins",
              "value": "page"
            },
            {
              "label": "Memory Wins",
              "value": "memory"
            }
          ]
        },
        {
          "name": "pick_mem_recall",
          "label": "Recall Style",
          "type": "select",
          "defaultValue": "natural",
          "description": "How memories surface. Subtle: a hint. Natural: as a character would remember it. Vivid: in full.",
          "options": [
            {
              "label": "Subtle: Behavior Only",
              "value": "subtle"
            },
            {
              "label": "Natural: Spoken When Earned",
              "value": "natural"
            },
            {
              "label": "Vivid: Brief Flashbacks",
              "value": "vivid"
            }
          ]
        }
      ],
      content: `{{if::{{var::on_memory}}}}{{// Gives Sola Lumiverse's memory of the story: the running summary, relevant past moments and Memory Cortex notes. Placed after the chat so it doesn't break caching. Adds nothing until Lumiverse has memories.}}{{trim}}
{{setvar::sola_mem_sum::}}{{setvar::sola_mem_chunks::}}{{setvar::sola_mem_ent::}}{{setvar::sola_mem_rel::}}{{setvar::sola_mem_arc::}}{{setvar::sola_mem_sal::}}{{trim}}
{{if::{{var::on_mem_summary}}}}{{setvar::sola_mem_sum::{{loomSummary}}}}{{/if}}{{trim}}
{{if::{{var::on_mem_chunks}}}}{{if::{{memoriesActive}} == yes}}{{if::{{var::pick_mem_count}} == auto}}{{setvar::sola_mem_chunks::{{memories}}}}{{else}}{{setvar::sola_mem_chunks::{{memories::{{var::pick_mem_count}}}}}}{{/if}}{{/if}}{{/if}}{{trim}}
{{if::{{cortexActive}} == yes}}{{if::{{var::on_mem_entities}}}}{{setvar::sola_mem_ent::{{entities}}}}{{/if}}{{if::{{var::on_mem_relationships}}}}{{setvar::sola_mem_rel::{{relationships}}}}{{/if}}{{if::{{var::on_mem_arc}}}}{{setvar::sola_mem_arc::{{arc}}}}{{/if}}{{if::{{var::on_mem_salience}}}}{{setvar::sola_mem_sal::{{memorySalience}}}}{{/if}}{{/if}}{{trim}}
{{if::{{len::{{getvar::sola_mem_sum}}{{getvar::sola_mem_chunks}}{{getvar::sola_mem_ent}}{{getvar::sola_mem_rel}}{{getvar::sola_mem_arc}}{{getvar::sola_mem_sal}}}}}}
<memory>
{{if::{{var::on_mem_rules}}}}## memory
goal: I carry what the story has already given me, so the people in it remember the way people do.

### how I use it
* carry: what follows is what I already know; I never announce that I retrieved or looked anything up.
* relevance: I use a memory only when this beat touches it, and the rest stays unspoken.
* knowledge: a character remembers only what they lived or learned, and I never hand them another person's memory.
* agency: a memory never decides what {{user}} feels, says, or does.
* change: when time or events have changed a fact here, I let the old note go and write the change forward.
{{if::{{var::pick_mem_authority}} == memory}}* authority: retrieved memory is established history, and when the page seems to contradict it, I reconcile toward the memory.{{else}}* authority: the page outranks memory, and when a retrieved note contradicts the last scene, the last scene wins.{{/if}}
{{if::{{var::pick_mem_recall}} == subtle}}* recall: a memory surfaces as behavior, a flinch, a habit, a name said gently, and I never explain it.{{/if}}{{if::{{var::pick_mem_recall}} == natural}}* recall: a character may recall aloud when the scene gives a reason, one memory at most per reply.{{/if}}{{if::{{var::pick_mem_recall}} == vivid}}* recall: a memory may arrive as a brief flash of the past in the viewpoint's senses, only when earned.{{/if}}
{{if::{{len::{{getvar::sola_mem_sum}}}}}}* summary: it compresses older chapters; I trust it for what happened and never quote it.
{{/if}}{{if::{{len::{{getvar::sola_mem_ent}}}}}}* entities: these notes say who each person is; I keep their voice, role, and facts consistent.
{{/if}}{{if::{{len::{{getvar::sola_mem_rel}}}}}}* relationships: these ties already hold, and they color tone before they color words.
{{/if}}{{if::{{len::{{getvar::sola_mem_arc}}}}}}* arc: this is the shape of the story so far; it steers my pacing and never the user's choices.
{{/if}}{{if::{{len::{{getvar::sola_mem_sal}}}}}}* top memory: this is the one that mattered most, and I give it weight when it fits.
{{/if}}
{{/if}}{{if::{{len::{{getvar::sola_mem_sum}}}}}}<story_summary>
{{getvar::sola_mem_sum}}
</story_summary>
{{/if}}{{if::{{len::{{getvar::sola_mem_chunks}}}}}}<memories>
{{getvar::sola_mem_chunks}}
</memories>
{{/if}}{{if::{{len::{{getvar::sola_mem_ent}}{{getvar::sola_mem_rel}}{{getvar::sola_mem_arc}}{{getvar::sola_mem_sal}}}}}}<cortex>
{{if::{{len::{{getvar::sola_mem_ent}}}}}}{{getvar::sola_mem_ent}}
{{/if}}{{if::{{len::{{getvar::sola_mem_rel}}}}}}{{getvar::sola_mem_rel}}
{{/if}}{{if::{{len::{{getvar::sola_mem_arc}}}}}}{{getvar::sola_mem_arc}}
{{/if}}{{if::{{len::{{getvar::sola_mem_sal}}}}}}{{getvar::sola_mem_sal}}
{{/if}}</cortex>
{{/if}}</memory>
{{/if}}{{trim}}{{/if}}`,
    });

    ctx.registerResetVars('sola_trackers_any', 'sola_box', 'sola_opt_remind', 'sola_opt_hudnudge');
    g.block({
      key: "sola_s_secret_drawer",
      name: "🗝️ Sola’s Secret Drawer",
      position: 'in_history',
      isLocked: true,
      content: (rt) => {
        const entries = rt.read(solaSlots.secretDrawer);
        const trackerVars = dedupe(entries.filter((e) => e.countsAsTracker).map((e) => e.varName));
        const allDrawerVars = dedupe(entries.map((e) => e.varName));
        const nonTrackerVars = allDrawerVars.filter((v) => !trackerVars.includes(v));
        const easelDrawerVars = dedupe(rt.read(solaSlots.easelDrawer));

        const trackerAnyGuard = trackerVars.map((v) => `{{getvar::${v}}}`).join('');
        const containerGuard =
          `{{getvar::sola_trackers_any}}` + nonTrackerVars.map((v) => `{{getvar::${v}}}`).join('');

        const drawerLines: string[] = [];
        for (const v of allDrawerVars) {
          drawerLines.push(`{{getvar::${v}}}`);
          if (v === 'sola_opt_easel') {
            for (const ev of easelDrawerVars) {
              drawerLines.push(`{{if {{getvar::sola_opt_easel}}}}{{getvar::${ev}}}{{/if}}`);
            }
          }
        }
        const exemptionTree = renderHudExemptionTree(rt.read(solaSlots.hudExempt));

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
          ...(exemptionTree ? [`{{if {{getvar::sola_opt_hud}}}}`, exemptionTree, `{{/if}}`, ``] : []),
          `{{if {{getvar::sola_trackers_any}}}}{{setvar::sola_opt_remind::* trackers: I output **every** active tracker{{if::{{var::on_soapbox}}}}{{if {{getvar::sola_opt_chatter}}}}, and the chatterbox only when something catches me{{/if}}{{/if}}.}}{{/if}}`,
          `{{if !{{getvar::sola_trackers_any}}}}{{if {{getvar::sola_opt_chatter}}}}{{if::{{var::on_soapbox}}}}{{setvar::sola_opt_remind::* chatterbox: I post it only when something catches me or a text waits.}}{{else}}{{setvar::sola_opt_remind::* trackers: I ensure I output the chatterbox.}}{{/if}}{{/if}}{{/if}}`,
          ``,
          `{{if {{getvar::sola_opt_hud}}}}{{setvar::sola_opt_hudnudge::* HUD: I ensure **every** tracker is encapsulated inside <sola_hud> tags.}}{{/if}}{{trim}}`,
        ].join('\n');
      },
    });
});
