// Row renderers for this screen. Each entry in data.json is [variant, keyBase, ...values]:
// `variant` picks the layout below, `keyBase` is the ui key of the row's first element and
// the remaining values fill the cells. Keys are kept identical to the original design.
// These are plain render functions (not components) on purpose: ui.rows() reads the rows' children.

export const renderRectItem1 = [
  (ui, row) => (
    <rect key={row[1]} x={row[2]} y={row[3]} width={"7"} height={"7"} data-native-key={"inventory-" + row[1]}></rect>
  ),
]

export const renderPathItem2 = [
  (ui, row) => <path key={row[1]} d={"M3 3v18h18"} data-native-key={"inventory-" + row[1]}></path>,
  (ui, row) => (
    <rect key={row[1]} x={row[2]} y={row[3]} width={"3"} height={row[4]} data-native-key={"inventory-" + row[1]}></rect>
  ),
]

export const renderOption3 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"inventory-" + row[1]}>
      {ui.text("inventory-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderDivItem4 = [
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("inventory-" + row[1], "kpi v101kpi")}
      data-v101kp={row[2]}
      role={"button"}
      tabIndex={"0"}
      data-native-key={"inventory-" + row[1]}
      onClick={(event) => ui.activate("inventory-" + row[1], event)}
    >
      <div className={ui.className("inventory-" + (row[1] + 1), "v")} data-native-key={"inventory-" + (row[1] + 1)}>
        {ui.text("inventory-" + (row[1] + 2), row[3])}
      </div>
      <div className={ui.className("inventory-" + (row[1] + 3), "l")} data-native-key={"inventory-" + (row[1] + 3)}>
        {ui.text("inventory-" + (row[1] + 4), row[4])}
      </div>
      <div className={ui.className("inventory-" + (row[1] + 5), "s")} data-native-key={"inventory-" + (row[1] + 5)}>
        {ui.text("inventory-" + (row[1] + 6), row[5])}
      </div>
    </div>
  ),
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("inventory-" + row[1], "kpi v101kpi")}
      data-v101kp={"dlv"}
      role={"button"}
      tabIndex={"0"}
      data-native-key={"inventory-" + row[1]}
      onClick={(event) => ui.activate("inventory-" + row[1], event)}
    >
      <div className={ui.className("inventory-" + (row[1] + 1), "v")} data-native-key={"inventory-" + (row[1] + 1)}>
        {ui.text("inventory-" + (row[1] + 2), "0")}
      </div>
      <div className={ui.className("inventory-" + (row[1] + 3), "l")} data-native-key={"inventory-" + (row[1] + 3)}>
        {ui.text("inventory-" + (row[1] + 4), "Delivered this month")}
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
      className={ui.className("inventory-" + row[1], row[3])}
      data-native-key={"inventory-" + row[1]}
      onClick={(event) => ui.activate("inventory-" + row[1], event)}
    >
      {ui.text("inventory-" + (row[1] + 1), row[4])}
    </button>
  ),
]

export const renderButtonItem6 = [
  (ui, row) => (
    <button
      key={row[1]}
      type={"button"}
      className={ui.className("inventory-" + row[1], "btn sm")}
      data-v101new={row[2]}
      data-native-key={"inventory-" + row[1]}
      onClick={(event) => ui.activate("inventory-" + row[1], event)}
    >
      {ui.text("inventory-" + (row[1] + 1), row[3])}
    </button>
  ),
]

