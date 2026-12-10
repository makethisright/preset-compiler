import { povModules } from './pov.ts';
import { coreModules } from './core.ts';
import { proseModules } from './prose.ts';
import { worldModules } from './world.ts';
import { voiceModules } from './voice.ts';
import { authorsModules } from './authors.ts';
import { beautificationModules } from './beautification.ts';
import { intimacyModules } from './intimacy.ts';
import { explicitModules } from './explicit.ts';
import { lengthModules } from './length.ts';
import { trackersModules } from './trackers.ts';
import { hudEaselModules } from './hud-easel.ts';
import { assemblyModules } from './assembly.ts';
import { jailbreaksModules } from './jailbreaks.ts';
import { reviewsModules } from './reviews.ts';
import { hateFunModules } from './hate-fun.ts';

export {
  povModules,
  coreModules,
  proseModules,
  worldModules,
  voiceModules,
  authorsModules,
  beautificationModules,
  intimacyModules,
  explicitModules,
  lengthModules,
  trackersModules,
  hudEaselModules,
  assemblyModules,
  jailbreaksModules,
  reviewsModules,
  hateFunModules,
};

export const defaultModules = [
  ...povModules,
  ...coreModules,
  ...proseModules,
  ...worldModules,
  ...voiceModules,
  ...authorsModules,
  ...beautificationModules,
  ...intimacyModules,
  ...explicitModules,
  ...lengthModules,
  ...trackersModules,
  ...hudEaselModules,
  ...assemblyModules,
  ...jailbreaksModules,
  ...reviewsModules,
  ...hateFunModules,
];
