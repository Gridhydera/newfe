// Row renderers for this screen. Each entry in data.json is [variant, keyBase, ...values]:
// `variant` picks the layout below, `keyBase` is the ui key of the row's first element and
// the remaining values fill the cells. Keys are kept identical to the original design.
// These are plain render functions (not components) on purpose: ui.rows() reads the rows' children.

export const renderButtonItem1 = [
  (ui, row) => (
    <button
      key={row[1]}
      className={ui.className("announcements-new-" + row[1], row[2])}
      data-mode={row[3]}
      type={"button"}
      data-native-key={"announcements-new-" + row[1]}
      onClick={(event) => ui.activate("announcements-new-" + row[1], event)}
    >
      {ui.text("announcements-new-" + (row[1] + 1), row[4])}
    </button>
  ),
]

export const renderRectItem2 = [
  (ui, row) => (
    <rect
      key={row[1]}
      x={row[2]}
      y={row[3]}
      width={"7"}
      height={"7"}
      data-native-key={"announcements-new-" + row[1]}
    ></rect>
  ),
]

export const renderPathItem3 = [
  (ui, row) => <path key={row[1]} d={"M3 3v18h18"} data-native-key={"announcements-new-" + row[1]}></path>,
  (ui, row) => (
    <rect
      key={row[1]}
      x={row[2]}
      y={row[3]}
      width={"3"}
      height={row[4]}
      data-native-key={"announcements-new-" + row[1]}
    ></rect>
  ),
]

export const renderButtonItem4 = [
  (ui, row) => (
    <button
      key={row[1]}
      className={ui.className("announcements-new-" + row[1], row[2])}
      data-mode={row[3]}
      type={"button"}
      data-native-key={"announcements-new-" + row[1]}
      onClick={(event) => ui.activate("announcements-new-" + row[1], event)}
    >
      {ui.text("announcements-new-" + (row[1] + 1), row[4])}
    </button>
  ),
]
