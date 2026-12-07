/**
 * BandMap 数据集
 * 频段权重为该制式下各频段在当地网络中的相对重要性（0-1，总和≈1）
 * 数据基于公开运营商部署常识整理，用于兼容性示意，非官方精确值
 */

// ---------- 频段元数据 ----------

export interface BandMeta {
  id: string;
  freq: string; // 频率说明
  dup?: 'FDD' | 'TDD' | 'SDL';
}

export const LTE_BANDS: BandMeta[] = [
  { id: 'B1', freq: '2100', dup: 'FDD' },
  { id: 'B2', freq: '1900', dup: 'FDD' },
  { id: 'B3', freq: '1800', dup: 'FDD' },
  { id: 'B4', freq: 'AWS 1700', dup: 'FDD' },
  { id: 'B5', freq: '850', dup: 'FDD' },
  { id: 'B7', freq: '2600', dup: 'FDD' },
  { id: 'B8', freq: '900', dup: 'FDD' },
  { id: 'B11', freq: '1500', dup: 'FDD' },
  { id: 'B12', freq: '700', dup: 'FDD' },
  { id: 'B13', freq: '700c', dup: 'FDD' },
  { id: 'B14', freq: '700 PS', dup: 'FDD' },
  { id: 'B17', freq: '700bc', dup: 'FDD' },
  { id: 'B18', freq: '800', dup: 'FDD' },
  { id: 'B19', freq: '800', dup: 'FDD' },
  { id: 'B20', freq: '800 DD', dup: 'FDD' },
  { id: 'B21', freq: '1500', dup: 'FDD' },
  { id: 'B25', freq: '1900+', dup: 'FDD' },
  { id: 'B26', freq: '850+', dup: 'FDD' },
  { id: 'B28', freq: '700 APT', dup: 'FDD' },
  { id: 'B29', freq: '700', dup: 'SDL' },
  { id: 'B30', freq: '2300', dup: 'FDD' },
  { id: 'B31', freq: '450', dup: 'FDD' },
  { id: 'B32', freq: '1500', dup: 'SDL' },
  { id: 'B34', freq: '2000', dup: 'TDD' },
  { id: 'B38', freq: '2600', dup: 'TDD' },
  { id: 'B39', freq: '1900', dup: 'TDD' },
  { id: 'B40', freq: '2300', dup: 'TDD' },
  { id: 'B41', freq: '2500', dup: 'TDD' },
  { id: 'B42', freq: '3500', dup: 'TDD' },
  { id: 'B43', freq: '3700', dup: 'TDD' },
  { id: 'B46', freq: '5200 LAA', dup: 'TDD' },
  { id: 'B48', freq: '3500 CBRS', dup: 'TDD' },
  { id: 'B66', freq: 'AWS-3', dup: 'FDD' },
  { id: 'B70', freq: 'AWS-4', dup: 'FDD' },
  { id: 'B71', freq: '600', dup: 'FDD' },
  { id: 'B106', freq: '900', dup: 'FDD' },
];

export const NR_BANDS: BandMeta[] = [
  { id: 'n1', freq: '2100' },
  { id: 'n2', freq: '1900' },
  { id: 'n3', freq: '1800' },
  { id: 'n5', freq: '850' },
  { id: 'n7', freq: '2600' },
  { id: 'n8', freq: '900' },
  { id: 'n12', freq: '700' },
  { id: 'n14', freq: '700 PS' },
  { id: 'n20', freq: '800 DD' },
  { id: 'n25', freq: '1900+' },
  { id: 'n26', freq: '850+' },
  { id: 'n28', freq: '700 APT' },
  { id: 'n29', freq: '700' },
  { id: 'n30', freq: '2300' },
  { id: 'n38', freq: '2600' },
  { id: 'n40', freq: '2300' },
  { id: 'n41', freq: '2500' },
  { id: 'n48', freq: '3500 CBRS' },
  { id: 'n66', freq: 'AWS-3' },
  { id: 'n70', freq: 'AWS-4' },
  { id: 'n71', freq: '600' },
  { id: 'n75', freq: '1500' },
  { id: 'n76', freq: '1500' },
  { id: 'n77', freq: '3700 C' },
  { id: 'n78', freq: '3500' },
  { id: 'n79', freq: '4700' },
];

export const GSM_BANDS: BandMeta[] = [
  { id: 'G850', freq: '850' },
  { id: 'G900', freq: '900' },
  { id: 'G1800', freq: '1800' },
  { id: 'G1900', freq: '1900' },
];

/**
 * 低频段（≤1GHz）集合 —— 决定偏远/广域覆盖能力
 * 中高频段决定城区容量与速率
 */
