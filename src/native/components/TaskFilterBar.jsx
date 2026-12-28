import { useEffect, useMemo, useRef, useState } from "react"

const PRIORITY_DOT_COLORS = {
  urgent: "#B5472B",
  high: "#C9A14A",
  medium: "#2F5D8A",
  low: "#9AA19C",
}

const AVATAR_PALETTE = [
  "#2F6FE4",
  "#8B3DFF",
  "#0F6A56",
  "#2B5CD9",
  "#4357A5",
  "#C64D2A",
  "#D95858",
  "#1E7E63",
  "#9E6E24",
  "#9B1C4C",
]

function avatarColor(key) {
  const s = String(key || "")
  let h = 0
  for (let i = 0; i < s.length; i += 1) h = (h * 31 + s.charCodeAt(i)) >>> 0
  return AVATAR_PALETTE[h % AVATAR_PALETTE.length]
}

function memberInitials(name) {
  const parts = String(name || "").trim().split(/\s+/).filter(Boolean)
  if (!parts.length) return "?"
  return ((parts[0][0] || "") + (parts[1]?.[0] || parts[0][1] || "")).toUpperCase()
}

export default function TaskFilterBar({ ui, prefix = "task-filters" }) {
  const mode = ui.taskDateModeValue || "due"
  const range = ui.taskDateRangeValue || "any"
  const age = ui.taskAgeRangeValue || "any"
  const activePriority = String(ui.taskPriorityFilterValue || "").toLowerCase()
  const modeWord = mode === "created" ? "Created" : mode === "modified" ? "Modified" : "Due"
  const priorities = Array.isArray(ui.taskPriorityOptionsList) ? ui.taskPriorityOptionsList : []

  const memberOptions = Array.isArray(ui.taskMemberOptions) ? ui.taskMemberOptions : []
  const selectedMemberIds = Array.isArray(ui.taskMemberIds) ? ui.taskMemberIds : []
  const selectedSet = useMemo(() => new Set(selectedMemberIds), [selectedMemberIds])
  const [memOpen, setMemOpen] = useState(false)
  const [memQuery, setMemQuery] = useState("")
  const memWrapRef = useRef(null)
  const memSearchRef = useRef(null)

  useEffect(() => {
    if (!memOpen) return undefined
    const handleOutside = (event) => {
      if (memWrapRef.current && !memWrapRef.current.contains(event.target)) setMemOpen(false)
    }
    const handleKey = (event) => {
      if (event.key === "Escape") setMemOpen(false)
    }
    document.addEventListener("mousedown", handleOutside)
    document.addEventListener("keydown", handleKey)
    const focusTimer = setTimeout(() => memSearchRef.current?.focus(), 0)
    return () => {
      document.removeEventListener("mousedown", handleOutside)
      document.removeEventListener("keydown", handleKey)
      clearTimeout(focusTimer)
    }
  }, [memOpen])

  const filteredMembers = useMemo(() => {
    const q = memQuery.trim().toLowerCase()
    if (!q) return memberOptions
    return memberOptions.filter((m) =>
      `${m.fullName || ""} ${m.designation || ""}`.toLowerCase().includes(q),
    )
  }, [memberOptions, memQuery])

  const memberBtnLabel = useMemo(() => {
    if (!selectedMemberIds.length) return "All members"
    if (selectedMemberIds.length === 1) {
      return memberOptions.find((m) => m.id === selectedMemberIds[0])?.fullName || "1 member"
    }
    return `${selectedMemberIds.length} members`
  }, [selectedMemberIds, memberOptions])

  const toggleMember = (id) => {
    const next = selectedSet.has(id)
      ? selectedMemberIds.filter((x) => x !== id)
      : [...selectedMemberIds, id]
    ui.setTaskMemberIds?.(next)
  }

  const clearMembers = () => {
    ui.setTaskMemberIds?.([])
  }

  return (
    <div
      className={ui.className(`${prefix}-200`, "fbar")}
      data-native-key={`${prefix}-200`}
      style={{ display: "flex", flexDirection: "column", gap: 12, alignItems: "stretch" }}
    >
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", gap: 16 }}>
        <div className={ui.className(`${prefix}-201`, "fl")} data-native-key={`${prefix}-201`}>
          <label data-native-key={`${prefix}-202`}>Search</label>
          <label className={ui.className(`${prefix}-204`, "pill")} style={{ padding: "6px 12px" }} data-native-key={`${prefix}-204`}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              id="tq"
              placeholder="Task or customer"
              style={{ width: 150 }}
              data-native-key={`${prefix}-208`}
              value={ui.value(`${prefix}-208`, "")}
              onChange={(event) => ui.change(`${prefix}-208`, event.target.value, event)}
            />
          </label>
        </div>

        <div className={ui.className(`${prefix}-209`, "fl")} data-native-key={`${prefix}-209`}>
          <label data-native-key={`${prefix}-210`}>Date</label>
          <div className={ui.className(`${prefix}-212`, "grp")} style={{ flexWrap: "wrap", gap: 6 }} data-native-key={`${prefix}-212`}>
            <select
              className={ui.className(`${prefix}-213`, "sel")}
              id="tfield"
              data-native-key={`${prefix}-213`}
              value={mode}
              onChange={(event) => ui.setTaskFilterField?.("213", event.target.value)}
            >
              <option value="due">Due date</option>
              <option value="created">Created date</option>
              <option value="modified">Last modified</option>
            </select>
            <select
              className={ui.className(`${prefix}-220`, "sel")}
              id="tdate"
              data-native-key={`${prefix}-220`}
              value={range}
              onChange={(event) => ui.setTaskFilterField?.("220", event.target.value)}
            >
              <option value="any">Any time</option>
              <option value="overdue">Overdue</option>
              <option value="today">{modeWord} today</option>
              <option value="week">{modeWord} this week</option>
              <option value="next7">Next 7 days</option>
              <option value="month">This month</option>
              <option value="custom">Custom range</option>
            </select>
            {range === "custom" && (
              <div style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                <input
                  type="date"
                  className="sel"
                  aria-label="From date"
                  value={ui.taskCustomFrom || ""}
                  onChange={(event) => ui.setTaskFilterField?.("customFrom", event.target.value)}
                />
                <span className="muted" style={{ fontSize: 12 }}>to</span>
                <input
                  type="date"
                  className="sel"
                  aria-label="To date"
                  min={ui.taskCustomFrom || undefined}
                  value={ui.taskCustomTo || ""}
                  onChange={(event) => ui.setTaskFilterField?.("customTo", event.target.value)}
                />
              </div>
            )}
          </div>
        </div>

        <div className={ui.className(`${prefix}-235`, "fl")} data-native-key={`${prefix}-235`}>
          <label title="Days since the task was created" data-native-key={`${prefix}-236`}>
            Age · days open
          </label>
          <select
            className={ui.className(`${prefix}-238`, "sel")}
            id="tage"
            data-native-key={`${prefix}-238`}
            value={age}
            onChange={(event) => ui.setTaskFilterField?.("238", event.target.value)}
          >
            <option value="any">Any age</option>
            <option value="0-7">0 – 7 days</option>
            <option value="8-15">8 – 15 days</option>
            <option value="16-30">16 – 30 days</option>
            <option value="31+">More than 30 days</option>
          </select>
        </div>

        <div className={ui.className(`${prefix}-249`, "fl")} data-native-key={`${prefix}-249`}>
          <label data-native-key={`${prefix}-250`}>Member name</label>
          <div
            ref={memWrapRef}
            className={ui.className(`${prefix}-252`, "mdd")}
            style={{ position: "relative" }}
            data-native-key={`${prefix}-252`}
          >
            <button
              className={ui.className(`${prefix}-253`, "mbtn")}
              id="tmem"
              type="button"
              aria-haspopup="listbox"
              aria-expanded={memOpen}
              data-native-key={`${prefix}-253`}
              onClick={(event) => {
                event.stopPropagation()
                setMemOpen((open) => !open)
              }}
              style={
                selectedMemberIds.length > 0
                  ? { borderColor: "#0F4A3A", background: "#F0F7F3", color: "#0F4A3A", fontWeight: 600 }
                  : undefined
              }
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="8" r="3.5" />
                <path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6" />
              </svg>
              <span style={{ maxWidth: 140, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {memberBtnLabel}
              </span>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>

            {memOpen && (
              <div
                role="dialog"
                aria-label="Filter tasks by member"
                style={{
                  position: "absolute",
                  top: "calc(100% + 6px)",
                  left: 0,
                  zIndex: 1200,
                  width: 268,
                  maxWidth: "90vw",
                  background: "#FFFFFF",
                  border: "1px solid #DFD8C8",
                  borderRadius: 10,
                  boxShadow: "0 14px 36px rgba(20, 32, 26, 0.14), 0 2px 6px rgba(20, 32, 26, 0.06)",
                  overflow: "hidden",
                  fontFamily: "Inter, system-ui, -apple-system, sans-serif",
                }}
              >
                <div style={{ padding: "10px 10px 8px" }}>
                  <input
                    ref={memSearchRef}
                    type="search"
                    placeholder="Search members"
                    value={memQuery}
                    onChange={(event) => setMemQuery(event.target.value)}
                    style={{
                      width: "100%",
                      boxSizing: "border-box",
                      padding: "8px 10px",
                      border: "1.5px solid #2A7053",
                      borderRadius: 7,
                      outline: "none",
                      fontSize: 12.5,
                      color: "#1F2421",
                      background: "#FFFFFF",
                      fontFamily: "inherit",
                      boxShadow: "0 0 0 2px rgba(42, 112, 83, 0.10)",
                    }}
                  />
                </div>

                <div
                  role="listbox"
                  aria-multiselectable="true"
                  style={{ maxHeight: 330, overflowY: "auto", padding: "2px 0 6px" }}
                >
                  {filteredMembers.length === 0 ? (
                    <div style={{ padding: "16px 12px", textAlign: "center", color: "#6E7470", fontSize: 12 }}>
                      No members match “{memQuery}”.
                    </div>
                  ) : (
                    filteredMembers.map((member) => {
                      const checked = selectedSet.has(member.id)
                      const bg = avatarColor(member.id || member.fullName)
                      return (
                        <label
                          key={member.id}
                          role="option"
                          aria-selected={checked}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 10,
                            padding: "7px 14px",
                            cursor: "pointer",
                            background: checked ? "#F2F7F4" : "#FFFFFF",
                            fontSize: 13,
                            color: "#1F2421",
                            userSelect: "none",
                          }}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleMember(member.id)}
                            style={{
                              width: 15,
                              height: 15,
                              margin: 0,
                              accentColor: "#0F4A3A",
                              cursor: "pointer",
                              flexShrink: 0,
                            }}
                          />
                          <span
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                              width: 24,
                              height: 24,
                              borderRadius: 999,
                              background: bg,
                              color: "#FFFFFF",
                              fontSize: 10,
                              fontWeight: 700,
                              letterSpacing: "0.02em",
                              flexShrink: 0,
                            }}
                          >
                            {memberInitials(member.fullName)}
                          </span>
                          <span
                            style={{
                              flex: 1,
                              minWidth: 0,
                              fontWeight: checked ? 600 : 500,
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {member.fullName}
                          </span>
                          <span
                            style={{
                              fontSize: 11.5,
                              color: "#6E7470",
                              fontVariantNumeric: "tabular-nums",
                              whiteSpace: "nowrap",
                              flexShrink: 0,
                            }}
                          >
                            {member.openCount} open
                          </span>
                        </label>
                      )
                    })
                  )}
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "8px 12px",
                    borderTop: "1px solid #EFEAE0",
                    background: "#FAF8F3",
                  }}
                >
                  <button
                    type="button"
                    onClick={clearMembers}
                    disabled={!selectedMemberIds.length}
                    style={{
                      border: 0,
                      background: "transparent",
                      color: selectedMemberIds.length ? "#5C635E" : "#B5BAB6",
                      fontSize: 12,
                      fontWeight: 600,
                      cursor: selectedMemberIds.length ? "pointer" : "default",
                      padding: "4px 6px",
                    }}
                  >
                    Clear
                  </button>
                  <button
                    type="button"
                    onClick={() => setMemOpen(false)}
                    style={{
                      border: "1px solid #0F4A3A",
                      background: "#0F4A3A",
                      color: "#FFFFFF",
                      borderRadius: 6,
                      fontSize: 12,
                      fontWeight: 600,
                      padding: "5px 14px",
                      cursor: "pointer",
                    }}
                  >
                    Done
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className={ui.className(`${prefix}-260`, "fl")} data-native-key={`${prefix}-260`}>
        <label data-native-key={`${prefix}-261`}>Priority</label>
        <div className={ui.className(`${prefix}-263`, "grp")} style={{ flexWrap: "wrap", gap: 6 }} data-native-key={`${prefix}-263`}>
          {priorities.map((p) => {
            const label = String(p.name || p.code || "").trim()
            if (!label) return null
            const isOn = activePriority === label.toLowerCase()
            const dotColor = p.color || PRIORITY_DOT_COLORS[label.toLowerCase()] || "#6B7280"
            return (
              <button
                key={p.id || label}
                type="button"
                className={isOn ? "pc on" : "pc"}
                data-pri={label}
                aria-pressed={isOn}
                onClick={() => ui.setTaskFilterField?.("priority", isOn ? "" : label)}
              >
                <i style={{ background: dotColor }} />
                {label}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
