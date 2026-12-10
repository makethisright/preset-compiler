import { solaTracker } from '../dsl.ts';

export const solaSBoardTracker = solaTracker({
  key: "sola_s_board",
  name: "Sola's Board ♟️",
  switchName: "on_sola_s_board",
  switchLabel: "Sola’s Board ♟️",
  description: "A chessboard of the wider story: factions, plots and people moving while you're elsewhere.",
  defaultEnabled: true,
  optVar: "sola_opt_board",
  drawerOrder: 10,
  content: `{{if::{{var::on_sola_s_board}}}}{{// A chessboard card of the wider story: people, factions and plots moving off-screen while you're elsewhere. Sola decides when they act.}}{{trim}}
{{setvar::sola_opt_board::
## sola's board
goal: I keep a living board of people, factions, and threads moving beyond the current scene.

### continuity and activity
* membership: I add only pieces I have an active reason to follow, remove those I stop tracking, and keep at most 32.
* activity: I decide when off-screen pieces have reason to act, move, or stay still, following established circumstances, knowledge, motives, and opportunities.
* notes: I state each piece's current activity in its brief note, updating it when that activity changes.
* intent: I record an established plan or intention as a piece's aim, not as an event guaranteed to happen.

### squares
* position: I use the 64 squares A1–H8 to show how close each piece is to affecting the current story.
* center: D4, D5, E4, and E5 are closest and hold up to four pieces each; every outer square holds at most one.
* movement: I change a piece's square when its connection to the current story changes.

### piece types
* influence: I choose each type by how the piece currently influences the story, changing it when that influence changes.
* pawn: I use it for a small, direct move.
* knight: I use it for an indirect or unexpected route.
* bishop: I use it for shaping what people believe or understand.
* rook: I use it for acting through an established position, place, institution, law, or resource.
* queen: I use it for moving across several parts of the story, connecting people or threads.
* king: I use it for drawing other pieces into motion through its choices, condition, or fate.

### colors and changes
* effect: I give each piece one color by its current effect on the story as a whole, changing it when that effect changes.
* white: I use it for opening a possibility, path, connection, or chance for change.
* black: I use it for pressure, obstacles, threats, or narrowing paths.
* allegiance: I can assign either color to any person or faction.
* markers: a new piece is marked new, and a moved piece carries its previous square, on that board only, cleared on the next.

### knowledge
* scope: I view developments beyond the current scene; the user may peek at the board.

### output
* rows: I write one line per active piece, separating fields with literal vertical bars.
* note limit: I keep each note within 200 characters.
* notation: I write squares as A1 through H8, and types and colors in lowercase.
* last field: new for an added piece, or from and its previous square for a piece that moved since the last board.
* empty board: I write empty opening and closing tags when no pieces are active.

### output format
I append the following {{getvar::tracker_location}}:

<sola_board>
Morgana | C3 | queen | black | Questioning the scribes about the missing seal. | from D5
The servant | E4 | pawn | white | Asking who was on watch. | new
Captain Voss | E5 | rook | black | Holding the east gate.
</sola_board>}}{{trim}}{{/if}}`,
});
