// Row renderers for this screen. Each entry in data.json is [variant, keyBase, ...values]:
// `variant` picks the layout below, `keyBase` is the ui key of the row's first element and
// the remaining values fill the cells. Keys are kept identical to the original design.
// These are plain render functions (not components) on purpose: ui.rows() reads the rows' children.

export const renderDivItem1 = [
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("announcements-" + row[1], "kpi")}
      data-native-key={"announcements-" + row[1]}
    >
      <div
        className={ui.className("announcements-" + (row[1] + 1), "l")}
        data-native-key={"announcements-" + (row[1] + 1)}
      >
        {ui.text("announcements-" + (row[1] + 2), row[2])}
      </div>
      <div
        className={ui.className("announcements-" + (row[1] + 3), "v")}
        data-native-key={"announcements-" + (row[1] + 3)}
      >
        {ui.text("announcements-" + (row[1] + 4), row[3])}
      </div>
      <div
        className={ui.className("announcements-" + (row[1] + 5), "s")}
        data-native-key={"announcements-" + (row[1] + 5)}
      >
        {ui.text("announcements-" + (row[1] + 6), row[4])}
      </div>
    </div>
  ),
]

export const renderButtonItem2 = [
  (ui, row) => (
    <button
      key={row[1]}
      className={ui.className("announcements-" + row[1], row[2])}
      data-af={row[3]}
      type={"button"}
      data-native-key={"announcements-" + row[1]}
      onClick={(event) => ui.activate("announcements-" + row[1], event)}
    >
      {ui.text("announcements-" + (row[1] + 1), row[4])}
    </button>
  ),
]

export const renderDivItem3 = [
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("announcements-" + row[1], "sbar")}
      data-native-key={"announcements-" + row[1]}
    >
      <div
        className={ui.className("announcements-" + (row[1] + 1), "l")}
        data-native-key={"announcements-" + (row[1] + 1)}
      >
        <span data-native-key={"announcements-" + (row[1] + 2)}>
          {ui.text("announcements-" + (row[1] + 3), row[2])}
        </span>
        <b data-native-key={"announcements-" + (row[1] + 4)}>{ui.text("announcements-" + (row[1] + 5), row[3])}</b>
      </div>
      <div
        className={ui.className("announcements-" + (row[1] + 6), "t")}
        data-native-key={"announcements-" + (row[1] + 6)}
      >
        <i style={{ width: row[4] }} data-native-key={"announcements-" + (row[1] + 7)}></i>
      </div>
    </div>
  ),
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("announcements-" + row[1], "sbar")}
      data-native-key={"announcements-" + row[1]}
    >
      <div
        className={ui.className("announcements-" + (row[1] + 1), "l")}
        data-native-key={"announcements-" + (row[1] + 1)}
      >
        <span data-native-key={"announcements-" + (row[1] + 2)}>
          {ui.text("announcements-" + (row[1] + 3), "Acknowledged")}
        </span>
        <b data-native-key={"announcements-" + (row[1] + 4)}>{ui.text("announcements-" + (row[1] + 5), "9 / 12")}</b>
      </div>
      <div
        className={ui.className("announcements-" + (row[1] + 6), "t")}
        data-native-key={"announcements-" + (row[1] + 6)}
      >
        <i style={{ width: "75%", background: "var(--gold)" }} data-native-key={"announcements-" + (row[1] + 7)}></i>
      </div>
    </div>
  ),
]

export const renderRectItem4 = [
  (ui, row) => (
    <rect
      key={row[1]}
      x={row[2]}
      y={row[3]}
      width={"7"}
      height={"7"}
      data-native-key={"announcements-" + row[1]}
    ></rect>
  ),
]

export const renderPathItem5 = [
  (ui, row) => <path key={row[1]} d={"M3 3v18h18"} data-native-key={"announcements-" + row[1]}></path>,
  (ui, row) => (
    <rect
      key={row[1]}
      x={row[2]}
      y={row[3]}
      width={"3"}
      height={row[4]}
      data-native-key={"announcements-" + row[1]}
    ></rect>
  ),
]

export const renderDivItem6 = [
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("announcements-" + row[1], "kpi")}
      data-native-key={"announcements-" + row[1]}
    >
      <div
        className={ui.className("announcements-" + (row[1] + 1), "l")}
        data-native-key={"announcements-" + (row[1] + 1)}
      >
        {ui.text("announcements-" + (row[1] + 2), row[2])}
      </div>
      <div
        className={ui.className("announcements-" + (row[1] + 3), "v")}
        data-native-key={"announcements-" + (row[1] + 3)}
      >
        {ui.text("announcements-" + (row[1] + 4), row[3])}
      </div>
      <div
        className={ui.className("announcements-" + (row[1] + 5), "s")}
        data-native-key={"announcements-" + (row[1] + 5)}
      >
        {ui.text("announcements-" + (row[1] + 6), row[4])}
      </div>
    </div>
  ),
]

export const renderButtonItem7 = [
  (ui, row) => (
    <button
      key={row[1]}
      className={ui.className("announcements-" + row[1], row[2])}
      data-af={row[3]}
      type={"button"}
      data-native-key={"announcements-" + row[1]}
      onClick={(event) => ui.activate("announcements-" + row[1], event)}
    >
      {ui.text("announcements-" + (row[1] + 1), row[4])}
    </button>
  ),
]

export const renderDivItem8 = [
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("announcements-" + row[1], "sbar")}
      data-native-key={"announcements-" + row[1]}
    >
      <div
        className={ui.className("announcements-" + (row[1] + 1), "l")}
        data-native-key={"announcements-" + (row[1] + 1)}
      >
        <span data-native-key={"announcements-" + (row[1] + 2)}>
          {ui.text("announcements-" + (row[1] + 3), row[2])}
        </span>
        <b data-native-key={"announcements-" + (row[1] + 4)}>{ui.text("announcements-" + (row[1] + 5), row[3])}</b>
      </div>
      <div
        className={ui.className("announcements-" + (row[1] + 6), "t")}
        data-native-key={"announcements-" + (row[1] + 6)}
      >
        <i style={{ width: row[4] }} data-native-key={"announcements-" + (row[1] + 7)}></i>
      </div>
    </div>
  ),
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("announcements-" + row[1], "sbar")}
      data-native-key={"announcements-" + row[1]}
    >
      <div
        className={ui.className("announcements-" + (row[1] + 1), "l")}
        data-native-key={"announcements-" + (row[1] + 1)}
      >
        <span data-native-key={"announcements-" + (row[1] + 2)}>
          {ui.text("announcements-" + (row[1] + 3), "Acknowledged")}
        </span>
        <b data-native-key={"announcements-" + (row[1] + 4)}>{ui.text("announcements-" + (row[1] + 5), "9 / 12")}</b>
      </div>
      <div
        className={ui.className("announcements-" + (row[1] + 6), "t")}
        data-native-key={"announcements-" + (row[1] + 6)}
      >
        <i style={{ width: "75%", background: "var(--gold)" }} data-native-key={"announcements-" + (row[1] + 7)}></i>
      </div>
    </div>
  ),
]
