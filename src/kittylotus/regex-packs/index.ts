import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { definePlugin, type Plugin, type RegexScriptInput } from '../../../compiler/engine.ts';
import { kittySlots } from '../dsl.ts';

const DATA_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), 'data');

type StoredRegexEntry = RegexScriptInput & { _origOrder: number };

function loadPack(key: string, fileName: string): Plugin {
  const raw = JSON.parse(
    fs.readFileSync(path.join(DATA_DIR, `${fileName}.json`), 'utf8'),
  ) as StoredRegexEntry[];

  return definePlugin(`regexPack:${key}`, (ctx) => {
    for (const entry of raw) {
      const { _origOrder, ...script } = entry;
      ctx.emit(kittySlots.regexScripts, script, _origOrder);
    }
  });
}

export const kittylotusRegexPack = loadPack("kittylotus", "kittylotus");
export const sceneBreakersInformationHoldersRegexPack = loadPack("scene_breakers_information_holders", "scene-breakers-information-holders");
export const blindModeRegexPack = loadPack("blind_mode", "blind-mode");
export const decorativeRegexPack = loadPack("decorative", "decorative");
export const apiImgGenRegexPack = loadPack("api_img_gen", "api-img-gen");
export const cyoaStreamingRegexPack = loadPack("cyoa_streaming", "cyoa-streaming");
export const promptCleanupRegexPack = loadPack("prompt_cleanup", "prompt-cleanup");
export const socialMediaV2RegexPack = loadPack("social_media_v2", "social-media-v2");
export const gabrielleRegexPack = loadPack("gabrielle", "gabrielle");
export const trackingRegexPack = loadPack("tracking", "tracking");
export const regexSkinsRegexPack = loadPack("regex_skins", "regex-skins");
export const visualStylingRegexPack = loadPack("visual_styling", "visual-styling");
export const textualFormRegexPack = loadPack("textual_form", "textual-form");
export const marginalFootnotesRegexPack = loadPack("marginal_footnotes", "marginal-footnotes");
export const gabrielleCampaignRegexPack = loadPack("gabrielle_campaign", "gabrielle-campaign");
export const psychologyThoughtsStateRegexPack = loadPack("psychology_thoughts_state", "psychology-thoughts-state");

export const defaultRegexPacks: Plugin[] = [
  kittylotusRegexPack,
  sceneBreakersInformationHoldersRegexPack,
  blindModeRegexPack,
  decorativeRegexPack,
  apiImgGenRegexPack,
  cyoaStreamingRegexPack,
  promptCleanupRegexPack,
  socialMediaV2RegexPack,
  gabrielleRegexPack,
  trackingRegexPack,
  regexSkinsRegexPack,
  visualStylingRegexPack,
  textualFormRegexPack,
  marginalFootnotesRegexPack,
  gabrielleCampaignRegexPack,
  psychologyThoughtsStateRegexPack,
];
