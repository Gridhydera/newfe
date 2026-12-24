// Row renderers for this screen. Each entry in data.json is [variant, keyBase, ...values]:
// `variant` picks the layout below, `keyBase` is the ui key of the row's first element and
// the remaining values fill the cells. Keys are kept identical to the original design.
// These are plain render functions (not components) on purpose: ui.rows() reads the rows' children.

export const renderRectItem1 = [
  (ui, row) => (
    <rect key={row[1]} x={row[2]} y={row[3]} width={"7"} height={"7"} data-native-key={"priority-" + row[1]}></rect>
  ),
]

export const renderPathItem2 = [
  (ui, row) => <path key={row[1]} d={"M3 3v18h18"} data-native-key={"priority-" + row[1]}></path>,
  (ui, row) => (
    <rect key={row[1]} x={row[2]} y={row[3]} width={"3"} height={row[4]} data-native-key={"priority-" + row[1]}></rect>
  ),
]

export const renderTableRow3 = [
  (ui, row) =>
    ui.visible("priority-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"priority-" + row[1]}
        onClick={(event) => ui.activate("priority-" + row[1], event)}
      >
        <td data-native-key={"priority-" + (row[1] + 1)}>{ui.text("priority-" + (row[1] + 2), row[2])}</td>
        <td className={ui.className("priority-" + (row[1] + 3), "r")} data-native-key={"priority-" + (row[1] + 3)}>
          {ui.text("priority-" + (row[1] + 4), row[3])}
        </td>
        <td data-native-key={"priority-" + (row[1] + 5)}>{ui.text("priority-" + (row[1] + 6), row[4])}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("priority-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"priority-" + row[1]}
        onClick={(event) => ui.activate("priority-" + row[1], event)}
      >
        <td data-native-key={"priority-" + (row[1] + 1)}>{ui.text("priority-" + (row[1] + 2), row[2])}</td>
        <td className={ui.className("priority-" + (row[1] + 3), "r")} data-native-key={"priority-" + (row[1] + 3)}>
          {ui.text("priority-" + (row[1] + 4), row[3])}
        </td>
        <td data-native-key={"priority-" + (row[1] + 5)}>{ui.text("priority-" + (row[1] + 6), row[4])}</td>
      </tr>
    ),
]

export const renderHeaderCell4 = [
  (ui, row) => (
    <th
      key={row[1]}
      className={ui.className("priority-" + row[1], "gs-h")}
      tabIndex={"0"}
      title={row[2]}
      aria-sort={"none"}
      data-native-key={"priority-" + row[1]}
      onClick={(event) => ui.activate("priority-" + row[1], event)}
    >
      {ui.text("priority-" + (row[1] + 1), row[3])}
    </th>
  ),
]

export const renderTableRow5 = [
  (ui, row) =>
    ui.visible("priority-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"priority-" + row[1]}
        onClick={(event) => ui.activate("priority-" + row[1], event)}
      >
        <td data-native-key={"priority-" + (row[1] + 1)}>
          <b data-native-key={"priority-" + (row[1] + 2)}>{ui.text("priority-" + (row[1] + 3), row[2])}</b>
          {ui.text("priority-" + (row[1] + 4), " ")}
          <span
            className={ui.className("priority-" + (row[1] + 5), "muted")}
            data-native-key={"priority-" + (row[1] + 5)}
          >
            {ui.text("priority-" + (row[1] + 6), row[3])}
          </span>
        </td>
        <td className={ui.className("priority-" + (row[1] + 7), "mono")} data-native-key={"priority-" + (row[1] + 7)}>
          {ui.text("priority-" + (row[1] + 8), row[4])}
        </td>
        <td className={ui.className("priority-" + (row[1] + 9), "mono")} data-native-key={"priority-" + (row[1] + 9)}>
          {ui.text("priority-" + (row[1] + 10), row[5])}
        </td>
        <td data-native-key={"priority-" + (row[1] + 11)}>
          <input
            data-native-key={"priority-" + (row[1] + 12)}
            value={ui.value("priority-" + (row[1] + 12), row[6])}
            onChange={(event) => ui.change("priority-" + (row[1] + 12), event.target.value, event)}
          />
        </td>
        <td data-native-key={"priority-" + (row[1] + 13)}>
          <input
            data-native-key={"priority-" + (row[1] + 14)}
            value={ui.value("priority-" + (row[1] + 14), row[7])}
            onChange={(event) => ui.change("priority-" + (row[1] + 14), event.target.value, event)}
          />
        </td>
        <td className={ui.className("priority-" + (row[1] + 15), "mono")} data-native-key={"priority-" + (row[1] + 15)}>
          {ui.text("priority-" + (row[1] + 16), row[8])}
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("priority-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"priority-" + row[1]}
        onClick={(event) => ui.activate("priority-" + row[1], event)}
      >
        <td data-native-key={"priority-" + (row[1] + 1)}>
          <b data-native-key={"priority-" + (row[1] + 2)}>{ui.text("priority-" + (row[1] + 3), row[2])}</b>
          {ui.text("priority-" + (row[1] + 4), " ")}
          <span
            className={ui.className("priority-" + (row[1] + 5), "muted")}
            data-native-key={"priority-" + (row[1] + 5)}
          >
            {ui.text("priority-" + (row[1] + 6), row[3])}
          </span>
        </td>
        <td className={ui.className("priority-" + (row[1] + 7), "mono")} data-native-key={"priority-" + (row[1] + 7)}>
          {ui.text("priority-" + (row[1] + 8), row[4])}
        </td>
        <td className={ui.className("priority-" + (row[1] + 9), "mono")} data-native-key={"priority-" + (row[1] + 9)}>
          {ui.text("priority-" + (row[1] + 10), row[5])}
        </td>
        <td data-native-key={"priority-" + (row[1] + 11)}>
          <input
            data-native-key={"priority-" + (row[1] + 12)}
            value={ui.value("priority-" + (row[1] + 12), row[6])}
            onChange={(event) => ui.change("priority-" + (row[1] + 12), event.target.value, event)}
          />
        </td>
        <td data-native-key={"priority-" + (row[1] + 13)}>
          <input
            data-native-key={"priority-" + (row[1] + 14)}
            value={ui.value("priority-" + (row[1] + 14), row[7])}
            onChange={(event) => ui.change("priority-" + (row[1] + 14), event.target.value, event)}
          />
        </td>
        <td className={ui.className("priority-" + (row[1] + 15), "mono")} data-native-key={"priority-" + (row[1] + 15)}>
          {ui.text("priority-" + (row[1] + 16), row[8])}
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("priority-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"priority-" + row[1]}
        onClick={(event) => ui.activate("priority-" + row[1], event)}
      >
        <td data-native-key={"priority-" + (row[1] + 1)}>
          <b data-native-key={"priority-" + (row[1] + 2)}>
            {ui.text("priority-" + (row[1] + 3), "Electricity (resistance / induction heating)")}
          </b>
          {ui.text("priority-" + (row[1] + 4), " ")}
          <span
            className={ui.className("priority-" + (row[1] + 5), "muted")}
            data-native-key={"priority-" + (row[1] + 5)}
          >
            {ui.text("priority-" + (row[1] + 6), "Electric")}
          </span>
        </td>
        <td className={ui.className("priority-" + (row[1] + 7), "mono")} data-native-key={"priority-" + (row[1] + 7)}>
          {ui.text("priority-" + (row[1] + 8), "kWh")}
        </td>
        <td className={ui.className("priority-" + (row[1] + 9), "mono")} data-native-key={"priority-" + (row[1] + 9)}>
          {ui.text("priority-" + (row[1] + 10), "0.076")}
        </td>
        <td data-native-key={"priority-" + (row[1] + 11)}>
          <input
            data-native-key={"priority-" + (row[1] + 12)}
            value={ui.value("priority-" + (row[1] + 12), "8.50")}
            onChange={(event) => ui.change("priority-" + (row[1] + 12), event.target.value, event)}
          />
        </td>
        <td data-native-key={"priority-" + (row[1] + 13)}>
          <input
            data-native-key={"priority-" + (row[1] + 14)}
            value={ui.value("priority-" + (row[1] + 14), "0")}
            onChange={(event) => ui.change("priority-" + (row[1] + 14), event.target.value, event)}
          />
        </td>
        <td className={ui.className("priority-" + (row[1] + 15), "mono")} data-native-key={"priority-" + (row[1] + 15)}>
          {ui.text("priority-" + (row[1] + 16), "0.716")}
        </td>
      </tr>
    ),
]

export const renderDivItem6 = [
  (ui, row) => {
    const key = "priority-" + (row[1] + 3)
    const defaultDays = String(row[3] || "").replace(/[^\d]/g, "")
    return (
      <div key={row[1]} data-native-key={"priority-" + row[1]}>
        <b data-native-key={"priority-" + (row[1] + 1)}>{ui.text("priority-" + (row[1] + 2), row[2])}</b>
        <span style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
          <span>+</span>
          <input
            type={"number"}
            min={"0"}
            step={"1"}
            className={ui.className(key, "input mono")}
            style={{ width: "64px", padding: "3px 6px" }}
            aria-label={`${row[2]} follow-up cadence days`}
            data-native-key={key}
            disabled={ui.disabled(key, false)}
            value={ui.value(key, defaultDays)}
            onChange={(event) => ui.change(key, event.target.value, event)}
          />
          <span>d</span>
        </span>
      </div>
    )
  },
]

export const renderHeaderCell7 = [
  (ui, row) => (
    <th
      key={row[1]}
      className={ui.className("priority-" + row[1], row[2])}
      tabIndex={"0"}
      title={row[3]}
      aria-sort={"none"}
      data-native-key={"priority-" + row[1]}
      onClick={(event) => ui.activate("priority-" + row[1], event)}
    >
      {ui.text("priority-" + (row[1] + 1), row[4])}
    </th>
  ),
]

export const renderTableRow8 = [
  (ui, row) =>
    ui.visible("priority-" + row[1]) && (
      <tr
        key={row[1]}
        data-c={row[2]}
        data-native-key={"priority-" + row[1]}
        onClick={(event) => ui.activate("priority-" + row[1], event)}
      >
        <td data-native-key={"priority-" + (row[1] + 1)}>
          <b data-native-key={"priority-" + (row[1] + 2)}>{ui.text("priority-" + (row[1] + 3), row[3])}</b>
        </td>
        <td className={ui.className("priority-" + (row[1] + 4), "r")} data-native-key={"priority-" + (row[1] + 4)}>
          <input
            className={ui.className("priority-" + (row[1] + 5), "input mono")}
            data-k={"0"}
            data-native-key={"priority-" + (row[1] + 5)}
            value={ui.value("priority-" + (row[1] + 5), row[4])}
            onChange={(event) => ui.change("priority-" + (row[1] + 5), event.target.value, event)}
          />
        </td>
        <td className={ui.className("priority-" + (row[1] + 6), "r")} data-native-key={"priority-" + (row[1] + 6)}>
          <input
            className={ui.className("priority-" + (row[1] + 7), "input mono")}
            data-k={"1"}
            data-native-key={"priority-" + (row[1] + 7)}
            value={ui.value("priority-" + (row[1] + 7), row[5])}
            onChange={(event) => ui.change("priority-" + (row[1] + 7), event.target.value, event)}
          />
        </td>
        <td
          className={ui.className("priority-" + (row[1] + 8), "r mono")}
          data-n={""}
          data-native-key={"priority-" + (row[1] + 8)}
          onClick={(event) => ui.activate("priority-" + (row[1] + 8), event)}
        >
          {ui.text("priority-" + (row[1] + 9), row[6])}
        </td>
      </tr>
    ),
]

export const renderTableRow9 = [
  (ui, row) =>
    ui.visible("priority-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"priority-" + row[1]}
        onClick={(event) => ui.activate("priority-" + row[1], event)}
      >
        <td data-native-key={"priority-" + (row[1] + 1)}>{ui.text("priority-" + (row[1] + 2), row[2])}</td>
        <td className={ui.className("priority-" + (row[1] + 3), "r")} data-native-key={"priority-" + (row[1] + 3)}>
          {ui.text("priority-" + (row[1] + 4), row[3])}
        </td>
        <td data-native-key={"priority-" + (row[1] + 5)}>{ui.text("priority-" + (row[1] + 6), row[4])}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("priority-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"priority-" + row[1]}
        onClick={(event) => ui.activate("priority-" + row[1], event)}
      >
        <td data-native-key={"priority-" + (row[1] + 1)}>{ui.text("priority-" + (row[1] + 2), "Stage")}</td>
        <td className={ui.className("priority-" + (row[1] + 3), "r")} data-native-key={"priority-" + (row[1] + 3)}>
          {ui.text("priority-" + (row[1] + 4), "20")}
        </td>
        <td data-native-key={"priority-" + (row[1] + 5)}>
          {ui.text("priority-" + (row[1] + 6), "Same as Industrial")}
        </td>
      </tr>
    ),
]

export const renderHeaderCell10 = [
  (ui, row) => (
    <th
      key={row[1]}
      className={ui.className("priority-" + row[1], "sno")}
      data-native-key={"priority-" + row[1]}
      onClick={(event) => ui.activate("priority-" + row[1], event)}
    >
      {ui.text("priority-" + (row[1] + 1), "S.No")}
    </th>
  ),
  (ui, row) => (
    <th
      key={row[1]}
      data-native-key={"priority-" + row[1]}
      onClick={(event) => ui.activate("priority-" + row[1], event)}
    ></th>
  ),
  (ui, row) => (
    <th
      key={row[1]}
      className={ui.className("priority-" + row[1], row[2])}
      tabIndex={"0"}
      title={row[3]}
      aria-sort={"none"}
      data-native-key={"priority-" + row[1]}
      onClick={(event) => ui.activate("priority-" + row[1], event)}
    >
      {ui.text("priority-" + (row[1] + 1), row[4])}
    </th>
  ),
]

export const renderTableRow11 = [
  (ui, row) =>
    ui.visible("priority-" + row[1]) && (
      <tr
        key={row[1]}
        data-pbid={"PB-013"}
        className={ui.className("priority-" + row[1], "on")}
        data-native-key={"priority-" + row[1]}
        onClick={(event) => ui.activate("priority-" + row[1], event)}
      >
        <td className={ui.className("priority-" + (row[1] + 1), "sno")} data-native-key={"priority-" + (row[1] + 1)}>
          {ui.text("priority-" + (row[1] + 2), "1")}
        </td>
        <td className={ui.className("priority-" + (row[1] + 3), "nowrap")} data-native-key={"priority-" + (row[1] + 3)}>
          <button
            type={"button"}
            className={ui.className("priority-" + (row[1] + 4), "btn sm")}
            data-pbedit={"PB-013"}
            data-native-key={"priority-" + (row[1] + 4)}
            onClick={(event) => ui.activate("priority-" + (row[1] + 4), event)}
          >
            {ui.text("priority-" + (row[1] + 5), "Edit")}
          </button>
        </td>
        <td className={ui.className("priority-" + (row[1] + 6), "nowrap")} data-native-key={"priority-" + (row[1] + 6)}>
          <b data-native-key={"priority-" + (row[1] + 7)}>{ui.text("priority-" + (row[1] + 8), "01-Dec-2026")}</b>
          {ui.text("priority-" + (row[1] + 9), " → ")}
          <span
            className={ui.className("priority-" + (row[1] + 10), "muted")}
            data-native-key={"priority-" + (row[1] + 10)}
          >
            {ui.text("priority-" + (row[1] + 11), "until changed")}
          </span>
          {ui.text("priority-" + (row[1] + 12), " ")}
          <span
            className={ui.className("priority-" + (row[1] + 13), "pill active")}
            data-native-key={"priority-" + (row[1] + 13)}
          >
            {ui.text("priority-" + (row[1] + 14), "in force")}
          </span>
          <small
            className={ui.className("priority-" + (row[1] + 15), "muted")}
            style={{ display: "block" }}
            data-native-key={"priority-" + (row[1] + 15)}
          >
            {ui.text("priority-" + (row[1] + 16), "PB-013")}
          </small>
        </td>
        <td
          className={ui.className("priority-" + (row[1] + 17), "nowrap")}
          data-native-key={"priority-" + (row[1] + 17)}
        >
          {ui.text("priority-" + (row[1] + 18), "Dec-2026")}
        </td>
        <td
          className={ui.className("priority-" + (row[1] + 19), "r mono")}
          data-native-key={"priority-" + (row[1] + 19)}
        >
          {ui.text("priority-" + (row[1] + 20), "129.70")}
        </td>
        <td
          className={ui.className("priority-" + (row[1] + 21), "r mono")}
          data-native-key={"priority-" + (row[1] + 21)}
        >
          {ui.text("priority-" + (row[1] + 22), "111.50")}
        </td>
        <td
          className={ui.className("priority-" + (row[1] + 23), "r mono")}
          data-native-key={"priority-" + (row[1] + 23)}
        >
          {ui.text("priority-" + (row[1] + 24), "74.80")}
        </td>
        <td
          className={ui.className("priority-" + (row[1] + 25), "r mono")}
          data-native-key={"priority-" + (row[1] + 25)}
        >
          {ui.text("priority-" + (row[1] + 26), "96.90")}
        </td>
        <td
          className={ui.className("priority-" + (row[1] + 27), "r mono")}
          data-native-key={"priority-" + (row[1] + 27)}
        >
          {ui.text("priority-" + (row[1] + 28), "59.00")}
        </td>
        <td
          className={ui.className("priority-" + (row[1] + 29), "r mono")}
          data-native-key={"priority-" + (row[1] + 29)}
        >
          {ui.text("priority-" + (row[1] + 30), "9.20")}
        </td>
        <td
          className={ui.className("priority-" + (row[1] + 31), "r mono")}
          data-native-key={"priority-" + (row[1] + 31)}
        >
          {ui.text("priority-" + (row[1] + 32), "2.40")}
        </td>
        <td
          className={ui.className("priority-" + (row[1] + 33), "v7pbwhy")}
          data-native-key={"priority-" + (row[1] + 33)}
        >
          {ui.text("priority-" + (row[1] + 34), "Monthly · HPCL notified price")}
        </td>
        <td
          className={ui.className("priority-" + (row[1] + 35), "nowrap")}
          data-native-key={"priority-" + (row[1] + 35)}
        >
          {ui.text("priority-" + (row[1] + 36), "Rajender Reddy")}
          <small
            className={ui.className("priority-" + (row[1] + 37), "muted")}
            style={{ display: "block" }}
            data-native-key={"priority-" + (row[1] + 37)}
          >
            {ui.text("priority-" + (row[1] + 38), "2026-12-01 09:55")}
          </small>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("priority-" + row[1]) && (
      <tr
        key={row[1]}
        data-pbid={"PB-012"}
        className={ui.className("priority-" + row[1], "")}
        data-native-key={"priority-" + row[1]}
        onClick={(event) => ui.activate("priority-" + row[1], event)}
      >
        <td className={ui.className("priority-" + (row[1] + 1), "sno")} data-native-key={"priority-" + (row[1] + 1)}>
          {ui.text("priority-" + (row[1] + 2), "2")}
        </td>
        <td className={ui.className("priority-" + (row[1] + 3), "nowrap")} data-native-key={"priority-" + (row[1] + 3)}>
          <button
            type={"button"}
            className={ui.className("priority-" + (row[1] + 4), "btn sm")}
            data-pbedit={"PB-012"}
            data-native-key={"priority-" + (row[1] + 4)}
            onClick={(event) => ui.activate("priority-" + (row[1] + 4), event)}
          >
            {ui.text("priority-" + (row[1] + 5), "Edit")}
          </button>
        </td>
        <td className={ui.className("priority-" + (row[1] + 6), "nowrap")} data-native-key={"priority-" + (row[1] + 6)}>
          <b data-native-key={"priority-" + (row[1] + 7)}>{ui.text("priority-" + (row[1] + 8), "16-Nov-2026")}</b>
          {ui.text("priority-" + (row[1] + 9), " → ")}
          <span
            className={ui.className("priority-" + (row[1] + 10), "muted")}
            data-native-key={"priority-" + (row[1] + 10)}
          >
            {ui.text("priority-" + (row[1] + 11), "30-Nov-2026")}
          </span>
          <small
            className={ui.className("priority-" + (row[1] + 12), "muted")}
            style={{ display: "block" }}
            data-native-key={"priority-" + (row[1] + 12)}
          >
            {ui.text("priority-" + (row[1] + 13), "PB-012")}
          </small>
        </td>
        <td
          className={ui.className("priority-" + (row[1] + 14), "nowrap")}
          data-native-key={"priority-" + (row[1] + 14)}
        >
          {ui.text("priority-" + (row[1] + 15), "Nov-2026")}
        </td>
        <td
          className={ui.className("priority-" + (row[1] + 16), "r mono")}
          data-native-key={"priority-" + (row[1] + 16)}
        >
          {ui.text("priority-" + (row[1] + 17), "131.85")}
        </td>
        <td
          className={ui.className("priority-" + (row[1] + 18), "r mono")}
          data-native-key={"priority-" + (row[1] + 18)}
        >
          {ui.text("priority-" + (row[1] + 19), "111.50")}
        </td>
        <td
          className={ui.className("priority-" + (row[1] + 20), "r mono")}
          data-native-key={"priority-" + (row[1] + 20)}
        >
          {ui.text("priority-" + (row[1] + 21), "74.40")}
        </td>
        <td
          className={ui.className("priority-" + (row[1] + 22), "r mono")}
          data-native-key={"priority-" + (row[1] + 22)}
        >
          {ui.text("priority-" + (row[1] + 23), "96.40")}
        </td>
        <td
          className={ui.className("priority-" + (row[1] + 24), "r mono")}
          data-native-key={"priority-" + (row[1] + 24)}
        >
          {ui.text("priority-" + (row[1] + 25), "59.00")}
        </td>
        <td
          className={ui.className("priority-" + (row[1] + 26), "r mono")}
          data-native-key={"priority-" + (row[1] + 26)}
        >
          {ui.text("priority-" + (row[1] + 27), "9.20")}
        </td>
        <td
          className={ui.className("priority-" + (row[1] + 28), "r mono")}
          data-native-key={"priority-" + (row[1] + 28)}
        >
          {ui.text("priority-" + (row[1] + 29), "2.40")}
        </td>
        <td
          className={ui.className("priority-" + (row[1] + 30), "v7pbwhy")}
          data-native-key={"priority-" + (row[1] + 30)}
        >
          {ui.text("priority-" + (row[1] + 31), "Changed by admin · LDO up ₹2.50/L after the refinery revision")}
        </td>
        <td
          className={ui.className("priority-" + (row[1] + 32), "nowrap")}
          data-native-key={"priority-" + (row[1] + 32)}
        >
          {ui.text("priority-" + (row[1] + 33), "Rajender Reddy")}
          <small
            className={ui.className("priority-" + (row[1] + 34), "muted")}
            style={{ display: "block" }}
            data-native-key={"priority-" + (row[1] + 34)}
          >
            {ui.text("priority-" + (row[1] + 35), "2026-11-16 15:30")}
          </small>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("priority-" + row[1]) && (
      <tr
        key={row[1]}
        data-pbid={row[2]}
        className={ui.className("priority-" + row[1], "")}
        data-native-key={"priority-" + row[1]}
        onClick={(event) => ui.activate("priority-" + row[1], event)}
      >
        <td className={ui.className("priority-" + (row[1] + 1), "sno")} data-native-key={"priority-" + (row[1] + 1)}>
          {ui.text("priority-" + (row[1] + 2), row[3])}
        </td>
        <td className={ui.className("priority-" + (row[1] + 3), "nowrap")} data-native-key={"priority-" + (row[1] + 3)}>
          <button
            type={"button"}
            className={ui.className("priority-" + (row[1] + 4), "btn sm")}
            data-pbedit={row[4]}
            data-native-key={"priority-" + (row[1] + 4)}
            onClick={(event) => ui.activate("priority-" + (row[1] + 4), event)}
          >
            {ui.text("priority-" + (row[1] + 5), "Edit")}
          </button>
        </td>
        <td className={ui.className("priority-" + (row[1] + 6), "nowrap")} data-native-key={"priority-" + (row[1] + 6)}>
          <b data-native-key={"priority-" + (row[1] + 7)}>{ui.text("priority-" + (row[1] + 8), row[5])}</b>
          {ui.text("priority-" + (row[1] + 9), " → ")}
          <span
            className={ui.className("priority-" + (row[1] + 10), "muted")}
            data-native-key={"priority-" + (row[1] + 10)}
          >
            {ui.text("priority-" + (row[1] + 11), row[6])}
          </span>
          <small
            className={ui.className("priority-" + (row[1] + 12), "muted")}
            style={{ display: "block" }}
            data-native-key={"priority-" + (row[1] + 12)}
          >
            {ui.text("priority-" + (row[1] + 13), row[7])}
          </small>
        </td>
        <td
          className={ui.className("priority-" + (row[1] + 14), "nowrap")}
          data-native-key={"priority-" + (row[1] + 14)}
        >
          {ui.text("priority-" + (row[1] + 15), row[8])}
        </td>
        <td
          className={ui.className("priority-" + (row[1] + 16), "r mono")}
          data-native-key={"priority-" + (row[1] + 16)}
        >
          {ui.text("priority-" + (row[1] + 17), row[9])}
        </td>
        <td
          className={ui.className("priority-" + (row[1] + 18), "r mono")}
          data-native-key={"priority-" + (row[1] + 18)}
        >
          {ui.text("priority-" + (row[1] + 19), row[10])}
        </td>
        <td
          className={ui.className("priority-" + (row[1] + 20), "r mono")}
          data-native-key={"priority-" + (row[1] + 20)}
        >
          {ui.text("priority-" + (row[1] + 21), row[11])}
        </td>
        <td
          className={ui.className("priority-" + (row[1] + 22), "r mono")}
          data-native-key={"priority-" + (row[1] + 22)}
        >
          {ui.text("priority-" + (row[1] + 23), row[12])}
        </td>
        <td
          className={ui.className("priority-" + (row[1] + 24), "r mono")}
          data-native-key={"priority-" + (row[1] + 24)}
        >
          {ui.text("priority-" + (row[1] + 25), row[13])}
        </td>
        <td
          className={ui.className("priority-" + (row[1] + 26), "r mono")}
          data-native-key={"priority-" + (row[1] + 26)}
        >
          {ui.text("priority-" + (row[1] + 27), row[14])}
        </td>
        <td
          className={ui.className("priority-" + (row[1] + 28), "r mono")}
          data-native-key={"priority-" + (row[1] + 28)}
        >
          {ui.text("priority-" + (row[1] + 29), row[15])}
        </td>
        <td
          className={ui.className("priority-" + (row[1] + 30), "v7pbwhy")}
          data-native-key={"priority-" + (row[1] + 30)}
        >
          {ui.text("priority-" + (row[1] + 31), "Monthly · HPCL notified price")}
        </td>
        <td
          className={ui.className("priority-" + (row[1] + 32), "nowrap")}
          data-native-key={"priority-" + (row[1] + 32)}
        >
          {ui.text("priority-" + (row[1] + 33), "Rajender Reddy")}
          <small
            className={ui.className("priority-" + (row[1] + 34), "muted")}
            style={{ display: "block" }}
            data-native-key={"priority-" + (row[1] + 34)}
          >
            {ui.text("priority-" + (row[1] + 35), row[16])}
          </small>
        </td>
      </tr>
    ),
]
