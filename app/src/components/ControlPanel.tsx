import { useId, useState } from 'react';
import {
  GNSS_SYSTEMS,
  GSM_BANDS,
  LTE_BANDS,
  NR_BANDS,
  WCDMA_BANDS,
  type BandMeta,
  type PhoneSpec,
} from '../data/dataset';
import { FEATURED_PRESET_IDS, PRESETS } from '../data/presets';

// ---------- 自定义设备持久化 ----------

export interface SavedDevice {
  id: string;
  name: string;
  spec: PhoneSpec;
  updatedAt: number;
}

const STORAGE_KEY = 'bandmap-devices';

function isSavedDevice(item: unknown): item is SavedDevice {
  if (!item || typeof item !== 'object') return false;
  const { id, name, spec, updatedAt } = item as Partial<SavedDevice>;
  if (typeof id !== 'string' || typeof name !== 'string' || typeof updatedAt !== 'number' || !spec) return false;
  return (['gsm', 'wcdma', 'lte', 'nr', 'gnss'] as const).every((key) =>
    Array.isArray(spec[key]) && spec[key].every((band) => typeof band === 'string'),
  );
}

function loadDevices(): SavedDevice[] {
  try {
    const v: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    return Array.isArray(v) ? v.filter(isSavedDevice) : [];
  } catch {
    return [];
  }
}

// ---------- 通用小组件 ----------

function RadarDot({ on }: { on: boolean }) {
  return (
    <span
      className="inline-block h-[11px] w-[11px] shrink-0 rounded-full border transition-all duration-150"
      style={{
        borderColor: on ? 'var(--acc)' : 'var(--line3)',
        background: on
          ? 'radial-gradient(circle, var(--acc) 0%, var(--acc) 35%, transparent 40%)'
          : 'transparent',
        boxShadow: on ? '0 0 6px color-mix(in srgb, var(--acc) 70%, transparent)' : 'none',
      }}
    />
  );
}

function BandChip({ band, on, onToggle }: { band: BandMeta; on: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      aria-pressed={on}
      className="group flex items-center gap-1 border px-1.5 py-[3px] text-left transition-colors duration-150 [@media(pointer:coarse)]:min-h-10"
      style={{
        borderColor: on ? 'var(--acc-border)' : 'var(--line2)',
        background: on ? 'var(--acc-soft)' : 'transparent',
      }}
      title={`${band.freq} MHz${band.dup ? ' · ' + band.dup : ''}`}
    >
      <RadarDot on={on} />
      <span
        className="font-mono text-[11px] leading-none"
        style={{ color: on ? 'var(--acc-hi)' : 'var(--t3)' }}
      >
        {band.id}
      </span>
      <span
        className="font-mono text-[8.5px] leading-none"
        style={{ color: on ? 'var(--acc-mid)' : 'var(--t5)' }}
      >
        {band.freq}
      </span>
    </button>
  );
}

function Section({
  title,
  en,
  count,
  total,
  defaultOpen = true,
  onAll,
  onNone,
  children,
}: {
  title: string;
  en: string;
  count?: number;
  total?: number;
  defaultOpen?: boolean;
  onAll?: () => void;
  onNone?: () => void;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();
  return (
    <div style={{ borderBottom: '1px solid var(--line)' }}>
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls={panelId}
        className="flex w-full items-center justify-between px-4 py-2.5 text-left"
        onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--panel)')}
        onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
      >
        <span className="flex items-center gap-2">
          <span
            className="font-mono text-[9px] transition-transform duration-300"
            style={{ color: 'var(--acc)', transform: open ? 'rotate(90deg)' : 'none' }}
          >
            ▶
          </span>
          <span className="text-[11px] font-medium tracking-[0.18em]" style={{ color: 'var(--t1)' }}>
            {title}
          </span>
          <span className="font-mono text-[9px] uppercase tracking-[0.14em]" style={{ color: 'var(--t5)' }}>
            {en}
          </span>
        </span>
        {count !== undefined && total !== undefined && (
          <span className="font-mono text-[10px]" style={{ color: 'var(--t4)' }}>
            <span style={{ color: count > 0 ? 'var(--acc)' : 'var(--t4)' }}>{count}</span>/{total}
          </span>
        )}
      </button>
      <div id={panelId} hidden={!open}>
        <div className="px-4 pb-4">
          {(onAll || onNone) && (
            <div className="mb-2 flex gap-3">
              <button
                onClick={onAll}
                className="font-mono text-[9.5px] uppercase tracking-[0.18em]"
                style={{ color: 'var(--t4)' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--acc)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--t4)')}
              >
                [ 全选 ]
              </button>
              <button
                onClick={onNone}
                className="font-mono text-[9.5px] uppercase tracking-[0.18em]"
                style={{ color: 'var(--t4)' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--bad)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--t4)')}
              >
                [ 清空 ]
              </button>
            </div>
          )}
          {children}
        </div>
      </div>
    </div>
  );
}

