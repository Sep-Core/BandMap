import { definePhonePreset } from './types';

// Verified 2026-12-07 against each regional manufacturer's network table.
// Samsung lists constellations without signal frequencies; use common primary signals.
const SAMSUNG_GNSS = ['gps-l1', 'glo-l1', 'bds-b1i', 'gal-e1', 'qzss-l1'];
const SAMSUNG_ULTRA_LTE = [1, 2, 3, 4, 5, 7, 8, 12, 13, 17, 18, 19, 20, 25, 26, 28, 32, 38, 39, 40, 41, 66];
const SAMSUNG_ULTRA_NR = [1, 2, 3, 5, 7, 8, 12, 20, 25, 26, 28, 38, 40, 41, 66, 75, 77, 78];

export const SAMSUNG_GOOGLE_PRESETS = [
  definePhonePreset({
    id: 'galaxy-s26-ultra-uk',
    name: 'Galaxy S26 Ultra（英国版）',
    desc: 'SM-S948B',
    source: 'https://www.samsung.com/uk/business/smartphones/galaxy-s/galaxy-s26-ultra-pink-gold-1tb-online-exclusive-sm-s948bzdheub/',
    gnssEstimated: true,
    bands: {
      gsm: [850, 900, 1800, 1900],
      wcdma: [1, 2, 4, 5, 8],
      lte: [...SAMSUNG_ULTRA_LTE],
      nr: [...SAMSUNG_ULTRA_NR],
      gnss: [...SAMSUNG_GNSS],
    },
  }),
  definePhonePreset({
    id: 'galaxy-a57-uk',
    name: 'Galaxy A57 5G（英国版）',
    desc: 'SM-A576B',
    source: 'https://www.samsung.com/uk/smartphones/galaxy-a/galaxy-a57-5g-awesome-navy-128gb-sm-a576bdbbeub/',
    gnssEstimated: true,
    bands: {
      gsm: [850, 900, 1800, 1900],
      wcdma: [1, 2, 4, 5, 8],
      lte: [1, 2, 3, 4, 5, 7, 8, 12, 17, 20, 25, 26, 28, 32, 38, 40, 41, 66],
      nr: [1, 3, 5, 7, 8, 20, 28, 38, 40, 41, 66, 77, 78],
      gnss: [...SAMSUNG_GNSS],
    },
  }),
  definePhonePreset({
    id: 'pixel-11-pro-uk',
    name: 'Pixel 11 Pro（英国版）',
    desc: 'GM45K',
    source: 'https://store.google.com/gb/product/pixel_11_pro_specs?hl=en-GB',
    gnssEstimated: true,
    bands: {
      gsm: [850, 900, 1800, 1900],
      wcdma: [1, 2, 4, 5, 8],
      lte: [1, 2, 3, 4, 5, 7, 8, 12, 13, 14, 17, 18, 19, 20, 21, 25, 26, 28, 29, 30, 32, 38, 39, 40, 41, 42, 48, 66, 71, 75],
      nr: [1, 2, 3, 5, 7, 8, 12, 13, 14, 20, 25, 26, 28, 30, 38, 40, 41, 66, 71, 75, 77, 78, 79],
      // Dual-band GNSS is specified, but individual signals are not enumerated.
      gnss: ['gps-l1', 'gps-l5', 'glo-l1', 'gal-e1', 'bds-b1i', 'qzss-l1', 'navic-l5'],
    },
  }),
  definePhonePreset({
    id: 'pixel-10a-us',
    name: 'Pixel 10a（美国版）',
    desc: 'GE1GQ',
    source: 'https://store.google.com/product/pixel_10a_specs?hl=en-US',
    gnssEstimated: true,
    bands: {
      gsm: [850, 900, 1800, 1900],
      wcdma: [1, 2, 4, 5, 8],
      lte: [1, 2, 3, 4, 5, 7, 8, 12, 13, 14, 17, 20, 25, 26, 28, 29, 30, 38, 41, 48, 66, 71],
      nr: [1, 2, 3, 5, 7, 8, 12, 14, 20, 25, 26, 28, 29, 30, 38, 41, 48, 66, 70, 71, 77, 78],
      gnss: ['gps-l1', 'glo-l1', 'gal-e1'],
    },
  }),
  definePhonePreset({
    id: 'galaxy-ultra',
    name: 'Galaxy S25 Ultra（英国版）',
    desc: 'SM-S938B',
    source: 'https://www.samsung.com/uk/business/smartphones/galaxy-s/galaxy-s25-ultra-titanium-black-256gb-sm-s938bzkdeub/',
    gnssEstimated: true,
    bands: {
      gsm: [850, 900, 1800, 1900],
      wcdma: [1, 2, 4, 5, 8],
      lte: [...SAMSUNG_ULTRA_LTE],
      nr: [...SAMSUNG_ULTRA_NR],
      gnss: [...SAMSUNG_GNSS],
    },
  }),
  definePhonePreset({
    id: 'pixel',
    name: 'Pixel 9 Pro（美国版）',
    desc: 'GR83Y',
    source: 'https://fi.google.com/about/phones/pixel-9-pro-specs',
    gnssEstimated: true,
    bands: {
      gsm: [850, 900, 1800, 1900],
      wcdma: [1, 2, 4, 5, 6, 8, 19],
      lte: [1, 2, 3, 4, 5, 7, 8, 12, 13, 14, 17, 18, 19, 20, 25, 26, 28, 29, 30, 38, 40, 41, 48, 66, 71],
      nr: [1, 2, 3, 5, 7, 8, 12, 14, 20, 25, 26, 28, 29, 30, 38, 40, 41, 48, 66, 70, 71, 77, 78, 258, 260, 261],
      gnss: ['gps-l1', 'gps-l5', 'glo-l1', 'gal-e1'],
    },
  }),
];
