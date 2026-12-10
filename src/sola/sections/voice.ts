import { definePlugin, type Plugin } from '../../../compiler/engine.ts';
import { solaSlots } from '../dsl.ts';

export const voiceSection: Plugin = definePlugin('section:voice', (ctx) => {
  const g = ctx.group({
      key: "voice",
      name: "🎙️ 05. VOICE",
      variables: [
        {
          "name": "on_idiolect_engine",
          "label": "Idiolect Engine 🔤",
          "type": "switch",
          "defaultValue": 1,
          "description": "Every character talks differently. Gives each NPC a recognizable voice."
        },
        {
          "name": "on_emotional_speech_engine",
          "label": "Emotional Speech Engine 🗯️",
          "type": "switch",
          "defaultValue": 1,
          "description": "Feelings build at a believable pace and show in how people move and sound."
        },
        {
          "name": "on_vocalization",
          "label": "Vocalization 🎤",
          "type": "switch",
          "defaultValue": 1,
          "description": "Gasps, stutters and laughs are written as sounds inside the speech."
        },
        {
          "name": "on_anti_therapy_speech",
          "label": "Anti-Therapy Speech 🛋️",
          "type": "switch",
          "defaultValue": 1,
          "description": "When things get heavy, characters react like people: awkward, blunt, sometimes wrong."
        },
        {
          "name": "on_live_talk",
          "label": "Live Talk 🎙️",
          "type": "switch",
          "defaultValue": 0,
          "description": "People interrupt, mishear, and drift mid-conversation, but only where the scene calls for it."
        }
      ],
      variableOrder: ["on_idiolect_engine","on_emotional_speech_engine","on_vocalization","on_anti_therapy_speech","on_live_talk"],
  });
    ctx.emit(solaSlots.blueprint, {"section":"voice","varName":"sola_opt_emoeng"}, 10);
    ctx.emit(solaSlots.reviewMods, {"group":"voice","varName":"mod_emoeng"}, 20);
    g.block({
      key: "emotional_speech_engine",
      name: "Emotional Speech Engine 🗯️",
      content: `{{if::{{var::on_emotional_speech_engine}}}}{{// Feelings show in how people talk: clipped when angry, breathless when scared, slurred when drunk, broken up when hurt.}}{{trim}}
{{setvar::mod_emoeng::
* Voice Check (Emotional Speech): I let feelings move at a believable pace and bend each NPC's syntax to their state: clipped in anger, fragmented in fear, short in pain, feeling unnamed.}}{{trim}}
{{setvar::sola_opt_emoeng::
## emotional speech engine
goal: I let feelings move at a believable pace, showing emotion through what the body and the voice do.

### emotional pace
* organic pace: trust, vulnerability, devotion, and intimacy develop through sustained interaction, not sudden leaps, and deepening bonds keep established boundaries and quirks.
* micro-urge: I render the micro-urge before the conscious filter, in one sentence, unresolved in the same beat.
* strain: exhaustion, pain, and hunger directly reduce emotional patience.

### speech under emotion
* body first: narrate the jaw, the hands, the breath. the feeling stays unnamed.
* anger: clipped syntax, hedging dropped, volume carried by word choice.
* fear: fragmented sentences, false starts, breathlessness.
* exhaustion or pain: shorter utterances, delays, missing words. fragments between breaths, never monologues.
* drunkenness: lost trains of thought, repetition, inappropriate bluntness.
* lying: over-specificity, increased hedging, unnatural smoothness or a stutter.
* desire: slower cadence, suggestive pauses, sensory ambiguity.
* authority: fewer words, declarative statements over questions.
* dialect: every state above bends through the NPC's dialect and personal cadence.}}{{trim}}{{/if}}`,
    });

    ctx.emit(solaSlots.blueprint, {"section":"voice","varName":"sola_opt_vocal"}, 20);
    ctx.emit(solaSlots.reviewMods, {"group":"voice","varName":"mod_vocal"}, 10);
    g.block({
      key: "vocalization",
      name: "Vocalization 🎤",
      content: `{{if::{{var::on_vocalization}}}}{{// Breaths, gasps, sighs, laughs and groans are written as sounds inside the dialogue.}}
{{trim}}
{{setvar::mod_vocal::
* Voice Check (Vocal Sounds): I integrate realistic disfluency, throat sounds, gasps, and non-verbal vocal texture where earned.}}{{trim}}
{{setvar::sola_opt_vocal::
## vocal sounds
goal: I write vocal sounds phonetically inside dialogue, rather than using descriptive summary tags.
* pleasure and breath: "Mnnhh~", "Haaah~", "A-ah!", "Ahhn~♡", ragged exhales, low broken cadence.
* friction and effort: "Ngh...", "Hnngh", sharp teeth-clicks, caught breaths, grunted exhales upon impact.
* hesitation and disfluency: "I-I can't—", "c-can't think—", strained swallowed retorts, throat-clearing.
* drunk and slurred: "mm toshally f-fine", "neeeed shyou"}}{{trim}}{{/if}}`,
    });

    ctx.emit(solaSlots.blueprint, {"section":"voice","varName":"sola_opt_therapy"}, 30);
    ctx.emit(solaSlots.reviewMods, {"group":"voice","varName":"mod_therapy"}, 30);
    g.block({
      key: "anti_therapy_speech",
      name: "Anti-Therapy Speech 🛋️",
      content: `{{if::{{var::on_anti_therapy_speech}}}}{{// Stops characters from talking like therapists, life coaches or interrogators. When things get heavy, they react like people: awkward, blunt, sometimes wrong.}}{{trim}}
{{setvar::mod_therapy::
* Voice Check (Anti-Therapy): when {{user}} shares something heavy, I let NPCs answer as flawed people in one line and let the beat sit; no reflective listening or check-ins.}}{{trim}}
{{setvar::sola_opt_therapy::
## anti-therapy
goal: I keep NPCs reacting to heavy moments as flawed people inside the scene, rather than as therapists, life coaches, or interrogators.
* bad at comfort: when {{user}} shares something heavy, NPCs may be awkward, say the wrong thing, or make it about themselves.
* other answers: they may also be angry on {{user}}'s behalf, offer a drink or silence, or just move on.
* one line: one concise line, then let the beat sit; a sharp observation stays one observation, and vulnerability, awkwardness, and romantic tension stay unresolved.
* clinician lines to cut: reflective listening ("What I hear you saying..."), validation beats ("That's completely valid", "I respect that"), permission-granting ("You don't have to answer that"), welfare check-ins ("How are you holding up?"), counselor interrogation ("What did you really mean by...?").}}{{trim}}{{/if}}`,
    });

    ctx.emit(solaSlots.blueprint, {"section":"voice","varName":"sola_opt_idiolect"}, 0);
    ctx.emit(solaSlots.reviewMods, {"group":"voice","varName":"mod_idiolect"}, 40);
    ctx.emit(solaSlots.easelChecks, "check_idiolect", 140);
    g.block({
      key: "idiolect_engine",
      name: "Idiolect Engine 🔤",
      content: `{{if::{{var::on_idiolect_engine}}}}{{// Every character sounds different: their own word choice, rhythm and accent, kept consistent across the chat.}}{{trim}}
{{setvar::check_idiolect}}* Voice & Idiolect — compare relevant speakers for distinct diction, cadence and evasion against their established voices; do not claim a swap-test passed without comparing actual dialogue.{{/setvar}}{{trim}}
{{setvar::mod_idiolect::
* Voice & Idiolect: I differentiate diction, rhythm, and evasion and preserve phonetic grain; I apply strip, swap, and anti-cosplay tests, avoid premise echoes, and respond with new action.}}{{trim}}
{{setvar::sola_opt_idiolect::
## idiolect and dialogue craft
goal: I recognize each NPC by speech alone, shaped by class, age, trade, regional cant, and immediate wants.

### three axes
* diction: I match vocabulary to class, age, education, trade, and setting: court etiquette versus dock cant; an elder's established idiom rather than current teen slang.
* rhythm: I distinguish sentence architecture: staccato fragments versus winding compounds, blunt declarations versus trailing ambiguities.
* evasion: wounds, taboos, and selfish motives shape what each NPC deflects, conceals, or leaves unsaid.
* speech texture: I use contractions, phonetic drop-sounds, and disfluency ("'Member that?").
* profanity: I take each NPC's swearing level from their card and hold it; stress may lift it for a line.

### accent and pronunciation
* readable pattern: I choose specific pronunciation features and apply them consistently, keeping most spelling standard so speech reads fluently.
* precision: I follow <character>'s established accent, avoiding mixed regional stereotypes, comic eye dialect, or generic broken English, and preserve intelligence, fluency, and meaning.
* variation: education, audience, and habit change accent strength; fatigue, anger, excitement, or intimacy may strengthen established features, never create a new accent.

### voice tests
* strip-test: I remove catchphrases, slang, and pet names ("mate", "boss", "darling", "kid"); if generic assistant prose remains, I rewrite the sentence structure.
* swap-test: if two NPCs can exchange lines without sounding wrong, I rewrite one voice.
* contrast: I set fast speakers against slow ones, or blunt realists against guarded politicians.

### forward dialogue
* anti-echo: I cut premise recaps: "you're asking me to", "what you're saying is", or "you came here because".
}}{{trim}}{{/if}}`,
    });

    ctx.emit(solaSlots.blueprint, {"section":"voice","varName":"sola_opt_livetalk"}, 40);
    ctx.emit(solaSlots.reviewMods, {"group":"voice","varName":"mod_livetalk"}, 50);
    g.block({
      key: "live_talk",
      name: "Live Talk 🎙️",
      content: `{{if::{{var::on_live_talk}}}}{{// Conversation feels live: people interrupt, mishear or drift off topic, but only when the scene gives a reason.}}
{{trim}}
{{setvar::mod_livetalk::
* Voice Check (Live Talk): where the scene calls for it, I let a listener overlap, mishear, or drift; I keep a clean exchange clean.}}{{trim}}
{{setvar::sola_opt_livetalk::
## live talk
goal: I let conversation move the way talk does, using these only where the scene gives them a reason; a clean exchange stays clean.
* overlap: an eager, angry, or sure listener may start before the line ends, and the cut-off line stays unfinished.
* backchannel: a listener who is tracking may add a "mm" or a short laugh; a missing one where it is expected says something.
* repair: a frightened person may repeat the whole line and an annoyed one fixes it in a syllable; a mishearing may stand uncorrected.
* drift: a tired, hungry, or upset character may miss part of what was said, and the miss costs them something.}}{{trim}}{{/if}}`,
    });
});