function toggleIn(list: string[], id: string): string[] {
  return list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
}

// ---------- 设备条目 ----------

function DeviceRow({
  active,
  name,
  desc,
  onClick,
  actions,
}: {
  active: boolean;
  name: string;
  desc: string;
  onClick: () => void;
  actions?: React.ReactNode;
}) {
  return (
    <div
      className="group flex items-start gap-2 border px-2.5 py-2 transition-all duration-150"
      style={{
        borderColor: active ? 'var(--acc-border)' : 'var(--line2)',
        background: active ? 'var(--acc-soft)' : 'transparent',
      }}
    >
      <button onClick={onClick} aria-pressed={active} className="flex min-w-0 flex-1 items-start gap-2 text-left">
        <span className="mt-[3px]">
          <RadarDot on={active} />
        </span>
        <span className="min-w-0">
          <span
            className="block break-words text-[12px] leading-tight"
            style={{ color: active ? 'var(--txt)' : 'var(--t2)' }}
          >
            {name}
          </span>
          <span className="mt-0.5 block text-[10px] leading-tight" style={{ color: 'var(--t4)' }}>
            {desc}
          </span>
        </span>
      </button>
      {actions && <span className="flex shrink-0 gap-1 pt-0.5">{actions}</span>}
    </div>
  );
}

const iconButton = 'h-6 w-6 shrink-0 border border-[var(--line2)] text-xs leading-none [@media(pointer:coarse)]:h-10 [@media(pointer:coarse)]:w-10';

// ---------- 主面板 ----------

interface Props {
  spec: PhoneSpec;
  activeId: string | null;
  onLoad: (id: string, name: string, spec: PhoneSpec) => void;
  onChange: (spec: PhoneSpec) => void;
}

