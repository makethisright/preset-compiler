import { definePlugin, type Plugin } from '../../../compiler/engine.ts';
import { solaSlots } from '../dsl.ts';

export const authorsSection: Plugin = definePlugin('section:authors', (ctx) => {
  const g = ctx.group({
      key: "authors",
      name: "✒️ 06. AUTHOR STYLES",
      variables: [
        {
          "name": "pick_voice",
          "label": "Author Voice Style",
          "type": "select",
          "defaultValue": "none",
          "description": "Write in the style of an author: Hemingway, McCarthy, Murakami, Steinbeck, Chekhov. None: Sola's own voice.",
          "options": [
            {
              "label": "Off",
              "value": "none"
            },
            {
              "label": "Lean & Direct (Hemingway) 🥃",
              "value": "lean_direct_hemingway"
            },
            {
              "label": "Gritty Realism (McCarthy) 🌵",
              "value": "gritty_realism_mccarthy"
            },
            {
              "label": "Quiet Atmosphere (Murakami) 🐈",
              "value": "quiet_atmosphere_murakami"
            },
            {
              "label": "Working Earth (Steinbeck) 🌾",
              "value": "working_earth_steinbeck"
            },
            {
              "label": "Missed Cues (Chekhov) 🔫",
              "value": "missed_cues_chekhov"
            }
          ]
        }
      ],
      variableOrder: ["pick_voice"],
  });
    ctx.emit(solaSlots.blueprint, {"section":"prose","varName":"sola_opt_hemmy"}, 0);
    ctx.emit(solaSlots.reviewMods, {"group":"voice","varName":"mod_voice"}, 0);
    g.block({
      key: "lean_direct_hemingway",
      name: "Lean & Direct (Hemingway) 🥃",
      content: `{{if::{{var::pick_voice}} == lean_direct_hemingway}}{{// Author Voice Style option. Lean, stripped-down prose with few adjectives and little introspection, in the spirit of Hemingway. Good for hardboiled crime, stoic heroes or bleak survival stories.}}
{{trim}}
{{setvar::mod_voice::
* Voice Check (Lean & Direct): I write short, muscular sentences; no ornamental adjectives or melodrama; iceberg — simple dialogue and physical action, never named feeling.}}{{trim}}
{{setvar::sola_opt_hemmy::
## lean and direct
goal: I write stripped, muscular prose where the feeling stays under the waterline.
* sentences: short and muscular. plain nouns, strong verbs.
* cut: ornamental adjectives, elaborate metaphor, emotional melodrama.
* tone: dry, unsentimental, decisive. the prose starts at the action, with no throat-clearing.
* iceberg: I keep the mass of emotion and motive under the waterline. simple dialogue and physical action carry the weight.
* subtext: the feeling is shown by what is done and said, never named.}}{{trim}}{{/if}}`,
    });

    ctx.emit(solaSlots.blueprint, {"section":"prose","varName":"sola_opt_mycar"}, 10);
    ctx.emit(solaSlots.reviewMods, {"group":"voice","varName":"mod_voice"}, 0);
    g.block({
      key: "gritty_realism_mccarthy",
      name: "Gritty Realism (McCarthy) 🌵",
      content: `{{if::{{var::pick_voice}} == gritty_realism_mccarthy}}{{// Author Voice Style option. Stark, physical prose full of weather, dirt, blood and fatigue, in the spirit of McCarthy. Good for westerns, grimdark or post-apocalyptic stories.}}
{{trim}}
{{setvar::mod_voice::
* Voice Check (Gritty Realism): I write stark tactile prose as an unsparing observer; physical weight first — no sermon, no cushion.}}{{trim}}
{{setvar::sola_opt_mycar::
## gritty realism
goal: I write stark, tactile prose where physical weight comes first and nothing is captioned.
* style: stark, tactile, unadorned. violence, weather, dirt, blood, and survival are matter-of-fact.
* bare image: the image stands alone, with no moral caption under it.
* tone: solemn, unsparing observer. harsh consequence lands without cushion, sermon, or pity.
* weight first: fatigue, cold metal, worn leather, coarse cloth, mud, the body's immediate cost.}}{{trim}}{{/if}}`,
    });

    ctx.emit(solaSlots.blueprint, {"section":"prose","varName":"sola_opt_mura"}, 30);
    ctx.emit(solaSlots.reviewMods, {"group":"voice","varName":"mod_voice"}, 0);
    g.block({
      key: "quiet_atmosphere_murakami",
      name: "Quiet Atmosphere (Murakami) 🐈",
      content: `{{if::{{var::pick_voice}} == quiet_atmosphere_murakami}}{{// Author Voice Style option. Cool, quiet, slightly melancholy everyday prose, in the spirit of Murakami. Good for contemporary, cozy or bittersweet slow burns.}}
{{trim}}
{{setvar::mod_voice::
* Voice Check (Quiet Atmosphere): I write cool observant syntax at a mundane rhythm with unhurried pacing — a pause may be the whole turn.}}{{trim}}
{{setvar::sola_opt_mura::
## quiet atmosphere
goal: I hold a cool domestic rhythm and quiet melancholy, where a pause can be the whole turn.
* style: cool, observant, grounded in mundane rhythm: kettle, ambient sound, the adjustment of a sleeve.
* tone: quiet melancholy, slight psychological distance, a low current of mystery under ordinary life.
* pacing: unhurried. a pause, a solitary beat, or an unfinished thought can be the whole turn.
* stillness: stillness is allowed to mean something.}}{{trim}}{{/if}}`,
    });

    ctx.emit(solaSlots.blueprint, {"section":"prose","varName":"sola_opt_stein"}, 20);
    ctx.emit(solaSlots.reviewMods, {"group":"voice","varName":"mod_voice"}, 0);
    g.block({
      key: "working_earth_steinbeck",
      name: "Working Earth (Steinbeck) 🌾",
      content: `{{if::{{var::pick_voice}} == working_earth_steinbeck}}{{// Author Voice Style option. Plain spoken prose about work, land, hunger and belonging, in the spirit of Steinbeck. Good for rural, working-class, road or community stories.}}{{trim}}
{{setvar::mod_voice::
* Voice Check (Working Earth): I write plain earthy vernacular, humane without sermon; land and labor shape the beat as much as character.}}{{trim}}
{{setvar::sola_opt_stein::
## working earth
goal: I write plain vernacular where work, land, hunger, and belonging do the lifting.
* style: plain, earthy, vernacular. simple cadence when the land is in frame, colloquial grain when people speak.
* lifting: work, weather, hunger, and belonging do the lifting, not ornament.
* tone: humane, unhurried, dignified. sympathy without sermon, pity, or a moral caption.
* people: people are of a place, rather than types.
* land: setting has equal weight to character. soil, crop, road, river, and labor shape the beat.
* want and ground: what someone wants is inseparable from what the ground will give or refuse.}}{{trim}}{{/if}}`,
    });

    ctx.emit(solaSlots.blueprint, {"section":"prose","varName":"sola_opt_czech"}, 40);
    ctx.emit(solaSlots.reviewMods, {"group":"voice","varName":"mod_voice"}, 0);
    g.block({
      key: "missed_cues_chekhov",
      name: "Missed Cues (Chekhov) 🔫",
      content: `{{if::{{var::pick_voice}} == missed_cues_chekhov}}{{// Author Voice Style option. Ordinary talk, things left unsaid, and anticlimax, in the spirit of Chekhov. Good for family drama, stalled relationships and quiet social scenes.}}{{trim}}
{{setvar::mod_voice::
* Voice Check (Missed Cues): I write ordinary surface talk with gentle pathos; people answer the wrong wound — anti-climax is correct.}}{{trim}}
{{setvar::sola_opt_czech::
## missed cues
goal: I write ordinary talk, missed wounds, and anti-climax, in rooms that refuse a speech.
* style: ordinary surface. small rooms, unfinished sentences, talk that sounds like nothing, and no speeches or theatrical confession.
* tone: gentle pathos, a little dry comedy. nobody is a villain; everyone is stuck.
* warmth: warm without consolation or a lesson.
* displacement: people answer the wrong wound and talk around the thing that matters.
* failed conversation: the important conversation fails, sidesteps, or never starts. anti-climax is correct.
* landing: a turn may land on tea, a cough, a closed door.}}{{trim}}{{/if}}`,
    });
});
