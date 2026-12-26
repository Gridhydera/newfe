import { useState } from "react"

export default function DynamicReportCard({
  title,
  badge,
  subtitle,
  rows = [],
  columns = ["Category", "Value"],
  valueSuffix = "",
  valuePrefix = "",
  renderRowSub,
  color = "#1B5E3F",
  secondaryKey,
  secondaryLabel = "Won",
  secondaryColor = "#C08A1E",
  primaryLabel = "Count",
  children,
}) {
  const [mode, setMode] = useState("chart")
  const [collapsed, setCollapsed] = useState(false)

  const downloadCsv = (e) => {
    e.stopPropagation()
    const header = secondaryKey ? [columns[0], primaryLabel, secondaryLabel] : columns
    const csvLines = [header.map((h) => `"${String(h).replace(/"/g, '""')}"`).join(",")]
    for (const r of rows) {
      const vals = secondaryKey
        ? [r.label, r.created ?? r.value ?? 0, r[secondaryKey] ?? 0]
        : [r.label, `${valuePrefix}${r.value ?? 0}${valueSuffix}`]
      csvLines.push(vals.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(","))
    }
    const blob = new Blob(["\ufeff" + csvLines.join("\r\n")], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${String(title || "report").toLowerCase().replace(/[^a-z0-9]+/g, "_")}.csv`
    document.body.appendChild(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(url)
  }

  const maxVal = Math.max(
    1,
    ...rows.map((r) => Math.max(Number(r.created ?? r.value ?? 0), Number(secondaryKey ? r[secondaryKey] ?? 0 : 0))),
  )

  return (
    <div className="rc-card v11box" style={{ background: "#fff" }}>
      <div
        className="rc-h v11h"
        aria-expanded={!collapsed}
        tabIndex={0}
        onClick={() => setCollapsed((c) => !c)}
      >
        <div>
          <h4>
            {title}
            {badge ? <span className="mk">{badge}</span> : null}
          </h4>
          {subtitle ? <div className="sub">{subtitle}</div> : null}
        </div>
        <div className="rc-tools" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            className={mode === "chart" ? "on" : ""}
            onClick={() => setMode("chart")}
          >
            Chart
          </button>
          <button
            type="button"
            className={mode === "table" ? "on" : ""}
            onClick={() => setMode("table")}
          >
            Table
          </button>
          <button type="button" title="Download this chart's data as CSV" onClick={downloadCsv}>
            CSV
          </button>
        </div>
        <button
          type="button"
          className="v11chev"
          aria-label="Fold or open this box"
          tabIndex={-1}
          onClick={(e) => {
            e.stopPropagation()
            setCollapsed((c) => !c)
          }}
        ></button>
      </div>

      {!collapsed && mode === "chart" && (
        <div className="rc-plot" style={{ paddingTop: 6 }}>
          {children ? (
            children
          ) : rows.length === 0 ? (
            <div className="muted" style={{ padding: "24px 0", textAlign: "center", fontSize: 12.5 }}>
              No records in this period.
            </div>
          ) : (
            <div style={{ display: "grid", gap: 8 }}>
              {secondaryKey && (
                <div style={{ display: "flex", gap: 14, fontSize: 11.5, color: "#6E7470", marginBottom: 4 }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                    <span style={{ width: 10, height: 10, borderRadius: 2, background: color, display: "inline-block" }} />
                    {primaryLabel}
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                    <span style={{ width: 10, height: 10, borderRadius: 2, background: secondaryColor, display: "inline-block" }} />
                    {secondaryLabel}
                  </span>
                </div>
              )}
              {rows.slice(0, 12).map((r, idx) => {
                const v1 = Number(r.created ?? r.value ?? 0)
                const v2 = secondaryKey ? Number(r[secondaryKey] ?? 0) : 0
                const w1 = Math.max(2, Math.round((v1 / maxVal) * 100))
                const w2 = Math.max(2, Math.round((v2 / maxVal) * 100))
                return (
                  <div key={`${r.label}-${idx}`} style={{ display: "grid", gridTemplateColumns: "minmax(110px, 160px) 1fr auto", gap: 10, alignItems: "center", fontSize: 12.5 }}>
                    <div style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }} title={r.label}>
                      <div>{r.label}</div>
                      {renderRowSub ? <div style={{ fontSize: 11, color: "#6E7470" }}>{renderRowSub(r)}</div> : null}
                    </div>
                    <div style={{ display: "grid", gap: 3 }}>
                      <div style={{ height: 10, borderRadius: 999, background: "#F2EFE9", overflow: "hidden" }}>
                        <div style={{ width: `${v1 > 0 ? w1 : 0}%`, height: "100%", background: color, borderRadius: 999 }} />
                      </div>
                      {secondaryKey && (
                        <div style={{ height: 8, borderRadius: 999, background: "#F2EFE9", overflow: "hidden" }}>
                          <div style={{ width: `${v2 > 0 ? w2 : 0}%`, height: "100%", background: secondaryColor, borderRadius: 999 }} />
                        </div>
                      )}
                    </div>
                    <div style={{ fontWeight: 600, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap", fontSize: 12 }}>
                      {secondaryKey ? `${v1} / ${v2}` : `${valuePrefix}${v1.toLocaleString("en-IN")}${valueSuffix}`}
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      )}

      {!collapsed && mode === "table" && (
        <div className="rc-table" style={{ display: "block" }}>
          {rows.length === 0 ? (
            <div className="muted" style={{ padding: "20px 0", textAlign: "center", fontSize: 12.5 }}>
              No records in this period.
            </div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>{columns[0]}</th>
                  {secondaryKey ? (
                    <>
                      <th>{primaryLabel}</th>
                      <th>{secondaryLabel}</th>
                    </>
                  ) : (
                    <th>{columns[1] || "Value"}</th>
                  )}
                </tr>
              </thead>
              <tbody>
                {rows.map((r, idx) => (
                  <tr key={`${r.label}-${idx}`}>
                    <td>
                      {r.label}
                      {renderRowSub ? <div style={{ fontSize: 11, color: "#6E7470" }}>{renderRowSub(r)}</div> : null}
                    </td>
                    {secondaryKey ? (
                      <>
                        <td>{Number(r.created ?? r.value ?? 0).toLocaleString("en-IN")}</td>
                        <td>{Number(r[secondaryKey] ?? 0).toLocaleString("en-IN")}</td>
                      </>
                    ) : (
                      <td>{`${valuePrefix}${Number(r.value ?? 0).toLocaleString("en-IN")}${valueSuffix}`}</td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  )
}
