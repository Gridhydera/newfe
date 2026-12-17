// Row renderers for this screen. Each entry in data.json is [variant, keyBase, ...values]:
// `variant` picks the layout below, `keyBase` is the ui key of the row's first element and
// the remaining values fill the cells. Keys are kept identical to the original design.
// These are plain render functions (not components) on purpose: ui.rows() reads the rows' children.

export const renderRectItem1 = [
  (ui, row) => (
    <rect key={row[1]} x={row[2]} y={row[3]} width={"7"} height={"7"} data-native-key={"inventory-mv-" + row[1]}></rect>
  ),
]

export const renderPathItem2 = [
  (ui, row) => <path key={row[1]} d={"M3 3v18h18"} data-native-key={"inventory-mv-" + row[1]}></path>,
  (ui, row) => (
    <rect
      key={row[1]}
      x={row[2]}
      y={row[3]}
      width={"3"}
      height={row[4]}
      data-native-key={"inventory-mv-" + row[1]}
    ></rect>
  ),
]

export const renderOption3 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"inventory-mv-" + row[1]}>
      {ui.text("inventory-mv-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderDivItem4 = [
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("inventory-mv-" + row[1], "kpi v101kpi")}
      data-v101kp={row[2]}
      role={"button"}
      tabIndex={"0"}
      data-native-key={"inventory-mv-" + row[1]}
      onClick={(event) => ui.activate("inventory-mv-" + row[1], event)}
    >
      <div
        className={ui.className("inventory-mv-" + (row[1] + 1), "v")}
        data-native-key={"inventory-mv-" + (row[1] + 1)}
      >
        {ui.text("inventory-mv-" + (row[1] + 2), row[3])}
      </div>
      <div
        className={ui.className("inventory-mv-" + (row[1] + 3), "l")}
        data-native-key={"inventory-mv-" + (row[1] + 3)}
      >
        {ui.text("inventory-mv-" + (row[1] + 4), row[4])}
      </div>
      <div
        className={ui.className("inventory-mv-" + (row[1] + 5), "s")}
        data-native-key={"inventory-mv-" + (row[1] + 5)}
      >
        {ui.text("inventory-mv-" + (row[1] + 6), row[5])}
      </div>
    </div>
  ),
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("inventory-mv-" + row[1], "kpi v101kpi")}
      data-v101kp={"dlv"}
      role={"button"}
      tabIndex={"0"}
      data-native-key={"inventory-mv-" + row[1]}
      onClick={(event) => ui.activate("inventory-mv-" + row[1], event)}
    >
      <div
        className={ui.className("inventory-mv-" + (row[1] + 1), "v")}
        data-native-key={"inventory-mv-" + (row[1] + 1)}
      >
        {ui.text("inventory-mv-" + (row[1] + 2), "0")}
      </div>
      <div
        className={ui.className("inventory-mv-" + (row[1] + 3), "l")}
        data-native-key={"inventory-mv-" + (row[1] + 3)}
      >
        {ui.text("inventory-mv-" + (row[1] + 4), "Delivered this month")}
      </div>
    </div>
  ),
]

export const renderButtonItem5 = [
  (ui, row) => (
    <button
      key={row[1]}
      type={"button"}
      role={"tab"}
      data-v101tab={row[2]}
      className={ui.className("inventory-mv-" + row[1], row[3])}
      data-native-key={"inventory-mv-" + row[1]}
      onClick={(event) => ui.activate("inventory-mv-" + row[1], event)}
    >
      {ui.text("inventory-mv-" + (row[1] + 1), row[4])}
    </button>
  ),
]

export const renderButtonItem6 = [
  (ui, row) => (
    <button
      key={row[1]}
      type={"button"}
      className={ui.className("inventory-mv-" + row[1], "btn sm")}
      data-v101new={row[2]}
      data-native-key={"inventory-mv-" + row[1]}
      onClick={(event) => ui.activate("inventory-mv-" + row[1], event)}
    >
      {ui.text("inventory-mv-" + (row[1] + 1), row[3])}
    </button>
  ),
]

export const renderOption7 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"inventory-mv-" + row[1]}>
      {ui.text("inventory-mv-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderHeaderCell8 = [
  (ui, row) => (
    <th
      key={row[1]}
      className={ui.className("inventory-mv-" + row[1], row[2])}
      tabIndex={"0"}
      title={row[3]}
      aria-sort={"none"}
      data-native-key={"inventory-mv-" + row[1]}
      onClick={(event) => ui.activate("inventory-mv-" + row[1], event)}
    >
      {ui.text("inventory-mv-" + (row[1] + 1), row[4])}
    </th>
  ),
]
