// Row renderers for this screen. Each entry in data.json is [variant, keyBase, ...values]:
// `variant` picks the layout below, `keyBase` is the ui key of the row's first element and
// the remaining values fill the cells. Keys are kept identical to the original design.
// These are plain render functions (not components) on purpose: ui.rows() reads the rows' children.

export const renderRectItem1 = [
  (ui, row) => (
    <rect key={row[1]} x={row[2]} y={row[3]} width={"7"} height={"7"} data-native-key={"compare-" + row[1]}></rect>
  ),
]

export const renderPathItem2 = [
  (ui, row) => <path key={row[1]} d={"M3 3v18h18"} data-native-key={"compare-" + row[1]}></path>,
  (ui, row) => (
    <rect key={row[1]} x={row[2]} y={row[3]} width={"3"} height={row[4]} data-native-key={"compare-" + row[1]}></rect>
  ),
]

export const renderDtItem3 = [
  (ui, row) => (
    <dt key={row[1]} data-native-key={"compare-" + row[1]}>
      {ui.text("compare-" + (row[1] + 1), row[2])}
    </dt>
  ),
  (ui, row) => (
    <dd key={row[1]} data-native-key={"compare-" + row[1]}>
      {ui.text("compare-" + (row[1] + 1), row[2])}
    </dd>
  ),
  (ui, row) => (
    <dd key={row[1]} className={ui.className("compare-" + row[1], "")} data-native-key={"compare-" + row[1]}>
      {ui.text("compare-" + (row[1] + 1), "—")}
    </dd>
  ),
  (ui, row) => (
    <dd key={row[1]} style={{ fontSize: "11px" }} data-native-key={"compare-" + row[1]}>
      {ui.text("compare-" + (row[1] + 1), "PO-2026-039 · Aug-2026 · ₹3,049.65")}
    </dd>
  ),
  (ui, row) => (
    <dd key={row[1]} data-native-key={"compare-" + row[1]}>
      <a
        href={"#"}
        data-v4doc={"1"}
        title={"Open Q-2026-118.pdf"}
        data-native-key={"compare-" + (row[1] + 1)}
        onClick={(event) => ui.activate("compare-" + (row[1] + 1), event)}
      >
        {ui.text("compare-" + (row[1] + 2), "Q-2026-118.pdf")}
      </a>
    </dd>
  ),
]

export const renderDtItem4 = [
  (ui, row) => (
    <dt key={row[1]} data-native-key={"compare-" + row[1]}>
      {ui.text("compare-" + (row[1] + 1), row[2])}
    </dt>
  ),
  (ui, row) => (
    <dd key={row[1]} data-native-key={"compare-" + row[1]}>
      {ui.text("compare-" + (row[1] + 1), row[2])}
    </dd>
  ),
  (ui, row) => (
    <dd key={row[1]} className={ui.className("compare-" + row[1], "due-over")} data-native-key={"compare-" + row[1]}>
      {ui.text("compare-" + (row[1] + 1), "+₹130.35 (+4.3 %)")}
    </dd>
  ),
  (ui, row) => (
    <dd key={row[1]} style={{ fontSize: "11px" }} data-native-key={"compare-" + row[1]}>
      {ui.text("compare-" + (row[1] + 1), "—")}
    </dd>
  ),
  (ui, row) => (
    <dd key={row[1]} data-native-key={"compare-" + row[1]}>
      <a
        href={"#"}
        data-v4doc={"1"}
        title={"Open WhatsApp quote"}
        data-native-key={"compare-" + (row[1] + 1)}
        onClick={(event) => ui.activate("compare-" + (row[1] + 1), event)}
      >
        {ui.text("compare-" + (row[1] + 2), "WhatsApp quote")}
      </a>
    </dd>
  ),
]

