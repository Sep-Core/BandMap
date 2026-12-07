import type { PhoneSpec } from './dataset';

export interface PhonePreset {
  id: string;
  name: string;
  desc: string;
  spec: PhoneSpec;
}

const IPHONE_LTE = [
  'B1', 'B2', 'B3', 'B4', 'B5', 'B7', 'B8', 'B11', 'B12', 'B13', 'B14', 'B17', 'B18', 'B19', 'B20',
  'B21', 'B25', 'B26', 'B28', 'B29', 'B30', 'B32', 'B34', 'B38', 'B39', 'B40', 'B41', 'B42',
  'B43', 'B46', 'B48', 'B66', 'B70', 'B71',
];
const IPHONE_NR = [
  'n1', 'n2', 'n3', 'n5', 'n7', 'n8', 'n12', 'n14', 'n20', 'n25', 'n26', 'n28', 'n29', 'n30',
  'n38', 'n40', 'n41', 'n48', 'n66', 'n70', 'n71', 'n75', 'n76', 'n77', 'n78', 'n79',
];
const GNSS_FULL_DUAL = [
  'gps-l1', 'gps-l5', 'bds-b1i', 'bds-b1c', 'bds-b2a', 'glo-l1', 'gal-e1', 'gal-e5a',
  'qzss-l1s', 'qzss-l5', 'navic-l5',
];

export const PRESETS: PhonePreset[] = [
  {
    id: 'iphone-global',
    name: 'iPhone 17 Pro（全球版）',
    desc: '全频段水桶机 · 双频全星座 GNSS',
    spec: {
      gsm: ['G850', 'G900', 'G1800', 'G1900'],
      wcdma: ['W1', 'W2', 'W4', 'W5', 'W8', 'W19'],
      lte: [...IPHONE_LTE],
      nr: [...IPHONE_NR],
      gnss: [...GNSS_FULL_DUAL],
    },
  },
  {
    id: 'galaxy-ultra',
    name: 'Galaxy S25 Ultra',
    desc: '安卓旗舰 · 频段覆盖与 iPhone 相当',
    spec: {
      gsm: ['G850', 'G900', 'G1800', 'G1900'],
      wcdma: ['W1', 'W2', 'W4', 'W5', 'W8'],
      lte: [...IPHONE_LTE],
      nr: [...IPHONE_NR],
      gnss: [...GNSS_FULL_DUAL],
    },
  },
  {
    id: 'xiaomi-cn',
    name: '小米 15 Pro（国行）',
    desc: '国行旗舰 · 本土频段全 · 海外略有取舍',
    spec: {
      gsm: ['G850', 'G900', 'G1800', 'G1900'],
      wcdma: ['W1', 'W2', 'W4', 'W5', 'W8', 'W19'],
      lte: [
        'B1', 'B2', 'B3', 'B4', 'B5', 'B7', 'B8', 'B12', 'B17', 'B18', 'B19', 'B20', 'B25',
        'B26', 'B28', 'B34', 'B38', 'B39', 'B40', 'B41', 'B42', 'B48', 'B66', 'B71',
      ],
      nr: [
        'n1', 'n2', 'n3', 'n5', 'n7', 'n8', 'n20', 'n28', 'n38', 'n40', 'n41', 'n48', 'n66',
        'n77', 'n78', 'n79',
      ],
      gnss: ['gps-l1', 'gps-l5', 'bds-b1i', 'bds-b1c', 'bds-b2a', 'glo-l1', 'gal-e1', 'gal-e5a', 'qzss-l1s', 'qzss-l5', 'navic-l5'],
    },
  },
  {
    id: 'pixel',
    name: 'Pixel 9 Pro',
    desc: 'Google 旗舰 · 无 n79 / B42 等小众频段',
    spec: {
      gsm: ['G850', 'G900', 'G1800', 'G1900'],
      wcdma: ['W1', 'W2', 'W4', 'W5', 'W8', 'W19'],
      lte: [
        'B1', 'B2', 'B3', 'B4', 'B5', 'B7', 'B8', 'B11', 'B12', 'B13', 'B14', 'B17', 'B18', 'B19',
        'B20', 'B21', 'B25', 'B26', 'B28', 'B29', 'B30', 'B32', 'B38', 'B39', 'B40', 'B41',
        'B48', 'B66', 'B71',
      ],
      nr: [
        'n1', 'n2', 'n3', 'n5', 'n7', 'n8', 'n12', 'n14', 'n20', 'n25', 'n26', 'n28', 'n29',
        'n30', 'n38', 'n40', 'n41', 'n48', 'n66', 'n70', 'n71', 'n75', 'n76', 'n77', 'n78',
      ],
      gnss: ['gps-l1', 'gps-l5', 'bds-b1i', 'bds-b1c', 'bds-b2a', 'glo-l1', 'gal-e1', 'gal-e5a', 'qzss-l1s', 'qzss-l5', 'navic-l5'],
    },
  },
  {
    id: 'budget-cn',
    name: '入门千元机（国行）',
    desc: '仅本土主流频段 · 单频 GNSS · 出国易失联',
    spec: {
      gsm: ['G900', 'G1800'],
      wcdma: ['W1', 'W8'],
      lte: ['B1', 'B3', 'B5', 'B8', 'B34', 'B38', 'B39', 'B40', 'B41'],
      nr: ['n41', 'n78'],
      gnss: ['gps-l1', 'bds-b1i', 'glo-l1'],
    },
  },
];
