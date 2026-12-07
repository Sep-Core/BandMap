import {
  COUNTRIES,
  COUNTRY_OVERRIDES,
  DUAL_FREQ_IDS,
  GNSS_SYSTEMS,
  LTE_LOW_BANDS,
  NR_LOW_BANDS,
  PROFILES,
  type NetworkGeneration,
  type PhoneSpec,
  type RegionProfile,
} from '../data/dataset';

// ---------- 类型 ----------

export type DeploymentStatus = 'available' | 'unavailable' | 'unknown';

export interface GenScore {
  status: DeploymentStatus;
  /** 原始匹配比例（匹配权重 / 总权重） */
  ratio: number;
  /** 综合得分 0-1：35% 原始比例 + 65% 基准覆盖率 */
  score: number;
  matched: string[];
  missing: string[];
  priorityMissing: string[];
}

export interface GnssScore {
  total: number; // 0-100
  constellations: number;
  dualFreq: boolean;
  boosts: string[];
}

export interface CountryScore {
  name: string;
  zh: string;
  profile: RegionProfile;
  /** 城区频段适配 0–100（中高频），没有可评分频段时为 null。 */
  urban: number | null;
  /** 偏远频段适配 0–100（低频段 + 2G/3G），没有可评分频段时为 null。 */
  rural: number | null;
  /** 卫星定位表现 0-100 */
  gnss: GnssScore;
  lte: GenScore;
  nr: GenScore;
  wcdma: GenScore;
  gsm: GenScore;
  carriers?: string;
  notes: string[];
}

/** 用户勾选的三项指标 */
export interface MetricSel {
  urban: boolean;
  rural: boolean;
  gnss: boolean;
}

export const METRIC_DEFS = [
  { key: 'urban' as const, label: '城区适配', en: 'URBAN BANDS', weight: 0.45 },
  { key: 'rural' as const, label: '偏远适配', en: 'RURAL BANDS', weight: 0.35 },
  { key: 'gnss' as const, label: '卫星定位', en: 'GNSS', weight: 0.2 },
];

// ---------- 频段匹配（基准覆盖算法） ----------

/**
 * 按权重降序取累计达到 70% 的频段，作为基准和优先提示范围。
 * 得分仍按匹配权重计算，同权重的频段在缺失提示中一视同仁。
 */
function scoreBandMap(
  countryBands: Record<string, number>,
  phoneBands: string[],
  emptyStatus: DeploymentStatus = 'unknown',
): GenScore {
  const entries = Object.entries(countryBands).filter(([, weight]) => weight > 0).sort((a, b) => b[1] - a[1]);
  if (entries.length === 0) {
    return { status: emptyStatus, ratio: 0, score: 0, matched: [], missing: [], priorityMissing: [] };
  }
  const phone = new Set(phoneBands);
  const total = entries.reduce((s, [, w]) => s + w, 0);
  const matchedWeight = entries.filter(([b]) => phone.has(b)).reduce((s, [, w]) => s + w, 0);
  const raw = matchedWeight / total;

  let benchmark = 0;
  let priorityWeight = 0;
  for (const [, w] of entries) {
    if (benchmark >= total * 0.7) break;
    benchmark += w;
    priorityWeight = w;
  }
  const practical = Math.min(1, matchedWeight / benchmark);

  return {
    status: 'available',
    ratio: raw,
    score: 0.35 * raw + 0.65 * practical,
    matched: entries.filter(([b]) => phone.has(b)).map(([b]) => b),
    missing: entries.filter(([b]) => !phone.has(b)).map(([b]) => b),
    priorityMissing: entries.filter(([b, w]) => w >= priorityWeight && !phone.has(b)).map(([b]) => b),
  };
}

function scoreGsm(countryGsm: string[], phoneGsm: string[], emptyStatus: DeploymentStatus): GenScore {
  if (countryGsm.length === 0) {
    return { status: emptyStatus, ratio: 0, score: 0, matched: [], missing: [], priorityMissing: [] };
  }
  const phone = new Set(phoneGsm);
  const matched = countryGsm.filter((b) => phone.has(b));
  const raw = matched.length / countryGsm.length;
  return {
    status: 'available',
    ratio: raw,
    score: raw,
    matched,
    missing: countryGsm.filter((b) => !phone.has(b)),
    priorityMissing: [],
  };
}

function subsetBands(
  bands: Record<string, number>,
  lowSet: Set<string>,
  wantLow: boolean,
): Record<string, number> {
  return Object.fromEntries(
    Object.entries(bands).filter(([b]) => lowSet.has(b) === wantLow),
  );
}