export const renderDtItem5 = [
  (ui, row) => (
    <dt key={row[1]} data-native-key={"compare-" + row[1]}>
      {ui.text("compare-" + (row[1] + 1), row[2])}
    </dt>
  ),
  (ui, row) => (
    <dd key={row[1]} data-native-key={"compare-" + row[1]}>
      {ui.text("compare-" + (row[1] + 1), row[2])}
    </dd>
  ),
  (ui, row) => (
    <dd key={row[1]} className={ui.className("compare-" + row[1], "due-over")} data-native-key={"compare-" + row[1]}>
      {ui.text("compare-" + (row[1] + 1), "+₹350.35 (+11.5 %)")}
    </dd>
  ),
  (ui, row) => (
    <dd key={row[1]} style={{ fontSize: "11px" }} data-native-key={"compare-" + row[1]}>
      {ui.text("compare-" + (row[1] + 1), "PO-2026-044 · Sep-2026 · ₹3,400.00")}
    </dd>
  ),
  (ui, row) => (
    <dd key={row[1]} data-native-key={"compare-" + row[1]}>
      <a
        href={"#"}
        data-v4doc={"1"}
        title={"Open Q-2026-127.pdf"}
        data-native-key={"compare-" + (row[1] + 1)}
        onClick={(event) => ui.activate("compare-" + (row[1] + 1), event)}
      >
        {ui.text("compare-" + (row[1] + 2), "Q-2026-127.pdf")}
      </a>
    </dd>
  ),
]

export const renderDtItem6 = [
  (ui, row) => (
    <dt key={row[1]} data-native-key={"compare-" + row[1]}>
      {ui.text("compare-" + (row[1] + 1), row[2])}
    </dt>
  ),
  (ui, row) => (
    <dd key={row[1]} className={ui.className("compare-" + row[1], "mono")} data-native-key={"compare-" + row[1]}>
      {ui.text("compare-" + (row[1] + 1), row[2])}
    </dd>
  ),
  (ui, row) => (
    <dd key={row[1]} data-native-key={"compare-" + row[1]}>
      {ui.text("compare-" + (row[1] + 1), row[2])}
    </dd>
  ),
  (ui, row) => (
    <dd key={row[1]} data-native-key={"compare-" + row[1]}>
      {ui.text("compare-" + (row[1] + 1), "Gas train · filter DN20")}
    </dd>
  ),
  (ui, row) => (
    <dd
      key={row[1]}
      className={ui.className("compare-" + row[1], "mono")}
      style={{ fontSize: "10.5px" }}
      data-native-key={"compare-" + row[1]}
    >
      {ui.text("compare-" + (row[1] + 1), "…0561 · …0842")}
    </dd>
  ),
]

export const renderOption7 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"compare-" + row[1]}>
      {ui.text("compare-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderHeaderCell8 = [
  (ui, row) => (
    <th
      key={row[1]}
      style={{ minWidth: "280px" }}
      className={ui.className("compare-" + row[1], "gs-h")}
      tabIndex={"0"}
      title={"Sort by Item"}
      aria-sort={"none"}
      data-native-key={"compare-" + row[1]}
      onClick={(event) => ui.activate("compare-" + row[1], event)}
    >
      {ui.text("compare-" + (row[1] + 1), "Item")}
    </th>
  ),
  (ui, row) => (
    <th
      key={row[1]}
      className={ui.className("compare-" + row[1], "r gs-h")}
      tabIndex={"0"}
      title={row[2]}
      aria-sort={"none"}
      data-native-key={"compare-" + row[1]}
      onClick={(event) => ui.activate("compare-" + row[1], event)}
    >
      {ui.text("compare-" + (row[1] + 1), row[3])}
    </th>
  ),
]

export const renderCell9 = [
  (ui, row) => <td key={row[1]} data-native-key={"compare-" + row[1]}></td>,
  (ui, row) => (
    <td key={row[1]} className={ui.className("compare-" + row[1], "r mono")} data-native-key={"compare-" + row[1]}>
      <b data-native-key={"compare-" + (row[1] + 1)}>{ui.text("compare-" + (row[1] + 2), row[2])}</b>
      <span className={ui.className("compare-" + (row[1] + 3), "sub")} data-native-key={"compare-" + (row[1] + 3)}>
        {ui.text("compare-" + (row[1] + 4), row[3])}
      </span>
    </td>
  ),
]
