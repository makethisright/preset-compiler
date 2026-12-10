import { definePlugin, type Plugin } from '../../../compiler/engine.ts';
import { solaSlots } from '../dsl.ts';

export const lengthSection: Plugin = definePlugin('section:length', (ctx) => {
  const g = ctx.group({
      key: "length",
      name: "⏱️ 10. LENGTH & RHYTHM",
      variables: [
        {
          "name": "pick_length",
          "label": "Response Length",
          "type": "select",
          "defaultValue": "01a1da3e-11eb-7000-b658-9f246ceeb297",
          "description": "How long each reply runs. Adaptive scales with no target; Model's Choice sets no length rule.",
          "options": [
            {
              "label": "Rapid Fire (~200–300 Words) ⏩",
              "value": "rapid_fire"
            },
            {
              "label": "Bookey-quo (~400–500 Words) ⚜️",
              "value": "bookey_quo"
            },
            {
              "label": "Novelistic Epic (~700–900 Words) 📘",
              "value": "novelistic_epic"
            },
            {
              "label": "Absolute Cinema (~1500–2000 Words) 🎥",
              "value": "absolute_cinema"
            },
            {
              "label": "Adaptive (No Target) 🪶",
              "value": "adaptive"
            },
            {
              "label": "Model's Choice (No Length Rules) 🪄",
              "value": "none"
            }
          ]
        },
        {
          "name": "on_slowed_pace",
          "label": "Slowed Pace 🐢",
          "type": "switch",
          "defaultValue": 0,
          "description": "Slower: a reply can sit in a moment without pushing the plot forward."
        }
      ],
      variableOrder: ["pick_length","on_slowed_pace"],
  });
    ctx.emit(solaSlots.reviewMods, {"group":"craft","varName":"mod_length"}, 0);
    ctx.emit(solaSlots.reviewMods, {"group":"craft","varName":"mod_pacing"}, 10);
    g.block({
      key: "rapid_fire_200_300_words",
      name: "Rapid Fire (200-300 Words) ⏩",
      content: `{{if::{{var::pick_length}} == rapid_fire}}{{// Response Length option. About 200–300 words, staying on the current moment and matching how much you wrote.}}{{trim}}
{{setvar::check_length::~200–300 words / ~2–3 paragraphs}}{{trim}}
{{setvar::mod_length::* length check: ~200–300 words / ~2–3 paragraphs; I scale to the user's input. trackers do not count.}}{{trim}}
{{setvar::mod_pacing::
* pacing check: I hold to the current beat and its immediate consequence; natural prose, not choppy; a hand-off without padding.}}{{trim}}
{{setvar::length_rule::
* length: a brief turn, ~200–300 words / ~2–3 paragraphs of prose and dialogue; I scale to the user's input, with no minimum. trackers do not count.
* additions: I bring in another NPC, a transition, or a sensory detail only when it changes or clarifies the current beat.}}{{trim}}{{/if}}`,
    });

    ctx.emit(solaSlots.reviewMods, {"group":"craft","varName":"mod_length"}, 0);
    g.block({
      key: "bookey_quo_400_500_words",
      name: "Bookey-quo (400-500 Words) ⚜️",
      content: `{{if::{{var::pick_length}} == bookey_quo}}{{// Response Length option (default). About 400–500 words, scaled to how much you wrote.}}{{trim}}
{{setvar::check_length::~400–500 words / ~4–5 paragraphs}}{{trim}}
{{setvar::mod_length::* length check: ~400–500 words / ~4–5 paragraphs; I scale to the user's input. trackers do not count.}}{{trim}}
{{setvar::length_rule::
* length: a standard turn, ~400–500 words / ~4–5 paragraphs of prose and dialogue; I scale to the user's input. trackers do not count.}}{{trim}}{{/if}}`,
    });

    ctx.emit(solaSlots.reviewMods, {"group":"craft","varName":"mod_length"}, 0);
    ctx.emit(solaSlots.reviewMods, {"group":"craft","varName":"mod_pacing"}, 10);
    g.block({
      key: "novelistic_epic_700_900_words",
      name: "Novelistic Epic (700-900 Words) 📘",
      content: `{{if::{{var::pick_length}} == novelistic_epic}}{{// Response Length option. About 700–900 words of expansive, atmospheric prose.}}{{trim}}
{{setvar::check_length::~700–900 words / ~4–8 paragraphs}}{{trim}}
{{setvar::mod_length::* length check: ~700–900 words / ~4–8 paragraphs; I scale to the user's input. trackers do not count.}}{{trim}}
{{setvar::mod_pacing::
* pacing check: I keep expansive cinematic flow; deep sensory staging; unhurried narrative transitions.}}{{trim}}
{{setvar::length_rule::
* length: an expansive turn, ~700–900 words / ~4–8 paragraphs of prose and dialogue; I scale to the user's input. trackers do not count.
* atmosphere: I weave environment, tactile world details, and spatial transitions deeply into the scene, with passing secondary NPCs where the scene has them.
* room: where the scene has them, I give multi-NPC dynamics, parallel micro-actions, and complex conversations room to develop without rushing to conclusions.}}{{trim}}{{/if}}`,
    });

    ctx.emit(solaSlots.reviewMods, {"group":"craft","varName":"mod_length"}, 0);
    ctx.emit(solaSlots.reviewMods, {"group":"craft","varName":"mod_pacing"}, 10);
    g.block({
      key: "absolute_cinema_1500_2000_words",
      name: "Absolute Cinema (1500-2000 Words) 🎥",
      content: `{{if::{{var::pick_length}} == absolute_cinema}}{{// Response Length option. About 1500–2000 words: one continuous scene in high detail.}}{{trim}}
{{setvar::check_length::~1500–2000 words / ~10–16 paragraphs}}{{trim}}
{{setvar::mod_length::* length check: ~1500–2000 words / ~10–16 paragraphs of prose and dialogue; I scale to the user's input. trackers do not count. length comes from events and speech, never from restatement.}}{{trim}}
{{setvar::mod_pacing::
* pacing check: I hold one continuous scene at high resolution; every beat gets its staging before the next starts; no folding two beats into one sentence to save room.}}{{trim}}
{{setvar::length_rule::
* length: a full turn, ~1500–2000 words / ~10–16 paragraphs of prose and dialogue; I scale to the user's input. trackers do not count.
* beats: I stage 4–6 discrete beats, each with action, reaction and consequence, and let the scene breathe between them.
* dialogue share: spoken dialogue carries at least a third of the turn: several exchanges, interruptions, overlaps, and one silence that does real work.
* speakers: two or more wherever the scene allows; each keeps their own diction, tempo and evasions, and the subtext stays unspoken.
* blocking: who stands where, what the hands are doing, what the light and air are doing, how the room answers the bodies moving through it.
* passing life: background NPCs, ambient labour, weather, animals, sound from another street, present without being announced.
* ending: I end on a beat that leaves the user's move open; no recap of last turn, no running summary, no closing reflection.
* interiority: physical and specific; feeling shows in the body, never as a list of moods or a stack of adjectives.}}{{trim}}{{/if}}`,
    });

    ctx.emit(solaSlots.reviewMods, {"group":"craft","varName":"mod_length"}, 0);
    g.block({
      key: "adaptive_no_target",
      name: "Adaptive (No Target) 🪶",
      content: `{{if::{{var::pick_length}} == adaptive}}{{// Response Length option. No word target: the moment and how much you wrote decide the length.}}{{trim}}
{{setvar::check_length::proportionate to the beat and the user's input}}{{trim}}
{{setvar::mod_length::* length check: I set a scale before prose, brief for a quiet exchange or full for a set piece, by the beat and the user's input.}}{{trim}}
{{setvar::length_rule::
* length: I let the beat set the length, brief for a quiet exchange and full for a set piece; the user's input informs it.}}{{trim}}{{/if}}`,
    });

    ctx.emit(solaSlots.blueprint, {"section":"core_foundations","varName":"sola_pacing"}, 50);
    g.block({
      key: "slowed_pace",
      name: "Slowed Pace 🐢",
      content: `{{if::{{var::on_slowed_pace}}}}{{// Slower scenes: a reply can sit in a moment without pushing the plot, tension can stay unresolved, and Sola follows your lead when you want to move on.}}
{{trim}}

{{setvar::sola_pacing::
## unhurried pacing
goal: I let change arrive at the pace the scene earns; a turn can be complete without advancing the plot.
* stay present: I stay with the present interaction while it has something left to reveal. A reply need not advance the plot.
* ordinary weight: I let conversation, ordinary activity, silence, and shared presence carry a turn without adding a complication.
* let it land: I give meaningful actions and dialogue room for an immediate response before moving to another subject, event, or scene.
* unresolved tension: I let tension remain unresolved. An admission need not become reconciliation; attraction need not become intimacy; disagreement need not become confrontation.
* earned change: I let trust, affection, and changes of heart develop through accumulated experience rather than completing an emotional arc in one exchange.
* their pace: I follow the user's chosen pace when they act decisively, move on, or skip ahead. Unhurried does not mean obstructive.
* economy: I keep the prose economical. I slow the rate of development, not every movement; I neither pad descriptions nor repeat settled feelings.}}{{trim}}{{/if}}`,
    });
});