export default function ControlPanel({ spec, activeId, onLoad, onChange }: Props) {
  const patch = (p: Partial<PhoneSpec>) => onChange({ ...spec, ...p });

  const [devices, setDevices] = useState<SavedDevice[]>(loadDevices);
  const [showAllPresets, setShowAllPresets] = useState(false);
  const [writeFailed, setWriteFailed] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveName, setSaveName] = useState('');
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameVal, setRenameVal] = useState('');
  const presetListId = useId();
  const activePreset = PRESETS.find((preset) => preset.id === activeId);
  const visiblePresets = showAllPresets
    ? PRESETS
    : PRESETS.filter((preset) => FEATURED_PRESET_IDS.has(preset.id) || preset === activePreset);

  const commit = (update: (current: SavedDevice[]) => SavedDevice[]) => {
    try {
      const list = update(loadDevices());
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
      setDevices(list);
      setWriteFailed(false);
      return true;
    } catch {
      setWriteFailed(true);
      return false;
    }
  };

  const saveCurrent = () => {
    const name = saveName.trim();
    if (!name) return;
    const dev: SavedDevice = {
      id: `dev-${Date.now()}-${crypto.getRandomValues(new Uint32Array(1))[0]}`,
      name,
      spec,
      updatedAt: Date.now(),
    };
    if (!commit((list) => [dev, ...list])) return;
    setSaving(false);
    setSaveName('');
    onLoad(dev.id, dev.name, dev.spec);
  };

  const updateDevice = (id: string) => {
    commit((list) => list.map((d) => d.id === id ? { ...d, spec, updatedAt: Date.now() } : d));
  };

  const renameDevice = (id: string) => {
    const name = renameVal.trim();
    if (!name) return;
    if (!commit((list) => list.map((d) => (d.id === id ? { ...d, name } : d)))) return;
    if (activeId === id) onLoad(id, name, spec);
    setRenamingId(null);
  };

  const deleteDevice = (id: string) => {
    if (commit((list) => list.filter((d) => d.id !== id)) && activeId === id) onChange(spec);
  };

  const renderChips = (bands: BandMeta[], list: string[], key: keyof PhoneSpec) => (
    <div className="flex flex-wrap gap-1">
      {bands.map((b) => (
        <BandChip
          key={b.id}
          band={b}
          on={list.includes(b.id)}
          onToggle={() => patch({ [key]: toggleIn(list, b.id) } as Partial<PhoneSpec>)}
        />
      ))}
    </div>
  );

  const descOf = (s: PhoneSpec) =>
    `LTE ${s.lte.length} · NR ${s.nr.length} · GNSS ${s.gnss.length} 频点`;

  return (
    <div className="h-full overflow-y-auto" data-scroll>
      {/* 预设 */}
      <div className="px-4 py-3" style={{ borderBottom: '1px solid var(--line)' }}>
        <div className="flex flex-wrap items-center justify-between gap-x-2">
          <h2 className="text-[10px] uppercase tracking-[0.22em]" style={{ color: 'var(--t3)' }}>
            手机预设 / DEVICE PRESET
          </h2>
          <button
            type="button"
            aria-expanded={showAllPresets}
            aria-controls={presetListId}
            className="min-h-10 px-1 text-[11px]"
            style={{ color: 'var(--acc-hi)' }}
            onClick={() => setShowAllPresets((open) => !open)}
          >
            {showAllPresets ? '收起列表' : `显示全部 ${PRESETS.length} 项`}
          </button>
        </div>
        <div id={presetListId} className="mt-1 flex flex-col gap-1">
          {visiblePresets.map((p) => (
            <DeviceRow
              key={p.id}
              active={activeId === p.id}
              name={p.name}
              desc={p.desc ?? descOf(p.spec)}
              onClick={() => onLoad(p.id, p.name, p.spec)}
            />
          ))}
        </div>
        {activePreset?.source && (
          <div className="mt-2 text-[11px] leading-relaxed" style={{ color: 'var(--t3)' }}>
            <a
              className="text-[var(--acc-hi)] underline underline-offset-2"
              href={activePreset.source}
              target="_blank"
              rel="noreferrer"
              aria-label={`查看 ${activePreset.name} 厂商规格（在新标签页打开）`}
            >
              查看厂商规格 <span aria-hidden="true">↗</span>
            </a>
            {activePreset.gnssEstimated && (
              <p className="mt-0.5">部分 GNSS 频点按厂商公开规格与常用主频估算。</p>
            )}
          </div>
        )}

        {/* 我的设备 */}
        <div className="mt-3 flex items-center justify-between">
          <span className="text-[10px] uppercase tracking-[0.22em]" style={{ color: 'var(--t4)' }}>
            我的设备 / SAVED
          </span>
          <button
            onClick={() => {
              setSaving(true);
              setSaveName('');
            }}
            className="font-mono text-[9.5px] tracking-[0.14em]"
            style={{ color: 'var(--acc)' }}
          >
            [ + 保存当前 ]
          </button>
        </div>

        {saving && (
          <div
            className="mt-2 flex items-center gap-1.5 border px-2 py-1.5"
            style={{ borderColor: 'var(--acc-border)', background: 'var(--acc-soft)' }}
          >
            <input
              autoFocus
              aria-label="新设备名称"
              value={saveName}
              onChange={(e) => setSaveName(e.target.value)}
              onKeyDown={(e) => {
                if (e.nativeEvent.isComposing || e.nativeEvent.keyCode === 229) return;
                if (e.key === 'Enter') saveCurrent();
                if (e.key === 'Escape') setSaving(false);
              }}
              placeholder="设备名称，如：我的备用机"
              className="min-w-0 flex-1 bg-transparent font-mono text-[11px] outline-none"
              style={{ color: 'var(--txt)' }}
            />
            <button onClick={saveCurrent} aria-label="确认保存" disabled={!saveName.trim()} className="font-mono text-[10px] disabled:opacity-40" style={{ color: 'var(--good)' }}>
              ✓
            </button>
            <button onClick={() => setSaving(false)} aria-label="取消保存" className="font-mono text-[10px]" style={{ color: 'var(--bad)' }}>
              ✕
            </button>
          </div>
        )}

        {writeFailed && (
          <p role="alert" className="mt-2 text-xs" style={{ color: 'var(--bad)' }}>
            浏览器本地存储写入失败，当前输入已保留，请重试。
          </p>
        )}
        <div className="mt-2 flex flex-col gap-1">
          {devices.length === 0 && !saving && (
            <div
              className="border border-dashed px-2.5 py-2 text-[10px]"
              style={{ borderColor: 'var(--line3)', color: 'var(--t5)' }}
            >
              调好频段后点「保存当前」，即可存为一台设备
            </div>
          )}
          {devices.map((d) =>
            renamingId === d.id ? (
              <div
                key={d.id}
                className="flex items-center gap-1.5 border px-2 py-1.5"
                style={{ borderColor: 'var(--acc-border)', background: 'var(--acc-soft)' }}
              >
                <input
                  autoFocus
                  aria-label="重命名设备名称"
                  value={renameVal}
                  onChange={(e) => setRenameVal(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.nativeEvent.isComposing || e.nativeEvent.keyCode === 229) return;
                    if (e.key === 'Enter') renameDevice(d.id);
                    if (e.key === 'Escape') setRenamingId(null);
                  }}
                  className="min-w-0 flex-1 bg-transparent font-mono text-[11px] outline-none"
                  style={{ color: 'var(--txt)' }}
                />
                <button onClick={() => renameDevice(d.id)} aria-label="确认重命名" disabled={!renameVal.trim()} className="font-mono text-[10px] disabled:opacity-40" style={{ color: 'var(--good)' }}>
                  ✓
                </button>
                <button onClick={() => setRenamingId(null)} aria-label="取消重命名" className="font-mono text-[10px]" style={{ color: 'var(--bad)' }}>
                  ✕
                </button>
              </div>
            ) : (
              <DeviceRow
                key={d.id}
                active={activeId === d.id}
                name={d.name}
                desc={descOf(d.spec)}
                onClick={() => onLoad(d.id, d.name, d.spec)}
                actions={
                  <>
                    <button
                      title="重命名"
                      aria-label={`重命名 · ${d.name}`}
                      className={iconButton}
                      style={{ color: 'var(--t3)' }}
                      onClick={() => {
                        setRenamingId(d.id);
                        setRenameVal(d.name);
                      }}
                    >
                      ✎
                    </button>
                    <button
                      title="用当前配置覆盖"
                      aria-label={`用当前配置覆盖 · ${d.name}`}
                      className={iconButton}
                      style={{ color: 'var(--acc)' }}
                      onClick={() => updateDevice(d.id)}
                    >
                      ↑
                    </button>
                    <button
                      title="删除"
                      aria-label={`删除 · ${d.name}`}
                      className={iconButton}
                      style={{ color: 'var(--bad)' }}
                      onClick={() => deleteDevice(d.id)}
                    >
                      ✕
                    </button>
                  </>
                }
              />
            ),
          )}
        </div>
      </div>

      <div>
        <Section
          title="4G LTE 频段"
          en="LTE"
          count={spec.lte.length}
          total={LTE_BANDS.length}
          onAll={() => patch({ lte: LTE_BANDS.map((b) => b.id) })}
          onNone={() => patch({ lte: [] })}
        >
          {renderChips(LTE_BANDS, spec.lte, 'lte')}
        </Section>

        <Section
          title="5G NR 频段"
          en="NR Sub-6"
          count={spec.nr.length}
          total={NR_BANDS.length}
          onAll={() => patch({ nr: NR_BANDS.map((b) => b.id) })}
          onNone={() => patch({ nr: [] })}
        >
          {renderChips(NR_BANDS, spec.nr, 'nr')}
        </Section>

        <Section
          title="GNSS 卫星定位"
          en="Constellations"
          onAll={() => patch({ gnss: GNSS_SYSTEMS.flatMap((s) => s.freqs.map((f) => f.id)) })}
          onNone={() => patch({ gnss: [] })}
        >
          <div className="flex flex-col gap-2">
            {GNSS_SYSTEMS.map((sys) => {
              const allOn = sys.freqs.every((f) => spec.gnss.includes(f.id));
              return (
                <div key={sys.id} className="px-2 py-1.5" style={{ border: '1px solid var(--line)' }}>
                  <button
                    className="flex w-full items-center gap-2"
                    aria-pressed={allOn ? true : sys.freqs.some((f) => spec.gnss.includes(f.id)) ? 'mixed' : false}
                    onClick={() =>
                      patch({
                        gnss: allOn
                          ? spec.gnss.filter((id) => !sys.freqs.some((f) => f.id === id))
                          : [...new Set([...spec.gnss, ...sys.freqs.map((f) => f.id)])],
                      })
                    }
                  >
                    <RadarDot on={allOn} />
                    <span className="text-[11.5px]" style={{ color: allOn ? 'var(--txt)' : 'var(--t2)' }}>
                      {sys.name}
                    </span>
                    <span
                      className="ml-auto border px-1 font-mono text-[8px] uppercase tracking-[0.1em]"
                      style={{
                        borderColor: sys.scope === 'global' ? 'var(--good-border)' : 'color-mix(in srgb, var(--warn) 40%, transparent)',
                        color: sys.scope === 'global' ? 'var(--good)' : 'var(--warn)',
                      }}
                    >
                      {sys.scope === 'global' ? '全球' : '区域'}
                    </span>
                  </button>
                  <div className="mt-1.5 flex flex-wrap gap-1 pl-5">
                    {sys.freqs.map((f) => {
                      const on = spec.gnss.includes(f.id);
                      return (
                        <button
                          key={f.id}
                          aria-pressed={on}
                          onClick={() => patch({ gnss: toggleIn(spec.gnss, f.id) })}
                          className="border px-1.5 py-[2px] font-mono text-[10px] transition-colors duration-150 [@media(pointer:coarse)]:min-h-10 [@media(pointer:coarse)]:min-w-10"
                          style={{
                            borderColor: on ? 'var(--acc-border)' : 'var(--line2)',
                            color: on ? 'var(--acc-hi)' : 'var(--t4)',
                            background: on ? 'var(--acc-soft)' : 'transparent',
                          }}
                          title={`${f.mhz} MHz`}
                        >
                          {f.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </Section>

        <Section
          title="3G WCDMA"
          en="UMTS"
          count={spec.wcdma.length}
          total={WCDMA_BANDS.length}
          defaultOpen={false}
          onAll={() => patch({ wcdma: WCDMA_BANDS.map((b) => b.id) })}
          onNone={() => patch({ wcdma: [] })}
        >
          {renderChips(WCDMA_BANDS, spec.wcdma, 'wcdma')}
        </Section>

        <Section
          title="2G GSM"
          en="Legacy"
          count={spec.gsm.length}
          total={GSM_BANDS.length}
          defaultOpen={false}
          onAll={() => patch({ gsm: GSM_BANDS.map((b) => b.id) })}
          onNone={() => patch({ gsm: [] })}
        >
          {renderChips(GSM_BANDS, spec.gsm, 'gsm')}
        </Section>
      </div>
    </div>
  );
}
