export default function Two({ ui }) {
  const model = ui.fieldCheckinsModel || { officeRows: [], fieldRows: [] }
  const loading = ui.fieldActivityLiveMapProps?.loading
  const fmtTime = (val) => (val ? new Date(val).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "—")

  const statusPill = (row) => {
    if (row.isLeave) return { cls: "pill st-off", label: "On leave" }
    if (row.isLate) return { cls: "pill st-idle", label: "Late" }
    if (row.checkedIn) return { cls: "pill st-in", label: "Checked in" }
    return { cls: "pill st-miss", label: "Not checked in" }
  }

  return (
    <div className={ui.className("field-activity-checkins-983", "two")} data-native-key="field-activity-checkins-983">
      <section
        className={ui.className("field-activity-checkins-985", "card v11box")}
        aria-label={"Office attendance"}
        data-native-key="field-activity-checkins-985"
      >
        <div
          className={ui.className("field-activity-checkins-987", "cardhead v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="field-activity-checkins-987"
        >
          <h2
            data-native-key="field-activity-checkins-988"
            onClick={(event) => ui.fold("field-activity-checkins-988", event)}
          >
            {ui.text("field-activity-checkins-989", "Office attendance")}
          </h2>
          <span
            className={ui.className("field-activity-checkins-990", "pill st-in")}
            id={"ciOfficeTag"}
            data-native-key="field-activity-checkins-990"
          >
            {ui.text("field-activity-checkins-991", "0 inside · office radius")}
          </span>
        </div>
        <div id={"ciOffice"} data-native-key="field-activity-checkins-994">
          {loading && !model.officeRows.length ? (
            <div style={{ padding: "14px", fontSize: "13px", color: "var(--muted)" }}>Loading attendance records…</div>
          ) : model.officeRows.length === 0 ? (
            <div style={{ padding: "14px", fontSize: "13px", color: "var(--muted)" }}>No staff match the current filters.</div>
          ) : (
            model.officeRows.map((row) => {
              const pill = statusPill(row)
              const initials = row.name.split(/\s+/).filter(Boolean).map((p) => p[0]).join("").slice(0, 2).toUpperCase()
              const locDetail = row.checkedIn
                ? [
                    `In ${fmtTime(row.checkInAt)}`,
                    row.checkOutAt ? `Out ${fmtTime(row.checkOutAt)}` : null,
                    row.insideRadius === false ? `Outside radius${row.outsideRadiusReason ? ` (${row.outsideRadiusReason})` : ""}` : row.insideRadius === true ? "Inside radius" : null,
                    row.locationUnavailableReason ? `No GPS (${row.locationUnavailableReason})` : null,
                  ].filter(Boolean).join(" · ")
                : "No check-in recorded"
              return (
                <div key={row.employeeId} className="cirow">
                  <span className="av st-in">{initials}</span>
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div className="pname">{row.name} <span style={{ fontWeight: 400, color: "var(--muted)", fontSize: "12px" }}>· {row.roleName}</span></div>
                    <div className="prole">{row.officeName} · Mgr: {row.managerName}</div>
                    <div style={{ fontSize: "11.5px", color: "var(--grey)", marginTop: "2px" }}>{locDetail}</div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px", flexShrink: 0 }}>
                    <span className={pill.cls}>{pill.label}</span>
                    {!row.checkedIn && !row.isLeave && (
                      <>
                        <button
                          type="button"
                          className="btn sm"
                          disabled={ui.fieldRemindBusyId === row.employeeId}
                          onClick={() => ui.sendCheckinReminder?.(row)}
                        >
                          {ui.fieldRemindBusyId === row.employeeId ? "Sending…" : "Remind"}
                        </button>
                        <button
                          type="button"
                          className="btn sm"
                          title="Backend absent-marking API is not available yet"
                          onClick={() => ui.markCheckinAbsent?.(row)}
                        >
                          Absent
                        </button>
                      </>
                    )}
                  </div>
                </div>
              )
            })
          )}
        </div>
      </section>

      <section
        className={ui.className("field-activity-checkins-1069", "card v11box")}
        aria-label={"Field staff"}
        data-native-key="field-activity-checkins-1069"
      >
        <div
          className={ui.className("field-activity-checkins-1071", "cardhead v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="field-activity-checkins-1071"
        >
          <h2
            data-native-key="field-activity-checkins-1072"
            onClick={(event) => ui.fold("field-activity-checkins-1072", event)}
          >
            {ui.text("field-activity-checkins-1073", "Field staff · live")}
          </h2>
          <span
            className={ui.className("field-activity-checkins-1074", "livechip")}
            style={{ padding: "3px 9px", fontSize: "11px" }}
            data-native-key="field-activity-checkins-1074"
          >
            <span className={ui.className("field-activity-checkins-1075", "livedot")} data-native-key="field-activity-checkins-1075"></span>
            {ui.text("field-activity-checkins-1076", "tracked while on duty")}
          </span>
        </div>
        <div id={"ciField"} data-native-key="field-activity-checkins-1079">
          {loading && !model.fieldRows.length ? (
            <div style={{ padding: "14px", fontSize: "13px", color: "var(--muted)" }}>Loading field staff…</div>
          ) : model.fieldRows.length === 0 ? (
            <div style={{ padding: "14px", fontSize: "13px", color: "var(--muted)" }}>No field staff activity for the selected filters.</div>
          ) : (
            model.fieldRows.map((row) => {
              const initials = row.name.split(/\s+/).filter(Boolean).map((p) => p[0]).join("").slice(0, 2).toUpperCase()
              const gpsLabel = row.latitude != null && row.longitude != null
                ? `${Number(row.latitude).toFixed(4)}, ${Number(row.longitude).toFixed(4)}${row.capturedAt ? ` · ${fmtTime(row.capturedAt)}` : ""}`
                : "No GPS signal"
              const pillCls = row.activeVisitCustomer ? "pill st-visit" : row.trackingStatus === "live" ? "pill st-travel" : row.trackingStatus === "stationary" ? "pill st-idle" : "pill st-off"
              const pillTxt = row.activeVisitCustomer ? `On visit · ${row.activeVisitCustomer}` : row.trackingStatus
              return (
                <div key={row.employeeId} className="cirow">
                  <span className="av st-visit">{initials}</span>
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div className="pname">{row.name} <span style={{ fontWeight: 400, color: "var(--muted)", fontSize: "12px" }}>· {row.officeName}</span></div>
                    <div className="prole">{gpsLabel}</div>
                    <div style={{ fontSize: "11.5px", color: "var(--grey)", marginTop: "2px" }}>
                      {row.recordedDistanceKm.toFixed(1)} km · {row.visitsCount} visits
                    </div>
                  </div>
                  <span className={pillCls}>{pillTxt}</span>
                </div>
              )
            })
          )}
        </div>
      </section>
    </div>
  )
}
