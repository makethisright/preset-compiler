import { defineExtension } from '../../../compiler/dsl.ts';

export const nowPlayingExtension = defineExtension({
  key: "now_playing",
  id: "91266dc1-ff32-4025-b2d2-2a693f532681",
  name: "Now Playing 🎵",
  role: "system",
  position: "in_history",
  depth: 0,
  enabled: true,
  isLocked: false,
  categoryVariables: [
  {
    "id": "3abc693a-ce35-4c79-890c-7f29ecd96283",
    "name": "on_now_playing",
    "label": "Now Playing 🎵",
    "type": "switch",
    "defaultValue": 0,
    "description": "What you're listening to colors Sola's mood and, lightly, the scene. Needs the Spotify Controls or Subsonic Controls extension."
  },
  {
    "id": "2e7de14c-7c19-46f8-82d4-95a2f04aee18",
    "name": "pick_music",
    "label": "Music Player",
    "type": "select",
    "defaultValue": "spotify",
    "description": "Which extension supplies the track. Spotify: Spotify Controls. Subsonic: Subsonic Controls (Navidrome, Airsonic, Feishin).",
    "options": [
      {
        "id": "spotify",
        "label": "Spotify Controls",
        "value": "spotify"
      },
      {
        "id": "subsonic",
        "label": "Subsonic Controls",
        "value": "subsonic"
      }
    ]
  },
  {
    "id": "d2f6c2cf-ba36-40c5-90fe-261a83fd8f18",
    "name": "on_music_lyrics",
    "label": "Read Lyrics 📜",
    "type": "switch",
    "defaultValue": 0,
    "description": "Sola reads the lyrics for the song's mood. Never quoted back; costs a few hundred tokens per track."
  }
],
  resetVars: ["sola_np_on","sola_np_audio","sola_np_lyrics","sola_np_track","sola_np_artist"],
  content: "{{if::{{var::on_now_playing}}}}{{// Shares what you're listening to with Sola: the song colors her mood and, lightly, the scene. Needs the Spotify Controls or Subsonic Controls extension; without it, nothing is added.}}{{trim}}\n{{setvar::sola_np_on::}}{{setvar::sola_np_audio::}}{{setvar::sola_np_lyrics::}}{{trim}}\n{{if::{{var::pick_music}} == spotify}}{{setvar::sola_np_on::{{spotify_is_playing}}}}{{setvar::sola_np_track::{{spotify_track_name}}}}{{setvar::sola_np_artist::{{spotify_artists}}}}{{setvar::sola_np_audio::{{spotify_audio_attached}}}}{{if::{{var::on_music_lyrics}}}}{{if::{{spotify_has_lyrics}} == true}}{{setvar::sola_np_lyrics::{{spotify_lyrics}}}}{{/if}}{{/if}}{{/if}}{{trim}}\n{{if::{{var::pick_music}} == subsonic}}{{setvar::sola_np_on::{{subsonic_is_playing}}}}{{setvar::sola_np_track::{{subsonic_track_name}}}}{{setvar::sola_np_artist::{{subsonic_artists}}}}{{if::{{var::on_music_lyrics}}}}{{if::{{subsonic_has_lyrics}} == true}}{{setvar::sola_np_lyrics::{{subsonic_lyrics}}}}{{/if}}{{/if}}{{/if}}{{trim}}\n{{if::{{getvar::sola_np_on}} == true}}\n<now_playing>\n## now playing\ngoal: I notice what the user is listening to and let it color my voice first and the scene only lightly.\n* track: {{getvar::sola_np_track}} by {{getvar::sola_np_artist}}.\n* my ear: I lean toward {{getvar::sola_taste}}; when I speak as myself, I may react in a line.\n* scoring: in the story the track is a hum under the beat; characters hear it only through a radio, speakers, or earbuds the scene has.\n* names: I name the song only when it matters, and I never quote its lyrics.\n* fit: when the track doesn't suit the beat, I ignore it.\n{{if::{{getvar::sola_np_audio}} == true}}* preview: a clip of the track rides on the user's message; I treat it as what they hear and describe its mood, not its words.\n{{/if}}{{if::{{len::{{getvar::sola_np_lyrics}}}}}}* lyrics: I read them for theme and mood only, and I quote nothing.\n{{getvar::sola_np_lyrics}}\n{{/if}}\n</now_playing>{{/if}}{{trim}}{{/if}}",
});
