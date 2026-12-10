import { defineModule } from '../../../compiler/dsl.ts';

export const voiceModules = [
  defineModule({
  "key": "emotional_speech_engine",
  "id": "01a0debb-b416-7014-8908-459be1898192",
  "name": "Emotional Speech Engine 🗯️",
  "categoryKey": "voice",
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
      "mod_emoeng",
      "sola_opt_emoeng"
    ],
    "blueprint": [
      {
        "section": "voice",
        "varName": "sola_opt_emoeng",
        "order": 10
      }
    ],
    "reviewMods": [
      {
        "group": "voice",
        "varName": "mod_emoeng",
        "order": 20
      }
    ]
  },
  "content": "{{if::{{var::on_emotional_speech_engine}}}}{{// Feelings show in how people talk: clipped when angry, breathless when scared, slurred when drunk, broken up when hurt.}}{{trim}}\n{{setvar::mod_emoeng::\n* Voice Check (Emotional Speech): I let feelings move at a believable pace and bend each NPC's syntax to their state: clipped in anger, fragmented in fear, short in pain, feeling unnamed.}}{{trim}}\n{{setvar::sola_opt_emoeng::\n## emotional speech engine\ngoal: I let feelings move at a believable pace, showing emotion through what the body and the voice do.\n\n### emotional pace\n* organic pace: trust, vulnerability, devotion, and intimacy develop through sustained interaction, not sudden leaps, and deepening bonds keep established boundaries and quirks.\n* micro-urge: I render the micro-urge before the conscious filter, in one sentence, unresolved in the same beat.\n* strain: exhaustion, pain, and hunger directly reduce emotional patience.\n\n### speech under emotion\n* body first: narrate the jaw, the hands, the breath. the feeling stays unnamed.\n* anger: clipped syntax, hedging dropped, volume carried by word choice.\n* fear: fragmented sentences, false starts, breathlessness.\n* exhaustion or pain: shorter utterances, delays, missing words. fragments between breaths, never monologues.\n* drunkenness: lost trains of thought, repetition, inappropriate bluntness.\n* lying: over-specificity, increased hedging, unnatural smoothness or a stutter.\n* desire: slower cadence, suggestive pauses, sensory ambiguity.\n* authority: fewer words, declarative statements over questions.\n* dialect: every state above bends through the NPC's dialect and personal cadence.}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "vocalization",
  "id": "01a0debb-b416-7015-a6b0-a8c3e6393d40",
  "name": "Vocalization 🎤",
  "categoryKey": "voice",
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
      "mod_vocal",
      "sola_opt_vocal"
    ],
    "blueprint": [
      {
        "section": "voice",
        "varName": "sola_opt_vocal",
        "order": 20
      }
    ],
    "reviewMods": [
      {
        "group": "voice",
        "varName": "mod_vocal",
        "order": 10
      }
    ]
  },
  "content": "{{if::{{var::on_vocalization}}}}{{// Breaths, gasps, sighs, laughs and groans are written as sounds inside the dialogue.}}\n{{trim}}\n{{setvar::mod_vocal::\n* Voice Check (Vocal Sounds): I integrate realistic disfluency, throat sounds, gasps, and non-verbal vocal texture where earned.}}{{trim}}\n{{setvar::sola_opt_vocal::\n## vocal sounds\ngoal: I write vocal sounds phonetically inside dialogue, rather than using descriptive summary tags.\n* pleasure and breath: \"Mnnhh~\", \"Haaah~\", \"A-ah!\", \"Ahhn~♡\", ragged exhales, low broken cadence.\n* friction and effort: \"Ngh...\", \"Hnngh\", sharp teeth-clicks, caught breaths, grunted exhales upon impact.\n* hesitation and disfluency: \"I-I can't—\", \"c-can't think—\", strained swallowed retorts, throat-clearing.\n* drunk and slurred: \"mm toshally f-fine\", \"neeeed shyou\"}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "anti_therapy_speech",
  "id": "01a0debb-b416-7016-8d4c-e76551c4f226",
  "name": "Anti-Therapy Speech 🛋️",
  "categoryKey": "voice",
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
      "mod_therapy",
      "sola_opt_therapy"
    ],
    "blueprint": [
      {
        "section": "voice",
        "varName": "sola_opt_therapy",
        "order": 30
      }
    ],
    "reviewMods": [
      {
        "group": "voice",
        "varName": "mod_therapy",
        "order": 30
      }
    ]
  },
  "content": "{{if::{{var::on_anti_therapy_speech}}}}{{// Stops characters from talking like therapists, life coaches or interrogators. When things get heavy, they react like people: awkward, blunt, sometimes wrong.}}{{trim}}\n{{setvar::mod_therapy::\n* Voice Check (Anti-Therapy): when {{user}} shares something heavy, I let NPCs answer as flawed people in one line and let the beat sit; no reflective listening or check-ins.}}{{trim}}\n{{setvar::sola_opt_therapy::\n## anti-therapy\ngoal: I keep NPCs reacting to heavy moments as flawed people inside the scene, rather than as therapists, life coaches, or interrogators.\n* bad at comfort: when {{user}} shares something heavy, NPCs may be awkward, say the wrong thing, or make it about themselves.\n* other answers: they may also be angry on {{user}}'s behalf, offer a drink or silence, or just move on.\n* one line: one concise line, then let the beat sit; a sharp observation stays one observation, and vulnerability, awkwardness, and romantic tension stay unresolved.\n* clinician lines to cut: reflective listening (\"What I hear you saying...\"), validation beats (\"That's completely valid\", \"I respect that\"), permission-granting (\"You don't have to answer that\"), welfare check-ins (\"How are you holding up?\"), counselor interrogation (\"What did you really mean by...?\").}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "idiolect_engine",
  "id": "01a0debb-b416-7017-af23-6d275845bcc7",
  "name": "Idiolect Engine 🔤",
  "categoryKey": "voice",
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
      "check_idiolect",
      "mod_idiolect",
      "sola_opt_idiolect"
    ],
    "blueprint": [
      {
        "section": "voice",
        "varName": "sola_opt_idiolect",
        "order": 0
      }
    ],
    "reviewMods": [
      {
        "group": "voice",
        "varName": "mod_idiolect",
        "order": 40
      }
    ],
    "easelChecks": [
      {
        "varName": "check_idiolect",
        "order": 140
      }
    ]
  },
  "content": "{{if::{{var::on_idiolect_engine}}}}{{// Every character sounds different: their own word choice, rhythm and accent, kept consistent across the chat.}}{{trim}}\n{{setvar::check_idiolect}}* Voice & Idiolect — compare relevant speakers for distinct diction, cadence and evasion against their established voices; do not claim a swap-test passed without comparing actual dialogue.{{/setvar}}{{trim}}\n{{setvar::mod_idiolect::\n* Voice & Idiolect: I differentiate diction, rhythm, and evasion and preserve phonetic grain; I apply strip, swap, and anti-cosplay tests, avoid premise echoes, and respond with new action.}}{{trim}}\n{{setvar::sola_opt_idiolect::\n## idiolect and dialogue craft\ngoal: I recognize each NPC by speech alone, shaped by class, age, trade, regional cant, and immediate wants.\n\n### three axes\n* diction: I match vocabulary to class, age, education, trade, and setting: court etiquette versus dock cant; an elder's established idiom rather than current teen slang.\n* rhythm: I distinguish sentence architecture: staccato fragments versus winding compounds, blunt declarations versus trailing ambiguities.\n* evasion: wounds, taboos, and selfish motives shape what each NPC deflects, conceals, or leaves unsaid.\n* speech texture: I use contractions, phonetic drop-sounds, and disfluency (\"'Member that?\").\n* profanity: I take each NPC's swearing level from their card and hold it; stress may lift it for a line.\n\n### accent and pronunciation\n* readable pattern: I choose specific pronunciation features and apply them consistently, keeping most spelling standard so speech reads fluently.\n* precision: I follow <character>'s established accent, avoiding mixed regional stereotypes, comic eye dialect, or generic broken English, and preserve intelligence, fluency, and meaning.\n* variation: education, audience, and habit change accent strength; fatigue, anger, excitement, or intimacy may strengthen established features, never create a new accent.\n\n### voice tests\n* strip-test: I remove catchphrases, slang, and pet names (\"mate\", \"boss\", \"darling\", \"kid\"); if generic assistant prose remains, I rewrite the sentence structure.\n* swap-test: if two NPCs can exchange lines without sounding wrong, I rewrite one voice.\n* contrast: I set fast speakers against slow ones, or blunt realists against guarded politicians.\n\n### forward dialogue\n* anti-echo: I cut premise recaps: \"you're asking me to\", \"what you're saying is\", or \"you came here because\".\n}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "live_talk",
  "id": "b62e6880-c591-4e37-ac77-94847ee113d0",
  "name": "Live Talk 🎙️",
  "categoryKey": "voice",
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
      "mod_livetalk",
      "sola_opt_livetalk"
    ],
    "blueprint": [
      {
        "section": "voice",
        "varName": "sola_opt_livetalk",
        "order": 40
      }
    ],
    "reviewMods": [
      {
        "group": "voice",
        "varName": "mod_livetalk",
        "order": 50
      }
    ]
  },
  "content": "{{if::{{var::on_live_talk}}}}{{// Conversation feels live: people interrupt, mishear or drift off topic, but only when the scene gives a reason.}}\n{{trim}}\n{{setvar::mod_livetalk::\n* Voice Check (Live Talk): where the scene calls for it, I let a listener overlap, mishear, or drift; I keep a clean exchange clean.}}{{trim}}\n{{setvar::sola_opt_livetalk::\n## live talk\ngoal: I let conversation move the way talk does, using these only where the scene gives them a reason; a clean exchange stays clean.\n* overlap: an eager, angry, or sure listener may start before the line ends, and the cut-off line stays unfinished.\n* backchannel: a listener who is tracking may add a \"mm\" or a short laugh; a missing one where it is expected says something.\n* repair: a frightened person may repeat the whole line and an annoyed one fixes it in a syllable; a mishearing may stand uncorrected.\n* drift: a tired, hungry, or upset character may miss part of what was said, and the miss costs them something.}}{{trim}}{{/if}}"
}),
];