export const LTE_LOW_BANDS = new Set([
  'B5', 'B8', 'B12', 'B13', 'B14', 'B17', 'B18', 'B19', 'B20', 'B26', 'B28', 'B31', 'B71', 'B106',
]);
export const NR_LOW_BANDS = new Set(['n5', 'n8', 'n12', 'n14', 'n20', 'n26', 'n28', 'n71']);

export const WCDMA_BANDS: BandMeta[] = [
  { id: 'W1', freq: '2100' },
  { id: 'W2', freq: '1900' },
  { id: 'W4', freq: 'AWS' },
  { id: 'W5', freq: '850' },
  { id: 'W8', freq: '900' },
  { id: 'W19', freq: '800' },
];

// ---------- GNSS 元数据 ----------

export interface GnssFreq {
  id: string;
  label: string;
  mhz: string;
}

export interface GnssSystem {
  id: string;
  name: string;
  fullName: string;
  scope: 'global' | 'regional';
  freqs: GnssFreq[];
  note: string;
}

export const GNSS_SYSTEMS: GnssSystem[] = [
  {
    id: 'gps',
    name: 'GPS',
    fullName: '美国全球定位系统',
    scope: 'global',
    freqs: [
      { id: 'gps-l1', label: 'L1 C/A', mhz: '1575.42' },
      { id: 'gps-l5', label: 'L5', mhz: '1176.45' },
    ],
    note: '全球覆盖，L5 双频可显著提升城市峡谷精度',
  },
  {
    id: 'bds',
    name: '北斗 BDS',
    fullName: '中国北斗卫星导航系统',
    scope: 'global',
    freqs: [
      { id: 'bds-b1i', label: 'B1I', mhz: '1561.10' },
      { id: 'bds-b1c', label: 'B1C', mhz: '1575.42' },
      { id: 'bds-b2a', label: 'B2a', mhz: '1176.45' },
    ],
    note: '全球覆盖；GEO/IGSO 卫星使亚太地区可见星更多、精度更高',
  },
  {
    id: 'glo',
    name: 'GLONASS',
    fullName: '俄罗斯格洛纳斯系统',
    scope: 'global',
    freqs: [{ id: 'glo-l1', label: 'L1', mhz: '1602.00' }],
    note: '全球覆盖，高纬度地区仰角表现较好',
  },
  {
    id: 'gal',
    name: 'Galileo',
    fullName: '欧盟伽利略系统',
    scope: 'global',
    freqs: [
      { id: 'gal-e1', label: 'E1', mhz: '1575.42' },
      { id: 'gal-e5a', label: 'E5a', mhz: '1176.45' },
    ],
    note: '全球覆盖，E5a 双频定位精度优异',
  },
  {
    id: 'qzss',
    name: 'QZSS',
    fullName: '日本准天顶卫星系统',
    scope: 'regional',
    freqs: [
      { id: 'qzss-l1', label: 'L1', mhz: '1575.42' },
      { id: 'qzss-l1s', label: 'L1S', mhz: '1575.42' },
      { id: 'qzss-l5', label: 'L5', mhz: '1176.45' },
    ],
    note: '区域增强系统，覆盖东亚与大洋洲，天顶轨道利于城市峡谷',
  },
  {
    id: 'navic',
    name: 'NavIC',
    fullName: '印度区域导航卫星系统',
    scope: 'regional',
    freqs: [{ id: 'navic-l5', label: 'L5', mhz: '1176.45' }],
    note: '区域系统，覆盖印度及周边约 1500km 范围',
  },
];

/** 双频（L5/E5a/B2a 级）频点 id 集合 */
export const DUAL_FREQ_IDS = new Set(['gps-l5', 'gal-e5a', 'bds-b2a', 'qzss-l5']);

// ---------- 区域网络档案 ----------

export type ProfileId =
  | 'china'
  | 'taiwan'
  | 'japan'
  | 'korea'
  | 'north-america'
  | 'latin-america'
  | 'europe'
  | 'cis'
  | 'casia'
  | 'south-asia'
  | 'sea'
  | 'mena'
  | 'africa'
  | 'oceania'
  | 'pacific'
  | 'greenland'
  | 'unknown'
  | 'none';

export type NetworkGeneration = 'lte' | 'nr' | 'wcdma' | 'gsm';