function weightedAverage(entries: ReadonlyArray<readonly [number | null, number]>): number | null {
  let sum = 0;
  let weightSum = 0;
  for (const [value, weight] of entries) {
    if (value === null) continue;
    sum += value * weight;
    weightSum += weight;
  }
  return weightSum > 0 ? sum / weightSum : null;
}

function cellularScore(generations: ReadonlyArray<readonly [GenScore, number]>): number | null {
  const score = weightedAverage(generations.map(([gen, weight]) => [
    gen.status === 'available' ? gen.score : null,
    weight,
  ]));
  return score === null ? null : score * 100;
}

// ---------- GNSS ----------

function scoreGnss(phone: PhoneSpec, profile: RegionProfile): GnssScore {
  const phoneFreqs = new Set(phone.gnss);
  const supportedSystems = GNSS_SYSTEMS.filter((s) => s.freqs.some((f) => phoneFreqs.has(f.id)));

  const globalSupported = supportedSystems.filter((s) => s.scope === 'global');
  const constellationPoints = globalSupported.length * 15;

  // L5 级加分要求同一星座同时匹配主频和 L5/E5a/B2a。
  const dualFreq = supportedSystems.some(({ freqs }) => {
    const matched = freqs.filter((f) => phoneFreqs.has(f.id));
    return matched.some((f) => DUAL_FREQ_IDS.has(f.id)) &&
      matched.some((f) => !DUAL_FREQ_IDS.has(f.id));
  });
  const dualPoints = dualFreq ? 20 : 0;

  const boosts: string[] = [];
  let boostPoints = 0;
  const hasSystem = (id: string) => supportedSystems.some((s) => s.id === id);
  if (profile.bdsBoost && hasSystem('bds')) {
    boosts.push('北斗亚太增强（GEO/IGSO）');
    boostPoints += 10;
  }
  if (profile.qzssBoost && hasSystem('qzss')) {
    boosts.push('QZSS 区域增强');
    boostPoints += 10;
  }
  if (profile.navicBoost && hasSystem('navic')) {
    boosts.push('NavIC 区域覆盖');
    boostPoints += 10;
  }

  return {
    total: Math.min(100, constellationPoints + dualPoints + boostPoints),
    constellations: globalSupported.length,
    dualFreq,
    boosts,
  };
}

// ---------- 主入口 ----------

export function scoreCountry(name: string, phone: PhoneSpec): CountryScore | null {
  const meta = COUNTRIES[name];
  if (!meta) return null;
  const profile = PROFILES[meta.p];
  const override = COUNTRY_OVERRIDES[name];

  const lteBands = override?.lte ?? profile.lte;
  const nrBands = override?.nr ?? profile.nr;

  const emptyStatus = (generation: NetworkGeneration): DeploymentStatus =>
    profile.id === 'none' || profile.unavailableGenerations?.includes(generation) ? 'unavailable' : 'unknown';
  const lte = scoreBandMap(lteBands, phone.lte, emptyStatus('lte'));
  const nr = scoreBandMap(nrBands, phone.nr, emptyStatus('nr'));
  const wcdma = scoreBandMap(profile.wcdma, phone.wcdma, emptyStatus('wcdma'));
  const gsm = scoreGsm(profile.gsm, phone.gsm, emptyStatus('gsm'));

  // 仅在该场景有已收录频段的制式之间分配权重。
  const lteMH = scoreBandMap(subsetBands(lteBands, LTE_LOW_BANDS, false), phone.lte);
  const nrMH = scoreBandMap(subsetBands(nrBands, NR_LOW_BANDS, false), phone.nr);
  const urban = cellularScore([[lteMH, 45], [nrMH, 55]]);

  // 偏远覆盖：低频段为主，2G/3G 兜底
  const lteL = scoreBandMap(subsetBands(lteBands, LTE_LOW_BANDS, true), phone.lte);
  const nrL = scoreBandMap(subsetBands(nrBands, NR_LOW_BANDS, true), phone.nr);
  const rural = cellularScore([[lteL, 50], [nrL, 30], [wcdma, 12], [gsm, 8]]);

  const gnss = scoreGnss(phone, profile);

  const notes: string[] = [];
  if (profile.sunsetNote) notes.push(profile.sunsetNote);
  if (profile.gnssNote) notes.push(profile.gnssNote);
  if (override?.note) notes.push(override.note);

  return {
    name,
    zh: meta.zh,
    profile,
    urban,
    rural,
    gnss,
    lte: { ...lte, priorityMissing: [...lteL.priorityMissing, ...lteMH.priorityMissing] },
    nr: { ...nr, priorityMissing: [...nrL.priorityMissing, ...nrMH.priorityMissing] },
    wcdma,
    gsm,
    carriers: override?.carriers,
    notes,
  };
}

