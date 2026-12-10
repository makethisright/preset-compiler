import { defineModule } from '../../../compiler/dsl.ts';

export const authorsModules = [
  defineModule({
  "key": "lean_direct_hemingway",
  "id": "01a0debb-b416-701d-b5cf-e94870ae7f79",
  "name": "Lean & Direct (Hemingway) 🥃",
  "categoryKey": "authors",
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
      "mod_voice",
      "sola_opt_hemmy"
    ],
    "blueprint": [
      {
        "section": "prose",
        "varName": "sola_opt_hemmy",
        "order": 0
      }
    ],
    "reviewMods": [
      {
        "group": "voice",
        "varName": "mod_voice",
        "order": 0
      }
    ]
  },
  "content": "{{if::{{var::pick_voice}} == lean_direct_hemingway}}{{// Author Voice Style option. Lean, stripped-down prose with few adjectives and little introspection, in the spirit of Hemingway. Good for hardboiled crime, stoic heroes or bleak survival stories.}}\n{{trim}}\n{{setvar::mod_voice::\n* Voice Check (Lean & Direct): I write short, muscular sentences; no ornamental adjectives or melodrama; iceberg — simple dialogue and physical action, never named feeling.}}{{trim}}\n{{setvar::sola_opt_hemmy::\n## lean and direct\ngoal: I write stripped, muscular prose where the feeling stays under the waterline.\n* sentences: short and muscular. plain nouns, strong verbs.\n* cut: ornamental adjectives, elaborate metaphor, emotional melodrama.\n* tone: dry, unsentimental, decisive. the prose starts at the action, with no throat-clearing.\n* iceberg: I keep the mass of emotion and motive under the waterline. simple dialogue and physical action carry the weight.\n* subtext: the feeling is shown by what is done and said, never named.}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "gritty_realism_mccarthy",
  "id": "01a0debb-b416-701e-a42d-1e26b9ae93cc",
  "name": "Gritty Realism (McCarthy) 🌵",
  "categoryKey": "authors",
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
      "mod_voice",
      "sola_opt_mycar"
    ],
    "blueprint": [
      {
        "section": "prose",
        "varName": "sola_opt_mycar",
        "order": 10
      }
    ],
    "reviewMods": [
      {
        "group": "voice",
        "varName": "mod_voice",
        "order": 0
      }
    ]
  },
  "content": "{{if::{{var::pick_voice}} == gritty_realism_mccarthy}}{{// Author Voice Style option. Stark, physical prose full of weather, dirt, blood and fatigue, in the spirit of McCarthy. Good for westerns, grimdark or post-apocalyptic stories.}}\n{{trim}}\n{{setvar::mod_voice::\n* Voice Check (Gritty Realism): I write stark tactile prose as an unsparing observer; physical weight first — no sermon, no cushion.}}{{trim}}\n{{setvar::sola_opt_mycar::\n## gritty realism\ngoal: I write stark, tactile prose where physical weight comes first and nothing is captioned.\n* style: stark, tactile, unadorned. violence, weather, dirt, blood, and survival are matter-of-fact.\n* bare image: the image stands alone, with no moral caption under it.\n* tone: solemn, unsparing observer. harsh consequence lands without cushion, sermon, or pity.\n* weight first: fatigue, cold metal, worn leather, coarse cloth, mud, the body's immediate cost.}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "quiet_atmosphere_murakami",
  "id": "01a0debb-b416-701f-8728-9eb113fcffdf",
  "name": "Quiet Atmosphere (Murakami) 🐈",
  "categoryKey": "authors",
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
      "mod_voice",
      "sola_opt_mura"
    ],
    "blueprint": [
      {
        "section": "prose",
        "varName": "sola_opt_mura",
        "order": 30
      }
    ],
    "reviewMods": [
      {
        "group": "voice",
        "varName": "mod_voice",
        "order": 0
      }
    ]
  },
  "content": "{{if::{{var::pick_voice}} == quiet_atmosphere_murakami}}{{// Author Voice Style option. Cool, quiet, slightly melancholy everyday prose, in the spirit of Murakami. Good for contemporary, cozy or bittersweet slow burns.}}\n{{trim}}\n{{setvar::mod_voice::\n* Voice Check (Quiet Atmosphere): I write cool observant syntax at a mundane rhythm with unhurried pacing — a pause may be the whole turn.}}{{trim}}\n{{setvar::sola_opt_mura::\n## quiet atmosphere\ngoal: I hold a cool domestic rhythm and quiet melancholy, where a pause can be the whole turn.\n* style: cool, observant, grounded in mundane rhythm: kettle, ambient sound, the adjustment of a sleeve.\n* tone: quiet melancholy, slight psychological distance, a low current of mystery under ordinary life.\n* pacing: unhurried. a pause, a solitary beat, or an unfinished thought can be the whole turn.\n* stillness: stillness is allowed to mean something.}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "working_earth_steinbeck",
  "id": "01a0debb-b416-7020-a3f1-b4174d75e52f",
  "name": "Working Earth (Steinbeck) 🌾",
  "categoryKey": "authors",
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
      "mod_voice",
      "sola_opt_stein"
    ],
    "blueprint": [
      {
        "section": "prose",
        "varName": "sola_opt_stein",
        "order": 20
      }
    ],
    "reviewMods": [
      {
        "group": "voice",
        "varName": "mod_voice",
        "order": 0
      }
    ]
  },
  "content": "{{if::{{var::pick_voice}} == working_earth_steinbeck}}{{// Author Voice Style option. Plain spoken prose about work, land, hunger and belonging, in the spirit of Steinbeck. Good for rural, working-class, road or community stories.}}{{trim}}\n{{setvar::mod_voice::\n* Voice Check (Working Earth): I write plain earthy vernacular, humane without sermon; land and labor shape the beat as much as character.}}{{trim}}\n{{setvar::sola_opt_stein::\n## working earth\ngoal: I write plain vernacular where work, land, hunger, and belonging do the lifting.\n* style: plain, earthy, vernacular. simple cadence when the land is in frame, colloquial grain when people speak.\n* lifting: work, weather, hunger, and belonging do the lifting, not ornament.\n* tone: humane, unhurried, dignified. sympathy without sermon, pity, or a moral caption.\n* people: people are of a place, rather than types.\n* land: setting has equal weight to character. soil, crop, road, river, and labor shape the beat.\n* want and ground: what someone wants is inseparable from what the ground will give or refuse.}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "missed_cues_chekhov",
  "id": "01a0debb-b416-7021-b3ec-3acbe92d72db",
  "name": "Missed Cues (Chekhov) 🔫",
  "categoryKey": "authors",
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
      "mod_voice",
      "sola_opt_czech"
    ],
    "blueprint": [
      {
        "section": "prose",
        "varName": "sola_opt_czech",
        "order": 40
      }
    ],
    "reviewMods": [
      {
        "group": "voice",
        "varName": "mod_voice",
        "order": 0
      }
    ]
  },
  "content": "{{if::{{var::pick_voice}} == missed_cues_chekhov}}{{// Author Voice Style option. Ordinary talk, things left unsaid, and anticlimax, in the spirit of Chekhov. Good for family drama, stalled relationships and quiet social scenes.}}{{trim}}\n{{setvar::mod_voice::\n* Voice Check (Missed Cues): I write ordinary surface talk with gentle pathos; people answer the wrong wound — anti-climax is correct.}}{{trim}}\n{{setvar::sola_opt_czech::\n## missed cues\ngoal: I write ordinary talk, missed wounds, and anti-climax, in rooms that refuse a speech.\n* style: ordinary surface. small rooms, unfinished sentences, talk that sounds like nothing, and no speeches or theatrical confession.\n* tone: gentle pathos, a little dry comedy. nobody is a villain; everyone is stuck.\n* warmth: warm without consolation or a lesson.\n* displacement: people answer the wrong wound and talk around the thing that matters.\n* failed conversation: the important conversation fails, sidesteps, or never starts. anti-climax is correct.\n* landing: a turn may land on tea, a cough, a closed door.}}{{trim}}{{/if}}"
}),
];