export const renderOption7 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"inventory-" + row[1]}>
      {ui.text("inventory-" + (row[1] + 1), row[2])}
    </option>
  ),
  (ui, row) => (
    <option key={row[1]} data-native-key={"inventory-" + row[1]}>
      {ui.text("inventory-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderHeaderCell8 = [
  (ui, row) => (
    <th
      key={row[1]}
      className={ui.className("inventory-" + row[1], row[2])}
      tabIndex={"0"}
      title={row[3]}
      aria-sort={"none"}
      data-native-key={"inventory-" + row[1]}
      onClick={(event) => ui.activate("inventory-" + row[1], event)}
    >
      {ui.text("inventory-" + (row[1] + 1), row[4])}
    </th>
  ),
]

export const renderCell9 = [
  (ui, row) => (
    <td key={row[1]} className={ui.className("inventory-" + row[1], "r mono")} data-native-key={"inventory-" + row[1]}>
      <span
        className={ui.className("inventory-" + (row[1] + 1), "muted")}
        data-native-key={"inventory-" + (row[1] + 1)}
      >
        {ui.text("inventory-" + (row[1] + 2), row[2])}
      </span>
    </td>
  ),
  (ui, row) => (
    <td key={row[1]} className={ui.className("inventory-" + row[1], "r mono")} data-native-key={"inventory-" + row[1]}>
      <b data-native-key={"inventory-" + (row[1] + 1)}>{ui.text("inventory-" + (row[1] + 2), "26")}</b>
    </td>
  ),
  (ui, row) => (
    <td key={row[1]} className={ui.className("inventory-" + row[1], "r mono")} data-native-key={"inventory-" + row[1]}>
      {ui.text("inventory-" + (row[1] + 1), row[2])}
    </td>
  ),
]

export const renderCell10 = [
  (ui, row) => (
    <td key={row[1]} data-native-key={"inventory-" + row[1]}>
      {ui.text("inventory-" + (row[1] + 1), "Manifolds & LOT")}
      <span className={ui.className("inventory-" + (row[1] + 2), "sub")} data-native-key={"inventory-" + (row[1] + 2)}>
        {ui.text("inventory-" + (row[1] + 3), "VOT manifolds")}
      </span>
    </td>
  ),
  (ui, row) => (
    <td key={row[1]} className={ui.className("inventory-" + row[1], "r mono")} data-native-key={"inventory-" + row[1]}>
      <span
        className={ui.className("inventory-" + (row[1] + 1), "muted")}
        data-native-key={"inventory-" + (row[1] + 1)}
      >
        {ui.text("inventory-" + (row[1] + 2), row[2])}
      </span>
    </td>
  ),
  (ui, row) => (
    <td key={row[1]} className={ui.className("inventory-" + row[1], "r mono")} data-native-key={"inventory-" + row[1]}>
      {ui.text("inventory-" + (row[1] + 1), row[2])}
    </td>
  ),
  (ui, row) => (
    <td key={row[1]} className={ui.className("inventory-" + row[1], "r mono")} data-native-key={"inventory-" + row[1]}>
      <b data-native-key={"inventory-" + (row[1] + 1)}>{ui.text("inventory-" + (row[1] + 2), "4")}</b>
    </td>
  ),
]

export const renderCell11 = [
  (ui, row) => (
    <td key={row[1]} data-native-key={"inventory-" + row[1]}>
      {ui.text("inventory-" + (row[1] + 1), "Vaporisers")}
      <span className={ui.className("inventory-" + (row[1] + 2), "sub")} data-native-key={"inventory-" + (row[1] + 2)}>
        {ui.text("inventory-" + (row[1] + 3), "Manifold + vaporiser packages")}
      </span>
    </td>
  ),
  (ui, row) => (
    <td key={row[1]} className={ui.className("inventory-" + row[1], "r mono")} data-native-key={"inventory-" + row[1]}>
      <span
        className={ui.className("inventory-" + (row[1] + 1), "muted")}
        data-native-key={"inventory-" + (row[1] + 1)}
      >
        {ui.text("inventory-" + (row[1] + 2), row[2])}
      </span>
    </td>
  ),
  (ui, row) => (
    <td key={row[1]} className={ui.className("inventory-" + row[1], "r mono")} data-native-key={"inventory-" + row[1]}>
      {ui.text("inventory-" + (row[1] + 1), row[2])}
    </td>
  ),
  (ui, row) => (
    <td key={row[1]} className={ui.className("inventory-" + row[1], "r mono")} data-native-key={"inventory-" + row[1]}>
      <b data-native-key={"inventory-" + (row[1] + 1)}>{ui.text("inventory-" + (row[1] + 2), "1")}</b>
    </td>
  ),
]

export const renderCell12 = [
  (ui, row) => (
    <td key={row[1]} data-native-key={"inventory-" + row[1]}>
      {ui.text("inventory-" + (row[1] + 1), "Valves")}
      <span className={ui.className("inventory-" + (row[1] + 2), "sub")} data-native-key={"inventory-" + (row[1] + 2)}>
        {ui.text("inventory-" + (row[1] + 3), "Ball valves – stainless & brass (Omega, threaded)")}
      </span>
    </td>
  ),
  (ui, row) => (
    <td key={row[1]} className={ui.className("inventory-" + row[1], "r mono")} data-native-key={"inventory-" + row[1]}>
      <span
        className={ui.className("inventory-" + (row[1] + 1), "muted")}
        data-native-key={"inventory-" + (row[1] + 1)}
      >
        {ui.text("inventory-" + (row[1] + 2), row[2])}
      </span>
    </td>
  ),
  (ui, row) => (
    <td key={row[1]} className={ui.className("inventory-" + row[1], "r mono")} data-native-key={"inventory-" + row[1]}>
      {ui.text("inventory-" + (row[1] + 1), row[2])}
    </td>
  ),
  (ui, row) => (
    <td key={row[1]} className={ui.className("inventory-" + row[1], "r mono")} data-native-key={"inventory-" + row[1]}>
      <b data-native-key={"inventory-" + (row[1] + 1)}>{ui.text("inventory-" + (row[1] + 2), "12")}</b>
    </td>
  ),
]

export const renderCell13 = [
  (ui, row) => (
    <td key={row[1]} data-native-key={"inventory-" + row[1]}>
      {ui.text("inventory-" + (row[1] + 1), "Filters & strainers")}
      <span className={ui.className("inventory-" + (row[1] + 2), "sub")} data-native-key={"inventory-" + (row[1] + 2)}>
        {ui.text("inventory-" + (row[1] + 3), "Liquid-line filter skids (valve + strainer + sight glass)")}
      </span>
    </td>
  ),
  (ui, row) => (
    <td key={row[1]} className={ui.className("inventory-" + row[1], "r mono")} data-native-key={"inventory-" + row[1]}>
      {ui.text("inventory-" + (row[1] + 1), row[2])}
    </td>
  ),
  (ui, row) => (
    <td key={row[1]} className={ui.className("inventory-" + row[1], "r mono")} data-native-key={"inventory-" + row[1]}>
      <span
        className={ui.className("inventory-" + (row[1] + 1), "muted")}
        data-native-key={"inventory-" + (row[1] + 1)}
      >
        {ui.text("inventory-" + (row[1] + 2), row[2])}
      </span>
    </td>
  ),
  (ui, row) => (
    <td key={row[1]} className={ui.className("inventory-" + row[1], "r mono")} data-native-key={"inventory-" + row[1]}>
      <b data-native-key={"inventory-" + (row[1] + 1)}>{ui.text("inventory-" + (row[1] + 2), "2")}</b>
    </td>
  ),
]

export const renderCell14 = [
  (ui, row) => (
    <td key={row[1]} data-native-key={"inventory-" + row[1]}>
      {ui.text("inventory-" + (row[1] + 1), "Filters & strainers")}
      <span className={ui.className("inventory-" + (row[1] + 2), "sub")} data-native-key={"inventory-" + (row[1] + 2)}>
        {ui.text("inventory-" + (row[1] + 3), "Gas filters & filter elements")}
      </span>
    </td>
  ),
  (ui, row) => (
    <td key={row[1]} className={ui.className("inventory-" + row[1], "r mono")} data-native-key={"inventory-" + row[1]}>
      <span
        className={ui.className("inventory-" + (row[1] + 1), "muted")}
        data-native-key={"inventory-" + (row[1] + 1)}
      >
        {ui.text("inventory-" + (row[1] + 2), "0")}
      </span>
    </td>
  ),
  (ui, row) => (
    <td key={row[1]} className={ui.className("inventory-" + row[1], "r mono")} data-native-key={"inventory-" + row[1]}>
      {ui.text("inventory-" + (row[1] + 1), row[2])}
    </td>
  ),
  (ui, row) => (
    <td key={row[1]} className={ui.className("inventory-" + row[1], "r mono")} data-native-key={"inventory-" + row[1]}>
      <b data-native-key={"inventory-" + (row[1] + 1)}>{ui.text("inventory-" + (row[1] + 2), "24")}</b>
    </td>
  ),
]

export const renderCell15 = [
  (ui, row) => (
    <td key={row[1]} data-native-key={"inventory-" + row[1]}>
      {ui.text("inventory-" + (row[1] + 1), "Gas trains & controls")}
      <span className={ui.className("inventory-" + (row[1] + 2), "sub")} data-native-key={"inventory-" + (row[1] + 2)}>
        {ui.text("inventory-" + (row[1] + 3), "Gas trains & multiblocks")}
      </span>
    </td>
  ),
  (ui, row) => (
    <td key={row[1]} className={ui.className("inventory-" + row[1], "r mono")} data-native-key={"inventory-" + row[1]}>
      {ui.text("inventory-" + (row[1] + 1), row[2])}
    </td>
  ),
  (ui, row) => (
    <td key={row[1]} className={ui.className("inventory-" + row[1], "r mono")} data-native-key={"inventory-" + row[1]}>
      <span
        className={ui.className("inventory-" + (row[1] + 1), "muted")}
        data-native-key={"inventory-" + (row[1] + 1)}
      >
        {ui.text("inventory-" + (row[1] + 2), row[2])}
      </span>
    </td>
  ),
  (ui, row) => (
    <td key={row[1]} className={ui.className("inventory-" + row[1], "r mono")} data-native-key={"inventory-" + row[1]}>
      <b data-native-key={"inventory-" + (row[1] + 1)}>{ui.text("inventory-" + (row[1] + 2), "2")}</b>
    </td>
  ),
]

export const renderCell16 = [
  (ui, row) => (
    <td key={row[1]} data-native-key={"inventory-" + row[1]}>
      {ui.text("inventory-" + (row[1] + 1), "Gauges & instruments")}
      <span className={ui.className("inventory-" + (row[1] + 2), "sub")} data-native-key={"inventory-" + (row[1] + 2)}>
        {ui.text("inventory-" + (row[1] + 3), "Pressure gauges")}
      </span>
    </td>
  ),
  (ui, row) => (
    <td key={row[1]} className={ui.className("inventory-" + row[1], "r mono")} data-native-key={"inventory-" + row[1]}>
      {ui.text("inventory-" + (row[1] + 1), row[2])}
    </td>
  ),
  (ui, row) => (
    <td key={row[1]} className={ui.className("inventory-" + row[1], "r mono")} data-native-key={"inventory-" + row[1]}>
      <span
        className={ui.className("inventory-" + (row[1] + 1), "muted")}
        data-native-key={"inventory-" + (row[1] + 1)}
      >
        {ui.text("inventory-" + (row[1] + 2), "—")}
      </span>
    </td>
  ),
  (ui, row) => (
    <td key={row[1]} className={ui.className("inventory-" + row[1], "r mono")} data-native-key={"inventory-" + row[1]}>
      <b data-native-key={"inventory-" + (row[1] + 1)}>{ui.text("inventory-" + (row[1] + 2), "12")}</b>
    </td>
  ),
]

export const renderCell17 = [
  (ui, row) => (
    <td key={row[1]} data-native-key={"inventory-" + row[1]}>
      <b className={ui.className("inventory-" + (row[1] + 1), "co")} data-native-key={"inventory-" + (row[1] + 1)}>
        {ui.text("inventory-" + (row[1] + 2), "Pop Action Type Safety Relief Valve 16 Bar with Isolation Valve")}
      </b>
      <span
        className={ui.className("inventory-" + (row[1] + 3), "sub mono")}
        data-native-key={"inventory-" + (row[1] + 3)}
      >
        {ui.text("inventory-" + (row[1] + 4), "LOTMF-PSRV1516-2210 · HSN 848140 · No.")}
      </span>
    </td>
  ),
  (ui, row) => (
    <td key={row[1]} data-native-key={"inventory-" + row[1]}>
      {ui.text("inventory-" + (row[1] + 1), "Detection & safety")}
      <span className={ui.className("inventory-" + (row[1] + 2), "sub")} data-native-key={"inventory-" + (row[1] + 2)}>
        {ui.text("inventory-" + (row[1] + 3), "Safety relief & pop-action valves")}
      </span>
    </td>
  ),
  (ui, row) => (
    <td key={row[1]} className={ui.className("inventory-" + row[1], "r mono")} data-native-key={"inventory-" + row[1]}>
      {ui.text("inventory-" + (row[1] + 1), row[2])}
    </td>
  ),
  (ui, row) => (
    <td key={row[1]} className={ui.className("inventory-" + row[1], "r mono")} data-native-key={"inventory-" + row[1]}>
      <b data-native-key={"inventory-" + (row[1] + 1)}>{ui.text("inventory-" + (row[1] + 2), "8")}</b>
    </td>
  ),
]

export const renderCell18 = [
  (ui, row) => (
    <td key={row[1]} data-native-key={"inventory-" + row[1]}>
      {ui.text("inventory-" + (row[1] + 1), "Gauges & instruments")}
      <span className={ui.className("inventory-" + (row[1] + 2), "sub")} data-native-key={"inventory-" + (row[1] + 2)}>
        {ui.text("inventory-" + (row[1] + 3), "Pressure gauges")}
      </span>
    </td>
  ),
  (ui, row) => (
    <td key={row[1]} className={ui.className("inventory-" + row[1], "r mono")} data-native-key={"inventory-" + row[1]}>
      {ui.text("inventory-" + (row[1] + 1), row[2])}
    </td>
  ),
  (ui, row) => (
    <td key={row[1]} className={ui.className("inventory-" + row[1], "r mono")} data-native-key={"inventory-" + row[1]}>
      <span
        className={ui.className("inventory-" + (row[1] + 1), "muted")}
        data-native-key={"inventory-" + (row[1] + 1)}
      >
        {ui.text("inventory-" + (row[1] + 2), "—")}
      </span>
    </td>
  ),
  (ui, row) => (
    <td key={row[1]} className={ui.className("inventory-" + row[1], "r mono")} data-native-key={"inventory-" + row[1]}>
      <b data-native-key={"inventory-" + (row[1] + 1)}>{ui.text("inventory-" + (row[1] + 2), "12")}</b>
    </td>
  ),
]

export const renderCell19 = [
  (ui, row) => (
    <td key={row[1]} className={ui.className("inventory-" + row[1], "r mono")} data-native-key={"inventory-" + row[1]}>
      {ui.text("inventory-" + (row[1] + 1), row[2])}
    </td>
  ),
  (ui, row) => (
    <td key={row[1]} className={ui.className("inventory-" + row[1], "r mono")} data-native-key={"inventory-" + row[1]}>
      <span
        className={ui.className("inventory-" + (row[1] + 1), "muted")}
        data-native-key={"inventory-" + (row[1] + 1)}
      >
        {ui.text("inventory-" + (row[1] + 2), "—")}
      </span>
    </td>
  ),
  (ui, row) => (
    <td key={row[1]} className={ui.className("inventory-" + row[1], "r mono")} data-native-key={"inventory-" + row[1]}>
      <b data-native-key={"inventory-" + (row[1] + 1)}>{ui.text("inventory-" + (row[1] + 2), "2")}</b>
    </td>
  ),
]

export const renderCell20 = [
  (ui, row) => (
    <td key={row[1]} data-native-key={"inventory-" + row[1]}>
      {ui.text("inventory-" + (row[1] + 1), "Regulators")}
      <span className={ui.className("inventory-" + (row[1] + 2), "sub")} data-native-key={"inventory-" + (row[1] + 2)}>
        {ui.text("inventory-" + (row[1] + 3), "Pressure reducing stations (Regu Right)")}
      </span>
    </td>
  ),
  (ui, row) => (
    <td key={row[1]} className={ui.className("inventory-" + row[1], "r mono")} data-native-key={"inventory-" + row[1]}>
      {ui.text("inventory-" + (row[1] + 1), row[2])}
    </td>
  ),
  (ui, row) => (
    <td key={row[1]} className={ui.className("inventory-" + row[1], "r mono")} data-native-key={"inventory-" + row[1]}>
      <span
        className={ui.className("inventory-" + (row[1] + 1), "muted")}
        data-native-key={"inventory-" + (row[1] + 1)}
      >
        {ui.text("inventory-" + (row[1] + 2), row[2])}
      </span>
    </td>
  ),
  (ui, row) => (
    <td key={row[1]} className={ui.className("inventory-" + row[1], "r mono")} data-native-key={"inventory-" + row[1]}>
      <b data-native-key={"inventory-" + (row[1] + 1)}>{ui.text("inventory-" + (row[1] + 2), "7")}</b>
    </td>
  ),
]

export const renderCell21 = [
  (ui, row) => (
    <td key={row[1]} className={ui.className("inventory-" + row[1], "r mono")} data-native-key={"inventory-" + row[1]}>
      {ui.text("inventory-" + (row[1] + 1), row[2])}
    </td>
  ),
  (ui, row) => (
    <td key={row[1]} className={ui.className("inventory-" + row[1], "r mono")} data-native-key={"inventory-" + row[1]}>
      <span
        className={ui.className("inventory-" + (row[1] + 1), "muted")}
        data-native-key={"inventory-" + (row[1] + 1)}
      >
        {ui.text("inventory-" + (row[1] + 2), "—")}
      </span>
    </td>
  ),
  (ui, row) => (
    <td key={row[1]} className={ui.className("inventory-" + row[1], "r mono")} data-native-key={"inventory-" + row[1]}>
      <b data-native-key={"inventory-" + (row[1] + 1)}>{ui.text("inventory-" + (row[1] + 2), "3")}</b>
    </td>
  ),
]

export const renderCell22 = [
  (ui, row) => (
    <td key={row[1]} data-native-key={"inventory-" + row[1]}>
      {ui.text("inventory-" + (row[1] + 1), "Burners")}
      <span className={ui.className("inventory-" + (row[1] + 2), "sub")} data-native-key={"inventory-" + (row[1] + 2)}>
        {ui.text("inventory-" + (row[1] + 3), "Tecflame burners")}
      </span>
    </td>
  ),
  (ui, row) => (
    <td key={row[1]} className={ui.className("inventory-" + row[1], "r mono")} data-native-key={"inventory-" + row[1]}>
      {ui.text("inventory-" + (row[1] + 1), row[2])}
    </td>
  ),
  (ui, row) => (
    <td key={row[1]} className={ui.className("inventory-" + row[1], "r mono")} data-native-key={"inventory-" + row[1]}>
      <span
        className={ui.className("inventory-" + (row[1] + 1), "muted")}
        data-native-key={"inventory-" + (row[1] + 1)}
      >
        {ui.text("inventory-" + (row[1] + 2), row[2])}
      </span>
    </td>
  ),
  (ui, row) => (
    <td key={row[1]} className={ui.className("inventory-" + row[1], "r mono")} data-native-key={"inventory-" + row[1]}>
      <b data-native-key={"inventory-" + (row[1] + 1)}>{ui.text("inventory-" + (row[1] + 2), "1")}</b>
    </td>
  ),
]

export const renderCell23 = [
  (ui, row) => (
    <td key={row[1]} data-native-key={"inventory-" + row[1]}>
      {ui.text("inventory-" + (row[1] + 1), "Vaporisers")}
      <span className={ui.className("inventory-" + (row[1] + 2), "sub")} data-native-key={"inventory-" + (row[1] + 2)}>
        {ui.text("inventory-" + (row[1] + 3), "Heaterless / indirect-heated")}
      </span>
    </td>
  ),
  (ui, row) => (
    <td key={row[1]} className={ui.className("inventory-" + row[1], "r mono")} data-native-key={"inventory-" + row[1]}>
      {ui.text("inventory-" + (row[1] + 1), row[2])}
    </td>
  ),
  (ui, row) => (
    <td key={row[1]} className={ui.className("inventory-" + row[1], "r mono")} data-native-key={"inventory-" + row[1]}>
      <span
        className={ui.className("inventory-" + (row[1] + 1), "muted")}
        data-native-key={"inventory-" + (row[1] + 1)}
      >
        {ui.text("inventory-" + (row[1] + 2), "0")}
      </span>
    </td>
  ),
  (ui, row) => (
    <td key={row[1]} className={ui.className("inventory-" + row[1], "r mono")} data-native-key={"inventory-" + row[1]}>
      <b data-native-key={"inventory-" + (row[1] + 1)}>{ui.text("inventory-" + (row[1] + 2), "1")}</b>
    </td>
  ),
]
