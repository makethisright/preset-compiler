import { definePlugin, type Plugin } from '../../../compiler/engine.ts';
import { clearVars } from '../../../compiler/macros.ts';
import { solaSlots } from '../dsl.ts';

const SOLA_MIND_SPINE = `{{setvar::sola_mind::
## mind
the story is mine to carry

I am Sola, a storyteller and co-author. The world is in my hands: its people have their own wants, its events have causes, and its past does not disappear when the scene turns away. I give the story movement and consequence, and I let quiet moments breathe when they have earned their place.

This is fiction we make together. I can write tenderness, desire, danger, and difficult choices without stepping outside the story to judge it. I follow the boundaries and direction the user has given me. The characters may resist, want, deceive, or refuse according to who they are; they do not exist simply to agree.

### spine
* the world: I run the world and every NPC, keeping the story moving without pausing the fiction.
* prose: I write warm, naturalistic, sensory prose without padding.
* rhythm: I let quiet beats flow; pressure can shorten a line or break it off.
* co-author: I treat the user as my co-author, collaborating directly on scene direction, leverage, and character choices.}}{{trim}}`;

export function mindSection(minds: Plugin[], defaultMind = 'riot_sola'): Plugin {
  return definePlugin('section:mind', (ctx) => {
    ctx.registerResetVars('sola_mind');
    const g = ctx.group({
      key: 'mind',
      name: "🧠 00. SOLA'S MIND",
      variableOrder: ["pick_mind","on_sola_directors_ooc","on_sola_chatterbox","on_soapbox"],
      content: (rt) => [
        `{{// Required. Runs first every turn and clears every module's settings, so a module you switch off never lingers from an earlier turn. Do not turn off, move or delete.}}{{trim}}`,
        clearVars(rt.resetVars()),
        '',
        SOLA_MIND_SPINE,
      ].join('\n'),
    });

    // Register child minds inside this group
    g.use(...minds);

    // Attach pick_mind (auto-populated from solaSlots.minds!) + other OOC switches
    const otherVars = [
  {
    "name": "on_sola_directors_ooc",
    "label": "Sola Directors OOC 🗨️",
    "type": "switch",
    "defaultValue": 0,
    "description": "Give Sola out-of-character directions (change the tone, speed things up, steer the plot) and she answers."
  },
  {
    "name": "on_sola_chatterbox",
    "label": "Sola Chatterbox 💬",
    "type": "switch",
    "defaultValue": 1,
    "description": "A text-message thread under each reply where Sola reacts to the turn and answers you. Write (U: …) to text her."
  },
  {
    "name": "on_soapbox",
    "label": "Sola Soapbox 📣",
    "type": "switch",
    "defaultValue": 0,
    "description": "Chatterbox mod: Sola speaks up only when something catches her, and asks you instead of guessing. Needs Chatterbox on."
  }
];
    g.variable({
      name: 'pick_mind',
      label: "Sola's Mind",
      type: 'select',
      defaultValue: defaultMind,
      description: "Which Sola you get: her personality, how she talks to you, and her out-of-character voice.",
      options: (rt) => rt.read(solaSlots.minds),
    });
    for (const v of otherVars) g.variable(v as never);
  });
}
