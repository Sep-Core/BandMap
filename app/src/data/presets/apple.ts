import { definePhonePreset } from './types';

// Apple names constellations but does not publish every received signal.
// Only GPS L1/L5 follows its dual-frequency claim; other signals are conventional
// primary-frequency estimates.
const primaryGnss = ['gps-l1', 'glo-l1', 'gal-e1', 'bds-b1i', 'qzss-l1', 'navic-l5'];
const dualGnss = [...primaryGnss, 'gps-l5'];
const gsm = [850, 900, 1800, 1900];
// UMTS 850/900/AWS 1700+2100/1900/2100 MHz correspond to bands 5/8/4/2/1.
const wcdma = [1, 2, 4, 5, 8];
const chinaNr = [1, 2, 3, 5, 7, 8, 12, 20, 25, 26, 28, 30, 66, 70, 75, 38, 40, 41, 48, 77, 78, 79];
const chinaLte = [1, 2, 3, 4, 5, 7, 8, 12, 13, 17, 18, 19, 20, 25, 26, 28, 30, 32, 66, 34, 38, 39, 40, 41, 42, 48];

export const APPLE_PRESETS = [
  definePhonePreset({
    id: 'iphone-18-pro-cn',
    name: 'iPhone 18 Pro（国行）',
    desc: 'A3715',
    source: 'https://www.apple.com.cn/iphone-18-pro/specs/',
    gnssEstimated: true,
    bands: { gsm, wcdma, lte: [...chinaLte, 106], nr: chinaNr, gnss: dualGnss },
  }),
  definePhonePreset({
    id: 'iphone-18-pro-us',
    name: 'iPhone 18 Pro（美版）',
    desc: 'A3472',
    source: 'https://www.apple.com/iphone-18-pro/specs/',
    gnssEstimated: true,
    bands: {
      gsm,
      wcdma,
      lte: [1, 2, 3, 4, 5, 7, 8, 12, 13, 14, 17, 18, 19, 20, 25, 26, 28, 29, 30, 32, 66, 71, 106, 34, 38, 39, 40, 41, 42, 48, 53],
      nr: [1, 2, 3, 5, 7, 8, 12, 14, 20, 25, 26, 28, 29, 30, 66, 70, 71, 75, 38, 40, 41, 48, 53, 77, 78, 79, 258, 260, 261],
      gnss: dualGnss,
    },
  }),
  definePhonePreset({
    id: 'iphone-18-pro-max-cn',
    name: 'iPhone 18 Pro Max（国行）',
    desc: 'A3718',
    source: 'https://www.apple.com.cn/iphone-18-pro/specs/',
    gnssEstimated: true,
    bands: { gsm, wcdma, lte: [...chinaLte, 106], nr: chinaNr, gnss: dualGnss },
  }),
  definePhonePreset({
    id: 'iphone-global',
    name: 'iPhone 17 Pro（国行）',
    desc: 'A3524',
    source: 'https://support.apple.com/zh-cn/125090',
    gnssEstimated: true,
    bands: { gsm, wcdma, lte: chinaLte, nr: chinaNr, gnss: dualGnss },
  }),
  definePhonePreset({
    id: 'iphone-17e-cn',
    name: 'iPhone 17e（国行）',
    desc: 'A3635',
    source: 'https://www.apple.com.cn/iphone-17e/specs/',
    gnssEstimated: true,
    bands: { gsm, wcdma, lte: chinaLte, nr: chinaNr, gnss: primaryGnss },
  }),
];