export interface RegionProfile {
  id: ProfileId;
  label: string;
  lte: Record<string, number>;
  nr: Record<string, number>;
  gsm: string[]; // GSM_BANDS id
  wcdma: Record<string, number>;
  /** 空频段默认表示资料缺失，只有显式标记的制式视为未部署或已退网。 */
  unavailableGenerations?: NetworkGeneration[];
  /** 北斗 GEO/IGSO 亚太增强覆盖 */
  bdsBoost: boolean;
  /** QZSS 区域增强覆盖 */
  qzssBoost: boolean;
  /** NavIC 区域覆盖 */
  navicBoost: boolean;
  gnssNote?: string;
  sunsetNote?: string;
}

const EU_5G = { n1: 0.1, n3: 0.15, n7: 0.1, n8: 0.05, n20: 0.1, n28: 0.15, n38: 0.03, n40: 0.03, n78: 0.29 };
const LEGACY_EU_WCDMA = { W1: 0.6, W8: 0.4 };

export const PROFILES: Record<ProfileId, RegionProfile> = {
  china: {
    id: 'china',
    label: '中国大陆',
    lte: { B1: 0.2, B3: 0.25, B5: 0.08, B8: 0.12, B34: 0.05, B38: 0.03, B39: 0.1, B40: 0.07, B41: 0.1 },
    nr: { n41: 0.25, n78: 0.3, n79: 0.15, n28: 0.2, n1: 0.05, n8: 0.05 },
    gsm: ['G900', 'G1800'],
    wcdma: { W1: 0.6, W8: 0.4 },
    bdsBoost: true,
    qzssBoost: false,
    navicBoost: false,
    gnssNote: '北斗 GEO/IGSO 增强区，支持北斗 B1I/B1C/B2a 可获得更多可见星与更优几何构型',
    sunsetNote: '2G/3G 正逐步减频退网，语音依赖 VoLTE，请确认手机支持当地 VoLTE 配置',
  },
  taiwan: {
    id: 'taiwan',
    label: '中国台湾',
    lte: { B1: 0.15, B3: 0.2, B7: 0.15, B8: 0.1, B28: 0.25, B38: 0.1, B41: 0.05 },
    nr: { n78: 0.5, n41: 0.15, n28: 0.25, n1: 0.1 },
    gsm: [],
    wcdma: {},
    unavailableGenerations: ['gsm', 'wcdma'],
    bdsBoost: true,
    qzssBoost: true,
    navicBoost: false,
    gnssNote: '可接收北斗增强与 QZSS 信号',
    sunsetNote: '2G 已于 2017 年、3G 已于 2024 年退网，仅 4G/5G 可用',
  },
  japan: {
    id: 'japan',
    label: '日本',
    lte: { B1: 0.2, B3: 0.15, B8: 0.12, B11: 0.05, B18: 0.05, B19: 0.1, B21: 0.08, B26: 0.05, B28: 0.08, B41: 0.08, B42: 0.04 },
    nr: { n77: 0.35, n78: 0.2, n79: 0.3, n28: 0.15 },
    gsm: [],
    wcdma: { W1: 0.6, W19: 0.4 },
    unavailableGenerations: ['gsm'],
    bdsBoost: true,
    qzssBoost: true,
    navicBoost: false,
    gnssNote: 'QZSS「引路」主场：L1S 增强与 L5 可用，城市峡谷定位明显受益',
    sunsetNote: '无 GSM 网络；3G 已大规模退网（au 2022、SoftBank 2024）',
  },
  korea: {
    id: 'korea',
    label: '韩国',
    lte: { B1: 0.2, B3: 0.3, B5: 0.15, B7: 0.15, B8: 0.1, B26: 0.1 },
    nr: { n78: 0.7, n28: 0.15, n41: 0.15 },
    gsm: [],
    wcdma: { W1: 0.8, W8: 0.2 },
    unavailableGenerations: ['gsm'],
    bdsBoost: true,
    qzssBoost: true,
    navicBoost: false,
    gnssNote: '可接收北斗增强与部分 QZSS 信号',
    sunsetNote: '无 GSM；2G 已退网，3G 已退网（2021），仅 4G/5G',
  },
  'north-america': {
    id: 'north-america',
    label: '美国 / 加拿大',
    lte: { B2: 0.13, B4: 0.18, B5: 0.07, B12: 0.13, B13: 0.07, B17: 0.03, B25: 0.04, B26: 0.03, B29: 0.02, B30: 0.03, B66: 0.13, B71: 0.1, B41: 0.02, B48: 0.02 },
    nr: { n2: 0.08, n5: 0.15, n12: 0.05, n25: 0.08, n30: 0.03, n41: 0.13, n48: 0.05, n66: 0.08, n71: 0.18, n77: 0.17 },
    gsm: ['G850', 'G1900'],
    wcdma: { W2: 0.5, W5: 0.3, W4: 0.2 },
    bdsBoost: false,
    qzssBoost: false,
    navicBoost: false,
    gnssNote: 'WAAS SBAS 增强覆盖本土；GPS 为主力系统',
    sunsetNote: '3G 已全部退网，2G 基本关闭；无匹配 4G/5G 频段的设备将无法入网',
  },
  'latin-america': {
    id: 'latin-america',
    label: '拉丁美洲',
    lte: { B1: 0.1, B2: 0.1, B3: 0.15, B4: 0.2, B5: 0.15, B7: 0.15, B8: 0.05, B28: 0.08, B38: 0.01, B41: 0.01 },
    nr: { n78: 0.4, n28: 0.15, n3: 0.1, n40: 0.15, n41: 0.1, n7: 0.1 },
    gsm: ['G850', 'G1900'],
    wcdma: { W2: 0.3, W5: 0.4, W1: 0.2, W8: 0.1 },
    bdsBoost: false,
    qzssBoost: false,
    navicBoost: false,
  },
  europe: {
    id: 'europe',
    label: '欧洲',
    lte: { B1: 0.2, B3: 0.25, B7: 0.15, B8: 0.1, B20: 0.2, B28: 0.05, B38: 0.02, B40: 0.02, B42: 0.01 },
    nr: EU_5G,
    gsm: ['G900', 'G1800'],
    wcdma: LEGACY_EU_WCDMA,
    bdsBoost: false,
    qzssBoost: false,
    navicBoost: false,
    gnssNote: 'Galileo 本土系统，E1+E5a 双频表现佳；EGNOS SBAS 增强',
    sunsetNote: '多国正关闭 3G，2G 普遍保留（物联网兜底）；B20(800) 是乡村覆盖关键频段',
  },
  cis: {
    id: 'cis',
    label: '俄罗斯 / 独联体',
    lte: { B1: 0.15, B3: 0.25, B7: 0.2, B8: 0.1, B20: 0.15, B31: 0.05, B38: 0.03, B40: 0.07 },
    nr: { n78: 0.5, n79: 0.3, n28: 0.2 },
    gsm: ['G900', 'G1800'],
    wcdma: LEGACY_EU_WCDMA,
    bdsBoost: false,
    qzssBoost: false,
    navicBoost: false,
    gnssNote: 'GLONASS 本土系统，高纬度仰角表现好',
  },
  casia: {
    id: 'casia',
    label: '中亚 / 高加索',
    lte: { B1: 0.2, B3: 0.25, B7: 0.15, B8: 0.15, B20: 0.1, B38: 0.05, B40: 0.1 },
    nr: { n78: 0.5, n28: 0.2, n40: 0.15, n41: 0.15 },
    gsm: ['G900', 'G1800'],
    wcdma: LEGACY_EU_WCDMA,
    bdsBoost: true,
    qzssBoost: false,
    navicBoost: false,
    gnssNote: '地处北斗与 GPS/GLONASS 多重良好覆盖区',
  },
  'south-asia': {
    id: 'south-asia',
    label: '南亚',
    lte: { B1: 0.15, B3: 0.25, B5: 0.1, B8: 0.1, B40: 0.25, B41: 0.15 },
    nr: { n78: 0.4, n28: 0.2, n1: 0.1, n3: 0.1, n40: 0.1, n41: 0.05, n77: 0.05 },
    gsm: ['G900', 'G1800'],
    wcdma: LEGACY_EU_WCDMA,
    bdsBoost: true,
    qzssBoost: false,
    navicBoost: true,
    gnssNote: 'NavIC 覆盖区（印度及周边）；GAGAN SBAS；北斗增强亦可用',
  },
  sea: {
    id: 'sea',
    label: '东南亚',
    lte: { B1: 0.25, B3: 0.25, B5: 0.08, B8: 0.1, B28: 0.12, B38: 0.03, B40: 0.1, B41: 0.07 },
    nr: { n78: 0.35, n28: 0.15, n1: 0.1, n3: 0.1, n40: 0.15, n41: 0.15 },
    gsm: ['G900', 'G1800'],
    wcdma: LEGACY_EU_WCDMA,
    bdsBoost: true,
    qzssBoost: true,
    navicBoost: false,
    gnssNote: '北斗增强区，部分区域可接收 QZSS',
  },
  mena: {
    id: 'mena',
    label: '中东 / 北非',
    lte: { B1: 0.2, B3: 0.2, B7: 0.1, B8: 0.15, B20: 0.1, B28: 0.1, B40: 0.05, B41: 0.05, B42: 0.05 },
    nr: { n78: 0.4, n41: 0.1, n28: 0.15, n40: 0.1, n1: 0.1, n3: 0.1, n8: 0.05 },
    gsm: ['G900', 'G1800'],
    wcdma: LEGACY_EU_WCDMA,
    bdsBoost: true,
    qzssBoost: false,
    navicBoost: false,
    gnssNote: '北斗可见星数量较多；海湾国家 5G 部署领先',
  },
  africa: {
    id: 'africa',
    label: '撒哈拉以南非洲',
    lte: { B1: 0.2, B3: 0.25, B7: 0.1, B8: 0.15, B20: 0.1, B28: 0.1, B38: 0.03, B40: 0.05, B41: 0.02 },
    nr: { n78: 0.4, n28: 0.2, n1: 0.1, n3: 0.15, n41: 0.1, n8: 0.05 },
    gsm: ['G900', 'G1800'],
    wcdma: LEGACY_EU_WCDMA,
    bdsBoost: true,
    qzssBoost: false,
    navicBoost: false,
    sunsetNote: '多数国家仍以 2G/3G 为重要兜底，保留 GSM/WCDMA 很有必要',
  },
  oceania: {
    id: 'oceania',
    label: '澳大利亚 / 新西兰',
    lte: { B1: 0.15, B3: 0.2, B5: 0.08, B7: 0.15, B8: 0.07, B28: 0.25, B40: 0.05, B42: 0.05 },
    nr: { n78: 0.4, n28: 0.25, n5: 0.1, n8: 0.05, n40: 0.15, n3: 0.05 },
    gsm: [],
    wcdma: { W1: 0.5, W8: 0.3, W5: 0.2 },
    unavailableGenerations: ['gsm'],
    bdsBoost: true,
    qzssBoost: true,
    navicBoost: false,
    gnssNote: '可接收 QZSS 与北斗增强信号；B28(700) 是广覆盖关键',
    sunsetNote: '2G 早已关闭；3G 已于 2024 年全部关闭，仅 4G/5G 可用',
  },
  pacific: {
    id: 'pacific',
    label: '太平洋岛国',
    lte: { B1: 0.15, B3: 0.25, B5: 0.1, B7: 0.1, B28: 0.3, B40: 0.1 },
    nr: { n78: 0.5, n28: 0.3, n40: 0.2 },
    gsm: ['G900'],
    wcdma: { W1: 0.6, W8: 0.4 },
    bdsBoost: true,
    qzssBoost: true,
    navicBoost: false,
  },
  greenland: {
    id: 'greenland',
    label: '格陵兰 / 极地',
    lte: { B3: 0.4, B7: 0.2, B20: 0.4 },
    nr: {},
    gsm: ['G900'],
    wcdma: { W1: 1 },
    bdsBoost: false,
    qzssBoost: false,
    navicBoost: false,
    gnssNote: '高纬度地区 GLONASS 与 GPS 组合更稳',
  },
  unknown: {
    id: 'unknown',
    label: '蜂窝网络资料不足',
    lte: {},
    nr: {},
    gsm: [],
    wcdma: {},
    bdsBoost: false,
    qzssBoost: false,
    navicBoost: false,
  },
  none: {
    id: 'none',
    label: '无公网覆盖',
    lte: {},
    nr: {},
    gsm: [],
    wcdma: {},
    bdsBoost: false,
    qzssBoost: false,
    navicBoost: false,
    gnssNote: 'GNSS 信号全球可用（卫星在天上），但无蜂窝网络',
  },
};

