import { useState } from 'react'
import { buildChartCsv, formatReportCell } from '../native/lib/reportsHelpers.cjs'

const KPI_THEMES = [
  { bg: '#E6F0EA', accent: '#1B5E3F' },
  { bg: '#FBF1DC', accent: '#9A6B13' },
  { bg: '#E6F0EA', accent: '#1B5E3F' },
  { bg: '#E3EBF4', accent: '#2F5D8A' },
  { bg: '#EEE8F3', accent: '#6B4C8C' },
  { bg: '#E2F0EE', accent: '#0F766E' },
]

export default function ReportViewerModal({ state, onClose, onChangePeriod, onChangeFilter, onResetFilters, onExport, onClearCriterion }) {
  const [chartTableIdx, setChartTableIdx] = useState(null)
  if (!state?.open) return null
  const run = state.data
  const cols = Array.isArray(run?.columns) ? run.columns : []
  const rows = Array.isArray(run?.data) ? run.data : []
  const kpis = Array.isArray(run?.kpis) ? run.kpis : []
  const charts = Array.isArray(run?.charts) ? run.charts : []
  const filterFields = Array.isArray(run?.filterFields) ? run.filterFields : []
  const activeFilters = state.filters || {}
  const reportNo = String(state.id || '').padStart(2, '0')

  const downloadCsv = (chart) => {
    const csv = buildChartCsv(chart)
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${String(chart.title || 'chart').replace(/[^A-Za-z0-9]+/g, '_')}.csv`
    document.body.appendChild(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(url)
  }

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      {/* Hero Banner */}
      <div
        style={{
          background: 'linear-gradient(135deg, #164C33 0%, #1F6B47 65%, #2D7A53 100%)',
          borderRadius: 12,
          padding: '22px 26px',
          color: '#fff',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 18,
          flexWrap: 'wrap',
          boxShadow: '0 6px 20px rgba(16, 40, 29, 0.14)',
        }}
      >
        <div style={{ maxWidth: 720 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10, flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={onClose}
              style={{
                background: 'rgba(255,255,255,0.16)',
                border: '1px solid rgba(255,255,255,0.28)',
                color: '#fff',
                borderRadius: 999,
                padding: '5px 12px',
                fontSize: 12,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              ‹ All reports
            </button>
            <span
              style={{
                background: 'rgba(212, 175, 55, 0.25)',
                border: '1px solid rgba(212, 175, 55, 0.55)',
                color: '#FCE7A2',
                borderRadius: 6,
                padding: '3px 9px',
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.07em',
              }}
            >
              REPORT {reportNo}
            </span>
          </div>
          <h2 style={{ margin: '0 0 6px', fontSize: 28, fontWeight: 700, color: '#fff', fontFamily: 'var(--font-display, Georgia, serif)' }}>
            {run?.title || state.title || 'Report'}
          </h2>
          {run?.subtitle ? (
            <p style={{ margin: 0, fontSize: 13.5, color: 'rgba(255,255,255,0.88)', lineHeight: 1.45 }}>
              {run.subtitle}
            </p>
          ) : null}
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
          <button
            type="button"
            disabled={Boolean(state.exporting) || state.loading}
            onClick={() => onExport('xlsx')}
            style={{
              background: '#fff',
              color: '#164C33',
              border: 'none',
              borderRadius: 8,
              padding: '9px 16px',
              fontSize: 13,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {state.exporting === 'xlsx' ? 'Exporting…' : '↓ Excel'}
          </button>
          <button
            type="button"
            disabled={Boolean(state.exporting) || state.loading}
            onClick={() => onExport('pdf')}
            style={{
              background: '#D4AF37',
              color: '#16291E',
              border: 'none',
              borderRadius: 8,
              padding: '9px 16px',
              fontSize: 13,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {state.exporting === 'pdf' ? 'Exporting…' : '↓ PDF'}
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div
        style={{
          background: '#fff',
          border: '1px solid #E5E0D5',
          borderTop: '3px solid #D4AF37',
          borderRadius: 10,
          padding: '14px 18px',
        }}
      >
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'flex-end' }}>
          <label style={{ minWidth: 190, display: 'grid', gap: 4, fontSize: 11, fontWeight: 700, color: '#1B5E3F', textTransform: 'uppercase' }}>
            Period
            <select
              className="select"
              value={state.period || 'all'}
              onChange={(e) => onChangePeriod(e.target.value, state.fromDate, state.toDate)}
            >
              <option value="all">Whole report (all dates)</option>
              <option value="today">Today</option>
              <option value="yesterday">Yesterday</option>
              <option value="week">This week</option>
              <option value="lastweek">Last week</option>
              <option value="month">This month</option>
              <option value="lastmonth">Last month</option>
              <option value="last3">Last 3 months</option>
              <option value="custom">Custom range</option>
            </select>
          </label>
          {state.period === 'custom' && (
            <>
              <label style={{ display: 'grid', gap: 4, fontSize: 11, fontWeight: 700, color: '#1B5E3F', textTransform: 'uppercase' }}>
                From
                <input className="select" type="date" value={state.fromDate || ''} onChange={(e) => onChangePeriod('custom', e.target.value, state.toDate)} />
              </label>
              <label style={{ display: 'grid', gap: 4, fontSize: 11, fontWeight: 700, color: '#1B5E3F', textTransform: 'uppercase' }}>
                To
                <input className="select" type="date" value={state.toDate || ''} onChange={(e) => onChangePeriod('custom', state.fromDate, e.target.value)} />
              </label>
            </>
          )}
          {filterFields.map((ff) => (
            <label key={ff.key} style={{ minWidth: 150, display: 'grid', gap: 4, fontSize: 11, fontWeight: 700, color: '#1B5E3F', textTransform: 'uppercase' }}>
              {ff.label}
              <select
                className="select"
                value={activeFilters[ff.key] || ''}
                onChange={(e) => onChangeFilter && onChangeFilter(ff.key, e.target.value)}
              >
                <option value="">All</option>
                {(ff.options || []).map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </label>
          ))}
          <button
            type="button"
            className="btn sm"
            onClick={() => (onResetFilters ? onResetFilters() : onChangePeriod('all', '', ''))}
          >
            Reset
          </button>
          <div style={{ marginLeft: 'auto', fontSize: 12.5, color: '#6E7470', display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span>
              {run ? `${run.periodLabel || ''} · ${run.filterLabel || ''} · ${run.total ?? rows.length} rows` : ''}
            </span>
            {Array.isArray(state.criterion) && state.criterion.length > 0 && onClearCriterion && (
              <button
                type="button"
                onClick={onClearCriterion}
                style={{
                  background: '#1B5E3F',
                  color: '#fff',
                  border: 'none',
                  borderRadius: 999,
                  padding: '3px 10px',
                  fontSize: 11.5,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Filtered slice ×
              </button>
            )}
          </div>
        </div>
      </div>

      {state.error && <p className="native-error" role="alert">{state.error}</p>}
      {state.loading && (
        <div style={{ background: '#fff', border: '1px solid #E5E0D5', borderRadius: 10, padding: '32px', textAlign: 'center', color: '#6E7470' }}>
          Running live report…
        </div>
      )}

      {!state.loading && run && (
        <>
          {kpis.length > 0 && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 12 }}>
              {kpis.slice(0, 6).map((k, idx) => {
                const theme = KPI_THEMES[idx % KPI_THEMES.length]
                return (
                  <div
                    key={idx}
                    style={{
                      background: theme.bg,
                      border: '1px solid rgba(16,40,29,0.08)',
                      borderRadius: 10,
                      padding: '14px 16px',
                    }}
                  >
                    <div style={{ fontSize: 11, color: theme.accent, textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.04em' }}>
                      {k.label || k.title}
                    </div>
                    <div style={{ fontSize: 24, fontWeight: 700, color: '#1F2421', marginTop: 6 }}>
                      {formatReportCell(k.value, k.fmt || (k.kind === 'ratio' ? 'pct' : undefined))}
                    </div>
                  </div>
                )
              })}
            </div>
          )}

          {charts.length > 0 && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: 14 }}>
              {charts.map((ch, idx) => {
                const cats = (ch.categories || []).slice(0, 10)
                const maxVal = Math.max(1, ...cats.map((c) => (c.values || []).reduce((a, b) => a + Number(b || 0), 0)))
                return (
                  <div
                    key={idx}
                    style={{
                      border: '1px solid #E5E0D5',
                      borderTop: '3px solid #1B5E3F',
                      borderRadius: 10,
                      padding: 16,
                      background: '#fff',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, gap: 8 }}>
                      <strong style={{ fontSize: 14 }}>{ch.title || ch.dim}</strong>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button type="button" className="btn sm" onClick={() => setChartTableIdx(chartTableIdx === idx ? null : idx)}>
                          {chartTableIdx === idx ? 'Bars' : 'Table'}
                        </button>
                        <button type="button" className="btn sm" onClick={() => downloadCsv(ch)}>CSV</button>
                      </div>
                    </div>
                    {cats.length === 0 ? (
                      <div className="muted" style={{ padding: '18px 0', textAlign: 'center', fontSize: 12 }}>
                        No records in this breakdown.
                      </div>
                    ) : chartTableIdx === idx ? (
                      <table style={{ width: '100%', fontSize: 12, borderCollapse: 'collapse' }}>
                        <tbody>
                          {cats.map((c, ci) => (
                            <tr key={ci} style={{ borderTop: '1px solid #EEE' }}>
                              <td style={{ padding: '5px 6px' }}>{String(c.category ?? '—')}</td>
                              <td style={{ padding: '5px 6px', textAlign: 'right', fontWeight: 600 }}>
                                {(c.values || []).reduce((a, b) => a + Number(b || 0), 0).toLocaleString('en-IN')}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    ) : (
                      cats.map((c, ci) => {
                        const total = (c.values || []).reduce((a, b) => a + Number(b || 0), 0)
                        const pct = Math.min(100, Math.round((total / maxVal) * 100))
                        return (
                          <div key={ci} style={{ display: 'grid', gridTemplateColumns: '130px 1fr 56px', gap: 10, alignItems: 'center', fontSize: 12, marginBottom: 6 }}>
                            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={String(c.category ?? '—')}>
                              {String(c.category ?? '—')}
                            </span>
                            <div style={{ background: '#F3EFE4', borderRadius: 4, height: 10, overflow: 'hidden' }}>
                              <div style={{ width: `${pct}%`, background: '#1B5E3F', height: '100%', borderRadius: 4 }} />
                            </div>
                            <span style={{ textAlign: 'right', fontWeight: 600 }}>{total.toLocaleString('en-IN')}</span>
                          </div>
                        )
                      })
                    )}
                  </div>
                )
              })}
            </div>
          )}

          <div style={{ background: '#fff', border: '1px solid #E5E0D5', borderRadius: 10, overflow: 'hidden' }}>
            <div style={{ padding: '12px 16px', borderBottom: '1px solid #E5E0D5', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong style={{ fontSize: 14 }}>{`Rows (${rows.length})`}</strong>
            </div>
            <div style={{ overflow: 'auto', maxHeight: '60vh' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5 }}>
                <thead>
                  <tr style={{ background: '#1B5E3F', color: '#fff', position: 'sticky', top: 0 }}>
                    {cols.map((c) => (
                      <th key={c[0]} style={{ padding: '9px 12px', textAlign: 'left', whiteSpace: 'nowrap' }}>{c[1] || c[0]}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.length === 0 ? (
                    <tr><td colSpan={Math.max(1, cols.length)} style={{ padding: 24, textAlign: 'center', color: '#6E7470' }}>No matching records for the selected period/filters.</td></tr>
                  ) : (
                    rows.slice(0, 500).map((r, ri) => (
                      <tr key={ri} style={{ borderTop: '1px solid #EFECE4', background: ri % 2 ? '#FAF8F3' : '#fff' }}>
                        {cols.map((c) => (
                          <td key={c[0]} style={{ padding: '7px 12px', whiteSpace: 'nowrap' }}>
                            {formatReportCell(r[c[0]], c[2])}
                          </td>
                        ))}
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
