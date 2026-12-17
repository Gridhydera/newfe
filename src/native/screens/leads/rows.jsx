// Row renderers for this screen. Each entry in data.json is [variant, keyBase, ...values]:
// `variant` picks the layout below, `keyBase` is the ui key of the row's first element and
// the remaining values fill the cells. Keys are kept identical to the original design.
// These are plain render functions (not components) on purpose: ui.rows() reads the rows' children.

export const renderRectItem1 = [
  (ui, row) => (
    <rect key={row[1]} x={row[2]} y={row[3]} width={"7"} height={"7"} data-native-key={"leads-" + row[1]}></rect>
  ),
]

export const renderPathItem2 = [
  (ui, row) => <path key={row[1]} d={"M3 3v18h18"} data-native-key={"leads-" + row[1]}></path>,
  (ui, row) => (
    <rect key={row[1]} x={row[2]} y={row[3]} width={"3"} height={row[4]} data-native-key={"leads-" + row[1]}></rect>
  ),
]

export const renderOption3 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"leads-" + row[1]}>
      {ui.text("leads-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderHeaderCell4 = [
  (ui, row) => (
    <th
      key={row[1]}
      className={ui.className("leads-" + row[1], "sno")}
      data-native-key={"leads-" + row[1]}
      onClick={(event) => ui.activate("leads-" + row[1], event)}
    >
      {ui.text("leads-" + (row[1] + 1), "S.No")}
    </th>
  ),
  (ui, row) => (
    <th
      key={row[1]}
      className={ui.className("leads-" + row[1], row[2])}
      tabIndex={"0"}
      title={row[3]}
      aria-sort={"none"}
      data-native-key={"leads-" + row[1]}
      onClick={(event) => ui.activate("leads-" + row[1], event)}
    >
      {ui.text("leads-" + (row[1] + 1), row[4])}
      <span
        className={ui.className("leads-" + (row[1] + 2), "v12a")}
        aria-hidden={"true"}
        data-native-key={"leads-" + (row[1] + 2)}
      >
        {ui.text("leads-" + (row[1] + 3), "▾")}
      </span>
    </th>
  ),
  (ui, row) => (
    <th
      key={row[1]}
      className={ui.className("leads-" + row[1], row[2])}
      tabIndex={"0"}
      title={row[3]}
      aria-sort={row[4]}
      data-native-key={"leads-" + row[1]}
      onClick={(event) => ui.activate("leads-" + row[1], event)}
    >
      {ui.text("leads-" + (row[1] + 1), row[5])}
      <span
        className={ui.className("leads-" + (row[1] + 2), "v12a")}
        aria-hidden={"true"}
        data-native-key={"leads-" + (row[1] + 2)}
      >
        {ui.text("leads-" + (row[1] + 3), "▾")}
      </span>
      <span className={ui.className("leads-" + (row[1] + 4), "mk")} data-native-key={"leads-" + (row[1] + 4)}>
        {ui.text("leads-" + (row[1] + 5), row[6])}
      </span>
    </th>
  ),
  (ui, row) => (
    <th
      key={row[1]}
      aria-sort={"none"}
      data-native-key={"leads-" + row[1]}
      onClick={(event) => ui.activate("leads-" + row[1], event)}
    ></th>
  ),
]

export const renderOption5 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"leads-" + row[1]}>
      {ui.text("leads-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderOption6 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"leads-" + row[1]}>
      {ui.text("leads-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderOption7 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"leads-" + row[1]}>
      {ui.text("leads-" + (row[1] + 1), "All sales engineers")}
    </option>
  ),
  (ui, row) => (
    <option key={row[1]} data-native-key={"leads-" + row[1]}>
      {ui.text("leads-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderOption8 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"leads-" + row[1]}>
      {ui.text("leads-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderOption9 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"leads-" + row[1]}>
      {ui.text("leads-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderOption10 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"leads-" + row[1]}>
      {ui.text("leads-" + (row[1] + 1), "All sales engineers")}
    </option>
  ),
  (ui, row) => (
    <option key={row[1]} data-native-key={"leads-" + row[1]}>
      {ui.text("leads-" + (row[1] + 1), row[2])}
    </option>
  ),
]