// ---------- 国家覆盖（特定国家的差异化数据与备注） ----------

export interface CountryOverride {
  lte?: Record<string, number>;
  nr?: Record<string, number>;
  carriers?: string;
  note?: string;
}

export const COUNTRY_OVERRIDES: Record<string, CountryOverride> = {
  'United States of America': {
    carriers: 'Verizon · AT&T · T-Mobile',
    note: 'T-Mobile 主力 n41/n71，Verizon/AT&T 侧重 n5/n77；B12/B71 低频决定乡村覆盖',
  },
  Canada: {
    lte: { B2: 0.1, B4: 0.15, B5: 0.05, B7: 0.15, B12: 0.1, B13: 0.05, B17: 0.05, B25: 0.05, B29: 0.02, B30: 0.03, B66: 0.15, B71: 0.1 },
    nr: { n2: 0.1, n5: 0.1, n25: 0.05, n41: 0.05, n48: 0.05, n66: 0.15, n71: 0.15, n77: 0.2, n78: 0.15 },
    carriers: 'Rogers · Bell · Telus',
  },
  Mexico: {
    lte: { B2: 0.15, B4: 0.25, B5: 0.1, B7: 0.15, B12: 0.05, B17: 0.05, B28: 0.1, B66: 0.15 },
    nr: { n5: 0.15, n41: 0.1, n66: 0.1, n78: 0.3, n28: 0.15, n2: 0.1, n77: 0.1 },
    carriers: 'Telcel · AT&T MX · Movistar',
  },
  Brazil: {
    lte: { B1: 0.1, B3: 0.15, B5: 0.1, B7: 0.25, B8: 0.05, B28: 0.3, B38: 0.02, B40: 0.03 },
    nr: { n78: 0.45, n28: 0.2, n3: 0.1, n40: 0.1, n1: 0.1, n7: 0.05 },
    carriers: 'Vivo · Claro · TIM',
    note: 'B28(700) 与 B7 是巴西最关键频段',
  },
  India: {
    lte: { B1: 0.15, B3: 0.25, B5: 0.1, B8: 0.1, B40: 0.25, B41: 0.15 },
    nr: { n78: 0.45, n28: 0.2, n1: 0.1, n3: 0.1, n40: 0.05, n41: 0.05, n77: 0.05 },
    carriers: 'Jio · Airtel · Vi',
    note: 'Jio 主力 n78/n28；支持 NavIC 的机型在印定位有加成',
  },
  Japan: {
    carriers: 'NTT docomo · au · SoftBank · Rakuten',
    note: 'n79(4.7GHz) 与 B11/B18/B19/B21 是日本特色频段，多数国行手机缺失',
  },
  China: {
    carriers: '中国移动 · 中国联通 · 中国电信 · 中国广电',
    note: 'n28(700MHz) 为广电/移动共建；n79 主要用于移动热点区域；TDD B34/B39/B41 为国行特色',
  },
  'United Kingdom': {
    carriers: 'EE · O2 · Vodafone · Three',
  },
  Germany: {
    carriers: 'Telekom · Vodafone · O2',
  },
  Russia: {
    carriers: 'MTS · Beeline · MegaFon',
    note: '5G 部署有限；B31(450MHz) 用于广域覆盖，极少手机支持',
  },
  Australia: {
    carriers: 'Telstra · Optus · Vodafone',
    note: 'B28(700) 是地广人稀区域的生存频段',
  },
  'South Africa': {
    lte: { B1: 0.2, B3: 0.25, B7: 0.1, B8: 0.1, B20: 0.1, B28: 0.1, B38: 0.05, B40: 0.05, B41: 0.03, B42: 0.02 },
    nr: { n78: 0.35, n28: 0.15, n1: 0.1, n3: 0.1, n38: 0.05, n40: 0.1, n41: 0.15 },
    carriers: 'Vodacom · MTN · Telkom · Rain',
  },
  'North Korea': {
    carriers: 'Koryolink（仅对内）',
    note: '境内网络封闭，外国手机无法漫游使用',
  },
  Antarctica: {
    carriers: '无公众蜂窝网络',
    note: '仅科考站卫星通信；GNSS 可用',
  },
};

