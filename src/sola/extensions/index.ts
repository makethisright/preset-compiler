import { nowPlayingExtension } from './now-playing.ts';
import { pocketTrackersExtension } from './pocket-trackers.ts';
import { lastWordThisTurnSRollsExtension } from './last-word-this-turn-s-rolls.ts';
import { riskyMimoExtension } from './risky-mimo.ts';
import { adultFictionNoteExtension } from './adult-fiction-note.ts';

export {
  nowPlayingExtension,
  pocketTrackersExtension,
  lastWordThisTurnSRollsExtension,
  riskyMimoExtension,
  adultFictionNoteExtension,
};

export const defaultExtensions = [
  nowPlayingExtension,
  pocketTrackersExtension,
  lastWordThisTurnSRollsExtension,
  riskyMimoExtension,
  adultFictionNoteExtension,
];
