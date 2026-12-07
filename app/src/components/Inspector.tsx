import { useLayoutEffect, useMemo, useRef, useState, type Ref, type RefObject } from 'react';
import {
  colorFor,
  displayScore,
  type rankScores,
  tierOf,
  type CountryScore,
  type MetricSel,
} from '../lib/scoring';
import type { ResolvedTheme } from '../lib/theme';

interface Props {
  detail: CountryScore | undefined;
  detailHeading: Ref<HTMLHeadingElement>;
  scores: Map<string, CountryScore>;
  summary: ReturnType<typeof rankScores>;
  metricSel: MetricSel;
  theme: ResolvedTheme;
  onSelect: (name: string) => void;
  onBack: () => void;
}

function ScoreBar({ label, value, theme }: { label: string; value: number | null; theme: ResolvedTheme }) {
  const c = value === null ? 'var(--t3)' : colorFor(value, theme);
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <span className="text-[9.5px] uppercase tracking-[0.2em]" style={{ color: 'var(--t4)' }}>
          {label}
        </span>
        <span className="font-mono text-[11px]" style={{ color: c }}>
          {value === null ? '无评分' : value.toFixed(1)}
        </span>
      </div>
      {value !== null && (
        <div aria-hidden="true" className="mt-1 h-[3px] w-full" style={{ background: 'var(--line)' }}>
          <div
            className="h-full motion-safe:transition-[width] duration-500"
            style={{ width: `${Math.min(100, value)}%`, background: c, boxShadow: `0 0 6px ${c}` }}
          />
        </div>
      )}
    </div>
  );
}

