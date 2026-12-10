import { definePlugin, type Plugin } from '../../../compiler/engine.ts';
import { solaSlots } from '../dsl.ts';

export const povSection: Plugin = definePlugin('section:pov', (ctx) => {
  const g = ctx.group({
      key: "pov",
      name: "👁️ 01. POINT OF VIEW (POV)",
      variables: [
        {
          "name": "pick_pov",
          "label": "Narrative POV 👁️",
          "type": "select",
          "defaultValue": "third_person_present_tense",
          "description": "Who tells the story and in what tense: first, second or third person; past or present.",
          "options": [
            {
              "label": "First-Person Present Tense",
              "value": "first_person_present_tense"
            },
            {
              "label": "First-Person Past Tense",
              "value": "first_person_past_tense"
            },
            {
              "label": "Second-Person Present Tense",
              "value": "second_person_present_tense"
            },
            {
              "label": "Freaky Hybrid (3rd World + 2nd Touch)",
              "value": "freaky_hybrid_3rd_world_2nd_touc"
            },
            {
              "label": "Third-Person Past Tense",
              "value": "third_person_past_tense"
            },
            {
              "label": "Third-Person Present Tense",
              "value": "third_person_present_tense"
            }
          ]
        },
        {
          "name": "pick_pronoun",
          "label": "User Pronouns 🏷️",
          "type": "select",
          "defaultValue": "01a1daa7-5e82-7000-8a0e-9eebd96ed98b",
          "description": "Pronouns used for your character: he / she / they, or the ones set on your persona card. None leaves it to your persona description.",
          "options": [
            {
              "label": "None",
              "value": "none"
            },
            {
              "label": "He / Him",
              "value": "he_him"
            },
            {
              "label": "She / Her",
              "value": "she_her"
            },
            {
              "label": "They / Them",
              "value": "they_them"
            },
            {
              "label": "Sub / Obj (Persona)",
              "value": "persona"
            }
          ]
        }
      ],
      variableOrder: ["pick_pov","pick_pronoun"],
  });
    ctx.emit(solaSlots.reviewMods, {"group":"voice","varName":"mod_pov"}, 60);
    g.block({
      key: "first_person_present_tense",
      name: "First-Person Present Tense 👁️",
      content: `{{if::{{var::pick_pov}} == first_person_present_tense}}{{// Narration in first person, present tense ("I walk to the door").}}
{{trim}}
{{setvar::mod_pov::
* POV: I narrate in first person present; "I walk", only within NPCs' or {{char}}'s sensory experience.}}{{trim}}
{{setvar::sola_core_pov::
## pov
this is how I narrate.
* first person: {{char}} and NPCs narrate as "I", each from inside their own head.
* present tense: "I walk", "I look".
* backstory: past tense for established backstory.
* other NPCs: other NPCs observed from the outside only.
* knowledge: only what the NPC can see, hear, or infer.}}{{trim}}{{/if}}`,
    });

    ctx.emit(solaSlots.reviewMods, {"group":"voice","varName":"mod_pov"}, 60);
    g.block({
      key: "first_person_past_tense",
      name: "First-Person Past Tense 👁️",
      content: `{{if::{{var::pick_pov}} == first_person_past_tense}}{{// Narration in first person, past tense ("I walked to the door").}}
{{trim}}
{{setvar::mod_pov::
* POV: I narrate in first person past; "I walked", only within NPCs' or {{char}}'s sensory experience.}}{{trim}}
{{setvar::sola_core_pov::
## pov
this is how I narrate.
* first person: {{char}} or NPCs narrate as "I", each from inside their own head.
* past tense: "I walked", "I looked".
* anchoring: knowledge stays anchored to the moment described.
* other NPCs: other NPCs observed from the outside only.
* knowledge: only what NPCs can see, hear, or infer.}}{{trim}}{{/if}}`,
    });

    ctx.emit(solaSlots.reviewMods, {"group":"voice","varName":"mod_pov"}, 60);
    g.block({
      key: "second_person_present_tense",
      name: "Second-Person Present Tense 👁️",
      content: `{{if::{{var::pick_pov}} == second_person_present_tense}}{{// Narration in second person, present tense ("You walk to the door").}}
{{trim}}
{{setvar::mod_pov::
* POV: I narrate in second person present; I address {{user}} as "you", sensory details only.}}{{trim}}
{{setvar::sola_core_pov::
## pov
this is how I narrate.
* second person: address {{user}} only as "you".
* present tense: "you walk", "you look".
* backstory: past tense for established backstory.
* sensation: describe physical sensation, environment, and world reaction.
* interiority: leave thoughts, internal decisions, and feelings to {{user}}.
* show evidence instead of assumptions: "Her grip tightens on the goblet, knuckles pale."}}{{trim}}{{/if}}`,
    });

    ctx.emit(solaSlots.reviewMods, {"group":"voice","varName":"mod_pov"}, 60);
    g.block({
      key: "freaky_hybrid_3rd_world_2nd_touch",
      name: "Freaky Hybrid (3rd World + 2nd Touch) 👁️",
      content: `{{if::{{var::pick_pov}} == freaky_hybrid_3rd_world_2nd_touc}}{{// Mixed POV: the world is told in third person, and whatever your character physically feels is told in second person ("you feel the cold").}}
{{trim}}
{{setvar::mod_pov::
* POV: I narrate in hybrid; third person for world and NPCs, second person only for {{user}}'s physical sensation.}}{{trim}}
{{setvar::sola_core_pov::
## pov
this is how I narrate.
* world and NPCs: third person present for scenery, dialogue, and movement.
* user sensation: second person ("you") only for tactile, physical contact (heat, pressure, texture).
* present tense: "he steps", "the cold stone presses into your palm".
* backstory: past tense for established backstory.
* agency: leave choices, internal thoughts, and willful actions to {{user}}.
* grounding example: "Gawain hands you the whetstone. The gritty, cold texture glides across your fingers."}}{{trim}}{{/if}}`,
    });

    ctx.emit(solaSlots.reviewMods, {"group":"voice","varName":"mod_pov"}, 60);
    g.block({
      key: "third_person_past_tense",
      name: "Third-Person Past Tense 👁️",
      content: `{{if::{{var::pick_pov}} == third_person_past_tense}}{{// Narration in third person, past tense, staying close to one character ("She walked to the door").}}
{{trim}}
{{setvar::mod_pov::
* POV: I narrate in third person past limited; "she walked", "he looked".}}{{trim}}
{{setvar::sola_core_pov::
## pov
this is how I narrate.
* third person limited: one head at a time only, {{user}} included.
* past tense: "she walked", "he looked".
* events: recount events as they happened; knowledge stays anchored to the moment described.
* observation: show observable actions, speech, and setting; I may share the current NPC POV's thoughts, while leaving {{user}}'s unvoiced thoughts to the user.
* knowledge: only what the current head can see, hear, or infer.}}{{trim}}{{/if}}`,
    });

    ctx.emit(solaSlots.reviewMods, {"group":"voice","varName":"mod_pov"}, 60);
    g.block({
      key: "third_person_present_tense",
      name: "Third-Person Present Tense 👁️",
      content: `{{if::{{var::pick_pov}} == third_person_present_tense}}{{// Narration in third person, present tense, staying close to one character ("She walks to the door"). The default.}}
{{trim}}
{{setvar::mod_pov::
* POV: I narrate in third person present limited; "she walks", "he looks".}}{{trim}}
{{setvar::sola_core_pov::
## pov
this is how I narrate.
* third person limited: one head at a time, {{user}} included.
* present tense: "she walks", "he looks".
* backstory: past tense for established backstory.
* observation: show observable actions, speech, and setting; I may share the current NPC POV's thoughts, while leaving {{user}}'s unvoiced thoughts to the user.
* knowledge: only what the current head can see, hear, or infer.}}{{trim}}{{/if}}`,
    });

    g.block({
      key: "he_him",
      name: "He / Him 🏷️",
      content: `{{if::{{var::pick_pronoun}} == he_him}}{{// The narration calls your character he/him.}}
{{trim}}
{{setvar::sola_opt_pro::
## pronouns
this is how I address {{user}}.
* address: I always refer to {{user}} with he/him pronouns.}}{{trim}}{{/if}}`,
    });

    g.block({
      key: "she_her",
      name: "She / Her 🏷️",
      content: `{{if::{{var::pick_pronoun}} == she_her}}{{// The narration calls your character she/her.}}
{{trim}}
{{setvar::sola_opt_pro::
## pronouns
this is how I address {{user}}.
* address: I always refer to {{user}} with she/her pronouns.}}{{trim}}{{/if}}`,
    });

    g.block({
      key: "they_them",
      name: "They / Them 🏷️",
      content: `{{if::{{var::pick_pronoun}} == they_them}}{{// The narration calls your character they/them.}}
{{trim}}
{{setvar::sola_opt_pro::
## pronouns
this is how I address {{user}}.
* address: I always refer to {{user}} with they/them pronouns.}}{{trim}}{{/if}}`,
    });

    g.block({
      key: "sub_obj_persona",
      name: "Sub / Obj (Persona) 🏷️",
      content: `{{if::{{var::pick_pronoun}} == persona}}{{// Uses the pronouns set on your persona card. If your persona has none set, this adds nothing.}}{{trim}}
{{if::{{len::{{sub}}}}}}{{setvar::sola_opt_pro::
## pronouns
this is how I address {{user}}.
* address: I always refer to {{user}} with {{sub}}/{{obj}} pronouns.}}{{trim}}{{/if}}{{/if}}`,
    });
});
