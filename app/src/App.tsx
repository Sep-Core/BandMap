import * as Tabs from '@radix-ui/react-tabs';
import { useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import WorldMap from './components/WorldMap';
import ControlPanel from './components/ControlPanel';
import Inspector from './components/Inspector';
import { METRIC_DEFS, rankScores, scoreAll, type MetricSel } from './lib/scoring';
import { PRESETS } from './data/presets';
import { useTheme, type ThemeChoice } from './hooks/use-theme';
import { MAP_PALETTES } from './lib/theme';
import type { PhoneSpec } from './data/dataset';

function RadarLogo() {
  return (
    <div className="relative h-8 w-8 shrink-0">
      <svg viewBox="0 0 32 32" className="h-full w-full">
        <circle cx="16" cy="16" r="14" fill="none" stroke="var(--line2)" strokeWidth="1" />
        <circle cx="16" cy="16" r="9" fill="none" stroke="var(--line2)" strokeWidth="0.7" />
        <circle cx="16" cy="16" r="4" fill="none" stroke="var(--line2)" strokeWidth="0.5" />
        <line x1="16" y1="2" x2="16" y2="30" stroke="var(--line)" strokeWidth="0.5" />
        <line x1="2" y1="16" x2="30" y2="16" stroke="var(--line)" strokeWidth="0.5" />
        <g className="radar-sweep" style={{ transformOrigin: '16px 16px' }}>
          <path d="M16 16 L16 2 A14 14 0 0 1 25.9 9.1 Z" fill="color-mix(in srgb, var(--acc) 18%, transparent)" />
          <line x1="16" y1="16" x2="16" y2="2" stroke="var(--acc)" strokeWidth="1" />
        </g>
        <circle cx="21" cy="11" r="1.4" fill="var(--good)" className="pulse-dot" />
        <circle cx="11" cy="20" r="1.2" fill="var(--warn)" className="pulse-dot" />
      </svg>
    </div>
  );
}

const THEME_META: Record<ThemeChoice, { icon: string; label: string }> = {
  auto: { icon: '◐', label: '跟随系统' },
  light: { icon: '☀', label: '浅色' },
  dark: { icon: '☾', label: '深色' },
};

type WorkspaceView = 'device' | 'map' | 'inspector';

const COMPACT_LAYOUT = '(width < 1080px)';

function subscribeToCompactLayout(onChange: () => void) {
  const mediaQuery = window.matchMedia(COMPACT_LAYOUT);
  mediaQuery.addEventListener('change', onChange);
  return () => mediaQuery.removeEventListener('change', onChange);
}

function readCompactLayout() {
  return window.matchMedia(COMPACT_LAYOUT).matches;
}

export default function App() {
  const { choice, resolved, cycle } = useTheme();
  const [activeDevice, setActiveDevice] = useState<{ id: string; name: string } | null>(PRESETS[0]);
  const [spec, setSpec] = useState<PhoneSpec>(PRESETS[0].spec);
  const [selected, setSelected] = useState<string | null>(null);
  const [metricSel, setMetricSel] = useState<MetricSel>({ urban: true, rural: true, gnss: false });
  const [view, setView] = useState<WorkspaceView>('map');
  const compact = useSyncExternalStore(subscribeToCompactLayout, readCompactLayout, () => false);
  const detailHeading = useRef<HTMLHeadingElement>(null);
  const focusDetail = useRef(false);
  const activeName = activeDevice?.name;

  const scores = useMemo(() => scoreAll(spec), [spec]);
  const detail = selected ? scores.get(selected) : undefined;

  const summary = useMemo(() => rankScores(scores, metricSel), [scores, metricSel]);

  useLayoutEffect(() => {
    if (!focusDetail.current) return;
    focusDetail.current = false;
    detailHeading.current?.focus({ preventScroll: !compact });
  });

  const handleLoad = (id: string, name: string, s: PhoneSpec) => {
    setActiveDevice({ id, name });
    setSpec(s);
  };

  const handleSpec = (s: PhoneSpec) => {
    setActiveDevice(null);
    setSpec(s);
  };

  const handleSelect = (name: string) => {
    setSelected(name);
    if (scores.has(name) && (name !== selected || view !== 'inspector')) {
      focusDetail.current = true;
      setView('inspector');
    }
  };

  const selCount = (metricSel.urban ? 1 : 0) + (metricSel.rural ? 1 : 0) + (metricSel.gnss ? 1 : 0);
  const pal = MAP_PALETTES[resolved];
  const panelSemantics = compact ? {} : { role: undefined, 'aria-labelledby': undefined, tabIndex: undefined };

  return (
    <div className="bandmap-app flex flex-col overflow-hidden" style={{ background: 'var(--bg)', color: 'var(--txt)' }}>
      <div className="scanlines pointer-events-none fixed inset-0 z-50" />

      {/* 顶栏 */}
      <header
        className="flex h-[52px] shrink-0 items-center gap-2 px-3 sm:gap-3 sm:px-4"
        style={{ borderBottom: '1px solid var(--line)', background: 'var(--panel)' }}
      >
        <RadarLogo />
        <div className="min-w-0 leading-none">
          <div className="font-mono text-[15px] font-semibold tracking-[0.28em]" style={{ color: 'var(--txt)' }}>
            BAND<span style={{ color: 'var(--acc)' }}>MAP</span>
          </div>
          <div className="mt-1 truncate text-[9px] tracking-[0.12em] min-[400px]:tracking-[0.3em]" style={{ color: 'var(--t4)' }}>
            全球频段 · GNSS 兼容性侦察台
          </div>
        </div>

        <div className="mx-4 hidden h-6 w-px md:block" style={{ background: 'var(--line2)' }} />

        <div className="hidden items-center gap-2 md:flex">
          <span className="pulse-dot inline-block h-[7px] w-[7px] rounded-full" style={{ background: 'var(--good)' }} />
          <span className="font-mono text-[9.5px] uppercase tracking-[0.22em]" style={{ color: 'var(--t4)' }}>
            LIVE MONITOR
          </span>
        </div>

        <div className="ml-auto flex shrink-0 items-center gap-4">
          <button
            type="button"
            onClick={cycle}
            title="切换主题：跟随系统 → 浅色 → 深色"
            className="flex min-h-10 items-center gap-1.5 px-2 py-1 font-mono text-[10px] tracking-[0.14em] transition-colors"
            style={{ border: '1px solid var(--line2)', color: 'var(--t3)' }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'var(--acc-border)';
              e.currentTarget.style.color = 'var(--acc)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'var(--line2)';
              e.currentTarget.style.color = 'var(--t3)';
            }}
          >
            <span className="text-[12px] leading-none">{THEME_META[choice].icon}</span>
            {THEME_META[choice].label}
          </button>
          <div className="hidden text-right leading-none min-[480px]:block">
            <div className="font-mono text-[9px] uppercase tracking-[0.2em]" style={{ color: 'var(--t5)' }}>
              GLOBAL AVG
            </div>
            <div className="mt-1 font-mono text-[16px] font-semibold" style={{ color: 'var(--acc)' }}>
              {summary.average?.toFixed(1) ?? '—'}
            </div>
          </div>
          <div className="hidden text-right leading-none sm:block">
            <div className="font-mono text-[9px] uppercase tracking-[0.2em]" style={{ color: 'var(--t5)' }}>
              DEVICE
            </div>
            <div className="mt-1 max-w-[180px] truncate text-[11px]" style={{ color: 'var(--t2)' }}>
              {activeName ?? '自定义配置'}
            </div>
          </div>
        </div>
      </header>

      <Tabs.Root value={view} onValueChange={(value) => setView(value as WorkspaceView)} className="bandmap-workspace">
        <Tabs.List aria-label="视图切换" className="bandmap-view-tabs">
          <Tabs.Trigger value="device">设备</Tabs.Trigger>
          <Tabs.Trigger value="map">地图</Tabs.Trigger>
          <Tabs.Trigger value="inspector">{detail ? '详情' : '概览'}</Tabs.Trigger>
        </Tabs.List>

        <div className="bandmap-workspace-panels">
          <Tabs.Content value="device" forceMount asChild {...panelSemantics}>
            <aside className="bandmap-workspace-panel bandmap-sidebar bandmap-device" aria-label="设备配置">
              <ControlPanel spec={spec} activeId={activeDevice?.id ?? null} onLoad={handleLoad} onChange={handleSpec} />
            </aside>
          </Tabs.Content>

          <Tabs.Content value="map" forceMount asChild {...panelSemantics}>
            <main className="bandmap-workspace-panel relative flex flex-col">
              <div className="bandmap-metrics backdrop-blur-sm" role="group" aria-label="地图指标">
                <span className="mr-1 font-mono text-[9px] tracking-[0.18em]" style={{ color: 'var(--t3)' }}>
                  显示
                </span>
                {METRIC_DEFS.map((m) => {
                  const on = metricSel[m.key];
                  const toggle = () => {
                    if (on && selCount === 1) return;
                    if (m.key === 'gnss') {
                      setMetricSel({ urban: false, rural: false, gnss: true });
                      return;
                    }
                    setMetricSel({ ...metricSel, [m.key]: !on, gnss: false });
                  };
                  return (
                    <button
                      key={m.key}
                      type="button"
                      onClick={toggle}
                      aria-pressed={on}
                      aria-disabled={on && selCount === 1}
                      className="flex min-h-10 items-center gap-1.5 whitespace-nowrap border px-2 text-[11px] transition-colors"
                      style={{
                        borderColor: on ? 'var(--acc-border)' : 'var(--line2)',
                        background: on ? 'var(--acc-soft)' : 'transparent',
                        color: on ? 'var(--txt)' : 'var(--t3)',
                      }}
                      title={m.en}
                    >
                      <span
                        aria-hidden="true"
                        className="inline-block h-2 w-2 shrink-0 rounded-full border"
                        style={{
                          borderColor: on ? pal.accent : 'var(--line3)',
                          background: on ? pal.accent : 'transparent',
                          boxShadow: on ? `0 0 5px ${pal.accent}` : 'none',
                        }}
                      />
                      {m.label}
                    </button>
                  );
                })}
                <span className="bandmap-metric-summary ml-1 font-mono text-[9px] tracking-[0.14em]" style={{ color: 'var(--t3)' }}>
                  {metricSel.urban && metricSel.rural && !metricSel.gnss
                    ? '蜂窝适配'
                    : selCount > 1 ? `${selCount} 项综合` : '单项'}
                </span>
              </div>

              <div className="min-h-0 flex-1">
                <WorldMap scores={scores} metricSel={metricSel} theme={resolved} selected={selected} onSelect={handleSelect} />
              </div>
            </main>
          </Tabs.Content>

          <Tabs.Content value="inspector" forceMount asChild {...panelSemantics}>
            <aside className="bandmap-workspace-panel bandmap-sidebar bandmap-inspector" aria-label="概览与地区详情">
              <Inspector
                detail={detail}
                detailHeading={detailHeading}
                scores={scores}
                summary={summary}
                metricSel={metricSel}
                theme={resolved}
                onSelect={handleSelect}
                onBack={() => setSelected(null)}
              />
            </aside>
          </Tabs.Content>
        </div>
      </Tabs.Root>

      {/* 底部状态栏 */}
      <footer
        className="bandmap-status flex shrink-0 items-center px-3 font-mono text-[9px] uppercase tracking-[0.18em] sm:px-4"
        style={{ borderTop: '1px solid var(--line)', background: 'var(--panel)', color: 'var(--t5)' }}
      >
        <span>
          MODE: <span style={{ color: 'var(--acc)' }}>{activeName ? 'DEVICE' : 'CUSTOM'}</span>
        </span>
        <span>
          LTE: <span style={{ color: 'var(--t3)' }}>{spec.lte.length}</span>
        </span>
        <span>
          NR: <span style={{ color: 'var(--t3)' }}>{spec.nr.length}</span>
        </span>
        <span>
          GNSS FREQS: <span style={{ color: 'var(--t3)' }}>{spec.gnss.length}</span>
        </span>
        <span className="bandmap-status-theme">
          THEME: <span style={{ color: 'var(--t3)' }}>{choice === 'auto' ? `AUTO·${resolved.toUpperCase()}` : resolved.toUpperCase()}</span>
        </span>
        <span className="bandmap-status-note ml-auto normal-case tracking-normal">
          评分基于已收录频段估算，实际体验以当地运营商为准
        </span>
      </footer>
    </div>
  );
}
