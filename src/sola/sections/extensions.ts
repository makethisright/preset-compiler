import { definePlugin, type Plugin } from '../../../compiler/engine.ts';

export function extensionsSection(extensions: Plugin[]): Plugin {
  return definePlugin('section:extensions', (ctx) => {
    const g = ctx.group({
      key: "extensions",
      name: "🔌 16. EXTENSIONS",
      variableOrder: ["on_now_playing","pick_music","on_music_lyrics","on_pocket_trackers"],
    });
    g.use(...extensions);

  });
}
