// Row renderers for this screen. Each entry in data.json is [variant, keyBase, ...values]:
// `variant` picks the layout below, `keyBase` is the ui key of the row's first element and
// the remaining values fill the cells. Keys are kept identical to the original design.
// These are plain render functions (not components) on purpose: ui.rows() reads the rows' children.

export const renderRectItem1 = [
  (ui, row) => (
    <rect key={row[1]} x={row[2]} y={row[3]} width={"7"} height={"7"} data-native-key={"today-" + row[1]}></rect>
  ),
]

export const renderPathItem2 = [
  (ui, row) => <path key={row[1]} d={"M3 3v18h18"} data-native-key={"today-" + row[1]}></path>,
  (ui, row) => (
    <rect key={row[1]} x={row[2]} y={row[3]} width={"3"} height={row[4]} data-native-key={"today-" + row[1]}></rect>
  ),
]

export const renderRectItem3 = [
  (ui, row) => (
    <rect
      key={row[1]}
      x={row[2]}
      y={row[3]}
      width={"7"}
      height={"7"}
      rx={"1"}
      data-native-key={"today-" + row[1]}
    ></rect>
  ),
]

export const renderDivItem4 = [
  (ui, row) => (
    <div key={row[1]} className={ui.className("today-" + row[1], "v4ch")} data-native-key={"today-" + row[1]}>
      <h3 data-native-key={"today-" + (row[1] + 1)} onClick={(event) => ui.fold("today-" + (row[1] + 1), event)}>
        {ui.text("today-" + (row[1] + 2), "My tasks due · 0")}
      </h3>
      <a
        href={"#"}
        className={ui.className("today-" + (row[1] + 3), "v4l")}
        data-tdopen={"task-filters"}
        data-native-key={"today-" + (row[1] + 3)}
        onClick={(event) => ui.activate("today-" + (row[1] + 3), event)}
      >
        {ui.text("today-" + (row[1] + 4), "All tasks →")}
      </a>
    </div>
  ),
  (ui, row) => (
    <div key={row[1]} className={ui.className("today-" + row[1], "v4empty")} data-native-key={"today-" + row[1]}>
      <svg
        width={"18"}
        height={"18"}
        viewBox={"0 0 24 24"}
        fill={"none"}
        stroke={"currentColor"}
        strokeWidth={"1.8"}
        strokeLinecap={"round"}
        strokeLinejoin={"round"}
        data-native-key={"today-" + (row[1] + 1)}
      >
        <path d={"m5 13 4 4L19 7"} data-native-key={"today-" + (row[1] + 2)}></path>
      </svg>
      <b data-native-key={"today-" + (row[1] + 3)}>{ui.text("today-" + (row[1] + 4), "No tasks due.")}</b>
      {ui.text("today-" + (row[1] + 5), " ")}
      <a
        href={"#"}
        className={ui.className("today-" + (row[1] + 6), "v4l")}
        data-tdopen={"task-filters"}
        data-native-key={"today-" + (row[1] + 6)}
        onClick={(event) => ui.activate("today-" + (row[1] + 6), event)}
      >
        {ui.text("today-" + (row[1] + 7), "See all tasks")}
      </a>
    </div>
  ),
  (ui, row) => (
    <div key={row[1]} className={ui.className("today-" + row[1], "v4sub")} data-native-key={"today-" + row[1]}>
      {ui.text("today-" + (row[1] + 1), "Team tasks overdue · 8")}
    </div>
  ),
  (ui, row) => {
    const btnKey = "today-" + (row[1] + 7)
    const remindState = typeof ui.todayTaskRemindState === "function" ? ui.todayTaskRemindState(btnKey) : null
    const isReminded = Boolean(remindState?.reminded)
    const isBusy = Boolean(remindState?.busy)
    return (
      <div key={row[1]} className={ui.className("today-" + row[1], "v4task")} data-native-key={"today-" + row[1]}>
        <span
          className={ui.className("today-" + (row[1] + 1), "v4dot r")}
          data-native-key={"today-" + (row[1] + 1)}
        ></span>
        <div className={ui.className("today-" + (row[1] + 2), "v4tt")} data-native-key={"today-" + (row[1] + 2)}>
          <a
            href={"#"}
            data-tdtask={row[2]}
            data-native-key={"today-" + (row[1] + 3)}
            onClick={(event) => ui.activate("today-" + (row[1] + 3), event)}
          >
            {ui.text("today-" + (row[1] + 4), row[3])}
          </a>
          <small data-native-key={"today-" + (row[1] + 5)}>{ui.text("today-" + (row[1] + 6), row[4])}</small>
        </div>
        <button
          className={ui.className(btnKey, "btn sm")}
          data-tdremind={row[5]}
          type={"button"}
          disabled={Boolean(remindState?.disabled)}
          title={remindState?.title || ""}
          style={isReminded ? { background: "#E8F4ED", borderColor: "#BFDDCB", color: "#0F4A3A", fontWeight: 700, letterSpacing: "0.04em", cursor: "default", opacity: 1 } : isBusy ? { opacity: 0.7, cursor: "wait" } : undefined}
          data-native-key={btnKey}
          onClick={(event) => ui.activate(btnKey, event)}
        >
          {!isReminded && (
            <svg
              width={"12"}
              height={"12"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key={"today-" + (row[1] + 8)}
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key={"today-" + (row[1] + 9)}
              ></path>
            </svg>
          )}
          {remindState?.label || ui.text("today-" + (row[1] + 10), "Remind")}
        </button>
      </div>
    )
  },
]

export const renderDivItem5 = [
  (ui, row) => (
    <div key={row[1]} className={ui.className("today-" + row[1], "v4ch")} data-native-key={"today-" + row[1]}>
      <h3 data-native-key={"today-" + (row[1] + 1)} onClick={(event) => ui.fold("today-" + (row[1] + 1), event)}>
        {ui.text("today-" + (row[1] + 2), "Team follow-ups due · 11")}
      </h3>
      <a
        href={"#"}
        className={ui.className("today-" + (row[1] + 3), "v4l")}
        data-tdopen={"lead-followups"}
        data-native-key={"today-" + (row[1] + 3)}
        onClick={(event) => ui.activate("today-" + (row[1] + 3), event)}
      >
        {ui.text("today-" + (row[1] + 4), "All follow-ups →")}
      </a>
    </div>
  ),
  (ui, row) => {
    const dateText = String(ui.text("today-" + (row[1] + 8), row[5]) || "")
    const isOverdue = /overdue/i.test(dateText)
    return (
      <div key={row[1]} className={ui.className("today-" + row[1], "v4task")} data-native-key={"today-" + row[1]}>
        <span
          className={ui.className("today-" + (row[1] + 1), isOverdue ? "v4dot r" : "v4dot a")}
          data-native-key={"today-" + (row[1] + 1)}
        ></span>
        <div className={ui.className("today-" + (row[1] + 2), "v4tt")} data-native-key={"today-" + (row[1] + 2)}>
          <a
            href={"#"}
            data-tdlead={row[2]}
            data-native-key={"today-" + (row[1] + 3)}
            onClick={(event) => ui.activate("today-" + (row[1] + 3), event)}
          >
            {ui.text("today-" + (row[1] + 4), row[3])}
          </a>
          <small data-native-key={"today-" + (row[1] + 5)}>
            {ui.text("today-" + (row[1] + 6), row[4])}
            <span style={isOverdue ? { color: "var(--red)" } : undefined} data-native-key={"today-" + (row[1] + 7)}>
              {dateText}
            </span>
            {ui.text("today-" + (row[1] + 9), row[6])}
          </small>
        </div>
        <button
          className={ui.className("today-" + (row[1] + 10), "btn sm")}
          data-tdlead={row[7]}
          type={"button"}
          data-native-key={"today-" + (row[1] + 10)}
          onClick={(event) => ui.activate("today-" + (row[1] + 10), event)}
        >
          {ui.text("today-" + (row[1] + 11), "Log follow-up")}
        </button>
      </div>
    )
  },
  (ui, row) => {
    const detail = String(ui.text("today-" + (row[1] + 6), row[4]) || "")
    const match = detail.match(/^(.*?)(follow-up overdue since [^·]+)(.*)$/i)
    const isOverdue = Boolean(match)
    return (
      <div key={row[1]} className={ui.className("today-" + row[1], "v4task")} data-native-key={"today-" + row[1]}>
        <span
          className={ui.className("today-" + (row[1] + 1), isOverdue ? "v4dot r" : "v4dot a")}
          data-native-key={"today-" + (row[1] + 1)}
        ></span>
        <div className={ui.className("today-" + (row[1] + 2), "v4tt")} data-native-key={"today-" + (row[1] + 2)}>
          <a
            href={"#"}
            data-tdlead={row[2]}
            data-native-key={"today-" + (row[1] + 3)}
            onClick={(event) => ui.activate("today-" + (row[1] + 3), event)}
          >
            {ui.text("today-" + (row[1] + 4), row[3])}
          </a>
          <small data-native-key={"today-" + (row[1] + 5)}>
            {match ? (
              <>
                {match[1]}
                <span style={{ color: "var(--red)" }}>{match[2]}</span>
                {match[3]}
              </>
            ) : detail}
          </small>
        </div>
        <button
          className={ui.className("today-" + (row[1] + 7), "btn sm")}
          data-tdlead={row[5]}
          type={"button"}
          data-native-key={"today-" + (row[1] + 7)}
          onClick={(event) => ui.activate("today-" + (row[1] + 7), event)}
        >
          {ui.text("today-" + (row[1] + 8), "Log follow-up")}
        </button>
      </div>
    )
  },
  (ui, row) => {
    const detail = String(ui.text("today-" + (row[1] + 6), row[4]) || "")
    const match = detail.match(/^(.*?)(follow-up overdue since [^·]+)(.*)$/i)
    const isOverdue = Boolean(match)
    return (
      <div key={row[1]} className={ui.className("today-" + row[1], "v4task")} data-native-key={"today-" + row[1]}>
        <span
          className={ui.className("today-" + (row[1] + 1), isOverdue ? "v4dot r" : "v4dot a")}
          data-native-key={"today-" + (row[1] + 1)}
        ></span>
        <div className={ui.className("today-" + (row[1] + 2), "v4tt")} data-native-key={"today-" + (row[1] + 2)}>
          <a
            href={"#"}
            data-tdlead={row[2]}
            data-native-key={"today-" + (row[1] + 3)}
            onClick={(event) => ui.activate("today-" + (row[1] + 3), event)}
          >
            {ui.text("today-" + (row[1] + 4), row[3])}
          </a>
          <small data-native-key={"today-" + (row[1] + 5)}>
            {match ? (
              <>
                {match[1]}
                <span style={{ color: "var(--red)" }}>{match[2]}</span>
                {match[3]}
              </>
            ) : detail}
          </small>
        </div>
        <button
          className={ui.className("today-" + (row[1] + 7), "btn sm")}
          data-tdlead={row[5]}
          type={"button"}
          data-native-key={"today-" + (row[1] + 7)}
          onClick={(event) => ui.activate("today-" + (row[1] + 7), event)}
        >
          {ui.text("today-" + (row[1] + 8), "Log follow-up")}
        </button>
      </div>
    )
  },
]

export const renderAItem6 = [
  (ui, row) => (
    <a
      key={row[1]}
      href={"#"}
      className={ui.className("today-" + row[1], "v4pp")}
      data-tdp={row[2]}
      title={row[3]}
      data-native-key={"today-" + row[1]}
      onClick={(event) => ui.activate("today-" + row[1], event)}
    >
      <span
        className={ui.className("today-" + (row[1] + 1), "avt")}
        title={row[4]}
        style={{ background: row[5], width: "26px", height: "26px", fontSize: "10px" }}
        data-native-key={"today-" + (row[1] + 1)}
      >
        {ui.text("today-" + (row[1] + 2), row[6])}
      </span>
      <span data-native-key={"today-" + (row[1] + 3)}>
        {ui.text("today-" + (row[1] + 4), row[7])}
        <small data-native-key={"today-" + (row[1] + 5)}>{ui.text("today-" + (row[1] + 6), row[8])}</small>
      </span>
    </a>
  ),
]
