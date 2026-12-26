export default function ReportKpiDrawer({ state, onClose, onExport, onOpenReport }) {
  if (!state?.open) return null
  const rows = Array.isArray(state.rows) ? state.rows : []
  const isVisits = state.reportId === "6"
  const reportLabel = isVisits ? "Report 06" : "Report 01"

  return (
    <div
      className="native-modal-shade"
      role="dialog"
      aria-modal="true"
      aria-label={state.title || "KPI Details"}
      style={{ justifyContent: "flex-end", padding: 0 }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        style={{
          width: "min(960px, 95vw)",
          height: "100vh",
          background: "#fff",
          display: "flex",
          flexDirection: "column",
          boxShadow: "-12px 0 36px rgba(16, 40, 29, 0.22)",
        }}
      >
        <div
          style={{
            background: "linear-gradient(135deg, #1B5E3F 0%, #246D4B 100%)",
            color: "#fff",
            padding: "18px 22px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: 16,
          }}
        >
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", opacity: 0.85, textTransform: "uppercase" }}>
              {isVisits ? "The visits behind this number" : "The leads behind this number"}
            </div>
            <h2 style={{ margin: "4px 0 4px", fontSize: 22, fontWeight: 700, color: "#fff" }}>{state.title}</h2>
            <div style={{ fontSize: 12.5, opacity: 0.9 }}>
              {state.subtitle} · {rows.length} {isVisits ? (rows.length === 1 ? "visit" : "visits") : (rows.length === 1 ? "lead" : "leads")}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            style={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              border: "none",
              background: "rgba(255,255,255,0.18)",
              color: "#fff",
              fontSize: 16,
              cursor: "pointer",
            }}
          >
            ✕
          </button>
        </div>

        <div
          style={{
            padding: "12px 22px",
            borderBottom: "1px solid #E5E0D5",
            display: "flex",
            gap: 10,
            flexWrap: "wrap",
            alignItems: "center",
            background: "#FAF8F4",
          }}
        >
          <button
            type="button"
            className="btn pri sm"
            disabled={state.exporting || rows.length === 0}
            onClick={onExport}
          >
            {state.exporting ? "Exporting…" : "↓ Excel of these rows"}
          </button>
          <button type="button" className="btn sm" onClick={onOpenReport}>
            {`Open in ${reportLabel} ›`}
          </button>
        </div>

        <div style={{ flex: 1, overflow: "auto", padding: "14px 22px" }}>
          {rows.length === 0 ? (
            <div className="muted" style={{ padding: "36px 0", textAlign: "center" }}>
              No matching records in the selected period and filters.
            </div>
          ) : isVisits ? (
            <table className="at" style={{ width: "100%", borderCollapse: "collapse", fontSize: 12.5 }}>
              <thead>
                <tr style={{ background: "#1B5E3F", color: "#fff" }}>
                  <th style={{ color: "#fff" }}>Date</th>
                  <th style={{ color: "#fff" }}>Engineer</th>
                  <th style={{ color: "#fff" }}>Lead / Site</th>
                  <th style={{ color: "#fff" }}>City</th>
                  <th style={{ color: "#fff" }}>Inside radius</th>
                  <th style={{ color: "#fff" }}>Outcome</th>
                  <th style={{ color: "#fff" }}>Next step</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, idx) => (
                  <tr key={`${r.sno || idx}-${r.a || idx}`}>
                    <td>{r.d || "—"}</td>
                    <td>{r.p || "—"}</td>
                    <td><b>{r.n || r.place || "—"}</b></td>
                    <td>{r.city || r.area || "—"}</td>
                    <td>
                      <span className={r.inside === "Yes" ? "v4st ok" : "v4st pend"}>
                        {r.inside || "—"}
                      </span>
                    </td>
                    <td>{r.o || "—"}</td>
                    <td>{r.nx || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <table className="at" style={{ width: "100%", borderCollapse: "collapse", fontSize: 12.5 }}>
              <thead>
                <tr style={{ background: "#1B5E3F", color: "#fff" }}>
                  <th style={{ color: "#fff" }}>Lead</th>
                  <th style={{ color: "#fff" }}>Company</th>
                  <th style={{ color: "#fff" }}>Type</th>
                  <th style={{ color: "#fff" }}>Stage</th>
                  <th style={{ color: "#fff" }}>Owner</th>
                  <th style={{ color: "#fff" }}>State</th>
                  <th style={{ color: "#fff" }}>Current fuel</th>
                  <th style={{ color: "#fff" }}>Source</th>
                  <th style={{ color: "#fff" }}>Created</th>
                  <th style={{ color: "#fff" }}>Proposal sent</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, idx) => (
                  <tr key={`${r.id || idx}`}>
                    <td className="mono">{r.id || "—"}</td>
                    <td><b>{r.n || "—"}</b></td>
                    <td>{r.seg || "—"}</td>
                    <td>
                      <span className={r.status === "Won" ? "v4st ok" : "v4st"}>
                        {r.st || r.status || "—"}
                      </span>
                    </td>
                    <td>{r.owner || "—"}</td>
                    <td>{r.state || "—"}</td>
                    <td>{r.fuel || "—"}</td>
                    <td>{r.src || "—"}</td>
                    <td>{r.c || "—"}</td>
                    <td>{r.pd || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  )
}
