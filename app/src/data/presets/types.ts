import { GNSS_SYSTEMS, GSM_BANDS, LTE_BANDS, NR_BANDS, WCDMA_BANDS, type PhoneSpec } from '../dataset';

export interface PhonePreset {
  id: string;
  name: string;
  desc?: string;
  spec: PhoneSpec;
  source?: string;
  gnssEstimated?: boolean;
}

interface ManufacturerBands {
  gsm: number[];
  wcdma: number[];
  lte: number[];
  nr: number[];
  gnss: string[];
}

const supportedIds = {
  gsm: GSM_BANDS.map(({ id }) => id),
  wcdma: WCDMA_BANDS.map(({ id }) => id),
  lte: LTE_BANDS.map(({ id }) => id),
  nr: NR_BANDS.map(({ id }) => id),
  gnss: GNSS_SYSTEMS.flatMap(({ freqs }) => freqs.map(({ id }) => id)),
};

function supportedBands(catalog: string[], values: number[], prefix: string): string[] {
  const ids = new Set(values.map((value) => `${prefix}${value}`));
  return catalog.filter((id) => ids.has(id));
}

// Keep the manufacturer's band list in the data file, but only load bands that
// BandMap can display and score (for example, the current catalog omits mmWave).
export function definePhonePreset({
  bands,
  ...metadata
}: Omit<PhonePreset, 'spec' | 'source'> & { bands: ManufacturerBands; source: string }): PhonePreset {
  return {
    ...metadata,
    spec: {
      gsm: supportedBands(supportedIds.gsm, bands.gsm, 'G'),
      wcdma: supportedBands(supportedIds.wcdma, bands.wcdma, 'W'),
      lte: supportedBands(supportedIds.lte, bands.lte, 'B'),
      nr: supportedBands(supportedIds.nr, bands.nr, 'n'),
      gnss: supportedIds.gnss.filter((id) => bands.gnss.includes(id)),
    },
  };
}
