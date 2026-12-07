import { APPLE_PRESETS } from './presets/apple';
import { SAMSUNG_GOOGLE_PRESETS } from './presets/samsung-google';
import type { PhonePreset } from './presets/types';
import { XIAOMI_ONEPLUS_PRESETS } from './presets/xiaomi-oneplus';

export const PRESETS: PhonePreset[] = [
  ...APPLE_PRESETS,
  ...SAMSUNG_GOOGLE_PRESETS,
  ...XIAOMI_ONEPLUS_PRESETS,
  {
    id: 'budget-cn',
    name: '入门机示例（国行）',
    desc: '模拟配置，供频段对比',
    spec: {
      gsm: ['G900', 'G1800'],
      wcdma: ['W1', 'W8'],
      lte: ['B1', 'B3', 'B5', 'B8', 'B34', 'B38', 'B39', 'B40', 'B41'],
      nr: ['n41', 'n78'],
      gnss: ['gps-l1', 'bds-b1i', 'glo-l1'],
    },
  },
];

export const FEATURED_PRESET_IDS = new Set([
  'iphone-18-pro-cn',
  'galaxy-s26-ultra-uk',
  'pixel-11-pro-uk',
  'xiaomi-18-pro-global',
  'oneplus-16-cn',
]);