export function scoreAll(phone: PhoneSpec): Map<string, CountryScore> {
  const map = new Map<string, CountryScore>();
  for (const name of Object.keys(COUNTRIES)) {
    const s = scoreCountry(name, phone);
    if (s) map.set(name, s);
  }
  return map;
}

/** 按用户勾选的指标计算显示得分（多选为加权综合） */
export function displayScore(s: CountryScore, sel: MetricSel): number | null {
  if ((sel.urban || sel.rural) && (!sel.urban || s.urban === null) && (!sel.rural || s.rural === null)) {
    return null;
  }
  return weightedAverage(METRIC_DEFS.filter((m) => sel[m.key]).map((m) => [
    m.key === 'gnss' ? s.gnss.total : s[m.key],
    m.weight,
  ]));
}

export function rankScores(scores: Map<string, CountryScore>, sel: MetricSel) {
  const ranked = [];
  let sum = 0;
  for (const region of scores.values()) {
    const value = displayScore(region, sel);
    if (value === null) continue;
    ranked.push({ region, value });
    sum += value;
  }
  return {
    ranked: ranked.sort((a, b) => b.value - a.value),
    average: ranked.length ? sum / ranked.length : null,
  };
}

// ---------- 连续色阶（1% 分辨率） ----------

interface Stop {
  at: number; // 0-100
  rgb: [number, number, number];
}

const RAMP_DARK: Stop[] = [
  { at: 0, rgb: [26, 37, 64] }, // 不可用 #1a2540
  { at: 8, rgb: [248, 113, 113] }, // 较差 #f87171
  { at: 40, rgb: [251, 191, 36] }, // 部分 #fbbf24
  { at: 60, rgb: [34, 211, 238] }, // 良好 #22d3ee
  { at: 80, rgb: [52, 211, 153] }, // 优秀 #34d399
  { at: 100, rgb: [110, 231, 183] }, // 满分级 #6ee7b7
];

const RAMP_LIGHT: Stop[] = [
  { at: 0, rgb: [203, 213, 230] }, // 不可用（浅灰蓝）
  { at: 8, rgb: [224, 78, 78] },
  { at: 40, rgb: [217, 148, 10] },
  { at: 60, rgb: [8, 145, 178] },
  { at: 80, rgb: [13, 157, 108] },
  { at: 100, rgb: [5, 122, 85] },
];

export function colorFor(score: number, theme: 'dark' | 'light'): string {
  const ramp = theme === 'dark' ? RAMP_DARK : RAMP_LIGHT;
  const v = Math.max(0, Math.min(100, score));
  let lo = ramp[0];
  let hi = ramp[ramp.length - 1];
  for (let i = 0; i < ramp.length - 1; i++) {
    if (v >= ramp[i].at && v <= ramp[i + 1].at) {
      lo = ramp[i];
      hi = ramp[i + 1];
      break;
    }
  }
  const span = hi.at - lo.at || 1;
  const t = (v - lo.at) / span;
  const c = lo.rgb.map((a, i) => Math.round(a + (hi.rgb[i] - a) * t));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
}

/** 图例渐变 CSS */
export function rampGradient(theme: 'dark' | 'light'): string {
  const ramp = theme === 'dark' ? RAMP_DARK : RAMP_LIGHT;
  const stops = ramp.map((s) => `rgb(${s.rgb[0]},${s.rgb[1]},${s.rgb[2]}) ${s.at}%`);
  return `linear-gradient(90deg, ${stops.join(', ')})`;
}

// ---------- 档位（标签用途，不再决定颜色） ----------

export interface Tier {
  label: string;
  min: number;
}

export const TIERS: Tier[] = [
  { label: '优秀', min: 80 },
  { label: '良好', min: 60 },
  { label: '部分兼容', min: 40 },
  { label: '较差', min: 8 },
  { label: '不可用', min: 0 },
];

export function tierOf(score: number): Tier {
  for (const t of TIERS) if (score >= t.min) return t;
  return TIERS[TIERS.length - 1];
}
