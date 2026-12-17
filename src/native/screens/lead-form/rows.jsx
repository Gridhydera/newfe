// Row renderers for this screen. Each entry in data.json is [variant, keyBase, ...values]:
// `variant` picks the layout below, `keyBase` is the ui key of the row's first element and
// the remaining values fill the cells. Keys are kept identical to the original design.
// These are plain render functions (not components) on purpose: ui.rows() reads the rows' children.

export const renderRectItem1 = [
  (ui, row) => (
    <rect key={row[1]} x={row[2]} y={row[3]} width={"7"} height={"7"} data-native-key={"lead-form-" + row[1]}></rect>
  ),
]

export const renderPathItem2 = [
  (ui, row) => <path key={row[1]} d={"M3 3v18h18"} data-native-key={"lead-form-" + row[1]}></path>,
  (ui, row) => (
    <rect key={row[1]} x={row[2]} y={row[3]} width={"3"} height={row[4]} data-native-key={"lead-form-" + row[1]}></rect>
  ),
]

export const renderOption3 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"lead-form-" + row[1]}>
      {ui.text("lead-form-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderDivItem4 = [
  (ui, row) => (
    <div key={row[1]} className={ui.className("lead-form-" + row[1], "field")} data-native-key={"lead-form-" + row[1]}>
      <label data-native-key={"lead-form-" + (row[1] + 1)}>{ui.text("lead-form-" + (row[1] + 2), row[2])}</label>
      <input
        className={ui.className("lead-form-" + (row[1] + 3), "input mono")}
        id={row[3]}
        placeholder={row[4]}
        data-native-key={"lead-form-" + (row[1] + 3)}
        value={ui.value("lead-form-" + (row[1] + 3), "")}
        onChange={(event) => ui.change("lead-form-" + (row[1] + 3), event.target.value, event)}
      />
    </div>
  ),
  (ui, row) => (
    <div key={row[1]} className={ui.className("lead-form-" + row[1], "field")} data-native-key={"lead-form-" + row[1]}>
      <label data-native-key={"lead-form-" + (row[1] + 1)}>{ui.text("lead-form-" + (row[1] + 2), " ")}</label>
      <span className={ui.className("lead-form-" + (row[1] + 3), "hint")} data-native-key={"lead-form-" + (row[1] + 3)}>
        {ui.text("lead-form-" + (row[1] + 4), "Leave a tariff blank if it does not apply.")}
      </span>
    </div>
  ),
]

export const renderSpanItem5 = [
  (ui, row) => (
    <span key={row[1]} data-native-key={"lead-form-" + row[1]}>
      {ui.text("lead-form-" + (row[1] + 1), row[2])}
    </span>
  ),
  (ui, row) => (
    <span key={row[1]} className={ui.className("lead-form-" + row[1], "bar")} data-native-key={"lead-form-" + row[1]}>
      <i style={{ width: row[2] }} data-native-key={"lead-form-" + (row[1] + 1)}></i>
    </span>
  ),
  (ui, row) => (
    <span key={row[1]} className={ui.className("lead-form-" + row[1], "num")} data-native-key={"lead-form-" + row[1]}>
      {ui.text("lead-form-" + (row[1] + 1), row[2])}
    </span>
  ),
]
