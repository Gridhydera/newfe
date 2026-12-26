const PRIORITY_DOT_COLORS = {
  urgent: "#B5472B",
  high: "#C9A14A",
  medium: "#2F5D8A",
  low: "#9AA19C",
}

export default function TaskFilterBar({ ui, prefix = "task-filters" }) {
  const mode = ui.taskDateModeValue || "due"
  const range = ui.taskDateRangeValue || "any"
  const age = ui.taskAgeRangeValue || "any"
  const activePriority = String(ui.taskPriorityFilterValue || "").toLowerCase()
  const modeWord = mode === "created" ? "Created" : mode === "modified" ? "Modified" : "Due"
  const priorities = Array.isArray(ui.taskPriorityOptionsList) ? ui.taskPriorityOptionsList : []

  return (
    <div className={ui.className(`${prefix}-200`, "fbar")} data-native-key={`${prefix}-200`}>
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
        <div className={ui.className(`${prefix}-252`, "mdd")} data-native-key={`${prefix}-252`}>
          <button
            className={ui.className(`${prefix}-253`, "mbtn")}
            id="tmem"
            type="button"
            data-native-key={`${prefix}-253`}
            onClick={(event) => ui.activate(`${prefix}-253`, event)}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="8" r="3.5" />
              <path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6" />
            </svg>
            {ui.text(`${prefix}-257`, "All members")}
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
        </div>
      </div>

      <div className={ui.className(`${prefix}-260`, "fl")} data-native-key={`${prefix}-260`}>
        <label data-native-key={`${prefix}-261`}>Priority</label>
        <div className={ui.className(`${prefix}-263`, "grp")} style={{ flexWrap: "wrap", gap: 4 }} data-native-key={`${prefix}-263`}>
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