function GenBlock({ title, gen }: { title: string; gen: CountryScore['lte'] }) {
  if (gen.status !== 'available') {
    return (
      <div>
        <div className="text-[9.5px] uppercase tracking-[0.2em]" style={{ color: 'var(--t4)' }}>
          {title}
        </div>
        <div
          className="mt-1 border border-dashed px-2 py-1.5 text-[10px]"
          style={{ borderColor: 'var(--line3)', color: 'var(--t3)' }}
        >
          {gen.status === 'unavailable' ? '未部署或已退网' : '暂无部署资料'}
        </div>
      </div>
    );
  }
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <span className="text-[9.5px] uppercase tracking-[0.2em]" style={{ color: 'var(--t4)' }}>
          {title}
        </span>
        <span className="font-mono text-[10px]" style={{ color: 'var(--acc)' }}>
          {(gen.score * 100).toFixed(0)}%
        </span>
      </div>
      {gen.matched.length > 0 && (
        <div className="mt-1.5 flex flex-wrap gap-1">
          {gen.matched.map((b) => (
            <span
              key={b}
              className="px-1.5 py-[1px] font-mono text-[9.5px]"
              style={{
                border: '1px solid var(--good-border)',
                background: 'var(--good-soft)',
                color: 'var(--good-hi)',
              }}
            >
              {b}
            </span>
          ))}
        </div>
      )}
      {gen.missing.length > 0 && (
        <div className="mt-1 flex flex-wrap gap-1">
          {gen.missing.map((b) => (
            <span
              key={b}
              className="px-1.5 py-[1px] font-mono text-[9.5px] line-through"
              style={{
                border: '1px solid var(--line3)',
                color: 'var(--t5)',
                textDecorationColor: 'color-mix(in srgb, var(--bad) 45%, transparent)',
              }}
            >
              {b}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

function CountryDetail({
  s,
  metricSel,
  theme,
  headingRef,
  backLabel,
  onBack,
}: {
  s: CountryScore;
  metricSel: MetricSel;
  theme: ResolvedTheme;
  headingRef: Ref<HTMLHeadingElement>;
  backLabel: string;
  onBack: () => void;
}) {
  const total = displayScore(s, metricSel);
  const c = total === null ? 'var(--t2)' : colorFor(total, theme);
  const scoredCount = Number(metricSel.urban && s.urban !== null)
    + Number(metricSel.rural && s.rural !== null)
    + Number(metricSel.gnss);
  const priorityMissing = [...s.lte.priorityMissing, ...s.nr.priorityMissing];
  return (
    <div className="bandmap-inspector-content flex h-full flex-col overflow-hidden">
      <div className="px-4 py-3" style={{ borderBottom: '1px solid var(--line)' }}>
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="break-words font-mono text-[9px] uppercase tracking-[0.2em]" lang="en" style={{ color: 'var(--t3)' }}>
              {s.name}
            </div>
            <h2 ref={headingRef} tabIndex={-1} className="mt-0.5 text-[17px] font-medium" style={{ color: 'var(--txt)' }}>
              {s.zh}
            </h2>
            <div className="mt-0.5 text-[10px]" style={{ color: 'var(--t3)' }}>
              {s.profile.label}
            </div>
          </div>
          <button type="button" onClick={onBack} className="bandmap-inspector-action shrink-0">
            <span aria-hidden="true">←</span> {backLabel}
          </button>
        </div>

        {total === null ? (
          <p className="mt-3 text-sm" style={{ color: c }}>
            {s.profile.id === 'none' || s.profile.id === 'unknown' ? '无蜂窝评分' : '当前指标无适用频段'}
          </p>
        ) : (
          <div className="mt-3 flex items-end gap-3">
            <span
              className="font-mono text-[40px] font-semibold leading-none tabular-nums"
              style={{ color: c, textShadow: `0 0 18px ${c}` }}
            >
              {total.toFixed(1)}
            </span>
            <span
              className="mb-1 border px-1.5 py-0.5 text-[10px] tracking-[0.2em]"
              style={{ borderColor: c, color: c }}
            >
              {tierOf(total).label}
            </span>
            <span className="mb-1 text-[9px]" style={{ color: 'var(--t3)' }}>
              {scoredCount > 1 ? `${scoredCount} 项综合` : '单项'}
            </span>
          </div>
        )}

        <div className="mt-3 flex flex-col gap-2">
          <ScoreBar label="城区频段适配 URBAN" value={s.urban} theme={theme} />
          <ScoreBar label="偏远频段适配 RURAL" value={s.rural} theme={theme} />
          <ScoreBar label="卫星定位 GNSS" value={s.gnss.total} theme={theme} />
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-3" data-scroll>
        <div className="flex flex-col gap-4">
          {priorityMissing.length > 0 && (
            <p
              className="border-l-2 px-2 py-1.5 text-[11px] leading-relaxed"
              style={{
                borderColor: 'var(--warn)',
                background: 'color-mix(in srgb, var(--warn) 8%, transparent)',
                color: 'var(--t1)',
              }}
            >
              <strong>缺失高权重频段</strong>{' '}
              <span className="font-mono">{priorityMissing.join(' · ')}</span>
            </p>
          )}
          {s.profile.id !== 'none' && s.profile.id !== 'unknown' && (
            <>
              <GenBlock title="4G LTE 匹配" gen={s.lte} />
              <GenBlock title="5G NR 匹配" gen={s.nr} />
              <GenBlock title="3G WCDMA" gen={s.wcdma} />
              <GenBlock title="2G GSM" gen={s.gsm} />
            </>
          )}

          <div>
            <div className="text-[9.5px] uppercase tracking-[0.2em]" style={{ color: 'var(--t4)' }}>
              GNSS 详情
            </div>
            <div className="mt-1.5 grid grid-cols-3 gap-1 text-center">
              <div className="px-1 py-1.5" style={{ border: '1px solid var(--line)' }}>
                <div className="font-mono text-[15px]" style={{ color: 'var(--good)' }}>
                  {s.gnss.constellations}/4
                </div>
                <div className="mt-0.5 text-[8.5px] tracking-[0.1em]" style={{ color: 'var(--t5)' }}>
                  全球星座
                </div>
              </div>
              <div className="px-1 py-1.5" style={{ border: '1px solid var(--line)' }}>
                <div
                  className="font-mono text-[15px]"
                  style={{ color: s.gnss.dualFreq ? 'var(--good)' : 'var(--bad)' }}
                >
                  {s.gnss.dualFreq ? 'YES' : 'NO'}
                </div>
                <div className="mt-0.5 text-[8.5px] tracking-[0.1em]" style={{ color: 'var(--t5)' }}>
                  双频 L5 级
                </div>
              </div>
              <div className="px-1 py-1.5" style={{ border: '1px solid var(--line)' }}>
                <div
                  className="font-mono text-[15px]"
                  style={{ color: s.gnss.boosts.length ? 'var(--good)' : 'var(--t5)' }}
                >
                  {s.gnss.boosts.length}
                </div>
                <div className="mt-0.5 text-[8.5px] tracking-[0.1em]" style={{ color: 'var(--t5)' }}>
                  区域增强
                </div>
              </div>
            </div>
            {s.gnss.boosts.length > 0 && (
              <div className="mt-1.5 flex flex-wrap gap-1">
                {s.gnss.boosts.map((b) => (
                  <span
                    key={b}
                    className="px-1.5 py-[1px] text-[9.5px]"
                    style={{ border: '1px solid var(--good-border)', color: 'var(--good-hi)' }}
                  >
                    ◈ {b}
                  </span>
                ))}
              </div>
            )}
          </div>

          {s.carriers && (
            <div>
              <div className="text-[9.5px] uppercase tracking-[0.2em]" style={{ color: 'var(--t4)' }}>
                主要运营商
              </div>
              <div className="mt-1 text-[11px] leading-relaxed" style={{ color: 'var(--t2)' }}>
                {s.carriers}
              </div>
            </div>
          )}

          {s.notes.length > 0 && (
            <div>
              <div className="text-[9.5px] uppercase tracking-[0.2em]" style={{ color: 'var(--t4)' }}>
                情报备注
              </div>
              <div className="mt-1.5 flex flex-col gap-1.5">
                {s.notes.map((n, i) => (
                  <div
                    key={i}
                    className="px-2 py-1.5 text-[10.5px] leading-relaxed"
                    style={{
                      borderLeft: '2px solid color-mix(in srgb, var(--warn) 45%, transparent)',
                      background: 'color-mix(in srgb, var(--raised) 60%, transparent)',
                      color: 'var(--t2)',
                    }}
                  >
                    {n}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function normalizeName(name: string) {
  return name.normalize('NFKD').toLowerCase().replace(/[\s\p{P}\p{M}]/gu, '');
}

function RegionRow({
  region,
  rank,
  value,
  theme,
  onSelect,
}: {
  region: CountryScore;
  rank?: number;
  value: number | null;
  theme: ResolvedTheme;
  onSelect: (name: string) => void;
}) {
  const color = value === null ? 'var(--t3)' : colorFor(value, theme);
  const showNames = rank === undefined;
  return (
    <button
      type="button"
      onClick={() => onSelect(region.name)}
      className={`bandmap-region-row ${showNames ? 'bandmap-search-result' : ''}`}
    >
      {rank !== undefined && (
        <span className="w-5 shrink-0 text-right font-mono text-[9px]" style={{ color: 'var(--t3)' }}>
          {rank}
        </span>
      )}
      <span className="min-w-0 flex-1">
        <span className="block text-[11px]" style={{ color: 'var(--t2)' }}>{region.zh}</span>
        {showNames && (
          <span className="mt-0.5 block break-words text-[10px]" style={{ color: 'var(--t3)' }}>
            <span lang="en">{region.name}</span>
            {(region.profile.id === 'none' || region.profile.id === 'unknown') && ` · ${region.profile.label}`}
          </span>
        )}
      </span>
      {value !== null && (
        <span aria-hidden="true" className="h-[3px] w-14 shrink-0" style={{ background: 'var(--line)' }}>
          <span className="block h-full" style={{ width: `${value}%`, background: color }} />
        </span>
      )}
      <span className="min-w-8 shrink-0 text-right font-mono text-[10px] tabular-nums" style={{ color }}>
        {value === null ? '无评分' : value.toFixed(showNames ? 1 : 0)}
      </span>
    </button>
  );
}

function GlobalView({
  scores,
  summary,
  metricSel,
  theme,
  onSelect,
  query,
  onQueryChange,
  searchInput,
}: Pick<Props, 'scores' | 'summary' | 'metricSel' | 'theme' | 'onSelect'> & {
  query: string;
  onQueryChange: (query: string) => void;
  searchInput: RefObject<HTMLInputElement | null>;
}) {
  const resultsPanel = useRef<HTMLDivElement>(null);
  const searching = query.trim().length > 0;
  const searchName = normalizeName(query);
  const matches = useMemo(() => {
    if (!searchName) return [];
    return [...scores.values()].filter((region) =>
      normalizeName(region.zh).includes(searchName) || normalizeName(region.name).includes(searchName),
    );
  }, [scores, searchName]);

  const { ranked, average } = summary;

  const changeQuery = (value: string) => {
    if (resultsPanel.current) resultsPanel.current.scrollTop = 0;
    onQueryChange(value);
  };

  return (
    <div className="bandmap-inspector-content flex h-full flex-col overflow-hidden">
      <div className="shrink-0 px-4 py-3" style={{ borderBottom: '1px solid var(--line)' }}>
        <h2 className="text-[10px] uppercase tracking-[0.22em]" style={{ color: 'var(--t3)' }}>
          全球概览 / GLOBAL
        </h2>
        <div className="mt-2 flex items-end gap-2">
          <span className="font-mono text-[34px] font-semibold leading-none" style={{ color: 'var(--txt)' }}>
            {average?.toFixed(1) ?? '—'}
          </span>
          <span className="mb-1 text-[10px]" style={{ color: 'var(--t4)' }}>
            全球平均兼容指数
          </span>
        </div>
        <div className="mt-3 flex items-center gap-1" role="search">
          <input
            ref={searchInput}
            type="search"
            aria-label="按中文或英文名称搜索国家/地区"
            placeholder="搜索国家/地区（中文或英文）"
            value={query}
            onChange={(e) => changeQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.nativeEvent.isComposing) return;
              if (e.key === 'Escape') changeQuery('');
              if (e.key === 'Enter' && matches.length === 1) onSelect(matches[0].name);
            }}
            className="bandmap-region-search"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                searchInput.current?.focus();
                changeQuery('');
              }}
              className="bandmap-inspector-action shrink-0"
              aria-label="清空搜索"
            >
              清空
            </button>
          )}
        </div>
      </div>
      <div ref={resultsPanel} className="min-h-0 flex-1 overflow-y-auto px-3 py-2" data-scroll>
        <p className={searching ? 'px-1 pb-1 text-[11px]' : 'sr-only'} role="status" style={{ color: 'var(--t2)' }}>
          {searching && (matches.length > 0 ? `共 ${matches.length} 个结果` : '未找到匹配的国家或地区')}
        </p>
        {searching ? (
          matches.length > 0 && (
            <ul role="list">
              {matches.map((region) => (
                <li key={region.name}>
                  <RegionRow region={region} value={displayScore(region, metricSel)} theme={theme} onSelect={onSelect} />
                </li>
              ))}
            </ul>
          )
        ) : (
          <>
            <h3 className="px-1 pb-1 text-[9px] uppercase tracking-[0.2em]" style={{ color: 'var(--good)' }}>
              ▲ 表现最佳 TOP 8
            </h3>
            {ranked.slice(0, 8).map(({ region, value }, i) => (
              <RegionRow key={region.name} region={region} rank={i + 1} value={value} theme={theme} onSelect={onSelect} />
            ))}
            <h3 className="px-1 pb-1 pt-3 text-[9px] uppercase tracking-[0.2em]" style={{ color: 'var(--bad)' }}>
              ▼ 表现最弱 BOTTOM 8
            </h3>
            {ranked.slice(-8).reverse().map(({ region, value }, i) => (
              <RegionRow key={region.name} region={region} rank={ranked.length - i} value={value} theme={theme} onSelect={onSelect} />
            ))}
          </>
        )}
      </div>
    </div>
  );
}

export default function Inspector({ detail, detailHeading, scores, summary, metricSel, theme, onSelect, onBack }: Props) {
  const [query, setQuery] = useState('');
  const searchInput = useRef<HTMLInputElement>(null);
  const restoreSearchFocus = useRef(false);

  useLayoutEffect(() => {
    if (!detail && restoreSearchFocus.current) {
      restoreSearchFocus.current = false;
      searchInput.current?.focus();
    }
  }, [detail]);

  return (
    <>
      <div className="bandmap-overview h-full" hidden={!!detail}>
        <GlobalView scores={scores} summary={summary} metricSel={metricSel} theme={theme} onSelect={onSelect} query={query} onQueryChange={setQuery} searchInput={searchInput} />
      </div>
      {detail && (
        <CountryDetail
          key={detail.name}
          s={detail}
          metricSel={metricSel}
          theme={theme}
          headingRef={detailHeading}
          backLabel={query.trim() ? '返回搜索结果' : '返回概览'}
          onBack={() => {
            restoreSearchFocus.current = true;
            onBack();
          }}
        />
      )}
    </>
  );
}
