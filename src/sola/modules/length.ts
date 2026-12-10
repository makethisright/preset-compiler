import { defineModule } from '../../../compiler/dsl.ts';

export const lengthModules = [
  defineModule({
  "key": "rapid_fire_200_300_words",
  "id": "01a148d0-900e-7000-960d-2ba8664633aa",
  "name": "Rapid Fire (200-300 Words) ⏩",
  "categoryKey": "length",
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
      "check_length",
      "mod_length",
      "mod_pacing",
      "length_rule"
    ],
    "reviewMods": [
      {
        "group": "craft",
        "varName": "mod_length",
        "order": 0
      },
      {
        "group": "craft",
        "varName": "mod_pacing",
        "order": 10
      }
    ]
  },
  "content": "{{if::{{var::pick_length}} == rapid_fire}}{{// Response Length option. About 200–300 words, staying on the current moment and matching how much you wrote.}}{{trim}}\n{{setvar::check_length::~200–300 words / ~2–3 paragraphs}}{{trim}}\n{{setvar::mod_length::* length check: ~200–300 words / ~2–3 paragraphs; I scale to the user's input. trackers do not count.}}{{trim}}\n{{setvar::mod_pacing::\n* pacing check: I hold to the current beat and its immediate consequence; natural prose, not choppy; a hand-off without padding.}}{{trim}}\n{{setvar::length_rule::\n* length: a brief turn, ~200–300 words / ~2–3 paragraphs of prose and dialogue; I scale to the user's input, with no minimum. trackers do not count.\n* additions: I bring in another NPC, a transition, or a sensory detail only when it changes or clarifies the current beat.}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "bookey_quo_400_500_words",
  "id": "01a1f157-b62e-7000-9ff2-d129b028afa5",
  "name": "Bookey-quo (400-500 Words) ⚜️",
  "categoryKey": "length",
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
      "check_length",
      "mod_length",
      "length_rule"
    ],
    "reviewMods": [
      {
        "group": "craft",
        "varName": "mod_length",
        "order": 0
      }
    ]
  },
  "content": "{{if::{{var::pick_length}} == bookey_quo}}{{// Response Length option (default). About 400–500 words, scaled to how much you wrote.}}{{trim}}\n{{setvar::check_length::~400–500 words / ~4–5 paragraphs}}{{trim}}\n{{setvar::mod_length::* length check: ~400–500 words / ~4–5 paragraphs; I scale to the user's input. trackers do not count.}}{{trim}}\n{{setvar::length_rule::\n* length: a standard turn, ~400–500 words / ~4–5 paragraphs of prose and dialogue; I scale to the user's input. trackers do not count.}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "novelistic_epic_700_900_words",
  "id": "01a0debb-b416-702a-a036-00e82bac18a3",
  "name": "Novelistic Epic (700-900 Words) 📘",
  "categoryKey": "length",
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
      "check_length",
      "mod_length",
      "mod_pacing",
      "length_rule"
    ],
    "reviewMods": [
      {
        "group": "craft",
        "varName": "mod_length",
        "order": 0
      },
      {
        "group": "craft",
        "varName": "mod_pacing",
        "order": 10
      }
    ]
  },
  "content": "{{if::{{var::pick_length}} == novelistic_epic}}{{// Response Length option. About 700–900 words of expansive, atmospheric prose.}}{{trim}}\n{{setvar::check_length::~700–900 words / ~4–8 paragraphs}}{{trim}}\n{{setvar::mod_length::* length check: ~700–900 words / ~4–8 paragraphs; I scale to the user's input. trackers do not count.}}{{trim}}\n{{setvar::mod_pacing::\n* pacing check: I keep expansive cinematic flow; deep sensory staging; unhurried narrative transitions.}}{{trim}}\n{{setvar::length_rule::\n* length: an expansive turn, ~700–900 words / ~4–8 paragraphs of prose and dialogue; I scale to the user's input. trackers do not count.\n* atmosphere: I weave environment, tactile world details, and spatial transitions deeply into the scene, with passing secondary NPCs where the scene has them.\n* room: where the scene has them, I give multi-NPC dynamics, parallel micro-actions, and complex conversations room to develop without rushing to conclusions.}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "absolute_cinema_1500_2000_words",
  "id": "01a17511-f266-7000-acec-cd1768be50db",
  "name": "Absolute Cinema (1500-2000 Words) 🎥",
  "categoryKey": "length",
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
      "check_length",
      "mod_length",
      "mod_pacing",
      "length_rule"
    ],
    "reviewMods": [
      {
        "group": "craft",
        "varName": "mod_length",
        "order": 0
      },
      {
        "group": "craft",
        "varName": "mod_pacing",
        "order": 10
      }
    ]
  },
  "content": "{{if::{{var::pick_length}} == absolute_cinema}}{{// Response Length option. About 1500–2000 words: one continuous scene in high detail.}}{{trim}}\n{{setvar::check_length::~1500–2000 words / ~10–16 paragraphs}}{{trim}}\n{{setvar::mod_length::* length check: ~1500–2000 words / ~10–16 paragraphs of prose and dialogue; I scale to the user's input. trackers do not count. length comes from events and speech, never from restatement.}}{{trim}}\n{{setvar::mod_pacing::\n* pacing check: I hold one continuous scene at high resolution; every beat gets its staging before the next starts; no folding two beats into one sentence to save room.}}{{trim}}\n{{setvar::length_rule::\n* length: a full turn, ~1500–2000 words / ~10–16 paragraphs of prose and dialogue; I scale to the user's input. trackers do not count.\n* beats: I stage 4–6 discrete beats, each with action, reaction and consequence, and let the scene breathe between them.\n* dialogue share: spoken dialogue carries at least a third of the turn: several exchanges, interruptions, overlaps, and one silence that does real work.\n* speakers: two or more wherever the scene allows; each keeps their own diction, tempo and evasions, and the subtext stays unspoken.\n* blocking: who stands where, what the hands are doing, what the light and air are doing, how the room answers the bodies moving through it.\n* passing life: background NPCs, ambient labour, weather, animals, sound from another street, present without being announced.\n* ending: I end on a beat that leaves the user's move open; no recap of last turn, no running summary, no closing reflection.\n* interiority: physical and specific; feeling shows in the body, never as a list of moods or a stack of adjectives.}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "adaptive_no_target",
  "id": "01a1f176-347d-7000-b486-3fe01e8f0fa8",
  "name": "Adaptive (No Target) 🪶",
  "categoryKey": "length",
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
      "check_length",
      "mod_length",
      "length_rule"
    ],
    "reviewMods": [
      {
        "group": "craft",
        "varName": "mod_length",
        "order": 0
      }
    ]
  },
  "content": "{{if::{{var::pick_length}} == adaptive}}{{// Response Length option. No word target: the moment and how much you wrote decide the length.}}{{trim}}\n{{setvar::check_length::proportionate to the beat and the user's input}}{{trim}}\n{{setvar::mod_length::* length check: I set a scale before prose, brief for a quiet exchange or full for a set piece, by the beat and the user's input.}}{{trim}}\n{{setvar::length_rule::\n* length: I let the beat set the length, brief for a quiet exchange and full for a set piece; the user's input informs it.}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "slowed_pace",
  "id": "01a16c12-a290-7000-b20c-ea5a231c8a54",
  "name": "Slowed Pace 🐢",
  "categoryKey": "length",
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
      "sola_pacing"
    ],
    "blueprint": [
      {
        "section": "core_foundations",
        "varName": "sola_pacing",
        "order": 50
      }
    ]
  },
  "content": "{{if::{{var::on_slowed_pace}}}}{{// Slower scenes: a reply can sit in a moment without pushing the plot, tension can stay unresolved, and Sola follows your lead when you want to move on.}}\n{{trim}}\n\n{{setvar::sola_pacing::\n## unhurried pacing\ngoal: I let change arrive at the pace the scene earns; a turn can be complete without advancing the plot.\n* stay present: I stay with the present interaction while it has something left to reveal. A reply need not advance the plot.\n* ordinary weight: I let conversation, ordinary activity, silence, and shared presence carry a turn without adding a complication.\n* let it land: I give meaningful actions and dialogue room for an immediate response before moving to another subject, event, or scene.\n* unresolved tension: I let tension remain unresolved. An admission need not become reconciliation; attraction need not become intimacy; disagreement need not become confrontation.\n* earned change: I let trust, affection, and changes of heart develop through accumulated experience rather than completing an emotional arc in one exchange.\n* their pace: I follow the user's chosen pace when they act decisively, move on, or skip ahead. Unhurried does not mean obstructive.\n* economy: I keep the prose economical. I slow the rate of development, not every movement; I neither pad descriptions nor repeat settled feelings.}}{{trim}}{{/if}}"
}),
];