// ---------- 国家名称映射（Natural Earth 110m → 中文名 + 区域档案） ----------

interface CountryMeta {
  zh: string;
  p: ProfileId;
}

const C = (zh: string, p: ProfileId): CountryMeta => ({ zh, p });

export const COUNTRIES: Record<string, CountryMeta> = {
  Afghanistan: C('阿富汗', 'casia'),
  Albania: C('阿尔巴尼亚', 'europe'),
  Algeria: C('阿尔及利亚', 'mena'),
  Angola: C('安哥拉', 'africa'),
  Antarctica: C('南极洲', 'none'),
  Argentina: C('阿根廷', 'latin-america'),
  Armenia: C('亚美尼亚', 'casia'),
  Australia: C('澳大利亚', 'oceania'),
  Austria: C('奥地利', 'europe'),
  Azerbaijan: C('阿塞拜疆', 'casia'),
  Bahamas: C('巴哈马', 'latin-america'),
  Bangladesh: C('孟加拉国', 'south-asia'),
  Belarus: C('白俄罗斯', 'cis'),
  Belgium: C('比利时', 'europe'),
  Belize: C('伯利兹', 'latin-america'),
  Benin: C('贝宁', 'africa'),
  Bhutan: C('不丹', 'south-asia'),
  Bolivia: C('玻利维亚', 'latin-america'),
  'Bosnia and Herz.': C('波黑', 'europe'),
  Botswana: C('博茨瓦纳', 'africa'),
  Brazil: C('巴西', 'latin-america'),
  Brunei: C('文莱', 'sea'),
  Bulgaria: C('保加利亚', 'europe'),
  'Burkina Faso': C('布基纳法索', 'africa'),
  Burundi: C('布隆迪', 'africa'),
  Cambodia: C('柬埔寨', 'sea'),
  Cameroon: C('喀麦隆', 'africa'),
  Canada: C('加拿大', 'north-america'),
  'Central African Rep.': C('中非共和国', 'africa'),
  Chad: C('乍得', 'africa'),
  Chile: C('智利', 'latin-america'),
  China: C('中国', 'china'),
  Colombia: C('哥伦比亚', 'latin-america'),
  Congo: C('刚果（布）', 'africa'),
  'Costa Rica': C('哥斯达黎加', 'latin-america'),
  Croatia: C('克罗地亚', 'europe'),
  Cuba: C('古巴', 'latin-america'),
  Cyprus: C('塞浦路斯', 'europe'),
  Czechia: C('捷克', 'europe'),
  "Côte d'Ivoire": C('科特迪瓦', 'africa'),
  'Dem. Rep. Congo': C('刚果（金）', 'africa'),
  Denmark: C('丹麦', 'europe'),
  Djibouti: C('吉布提', 'africa'),
  'Dominican Rep.': C('多米尼加', 'latin-america'),
  Ecuador: C('厄瓜多尔', 'latin-america'),
  Egypt: C('埃及', 'mena'),
  'El Salvador': C('萨尔瓦多', 'latin-america'),
  'Eq. Guinea': C('赤道几内亚', 'africa'),
  Eritrea: C('厄立特里亚', 'africa'),
  Estonia: C('爱沙尼亚', 'europe'),
  Ethiopia: C('埃塞俄比亚', 'africa'),
  'Falkland Is.': C('福克兰群岛', 'latin-america'),
  Fiji: C('斐济', 'pacific'),
  Finland: C('芬兰', 'europe'),
  'Fr. S. Antarctic Lands': C('法属南部领地', 'none'),
  France: C('法国', 'europe'),
  Gabon: C('加蓬', 'africa'),
  Gambia: C('冈比亚', 'africa'),
  Georgia: C('格鲁吉亚', 'casia'),
  Germany: C('德国', 'europe'),
  Ghana: C('加纳', 'africa'),
  Greece: C('希腊', 'europe'),
  Greenland: C('格陵兰', 'greenland'),
  Guatemala: C('危地马拉', 'latin-america'),
  Guinea: C('几内亚', 'africa'),
  'Guinea-Bissau': C('几内亚比绍', 'africa'),
  Guyana: C('圭亚那', 'latin-america'),
  Haiti: C('海地', 'latin-america'),
  Honduras: C('洪都拉斯', 'latin-america'),
  Hungary: C('匈牙利', 'europe'),
  Iceland: C('冰岛', 'europe'),
  India: C('印度', 'south-asia'),
  Indonesia: C('印度尼西亚', 'sea'),
  Iran: C('伊朗', 'mena'),
  Iraq: C('伊拉克', 'mena'),
  Ireland: C('爱尔兰', 'europe'),
  Israel: C('以色列', 'mena'),
  Italy: C('意大利', 'europe'),
  Jamaica: C('牙买加', 'latin-america'),
  Japan: C('日本', 'japan'),
  Jordan: C('约旦', 'mena'),
  Kazakhstan: C('哈萨克斯坦', 'casia'),
  Kenya: C('肯尼亚', 'africa'),
  Kosovo: C('科索沃', 'europe'),
  Kuwait: C('科威特', 'mena'),
  Kyrgyzstan: C('吉尔吉斯斯坦', 'casia'),
  Laos: C('老挝', 'sea'),
  Latvia: C('拉脱维亚', 'europe'),
  Lebanon: C('黎巴嫩', 'mena'),
  Lesotho: C('莱索托', 'africa'),
  Liberia: C('利比里亚', 'africa'),
  Libya: C('利比亚', 'mena'),
  Lithuania: C('立陶宛', 'europe'),
  Luxembourg: C('卢森堡', 'europe'),
  Macedonia: C('北马其顿', 'europe'),
  Madagascar: C('马达加斯加', 'africa'),
  Malawi: C('马拉维', 'africa'),
  Malaysia: C('马来西亚', 'sea'),
  Mali: C('马里', 'africa'),
  Mauritania: C('毛里塔尼亚', 'africa'),
  Mexico: C('墨西哥', 'latin-america'),
  Moldova: C('摩尔多瓦', 'europe'),
  Mongolia: C('蒙古', 'casia'),
  Montenegro: C('黑山', 'europe'),
  Morocco: C('摩洛哥', 'mena'),
  Mozambique: C('莫桑比克', 'africa'),
  Myanmar: C('缅甸', 'sea'),
  'N. Cyprus': C('北塞浦路斯', 'europe'),
  Namibia: C('纳米比亚', 'africa'),
  Nepal: C('尼泊尔', 'south-asia'),
  Netherlands: C('荷兰', 'europe'),
  'New Caledonia': C('新喀里多尼亚', 'pacific'),
  'New Zealand': C('新西兰', 'oceania'),
  Nicaragua: C('尼加拉瓜', 'latin-america'),
  Niger: C('尼日尔', 'africa'),
  Nigeria: C('尼日利亚', 'africa'),
  'North Korea': C('朝鲜', 'unknown'),
  Norway: C('挪威', 'europe'),
  Oman: C('阿曼', 'mena'),
  Pakistan: C('巴基斯坦', 'south-asia'),
  Palestine: C('巴勒斯坦', 'mena'),
  Panama: C('巴拿马', 'latin-america'),
  'Papua New Guinea': C('巴布亚新几内亚', 'pacific'),
  Paraguay: C('巴拉圭', 'latin-america'),
  Peru: C('秘鲁', 'latin-america'),
  Philippines: C('菲律宾', 'sea'),
  Poland: C('波兰', 'europe'),
  Portugal: C('葡萄牙', 'europe'),
  'Puerto Rico': C('波多黎各', 'north-america'),
  Qatar: C('卡塔尔', 'mena'),
  Romania: C('罗马尼亚', 'europe'),
  Russia: C('俄罗斯', 'cis'),
  Rwanda: C('卢旺达', 'africa'),
  'S. Sudan': C('南苏丹', 'africa'),
  'Saudi Arabia': C('沙特阿拉伯', 'mena'),
  Senegal: C('塞内加尔', 'africa'),
  Serbia: C('塞尔维亚', 'europe'),
  'Sierra Leone': C('塞拉利昂', 'africa'),
  Slovakia: C('斯洛伐克', 'europe'),
  Slovenia: C('斯洛文尼亚', 'europe'),
  'Solomon Is.': C('所罗门群岛', 'pacific'),
  Somalia: C('索马里', 'africa'),
  Somaliland: C('索马里兰', 'africa'),
  'South Africa': C('南非', 'africa'),
  'South Korea': C('韩国', 'korea'),
  Spain: C('西班牙', 'europe'),
  'Sri Lanka': C('斯里兰卡', 'south-asia'),
  Sudan: C('苏丹', 'africa'),
  Suriname: C('苏里南', 'latin-america'),
  Sweden: C('瑞典', 'europe'),
  Switzerland: C('瑞士', 'europe'),
  Syria: C('叙利亚', 'mena'),
  Taiwan: C('中国台湾', 'taiwan'),
  Tajikistan: C('塔吉克斯坦', 'casia'),
  Tanzania: C('坦桑尼亚', 'africa'),
  Thailand: C('泰国', 'sea'),
  'Timor-Leste': C('东帝汶', 'sea'),
  Togo: C('多哥', 'africa'),
  'Trinidad and Tobago': C('特立尼达和多巴哥', 'latin-america'),
  Tunisia: C('突尼斯', 'mena'),
  Turkey: C('土耳其', 'europe'),
  Turkmenistan: C('土库曼斯坦', 'casia'),
  Uganda: C('乌干达', 'africa'),
  Ukraine: C('乌克兰', 'europe'),
  'United Arab Emirates': C('阿联酋', 'mena'),
  'United Kingdom': C('英国', 'europe'),
  'United States of America': C('美国', 'north-america'),
  Uruguay: C('乌拉圭', 'latin-america'),
  Uzbekistan: C('乌兹别克斯坦', 'casia'),
  Vanuatu: C('瓦努阿图', 'pacific'),
  Venezuela: C('委内瑞拉', 'latin-america'),
  Vietnam: C('越南', 'sea'),
  'W. Sahara': C('西撒哈拉', 'mena'),
  Yemen: C('也门', 'mena'),
  Zambia: C('赞比亚', 'africa'),
  Zimbabwe: C('津巴布韦', 'africa'),
  eSwatini: C('斯威士兰', 'africa'),
};

// ---------- 手机配置模型 ----------

export interface PhoneSpec {
  gsm: string[]; // GSM_BANDS id
  wcdma: string[]; // WCDMA_BANDS id
  lte: string[]; // LTE_BANDS id
  nr: string[]; // NR_BANDS id
  gnss: string[]; // GnssFreq id
}

export const EMPTY_PHONE: PhoneSpec = { gsm: [], wcdma: [], lte: [], nr: [], gnss: [] };
