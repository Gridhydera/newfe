import { useCallback, useEffect, useState } from "react"
import { apiRequest } from "../../../lib/api"
import { useNative } from "../../NativeContext"

function fmtTime(iso) {
  if (!iso) return ""
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ""
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
}

function getBrowserCoords() {
  return new Promise((resolve) => {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      resolve(null)
      return
    }
    navigator.geolocation.getCurrentPosition(
      (pos) =>
        resolve({
          latitude: String(pos.coords.latitude),
          longitude: String(pos.coords.longitude),
          accuracyMetres: pos.coords.accuracy != null ? String(Math.round(pos.coords.accuracy)) : undefined,
        }),
      () => resolve(null),
      { enableHighAccuracy: false, timeout: 3500, maximumAge: 60000 },
    )
  })
}

export default function TodayAttendanceCard({ ui }) {
  const { user, Toast } = useNative()
  const employeeId = user?.employeeId
  const [offices, setOffices] = useState([])
  const [officeId, setOfficeId] = useState(user?.officeId || "")
  const [checkInRec, setCheckInRec] = useState(null)
  const [checkOutRec, setCheckOutRec] = useState(null)
  const [attStatus, setAttStatus] = useState("")
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const [needsReason, setNeedsReason] = useState(false)
  const [outsideReason, setOutsideReason] = useState("")
  const [error, setError] = useState("")

  const todayIso = new Date().toISOString().slice(0, 10)

  const load = useCallback(async () => {
    if (!employeeId) {
      setLoading(false)
      return
    }
    setLoading(true)
    try {
      const [attRes, offRes] = await Promise.all([
        apiRequest(`/attendance?employeeId=${encodeURIComponent(employeeId)}`),
        apiRequest("/offices"),
      ])
      const rows = Array.isArray(attRes?.data) ? attRes.data : Array.isArray(attRes) ? attRes : []
      const ownRow = rows.find((r) => r.employeeId === employeeId) || rows[0] || null
      setAttStatus(ownRow?.status || "")
      setCheckInRec(ownRow?.checkInAt ? { createdAt: ownRow.checkInAt } : null)
      setCheckOutRec(ownRow?.checkOutAt ? { createdAt: ownRow.checkOutAt } : null)

      const offRows = Array.isArray(offRes?.data) ? offRes.data : Array.isArray(offRes) ? offRes : []
      setOffices(offRows)
      if (!officeId && offRows.length > 0) {
        setOfficeId(user?.officeId || offRows[0].id)
      }
    } catch {
      // Fail quietly if user lacks attendance read permission
    } finally {
      setLoading(false)
    }
  }, [employeeId, todayIso, user?.officeId])

  useEffect(() => {
    load()
  }, [load])

  if (!employeeId) return null

  const handleCheckIn = async (e) => {
    e?.preventDefault?.()
    if (busy || !officeId) return
    setBusy(true)
    setError("")
    try {
      const coords = await getBrowserCoords()
      const body = {
        officeId,
        ...(coords || { locationUnavailableReason: "Web browser location unavailable" }),
        ...(needsReason && outsideReason.trim() ? { outsideRadiusReason: outsideReason.trim() } : {}),
      }
      await apiRequest("/attendance/check-in", { method: "POST", body })
      setNeedsReason(false)
      setOutsideReason("")
      Toast?.("Checked in successfully")
      await load()
      ui?.today?.refresh?.().catch(() => {})
    } catch (err) {
      const msg = err?.payload?.error?.message || err?.message || "Could not check in."
      if (/reason is required/i.test(msg)) {
        setNeedsReason(true)
      }
      if (/already/i.test(msg)) {
        setCheckInRec((prev) => prev || { createdAt: null })
        await load()
      }
      setError(msg)
    } finally {
      setBusy(false)
    }
  }

  const handleCheckOut = async () => {
    if (busy) return
    setBusy(true)
    setError("")
    try {
      const coords = await getBrowserCoords()
      const body = coords || { locationUnavailableReason: "Web browser location unavailable" }
      await apiRequest("/attendance/check-out", { method: "POST", body })
      Toast?.("Checked out successfully")
      await load()
      ui?.today?.refresh?.().catch(() => {})
    } catch (err) {
      setError(err?.payload?.error?.message || err?.message || "Could not check out.")
    } finally {
      setBusy(false)
    }
  }

  const isCheckedIn = Boolean(checkInRec)
  const isCheckedOut = Boolean(checkOutRec)
  const statusBadge = isCheckedOut
    ? { label: checkOutRec.createdAt ? `Checked out · ${fmtTime(checkOutRec.createdAt)}` : "Checked out", bg: "#EEF0EE", color: "#55605A" }
    : isCheckedIn
      ? { label: checkInRec.createdAt ? `On duty · In ${fmtTime(checkInRec.createdAt)}` : "Checked in today", bg: "#E2F1E8", color: "#2E7D4F" }
      : attStatus === "leave"
        ? { label: "On approved leave", bg: "#E3ECF5", color: "#2F5D8A" }
        : { label: "Not checked in", bg: "#FBF0D6", color: "#9A6B12" }

  return (
    <div
      className="card"
      style={{
        background: "var(--paper, #fff)",
        border: "1px solid var(--border, #E9E3D3)",
        borderRadius: 12,
        padding: "14px 18px",
        marginBottom: 16,
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 14,
      }}
      data-native-key="today-attendance-card"
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
        <div>
          <div style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--muted, #6E7470)" }}>
            My Attendance
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 3 }}>
            <strong style={{ fontSize: 14, color: "var(--ink, #1F2421)" }}>
              {loading ? "Checking status…" : isCheckedOut ? "Day completed" : isCheckedIn ? "Checked in for today" : "Mark your attendance for today"}
            </strong>
            {!loading && (
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 600,
                  padding: "2px 9px",
                  borderRadius: 99,
                  background: statusBadge.bg,
                  color: statusBadge.color,
                }}
              >
                {statusBadge.label}
              </span>
            )}
          </div>
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
        {!loading && !isCheckedIn && offices.length > 0 && (
          <select
            className="sel"
            value={officeId}
            onChange={(e) => setOfficeId(e.target.value)}
            aria-label="Select office for check-in"
            style={{
              padding: "7px 10px",
              borderRadius: 8,
              border: "1px solid var(--border, #E9E3D3)",
              fontSize: 12.5,
              background: "var(--paper, #fff)",
            }}
          >
            {offices.map((o) => (
              <option key={o.id} value={o.id}>
                {o.name}
              </option>
            ))}
          </select>
        )}

        {!loading && !isCheckedIn && needsReason && (
          <input
            value={outsideReason}
            onChange={(e) => setOutsideReason(e.target.value)}
            placeholder="Outside office radius reason…"
            style={{
              padding: "7px 10px",
              borderRadius: 8,
              border: "1px solid var(--border, #E9E3D3)",
              fontSize: 12.5,
              minWidth: 210,
            }}
          />
        )}

        {!loading && !isCheckedIn && (
          <button
            type="button"
            className="btn pri"
            disabled={busy || !officeId || (needsReason && !outsideReason.trim())}
            onClick={handleCheckIn}
          >
            {busy ? "Checking in…" : "Check In"}
          </button>
        )}

        {!loading && isCheckedIn && !isCheckedOut && (
          <button type="button" className="btn" disabled={busy} onClick={handleCheckOut}>
            {busy ? "Checking out…" : "Check Out"}
          </button>
        )}
      </div>

      {error && (
        <div role="alert" style={{ width: "100%", fontSize: 12, color: "var(--red, #B5472B)", marginTop: 2 }}>
          {error}
        </div>
      )}
    </div>
  )
}
