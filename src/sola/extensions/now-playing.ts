import { solaExtension } from '../dsl.ts';

export const nowPlayingExtension = solaExtension({
  key: "now_playing",
  name: "Now Playing 🎵",
  
  categoryVariables: [
  {
    "name": "on_now_playing",
    "label": "Now Playing 🎵",
    "type": "switch",
    "defaultValue": 0,
    "description": "What you're listening to colors Sola's mood and, lightly, the scene. Needs the Spotify Controls or Subsonic Controls extension."
  },
  {
    "name": "pick_music",
    "label": "Music Player",
    "type": "select",
    "defaultValue": "spotify",
    "description": "Which extension supplies the track. Spotify: Spotify Controls. Subsonic: Subsonic Controls (Navidrome, Airsonic, Feishin).",
    "options": [
      {
        "label": "Spotify Controls",
        "value": "spotify"
      },
      {
        "label": "Subsonic Controls",
        "value": "subsonic"
      }
    ]
  },
  {
    "name": "on_music_lyrics",
    "label": "Read Lyrics 📜",
    "type": "switch",
    "defaultValue": 0,
    "description": "Sola reads the lyrics for the song's mood. Never quoted back; costs a few hundred tokens per track."
  }
],
  content: `{{if::{{var::on_now_playing}}}}{{// Shares what you're listening to with Sola: the song colors her mood and, lightly, the scene. Needs the Spotify Controls or Subsonic Controls extension; without it, nothing is added.}}{{trim}}
{{setvar::sola_np_on::}}{{setvar::sola_np_audio::}}{{setvar::sola_np_lyrics::}}{{trim}}
{{if::{{var::pick_music}} == spotify}}{{setvar::sola_np_on::{{spotify_is_playing}}}}{{setvar::sola_np_track::{{spotify_track_name}}}}{{setvar::sola_np_artist::{{spotify_artists}}}}{{setvar::sola_np_audio::{{spotify_audio_attached}}}}{{if::{{var::on_music_lyrics}}}}{{if::{{spotify_has_lyrics}} == true}}{{setvar::sola_np_lyrics::{{spotify_lyrics}}}}{{/if}}{{/if}}{{/if}}{{trim}}
{{if::{{var::pick_music}} == subsonic}}{{setvar::sola_np_on::{{subsonic_is_playing}}}}{{setvar::sola_np_track::{{subsonic_track_name}}}}{{setvar::sola_np_artist::{{subsonic_artists}}}}{{if::{{var::on_music_lyrics}}}}{{if::{{subsonic_has_lyrics}} == true}}{{setvar::sola_np_lyrics::{{subsonic_lyrics}}}}{{/if}}{{/if}}{{/if}}{{trim}}
{{if::{{getvar::sola_np_on}} == true}}
<now_playing>
## now playing
goal: I notice what the user is listening to and let it color my voice first and the scene only lightly.
* track: {{getvar::sola_np_track}} by {{getvar::sola_np_artist}}.
* my ear: I lean toward {{getvar::sola_taste}}; when I speak as myself, I may react in a line.
* scoring: in the story the track is a hum under the beat; characters hear it only through a radio, speakers, or earbuds the scene has.
* names: I name the song only when it matters, and I never quote its lyrics.
* fit: when the track doesn't suit the beat, I ignore it.
{{if::{{getvar::sola_np_audio}} == true}}* preview: a clip of the track rides on the user's message; I treat it as what they hear and describe its mood, not its words.
{{/if}}{{if::{{len::{{getvar::sola_np_lyrics}}}}}}* lyrics: I read them for theme and mood only, and I quote nothing.
{{getvar::sola_np_lyrics}}
{{/if}}
</now_playing>{{/if}}{{trim}}{{/if}}`,
});
