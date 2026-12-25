import { useState } from 'react'
import { buildChartCsv, formatReportCell } from '../native/lib/reportsHelpers.cjs'

export default function ReportViewerModal({ state, onClose, onChangePeriod, onExport }) {
  const [chartTableIdx, setChartTableIdx] = useState(null)
  if (!state?.open) return null
  const run = state.data
  const cols = Array.isArray(run?.columns) ? run.columns : []
  const rows = Array.isArray(run?.data) ? run.data : []
  const kpis = Array.isArray(run?.kpis) ? run.kpis : []
  const charts = Array.isArray(run?.charts) ? run.charts : []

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
    <div className="native-modal-shade" role="dialog" aria-modal="true" aria-label={state.title || 'Report Viewer'} onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className="native-modal" style={{ width: '1080px', maxWidth: '96vw' }}>
        <header>
          <div>
            <span style={{ fontSize: 11, fontWeight: 700, color: '#1B5E3F', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Report {String(state.id || '').padStart(2, '0')}
            </span>
            <h2 style={{ marginTop: 2 }}>{run?.title || state.title || 'Report'}</h2>
            {run?.subtitle ? <p style={{ margin: '4px 0 0', fontSize: 12, color: '#6E7470' }}>{run.subtitle}</p> : null}
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
            <button type="button" disabled={state.exporting || state.loading} onClick={() => onExport('xlsx')}>
              {state.exporting === 'xlsx' ? 'Exporting…' : 'Download Excel'}
            </button>
            <button type="button" className="primary" disabled={state.exporting || state.loading} onClick={() => onExport('pdf')}>
              {state.exporting === 'pdf' ? 'Exporting…' : 'Download PDF'}
            </button>
            <button type="button" onClick={onClose} aria-label="Close report">✕</button>
          </div>
        </header>

        <div className="native-modal-body">
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'flex-end', marginBottom: 16 }}>
            <label style={{ minWidth: 180 }}>
              Period
              <select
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
                <option value="3">Last 3 months</option>
                <option value="custom">Custom range</option>
              </select>
            </label>
            {state.period === 'custom' && (
              <>
                <label>
                  From
                  <input type="date" value={state.fromDate || ''} onChange={(e) => onChangePeriod('custom', e.target.value, state.toDate)} />
                </label>
                <label>
                  To
                  <input type="date" value={state.toDate || ''} onChange={(e) => onChangePeriod('custom', state.fromDate, e.target.value)} />
                </label>
              </>
            )}
            <span style={{ fontSize: 12, color: '#6E7470', marginLeft: 'auto' }}>
              {run ? `${run.total ?? rows.length} rows · As of ${run.asOfDate || ''}` : ''}
            </span>
          </div>

          {state.error && <p className="native-error" role="alert">{state.error}</p>}
          {state.loading && <p style={{ color: '#6E7470', padding: '16px 0' }}>Running live report…</p>}

          {!state.loading && run && (
            <>
              {kpis.length > 0 && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 10, marginBottom: 16 }}>
                  {kpis.slice(0, 6).map((k, idx) => (
                    <div key={idx} style={{ background: '#F9F6EE', border: '1px solid #E5E0D5', borderRadius: 8, padding: '10px 12px' }}>
                      <div style={{ fontSize: 11, color: '#6E7470', textTransform: 'uppercase', fontWeight: 600 }}>{k.label || k.title}</div>
                      <div style={{ fontSize: 18, fontWeight: 700, color: '#1F2421', marginTop: 4 }}>
                        {formatReportCell(k.value, k.fmt || (k.kind === 'ratio' ? 'pct' : undefined))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {charts.length > 0 && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 12, marginBottom: 16 }}>
                  {charts.slice(0, 4).map((ch, idx) => {
                    const cats = (ch.categories || []).slice(0, 6)
                    const maxVal = Math.max(1, ...cats.map((c) => (c.values || []).reduce((a, b) => a + Number(b || 0), 0)))
                    return (
                      <div key={idx} style={{ border: '1px solid #E5E0D5', borderRadius: 8, padding: 12, background: '#fff' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                          <strong style={{ fontSize: 13 }}>{ch.title || ch.dim}</strong>
                          <div style={{ display: 'flex', gap: 6 }}>
                            <button type="button" style={{ padding: '2px 8px', fontSize: 11 }} onClick={() => setChartTableIdx(chartTableIdx === idx ? null : idx)}>
                              {chartTableIdx === idx ? 'Bars' : 'Table'}
                            </button>
                            <button type="button" style={{ padding: '2px 8px', fontSize: 11 }} onClick={() => downloadCsv(ch)}>CSV</button>
                          </div>
                        </div>
                        {chartTableIdx === idx ? (
                          <table style={{ width: '100%', fontSize: 11, borderCollapse: 'collapse' }}>
                            <tbody>
                              {cats.map((c, ci) => (
                                <tr key={ci} style={{ borderTop: '1px solid #EEE' }}>
                                  <td style={{ padding: '3px 4px' }}>{String(c.category ?? '—')}</td>
                                  <td style={{ padding: '3px 4px', textAlign: 'right', fontWeight: 600 }}>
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
                              <div key={ci} style={{ display: 'grid', gridTemplateColumns: '110px 1fr 44px', gap: 8, alignItems: 'center', fontSize: 11, marginBottom: 4 }}>
                                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{String(c.category ?? '—')}</span>
                                <div style={{ background: '#F3EFE4', borderRadius: 4, height: 8, overflow: 'hidden' }}>
                                  <div style={{ width: `${pct}%`, background: '#1B5E3F', height: '100%' }} />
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

              <div style={{ overflow: 'auto', maxHeight: '42vh', border: '1px solid #E5E0D5', borderRadius: 8 }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
                  <thead>
                    <tr style={{ background: '#1B5E3F', color: '#fff', position: 'sticky', top: 0 }}>
                      {cols.map((c) => (
                        <th key={c[0]} style={{ padding: '8px 10px', textAlign: 'left', whiteSpace: 'nowrap' }}>{c[1] || c[0]}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {rows.length === 0 ? (
                      <tr><td colSpan={Math.max(1, cols.length)} style={{ padding: 18, textAlign: 'center', color: '#6E7470' }}>No matching records for the selected period/filters.</td></tr>
                    ) : (
                      rows.slice(0, 200).map((r, ri) => (
                        <tr key={ri} style={{ borderTop: '1px solid #EFECE4', background: ri % 2 ? '#FAF8F3' : '#fff' }}>
                          {cols.map((c) => (
                            <td key={c[0]} style={{ padding: '6px 10px', whiteSpace: 'nowrap' }}>
                              {formatReportCell(r[c[0]], c[2])}
                            </td>
                          ))}
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
