import { definePhonePreset } from './types';

export const XIAOMI_ONEPLUS_PRESETS = [
  definePhonePreset({
    id: 'xiaomi-18-pro-global',
    name: '小米 18 Pro（国际版）',
    source: 'https://www.mi.com/global/product/xiaomi-18-pro/specs/',
    bands: {
      gsm: [850, 900, 1800, 1900],
      wcdma: [1, 2, 4, 5, 6, 8, 19],
      lte: [1, 2, 3, 4, 5, 7, 8, 12, 13, 17, 18, 19, 20, 25, 26, 28, 32, 34, 38, 39, 40, 41, 42, 48, 66, 71],
      nr: [1, 2, 3, 5, 7, 8, 12, 20, 25, 26, 28, 38, 40, 41, 48, 66, 71, 75, 77, 78, 79, 80, 81, 83, 84, 89],
      gnss: ['gps-l1', 'gps-l5', 'gal-e1', 'gal-e5a', 'glo-l1', 'qzss-l1', 'qzss-l5', 'navic-l5'],
    },
  }),
  definePhonePreset({
    id: 'oneplus-16-cn',
    name: '一加 16（国行）',
    source: 'https://www.oneplus.com/cn/16/specs',
    bands: {
      gsm: [850, 900, 1800, 1900],
      wcdma: [1, 2, 4, 5, 8, 19],
      lte: [1, 2, 3, 4, 5, 7, 8, 18, 19, 25, 26, 28, 32, 34, 38, 39, 40, 41, 42, 43, 48, 66],
      nr: [1, 2, 3, 5, 7, 8, 18, 25, 26, 28, 34, 38, 39, 40, 41, 48, 66, 75, 77, 78, 79, 80, 81, 83, 84, 89, 91, 92, 93, 94, 95, 98],
      gnss: ['gps-l1', 'gps-l5', 'bds-b1i', 'bds-b1c', 'bds-b2a', 'glo-l1', 'gal-e1', 'gal-e5a', 'qzss-l1', 'qzss-l5'],
    },
  }),
  definePhonePreset({
    id: 'redmi-note-15-pro-5g-global',
    name: 'REDMI Note 15 Pro 5G（国际版）',
    source: 'https://www.mi.com/global/product/redmi-note-15-pro-5g/specs/',
    bands: {
      gsm: [850, 900, 1800, 1900],
      wcdma: [1, 2, 4, 5, 6, 8, 19],
      lte: [1, 2, 3, 4, 5, 7, 8, 12, 13, 17, 18, 19, 20, 26, 28, 32, 38, 40, 41, 42, 48, 66],
      nr: [1, 2, 3, 5, 7, 8, 12, 20, 26, 28, 38, 40, 41, 48, 66, 77, 78],
      gnss: ['gps-l1', 'glo-l1', 'bds-b1i', 'gal-e1', 'qzss-l1'],
    },
  }),
  definePhonePreset({
    id: 'xiaomi-cn',
    name: '小米 15 Pro（国行）',
    source: 'https://www.mi.com/prod/xiaomi-15-pro/specs',
    bands: {
      gsm: [850, 900, 1800, 1900],
      wcdma: [1, 2, 4, 5, 6, 8, 19],
      lte: [1, 2, 3, 4, 5, 7, 8, 12, 17, 18, 19, 20, 26, 28, 34, 38, 39, 40, 41, 42, 48, 66],
      // The manufacturer lists n3/80/81/89 as dependent on a later software update.
      nr: [1, 2, 5, 7, 8, 12, 20, 26, 28, 38, 40, 41, 48, 66, 77, 78, 79, 83, 84],
      gnss: ['gps-l1', 'gps-l5', 'bds-b1i', 'bds-b1c', 'bds-b2a', 'glo-l1', 'gal-e1', 'gal-e5a', 'qzss-l1', 'qzss-l5'],
    },
  }),
  definePhonePreset({
    id: 'oneplus-15-global',
    name: '一加 15（国际版）',
    source: 'https://www.oneplus.com/global/15/specs',
    bands: {
      gsm: [850, 900, 1800, 1900],
      wcdma: [1, 2, 4, 5, 6, 8, 19],
      lte: [1, 2, 3, 4, 5, 7, 8, 12, 13, 17, 18, 19, 20, 25, 26, 28, 30, 32, 34, 38, 39, 40, 41, 42, 48, 66, 71],
      nr: [1, 2, 3, 5, 7, 8, 12, 13, 20, 25, 26, 28, 30, 38, 40, 41, 48, 66, 71, 75, 77, 78],
      gnss: ['gps-l1', 'gps-l5', 'bds-b1i', 'bds-b1c', 'bds-b2a', 'glo-l1', 'gal-e1', 'gal-e5a', 'qzss-l1', 'qzss-l5'],
    },
  }),
];
