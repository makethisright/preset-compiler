import { renderTurnRolls, solaExtension, solaSlots } from '../dsl.ts';

export const lastWordThisTurnSRollsExtension = solaExtension({
  key: "last_word_this_turn_s_rolls",
  name: "Last Word: This Turn's Rolls 🎲",
  content: (rt) => renderTurnRolls(rt.read(solaSlots.turnRolls)),
});
