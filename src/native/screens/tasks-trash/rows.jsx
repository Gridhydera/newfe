// Row renderers for this screen. Each entry in data.json is [variant, keyBase, ...values]:
// `variant` picks the layout below, `keyBase` is the ui key of the row's first element and
// the remaining values fill the cells. Keys are kept identical to the original design.
// These are plain render functions (not components) on purpose: ui.rows() reads the rows' children.

export const renderRectItem1 = [
  (ui, row) => (
    <rect key={row[1]} x={row[2]} y={row[3]} width={"7"} height={"7"} data-native-key={"tasks-trash-" + row[1]}></rect>
  ),
]

export const renderPathItem2 = [
  (ui, row) => <path key={row[1]} d={"M3 3v18h18"} data-native-key={"tasks-trash-" + row[1]}></path>,
  (ui, row) => (
    <rect
      key={row[1]}
      x={row[2]}
      y={row[3]}
      width={"3"}
      height={row[4]}
      data-native-key={"tasks-trash-" + row[1]}
    ></rect>
  ),
]

export const renderDivItem3 = [
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("tasks-trash-" + row[1], "kpi")}
      data-native-key={"tasks-trash-" + row[1]}
    >
      <div className={ui.className("tasks-trash-" + (row[1] + 1), "l")} data-native-key={"tasks-trash-" + (row[1] + 1)}>
        {ui.text("tasks-trash-" + (row[1] + 2), row[2])}
      </div>
      <div className={ui.className("tasks-trash-" + (row[1] + 3), "v")} data-native-key={"tasks-trash-" + (row[1] + 3)}>
        {ui.text("tasks-trash-" + (row[1] + 4), row[3])}
      </div>
      <div className={ui.className("tasks-trash-" + (row[1] + 5), "s")} data-native-key={"tasks-trash-" + (row[1] + 5)}>
        {ui.text("tasks-trash-" + (row[1] + 6), row[4])}
      </div>
    </div>
  ),
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("tasks-trash-" + row[1], "kpi")}
      data-native-key={"tasks-trash-" + row[1]}
    >
      <div className={ui.className("tasks-trash-" + (row[1] + 1), "l")} data-native-key={"tasks-trash-" + (row[1] + 1)}>
        {ui.text("tasks-trash-" + (row[1] + 2), "Deleted for good soon")}
      </div>
      <div
        className={ui.className("tasks-trash-" + (row[1] + 3), "v")}
        style={{ color: "var(--red)" }}
        data-native-key={"tasks-trash-" + (row[1] + 3)}
      >
        {ui.text("tasks-trash-" + (row[1] + 4), "0")}
      </div>
      <div className={ui.className("tasks-trash-" + (row[1] + 5), "s")} data-native-key={"tasks-trash-" + (row[1] + 5)}>
        {ui.text("tasks-trash-" + (row[1] + 6), "7 days or less left")}
      </div>
    </div>
  ),
]

export const renderButtonItem4 = [
  (ui, row) => (
    <button
      key={row[1]}
      className={ui.className("tasks-trash-" + row[1], row[2])}
      data-trk={row[3]}
      type={"button"}
      data-native-key={"tasks-trash-" + row[1]}
      onClick={(event) => ui.activate("tasks-trash-" + row[1], event)}
    >
      {ui.text("tasks-trash-" + (row[1] + 1), row[4])}
    </button>
  ),
]

export const renderHeaderCell5 = [
  (ui, row) => (
    <th
      key={row[1]}
      className={ui.className("tasks-trash-" + row[1], "sno")}
      data-native-key={"tasks-trash-" + row[1]}
      onClick={(event) => ui.activate("tasks-trash-" + row[1], event)}
    >
      {ui.text("tasks-trash-" + (row[1] + 1), "S.No")}
    </th>
  ),
  (ui, row) => (
    <th
      key={row[1]}
      data-native-key={"tasks-trash-" + row[1]}
      onClick={(event) => ui.activate("tasks-trash-" + row[1], event)}
    >
      {ui.text("tasks-trash-" + (row[1] + 1), row[2])}
    </th>
  ),
  (ui, row) => (
    <th
      key={row[1]}
      data-native-key={"tasks-trash-" + row[1]}
      onClick={(event) => ui.activate("tasks-trash-" + row[1], event)}
    ></th>
  ),
]
