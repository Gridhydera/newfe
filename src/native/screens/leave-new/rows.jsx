// Row renderers for this screen. Each entry in data.json is [variant, keyBase, ...values]:
// `variant` picks the layout below, `keyBase` is the ui key of the row's first element and
// the remaining values fill the cells. Keys are kept identical to the original design.
// These are plain render functions (not components) on purpose: ui.rows() reads the rows' children.

export const renderOption1 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"leave-new-" + row[1]}>
      {ui.text("leave-new-" + (row[1] + 1), row[2])}
    </option>
  ),
  (ui, row) => (
    <option key={row[1]} data-native-key={"leave-new-" + row[1]}>
      {ui.text("leave-new-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderDtItem2 = [
  (ui, row) => (
    <dt key={row[1]} data-native-key={"leave-new-" + row[1]}>
      {ui.text("leave-new-" + (row[1] + 1), row[2])}
    </dt>
  ),
  (ui, row) => (
    <dd key={row[1]} data-native-key={"leave-new-" + row[1]}>
      <b data-native-key={"leave-new-" + (row[1] + 1)}>{ui.text("leave-new-" + (row[1] + 2), "1")}</b>
      {ui.text("leave-new-" + (row[1] + 3), " (Sundays and holidays are not counted)")}
    </dd>
  ),
  (ui, row) => (
    <dd key={row[1]} data-native-key={"leave-new-" + row[1]}>
      {ui.text("leave-new-" + (row[1] + 1), row[2])}
    </dd>
  ),
  (ui, row) => (
    <dd key={row[1]} data-native-key={"leave-new-" + row[1]}>
      {ui.text("leave-new-" + (row[1] + 1), "An admin")}
    </dd>
  ),
]

export const renderRectItem3 = [
  (ui, row) => (
    <rect key={row[1]} x={row[2]} y={row[3]} width={"7"} height={"7"} data-native-key={"leave-new-" + row[1]}></rect>
  ),
]

export const renderPathItem4 = [
  (ui, row) => <path key={row[1]} d={"M3 3v18h18"} data-native-key={"leave-new-" + row[1]}></path>,
  (ui, row) => (
    <rect key={row[1]} x={row[2]} y={row[3]} width={"3"} height={row[4]} data-native-key={"leave-new-" + row[1]}></rect>
  ),
]

export const renderOption5 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"leave-new-" + row[1]}>
      {ui.text("leave-new-" + (row[1] + 1), row[2])}
    </option>
  ),
  (ui, row) => (
    <option key={row[1]} data-native-key={"leave-new-" + row[1]}>
      {ui.text("leave-new-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderDtItem6 = [
  (ui, row) => (
    <dt key={row[1]} data-native-key={"leave-new-" + row[1]}>
      {ui.text("leave-new-" + (row[1] + 1), row[2])}
    </dt>
  ),
  (ui, row) => (
    <dd key={row[1]} data-native-key={"leave-new-" + row[1]}>
      <b data-native-key={"leave-new-" + (row[1] + 1)}>{ui.text("leave-new-" + (row[1] + 2), "1")}</b>
      {ui.text("leave-new-" + (row[1] + 3), " (Sundays and holidays are not counted)")}
    </dd>
  ),
  (ui, row) => (
    <dd key={row[1]} data-native-key={"leave-new-" + row[1]}>
      {ui.text("leave-new-" + (row[1] + 1), row[2])}
    </dd>
  ),
  (ui, row) => (
    <dd key={row[1]} data-native-key={"leave-new-" + row[1]}>
      {ui.text("leave-new-" + (row[1] + 1), "An admin")}
    </dd>
  ),
]
