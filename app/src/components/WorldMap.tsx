import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { geoNaturalEarth1, geoPath, geoGraticule10 } from 'd3-geo';
import { feature } from 'topojson-client';
import { select } from 'd3-selection';
import { zoom as d3zoom, zoomIdentity, type ZoomBehavior } from 'd3-zoom';
import 'd3-transition';
import worldData from 'world-atlas/countries-110m.json';
import {
  colorFor,
  displayScore,
  rampGradient,
  tierOf,
  type CountryScore,
  type MetricSel,
} from '../lib/scoring';
import { MAP_PALETTES, type ResolvedTheme } from '../lib/theme';

interface GeoFeature {
  type: 'Feature';
  id?: string;
  properties: { name: string };
  geometry: GeoJSON.Geometry;
}

interface Props {
  scores: Map<string, CountryScore>;
  metricSel: MetricSel;
  theme: ResolvedTheme;
  selected: string | null;
  onSelect: (name: string) => void;
}

const W = 1000;
const H = 540;
const ZOOM_CONTROLS = [
  { label: '+', name: '放大地图', factor: 2 },
  { label: '−', name: '缩小地图', factor: 0.5 },
  { label: '⟲', name: '重置地图', factor: null },
];

export default function WorldMap({ scores, metricSel, theme, selected, onSelect }: Props) {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const gRef = useRef<SVGGElement>(null);
  const zoomRef = useRef<ZoomBehavior<SVGSVGElement, unknown> | null>(null);
  const [hover, setHover] = useState<{ x: number; y: number; name: string } | null>(null);

  const pal = MAP_PALETTES[theme];
  const noScorePattern = useId();
  const noScoreFill = `url(#${noScorePattern})`;

  const { countries, spherePath, graticulePath } = useMemo(() => {
    const fc = feature(
      worldData as unknown as Parameters<typeof feature>[0],
      (worldData as unknown as { objects: { countries: Parameters<typeof feature>[1] } }).objects
        .countries,
    ) as unknown as { features: GeoFeature[] };
    const proj = geoNaturalEarth1().fitExtent(
      [
        [4, 4],
        [W - 4, H - 4],
      ],
      { type: 'Sphere' },
    );
    const p = geoPath(proj);
    // Geometry does not change with hover, metric, selection, or theme.
    return {
      countries: fc.features.map((f) => ({
        id: f.id,
        name: f.properties.name,
        d: p(f.geometry) ?? '',
      })),
      spherePath: p({ type: 'Sphere' }) ?? '',
      graticulePath: p(geoGraticule10()) ?? '',
    };
  }, []);

  useEffect(() => {
    if (!svgRef.current || !gRef.current) return;
    const svg = select(svgRef.current);
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const zb = d3zoom<SVGSVGElement, unknown>()
      .extent([[0, 0], [W, H]])
      .scaleExtent([1, 8])
      .translateExtent([[0, 0], [W, H]])
      .duration(motionPreference.matches ? 0 : 250)
      .on('zoom', (ev) => {
        select(gRef.current).attr('transform', ev.transform.toString());
      });
    const updateMotion = () => zb.duration(motionPreference.matches ? 0 : 250);
    motionPreference.addEventListener('change', updateMotion);
    svg.call(zb);
    zoomRef.current = zb;
    return () => {
      svg.on('.zoom', null);
      motionPreference.removeEventListener('change', updateMotion);
      zoomRef.current = null;
    };
  }, []);

  const applyZoom = (factor: number | null) => {
    if (!svgRef.current || !zoomRef.current) return;
    const svg = select(svgRef.current).interrupt();
    // Apply each click immediately to D3's current transform, including during
    // repeated clicks. scaleBy preserves the map point at the viewport center.
    if (factor === null) svg.call(zoomRef.current.transform, zoomIdentity);
    else svg.call(zoomRef.current.scaleBy, factor, [W / 2, H / 2]);
  };

  const scoreOf = (name: string): number | null => {
    const s = scores.get(name);
    if (!s) return null;
    return displayScore(s, metricSel);
  };

  const fill = (name: string): string => {
    const v = scoreOf(name);
    if (v === null) return noScoreFill;
    return colorFor(v, theme);
  };

  const handleMove = (ev: React.MouseEvent, name: string) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    setHover({ x: ev.clientX - rect.left, y: ev.clientY - rect.top, name });
  };

  const hoverScore = hover ? scoreOf(hover.name) : null;
  const hoverEntry = hover ? scores.get(hover.name) : null;

  useLayoutEffect(() => {
    const tooltip = tooltipRef.current;
    const container = containerRef.current;
    if (!hover || !tooltip || !container) return;
    const padding = 8;
    const left = Math.max(padding, Math.min(hover.x + 14, container.clientWidth - tooltip.offsetWidth - padding));
    const top = Math.max(padding, Math.min(hover.y - 10, container.clientHeight - tooltip.offsetHeight - padding));
    tooltip.style.left = `${left}px`;
    tooltip.style.top = `${top}px`;
  }, [hover, hoverScore, hoverEntry]);

  return (
    <div ref={containerRef} className="relative h-full w-full overflow-hidden">
      {/* 背景径向辉光 */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            theme === 'dark'
              ? 'radial-gradient(1200px 500px at 50% 0%, rgba(34,211,238,0.05), transparent 60%), radial-gradient(900px 500px at 80% 100%, rgba(52,211,153,0.04), transparent 60%)'
              : 'radial-gradient(1200px 500px at 50% 0%, rgba(8,153,179,0.06), transparent 60%)',
        }}
      />
      <svg
        ref={svgRef}
        viewBox={`0 0 ${W} ${H}`}
        className="h-full w-full cursor-grab active:cursor-grabbing"
      >
        <defs>
          <pattern id={noScorePattern} patternUnits="userSpaceOnUse" width={5} height={5} patternTransform="rotate(45)">
            <rect width={5} height={5} fill={pal.unknown} />
            <path d="M0 0V5" stroke={pal.selectStroke} strokeOpacity={0.38} strokeWidth={1} />
          </pattern>
        </defs>
        <g ref={gRef}>
          <path
            d={spherePath}
            fill={pal.sphere}
            stroke={pal.sphereStroke}
            strokeWidth={0.5}
          />
          <path
            d={graticulePath}
            fill="none"
            stroke={pal.graticule}
            strokeWidth={0.4}
            strokeDasharray="2 3"
          />
          {countries.map(({ id, name, d }) => {
            const isSel = selected === name;
            const isHover = hover?.name === name;
            return (
              <path
                key={id ?? name}
                d={d}
                fill={fill(name)}
                fillOpacity={0.94}
                stroke={isSel ? pal.selectStroke : isHover ? pal.hoverStroke : pal.countryBorder}
                strokeWidth={isSel ? 1.2 : isHover ? 0.9 : 0.35}
                style={{ transition: 'fill 0.25s', cursor: 'pointer' }}
                onMouseMove={(ev) => handleMove(ev, name)}
                onMouseLeave={() => setHover(null)}
                onClick={() => onSelect(name)}
              />
            );
          })}
        </g>
      </svg>

      {/* 悬浮信息 */}
      {hover && (
        <div
          ref={tooltipRef}
          className="pointer-events-none absolute z-20 min-w-[150px] max-w-[calc(100%-16px)] break-words px-3 py-2 backdrop-blur-sm"
          style={{
            background: 'var(--tooltip-bg)',
            border: '1px solid var(--line3)',
            boxShadow: '0 6px 24px rgba(0,0,0,0.35)',
          }}
        >
          <div className="text-[11px] tracking-[0.14em]" style={{ color: 'var(--t3)' }}>
            {hover.name.toUpperCase()}
          </div>
          <div className="mt-0.5 text-[13px]" style={{ color: 'var(--txt)' }}>
            {hoverEntry ? hoverEntry.zh : '无数据'}
          </div>
          {hoverScore === null ? (
            <div className="mt-1 text-[11px]" style={{ color: 'var(--t3)' }}>
              {hoverEntry?.profile.id === 'none' || hoverEntry?.profile.id === 'unknown'
                ? hoverEntry.profile.label
                : hoverEntry ? '当前指标无适用频段' : '无评分'}
            </div>
          ) : (
            <div className="mt-1 flex items-baseline gap-2">
              <span className="font-mono text-lg font-semibold" style={{ color: colorFor(hoverScore, theme) }}>
                {hoverScore.toFixed(1)}
              </span>
              <span className="text-[10px] tracking-[0.2em]" style={{ color: colorFor(hoverScore, theme) }}>
                {tierOf(hoverScore).label}
              </span>
            </div>
          )}
        </div>
      )}

      {/* 缩放控制 */}
      <div
        role="group"
        aria-label="地图缩放控制"
        className="absolute right-3 top-3 z-10 flex flex-col"
        style={{ border: '1px solid var(--line2)', background: 'var(--tooltip-bg)' }}
      >
        {ZOOM_CONTROLS.map((b) => (
          <button
            key={b.label}
            type="button"
            aria-label={b.name}
            title={b.name}
            onClick={() => applyZoom(b.factor)}
            className="h-11 w-11 font-mono text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)] last:border-b-0"
            style={{ borderBottom: '1px solid var(--line2)', color: 'var(--t3)' }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'var(--raised)';
              e.currentTarget.style.color = 'var(--acc)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = 'var(--t3)';
            }}
          >
            {b.label}
          </button>
        ))}
      </div>

      {/* 连续色阶图例（1% 分辨率） */}
      <div
        className="absolute bottom-3 left-3 z-10 px-3 py-2 backdrop-blur-sm"
        style={{ border: '1px solid var(--line2)', background: 'var(--tooltip-bg)' }}
      >
        <div className="text-[9px] uppercase tracking-[0.22em]" style={{ color: 'var(--t4)' }}>
          兼容指数 / COMPAT INDEX
        </div>
        <div
          className="mt-1.5 h-2 w-[220px]"
          style={{ background: rampGradient(theme), border: '1px solid var(--line2)' }}
        />
        <div className="mt-1 flex justify-between text-[9px]" style={{ color: 'var(--t3)' }}>
          <span>0</span>
          <span>25</span>
          <span>50</span>
          <span>75</span>
          <span>100</span>
        </div>
        <div className="mt-1 flex justify-between text-[8.5px]" style={{ color: 'var(--t5)' }}>
          <span>不可用</span>
          <span>较差</span>
          <span>部分</span>
          <span>良好</span>
          <span>优秀</span>
        </div>
        {!metricSel.gnss && (
          <div className="mt-1.5 flex items-center gap-1.5 text-[9px]" style={{ color: 'var(--t3)' }}>
            <svg aria-hidden="true" width={14} height={9}>
              <rect width="100%" height="100%" fill={noScoreFill} />
            </svg>
            无评分
          </div>
        )}
      </div>
    </div>
  );
}
