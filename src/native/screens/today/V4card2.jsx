import { useMemo, useState } from "react"
import todayModuleData from "../../lib/todayModuleData.cjs"

const { localTime } = todayModuleData

const AVATAR_COLORS = [
  "#0F766E",
  "#2563EB",
  "#9D174D",
  "#B45309",
  "#6B5BD6",
  "#0E7490",
  "#C2410C",
  "#2F5D8A",
]

const PREVIEW_LIMIT = 8

function colorFor(seed) {
  const str = String(seed || "")
  let hash = 0
  for (let i = 0; i < str.length; i += 1) hash = (hash * 31 + str.charCodeAt(i)) >>> 0
  return AVATAR_COLORS[hash % AVATAR_COLORS.length]
}

function personName(row) {
  return String(row?.employee?.fullName || row?.employee?.name || row?.name || "Team member").trim()
}

function initialsFor(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase() || "?"
}

function buildTeamGroups(data) {
  if (!data) {
    return [
      { id: "late", label: "Late", tone: "a", rows: [], showTime: true },
      { id: "absent", label: "Not checked in", tone: "r", rows: [], showTime: false },
      { id: "leave", label: "On leave", tone: "b", rows: [], showTime: false },
      { id: "field", label: "In the field", tone: "g", rows: [], showTime: true },
      { id: "office", label: "In office", tone: "g", rows: [], showTime: true },
    ]
  }
  const attendanceRows = Array.isArray(data.attendance) ? data.attendance : []
  const late = Array.isArray(data.lateAttendance) ? data.lateAttendance : []
  const absent = Array.isArray(data.absences) ? data.absences : []
  const onLeave = attendanceRows.filter((row) => row?.result?.status === "leave")
  const fieldEmployeeIds = new Set(
    (Array.isArray(data.activeVisits) ? data.activeVisits : []).map((visit) => visit?.employeeId).filter(Boolean),
  )
  const inField = attendanceRows.filter((row) => fieldEmployeeIds.has(row?.employee?.id))
  const inOffice = attendanceRows.filter(
    (row) =>
      row?.result?.checkInAt &&
      !row?.result?.checkOutAt &&
      ["present", "late"].includes(row?.result?.status) &&
      !fieldEmployeeIds.has(row?.employee?.id),
  )
  return [
    { id: "late", label: "Late", tone: "a", rows: late, showTime: true },
    { id: "absent", label: "Not checked in", tone: "r", rows: absent, showTime: false },
    { id: "leave", label: "On leave", tone: "b", rows: onLeave, showTime: false },
    { id: "field", label: "In the field", tone: "g", rows: inField, showTime: true },
    { id: "office", label: "In office", tone: "g", rows: inOffice, showTime: true },
  ]
}

export default function V4card2({ ui }) {
  const [expanded, setExpanded] = useState({})
  const todayData = ui.todayData || null
  const groups = useMemo(() => buildTeamGroups(todayData), [todayData])
  const totalCount = Array.isArray(todayData?.attendance) ? todayData.attendance.length : 0

  const openPerson = (row, event) => {
    event.preventDefault()
    const empId = row?.employee?.id || row?.employeeId || row?.id
    if (empId && typeof ui.openPersonProfile === "function") {
      ui.openPersonProfile(empId)
    } else {
      ui.activate("today-606", event)
    }
  }

  const toggleGroup = (groupId) => {
    setExpanded((prev) => ({ ...prev, [groupId]: !prev[groupId] }))
  }

  return (
    <section className={ui.className("today-602", "v4card")} id={"td-team"} data-native-key="today-602">
      <div className={ui.className("today-603", "v4ch")} data-native-key="today-603">
        <h3 data-native-key="today-604" onClick={(event) => ui.fold("today-604", event)}>
          {todayData ? `Team today · ${totalCount}` : ui.text("today-605", "Team today · 0")}
        </h3>
        <a
          href={"#"}
          className={ui.className("today-606", "v4l")}
          data-tdpeople={"att"}
          data-native-key="today-606"
          onClick={(event) => ui.activate("today-606", event)}
        >
          {ui.text("today-607", "Attendance →")}
        </a>
      </div>
      {groups.map((group) => {
        const isExpanded = Boolean(expanded[group.id])
        const visibleRows = isExpanded ? group.rows : group.rows.slice(0, PREVIEW_LIMIT)
        const hiddenCount = Math.max(0, group.rows.length - visibleRows.length)
        return (
          <div key={group.id} className="v4tg2" data-team-group={group.id}>
            <div className="v4tgh">
              <span className={`v4att ${group.tone}`}>{group.label}</span>
              <b>{todayData ? String(group.rows.length) : "—"}</b>
            </div>
            {visibleRows.length > 0 && (
              <div className="v4avs" style={{ flexWrap: "wrap" }}>
                {visibleRows.map((row, index) => {
                  const fullName = personName(row)
                  const firstName = fullName.split(/\s+/)[0] || fullName
                  const empId = row?.employee?.id || row?.employeeId || `${group.id}-${index}`
                  const checkInText = group.showTime && row?.result?.checkInAt ? localTime(row.result.checkInAt) : ""
                  return (
                    <a
                      key={empId}
                      href={"#"}
                      className="v4pp"
                      data-tdp={fullName}
                      title={fullName}
                      onClick={(event) => openPerson(row, event)}
                    >
                      <span
                        className="avt"
                        title={fullName}
                        style={{ background: colorFor(empId || fullName), width: "26px", height: "26px", fontSize: "10px" }}
                      >
                        {initialsFor(fullName)}
                      </span>
                      <span>
                        {firstName}
                        {checkInText ? <small>{checkInText}</small> : null}
                      </span>
                    </a>
                  )
                })}
                {(hiddenCount > 0 || (isExpanded && group.rows.length > PREVIEW_LIMIT)) && (
                  <button
                    type="button"
                    className="btn sm"
                    style={{ alignSelf: "center", padding: "3px 9px", fontSize: 11 }}
                    onClick={() => toggleGroup(group.id)}
                  >
                    {isExpanded ? "Show less" : `+${hiddenCount} more`}
                  </button>
                )}
              </div>
            )}
          </div>
        )
      })}
    </section>
  )
}
