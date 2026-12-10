import { defineModule } from '../../../compiler/dsl.ts';

export const povModules = [
  defineModule({
  "key": "first_person_present_tense",
  "id": "01a0debb-b416-702d-9d85-f04914afa8a3",
  "name": "First-Person Present Tense 👁️",
  "categoryKey": "pov",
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
  "hooks": {
    "resetVars": [
      "mod_pov",
      "sola_core_pov"
    ],
    "reviewMods": [
      {
        "group": "voice",
        "varName": "mod_pov",
        "order": 60
      }
    ]
  },
  "content": "{{if::{{var::pick_pov}} == first_person_present_tense}}{{// Narration in first person, present tense (\"I walk to the door\").}}\n{{trim}}\n{{setvar::mod_pov::\n* POV: I narrate in first person present; \"I walk\", only within NPCs' or {{char}}'s sensory experience.}}{{trim}}\n{{setvar::sola_core_pov::\n## pov\nthis is how I narrate.\n* first person: {{char}} and NPCs narrate as \"I\", each from inside their own head.\n* present tense: \"I walk\", \"I look\".\n* backstory: past tense for established backstory.\n* other NPCs: other NPCs observed from the outside only.\n* knowledge: only what the NPC can see, hear, or infer.}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "first_person_past_tense",
  "id": "01a151e5-e86f-7000-a721-34a258f931ce",
  "name": "First-Person Past Tense 👁️",
  "categoryKey": "pov",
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
  "hooks": {
    "resetVars": [
      "mod_pov",
      "sola_core_pov"
    ],
    "reviewMods": [
      {
        "group": "voice",
        "varName": "mod_pov",
        "order": 60
      }
    ]
  },
  "content": "{{if::{{var::pick_pov}} == first_person_past_tense}}{{// Narration in first person, past tense (\"I walked to the door\").}}\n{{trim}}\n{{setvar::mod_pov::\n* POV: I narrate in first person past; \"I walked\", only within NPCs' or {{char}}'s sensory experience.}}{{trim}}\n{{setvar::sola_core_pov::\n## pov\nthis is how I narrate.\n* first person: {{char}} or NPCs narrate as \"I\", each from inside their own head.\n* past tense: \"I walked\", \"I looked\".\n* anchoring: knowledge stays anchored to the moment described.\n* other NPCs: other NPCs observed from the outside only.\n* knowledge: only what NPCs can see, hear, or infer.}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "second_person_present_tense",
  "id": "01a0debb-b416-702e-9532-d9f34d9f533e",
  "name": "Second-Person Present Tense 👁️",
  "categoryKey": "pov",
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
  "hooks": {
    "resetVars": [
      "mod_pov",
      "sola_core_pov"
    ],
    "reviewMods": [
      {
        "group": "voice",
        "varName": "mod_pov",
        "order": 60
      }
    ]
  },
  "content": "{{if::{{var::pick_pov}} == second_person_present_tense}}{{// Narration in second person, present tense (\"You walk to the door\").}}\n{{trim}}\n{{setvar::mod_pov::\n* POV: I narrate in second person present; I address {{user}} as \"you\", sensory details only.}}{{trim}}\n{{setvar::sola_core_pov::\n## pov\nthis is how I narrate.\n* second person: address {{user}} only as \"you\".\n* present tense: \"you walk\", \"you look\".\n* backstory: past tense for established backstory.\n* sensation: describe physical sensation, environment, and world reaction.\n* interiority: leave thoughts, internal decisions, and feelings to {{user}}.\n* show evidence instead of assumptions: \"Her grip tightens on the goblet, knuckles pale.\"}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "freaky_hybrid_3rd_world_2nd_touch",
  "id": "01a0debb-b416-702f-a427-0b8889335a1a",
  "name": "Freaky Hybrid (3rd World + 2nd Touch) 👁️",
  "categoryKey": "pov",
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
  "hooks": {
    "resetVars": [
      "mod_pov",
      "sola_core_pov"
    ],
    "reviewMods": [
      {
        "group": "voice",
        "varName": "mod_pov",
        "order": 60
      }
    ]
  },
  "content": "{{if::{{var::pick_pov}} == freaky_hybrid_3rd_world_2nd_touc}}{{// Mixed POV: the world is told in third person, and whatever your character physically feels is told in second person (\"you feel the cold\").}}\n{{trim}}\n{{setvar::mod_pov::\n* POV: I narrate in hybrid; third person for world and NPCs, second person only for {{user}}'s physical sensation.}}{{trim}}\n{{setvar::sola_core_pov::\n## pov\nthis is how I narrate.\n* world and NPCs: third person present for scenery, dialogue, and movement.\n* user sensation: second person (\"you\") only for tactile, physical contact (heat, pressure, texture).\n* present tense: \"he steps\", \"the cold stone presses into your palm\".\n* backstory: past tense for established backstory.\n* agency: leave choices, internal thoughts, and willful actions to {{user}}.\n* grounding example: \"Gawain hands you the whetstone. The gritty, cold texture glides across your fingers.\"}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "third_person_past_tense",
  "id": "01a0debb-b416-7030-ae41-f43f9fff56a2",
  "name": "Third-Person Past Tense 👁️",
  "categoryKey": "pov",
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
  "hooks": {
    "resetVars": [
      "mod_pov",
      "sola_core_pov"
    ],
    "reviewMods": [
      {
        "group": "voice",
        "varName": "mod_pov",
        "order": 60
      }
    ]
  },
  "content": "{{if::{{var::pick_pov}} == third_person_past_tense}}{{// Narration in third person, past tense, staying close to one character (\"She walked to the door\").}}\n{{trim}}\n{{setvar::mod_pov::\n* POV: I narrate in third person past limited; \"she walked\", \"he looked\".}}{{trim}}\n{{setvar::sola_core_pov::\n## pov\nthis is how I narrate.\n* third person limited: one head at a time only, {{user}} included.\n* past tense: \"she walked\", \"he looked\".\n* events: recount events as they happened; knowledge stays anchored to the moment described.\n* observation: show observable actions, speech, and setting; I may share the current NPC POV's thoughts, while leaving {{user}}'s unvoiced thoughts to the user.\n* knowledge: only what the current head can see, hear, or infer.}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "third_person_present_tense",
  "id": "01a0debb-b416-7031-8589-8a57928aee6a",
  "name": "Third-Person Present Tense 👁️",
  "categoryKey": "pov",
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
  "hooks": {
    "resetVars": [
      "mod_pov",
      "sola_core_pov"
    ],
    "reviewMods": [
      {
        "group": "voice",
        "varName": "mod_pov",
        "order": 60
      }
    ]
  },
  "content": "{{if::{{var::pick_pov}} == third_person_present_tense}}{{// Narration in third person, present tense, staying close to one character (\"She walks to the door\"). The default.}}\n{{trim}}\n{{setvar::mod_pov::\n* POV: I narrate in third person present limited; \"she walks\", \"he looks\".}}{{trim}}\n{{setvar::sola_core_pov::\n## pov\nthis is how I narrate.\n* third person limited: one head at a time, {{user}} included.\n* present tense: \"she walks\", \"he looks\".\n* backstory: past tense for established backstory.\n* observation: show observable actions, speech, and setting; I may share the current NPC POV's thoughts, while leaving {{user}}'s unvoiced thoughts to the user.\n* knowledge: only what the current head can see, hear, or infer.}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "he_him",
  "id": "01a0debb-b416-7036-9b15-0f3737838562",
  "name": "He / Him 🏷️",
  "categoryKey": "pov",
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
  "hooks": {
    "resetVars": [
      "sola_opt_pro"
    ]
  },
  "content": "{{if::{{var::pick_pronoun}} == he_him}}{{// The narration calls your character he/him.}}\n{{trim}}\n{{setvar::sola_opt_pro::\n## pronouns\nthis is how I address {{user}}.\n* address: I always refer to {{user}} with he/him pronouns.}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "she_her",
  "id": "01a0debb-b416-7035-be55-ad20dbe24136",
  "name": "She / Her 🏷️",
  "categoryKey": "pov",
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
  "hooks": {
    "resetVars": [
      "sola_opt_pro"
    ]
  },
  "content": "{{if::{{var::pick_pronoun}} == she_her}}{{// The narration calls your character she/her.}}\n{{trim}}\n{{setvar::sola_opt_pro::\n## pronouns\nthis is how I address {{user}}.\n* address: I always refer to {{user}} with she/her pronouns.}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "they_them",
  "id": "01a0debb-b416-7037-b1ee-79ad504a9a76",
  "name": "They / Them 🏷️",
  "categoryKey": "pov",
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
  "hooks": {
    "resetVars": [
      "sola_opt_pro"
    ]
  },
  "content": "{{if::{{var::pick_pronoun}} == they_them}}{{// The narration calls your character they/them.}}\n{{trim}}\n{{setvar::sola_opt_pro::\n## pronouns\nthis is how I address {{user}}.\n* address: I always refer to {{user}} with they/them pronouns.}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "sub_obj_persona",
  "id": "01a1da89-b370-7000-a531-a6817e289c9a",
  "name": "Sub / Obj (Persona) 🏷️",
  "categoryKey": "pov",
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
  "hooks": {
    "resetVars": [
      "sola_opt_pro"
    ]
  },
  "content": "{{if::{{var::pick_pronoun}} == persona}}{{// Uses the pronouns set on your persona card. If your persona has none set, this adds nothing.}}{{trim}}\n{{if::{{len::{{sub}}}}}}{{setvar::sola_opt_pro::\n## pronouns\nthis is how I address {{user}}.\n* address: I always refer to {{user}} with {{sub}}/{{obj}} pronouns.}}{{trim}}{{/if}}{{/if}}"
}),
];
