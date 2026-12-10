import { defineExtension, renderTurnRollsBlock } from '../../../compiler/dsl.ts';

/**
 * Automatically generated from all registered `turnRoll` hooks
 * (e.g. D20 Roleplay System, Story Catalyst [EASEL], or any custom dice tracker).
 */
export const lastWordThisTurnSRollsExtension = defineExtension({
  key: "last_word_this_turn_s_rolls",
  id: "74024640-52ca-4510-b71e-4bb86661f70d",
  name: "Last Word: This Turn's Rolls 🎲",
  role: "system",
  position: "in_history",
  depth: 0,
  enabled: true,
  isLocked: false,
  content: (ctx) => renderTurnRollsBlock(ctx.turnRolls),
});
