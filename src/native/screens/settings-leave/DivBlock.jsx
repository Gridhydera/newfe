import { useEffect, useState } from "react"
import { apiRequest } from "../../../lib/api"

export default function DivBlock({ ui }) {
  const [leaveTypes, setLeaveTypes] = useState([])
  const [policies, setPolicies] = useState({})
  const [holidays, setHolidays] = useState([])
  const [loading, setLoading] = useState(true)
  const [savingId, setSavingId] = useState("")

  useEffect(() => {
    let active = true
    Promise.all([
      apiRequest("/masters/leave-types?pageSize=50").catch(() => null),
      apiRequest("/settings/leave-policy").catch(() => null),
      apiRequest("/holidays?pageSize=100").catch(() => null),
    ])
      .then(([typesRes, polRes, holRes]) => {
        if (!active) return
        const types = typesRes?.data ?? typesRes?.items ?? []
        const polList = polRes?.data ?? polRes?.items ?? []
        const holList = holRes?.data ?? holRes?.items ?? []
        setLeaveTypes(Array.isArray(types) ? types : [])
        const map = {}
        for (const p of Array.isArray(polList) ? polList : []) {
          if (p.leaveTypeId) map[p.leaveTypeId] = p
        }
        setPolicies(map)
        setHolidays(Array.isArray(holList) ? holList : [])
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => { active = false }
  }, [])

  const updateField = (typeId, field, val) => {
    setPolicies((prev) => ({
      ...prev,
      [typeId]: {
        ...(prev[typeId] || {
          annualEntitlement: "12",
          accrualMethod: "yearly_upfront",
          carryForwardLimit: "0",
          noticeDays: "1",
          maxConsecutiveDays: "5",
          allowHalfDay: true,
          effectiveFrom: new Date().toISOString().slice(0, 10),
        }),
        [field]: val,
      },
    }))
  }

  const savePolicy = async (typeId) => {
    const p = policies[typeId] || {}
    setSavingId(typeId)
    try {
      const res = await apiRequest(`/settings/leave-policy/${encodeURIComponent(typeId)}`, {
        method: "PUT",
        body: {
          annualEntitlement: String(p.annualEntitlement ?? "12"),
          accrualMethod: String(p.accrualMethod || "yearly_upfront"),
          carryForwardLimit: String(p.carryForwardLimit ?? "0"),
          noticeDays: String(p.noticeDays ?? "0"),
          maxConsecutiveDays: String(p.maxConsecutiveDays ?? "5"),
          allowHalfDay: p.allowHalfDay !== false,
          effectiveFrom: String(p.effectiveFrom || new Date().toISOString().slice(0, 10)).slice(0, 10),
          ...(p.version ? { version: Number(p.version) } : {}),
        },
      })
      const saved = res?.data ?? res
      if (saved) setPolicies((prev) => ({ ...prev, [typeId]: saved }))
      ui.notify?.("Leave policy saved.")
    } catch (err) {
      ui.notify?.(err?.payload?.error?.message || err?.message || "Could not save leave policy.")
    } finally {
      setSavingId("")
    }
  }

  return (
    <div data-v4set={"leave"} data-native-key="settings-leave-209">
      <div className="panel v4p">
        <h3>Leave types</h3>
        <div className="note" style={{ margin: "-4px 0 12px" }}>
          Balances on the Leave page use these numbers. Edit any leave type and click Save.
        </div>
        {loading ? (
          <div className="muted">Loading leave policies…</div>
        ) : (
          <div className="tw">
            <table className="at">
              <thead>
                <tr>
                  <th>Leave type</th>
                  <th>Days / year</th>
                  <th>Credited</th>
                  <th>Carry forward</th>
                  <th>Notice (days)</th>
                  <th>Max days</th>
                  <th>Half day</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {leaveTypes.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="muted" style={{ textAlign: "center", padding: 16 }}>
                      No leave types configured in Masters.
                    </td>
                  </tr>
                ) : (
                  leaveTypes.map((lt) => {
                    const p = policies[lt.id] || {}
                    return (
                      <tr key={lt.id}>
                        <td><b>{lt.name}</b></td>
                        <td>
                          <input
                            className="inp"
                            type="number"
                            style={{ width: 70 }}
                            value={p.annualEntitlement ?? lt.defaultDays ?? "12"}
                            onChange={(e) => updateField(lt.id, "annualEntitlement", e.target.value)}
                          />
                        </td>
                        <td>
                          <select
                            className="sel"
                            value={p.accrualMethod || "yearly_upfront"}
                            onChange={(e) => updateField(lt.id, "accrualMethod", e.target.value)}
                          >
                            <option value="yearly_upfront">Yearly, up front</option>
                            <option value="monthly">Monthly</option>
                          </select>
                        </td>
                        <td>
                          <input
                            className="inp"
                            type="number"
                            style={{ width: 70 }}
                            value={p.carryForwardLimit ?? "0"}
                            onChange={(e) => updateField(lt.id, "carryForwardLimit", e.target.value)}
                          />
                        </td>
                        <td>
                          <input
                            className="inp"
                            type="number"
                            style={{ width: 70 }}
                            value={p.noticeDays ?? "0"}
                            onChange={(e) => updateField(lt.id, "noticeDays", e.target.value)}
                          />
                        </td>
                        <td>
                          <input
                            className="inp"
                            type="number"
                            style={{ width: 70 }}
                            value={p.maxConsecutiveDays ?? "5"}
                            onChange={(e) => updateField(lt.id, "maxConsecutiveDays", e.target.value)}
                          />
                        </td>
                        <td>
                          <input
                            type="checkbox"
                            checked={p.allowHalfDay !== false}
                            onChange={(e) => updateField(lt.id, "allowHalfDay", e.target.checked)}
                          />
                        </td>
                        <td>
                          <button
                            type="button"
                            className="btn pri sm"
                            disabled={savingId === lt.id}
                            onClick={() => savePolicy(lt.id)}
                          >
                            {savingId === lt.id ? "Saving…" : "Save"}
                          </button>
                        </td>
                      </tr>
                    )
                  })
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="panel v4p">
        <h3>Holidays</h3>
        <div className="note" style={{ margin: "-4px 0 12px" }}>
          Holidays don’t count as leave days and nobody is marked absent.
        </div>
        <div className="tw">
          <table className="at">
            <thead>
              <tr>
                <th>Date</th>
                <th>Holiday</th>
                <th>Type</th>
              </tr>
            </thead>
            <tbody>
              {holidays.length === 0 ? (
                <tr>
                  <td colSpan={3} className="muted" style={{ textAlign: "center", padding: 14 }}>
                    No holidays configured yet.
                  </td>
                </tr>
              ) : (
                holidays.map((h) => (
                  <tr key={h.id}>
                    <td className="mono">{h.date}</td>
                    <td><b>{h.name}</b></td>
                    <td>{h.optional ? "Optional" : "Public holiday"}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
