// Row renderers for this screen. Each entry in data.json is [variant, keyBase, ...values]:
// `variant` picks the layout below, `keyBase` is the ui key of the row's first element and
// the remaining values fill the cells. Keys are kept identical to the original design.
// These are plain render functions (not components) on purpose: ui.rows() reads the rows' children.

export const renderRectItem1 = [
  (ui, row) => (
    <rect
      key={row[1]}
      x={row[2]}
      y={row[3]}
      width={"7"}
      height={"7"}
      data-native-key={"inventory-dlv-" + row[1]}
    ></rect>
  ),
  (ui, row) => (
    <rect key={row[1]} x={"14"} y={"14"} width={"7"} height={"7"} data-native-key={"inventory-dlv-" + row[1]}></rect>
  ),
]

export const renderOption2 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"inventory-dlv-" + row[1]}>
      {ui.text("inventory-dlv-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderDivItem3 = [
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("inventory-dlv-" + row[1], "kpi v101kpi")}
      data-v101kp={row[2]}
      role={"button"}
      tabIndex={"0"}
      data-native-key={"inventory-dlv-" + row[1]}
      onClick={(event) => ui.activate("inventory-dlv-" + row[1], event)}
    >
      <div
        className={ui.className("inventory-dlv-" + (row[1] + 1), "v")}
        data-native-key={"inventory-dlv-" + (row[1] + 1)}
      >
        {ui.text("inventory-dlv-" + (row[1] + 2), row[3])}
      </div>
      <div
        className={ui.className("inventory-dlv-" + (row[1] + 3), "l")}
        data-native-key={"inventory-dlv-" + (row[1] + 3)}
      >
        {ui.text("inventory-dlv-" + (row[1] + 4), row[4])}
      </div>
      <div
        className={ui.className("inventory-dlv-" + (row[1] + 5), "s")}
        data-native-key={"inventory-dlv-" + (row[1] + 5)}
      >
        {ui.text("inventory-dlv-" + (row[1] + 6), row[5])}
      </div>
    </div>
  ),
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("inventory-dlv-" + row[1], "kpi v101kpi")}
      data-v101kp={"dlv"}
      role={"button"}
      tabIndex={"0"}
      data-native-key={"inventory-dlv-" + row[1]}
      onClick={(event) => ui.activate("inventory-dlv-" + row[1], event)}
    >
      <div
        className={ui.className("inventory-dlv-" + (row[1] + 1), "v")}
        data-native-key={"inventory-dlv-" + (row[1] + 1)}
      >
        {ui.text("inventory-dlv-" + (row[1] + 2), "0")}
      </div>
      <div
        className={ui.className("inventory-dlv-" + (row[1] + 3), "l")}
        data-native-key={"inventory-dlv-" + (row[1] + 3)}
      >
        {ui.text("inventory-dlv-" + (row[1] + 4), "Delivered this month")}
      </div>
    </div>
  ),
]

export const renderButtonItem4 = [
  (ui, row) => (
    <button
      key={row[1]}
      type={"button"}
      role={"tab"}
      data-v101tab={row[2]}
      className={ui.className("inventory-dlv-" + row[1], row[3])}
      data-native-key={"inventory-dlv-" + row[1]}
      onClick={(event) => ui.activate("inventory-dlv-" + row[1], event)}
    >
      {ui.text("inventory-dlv-" + (row[1] + 1), row[4])}
    </button>
  ),
]

export const renderButtonItem5 = [
  (ui, row) => (
    <button
      key={row[1]}
      type={"button"}
      className={ui.className("inventory-dlv-" + row[1], "btn sm")}
      data-v101new={row[2]}
      data-native-key={"inventory-dlv-" + row[1]}
      onClick={(event) => ui.activate("inventory-dlv-" + row[1], event)}
    >
      {ui.text("inventory-dlv-" + (row[1] + 1), row[3])}
    </button>
  ),
]

export const renderDivItem6 = [
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("inventory-dlv-" + row[1], "v101col")}
      data-native-key={"inventory-dlv-" + row[1]}
    >
      <h4
        data-native-key={"inventory-dlv-" + (row[1] + 1)}
        onClick={(event) => ui.fold("inventory-dlv-" + (row[1] + 1), event)}
      >
        {ui.text("inventory-dlv-" + (row[1] + 2), "Awaiting approval ")}
        <small data-native-key={"inventory-dlv-" + (row[1] + 3)}>{ui.text("inventory-dlv-" + (row[1] + 4), "1")}</small>
      </h4>
      <p
        className={ui.className("inventory-dlv-" + (row[1] + 5), "muted")}
        data-native-key={"inventory-dlv-" + (row[1] + 5)}
      >
        {ui.text("inventory-dlv-" + (row[1] + 6), "A Manager or Admin approves; stock is then reserved.")}
      </p>
      <div
        className={ui.className("inventory-dlv-" + (row[1] + 7), "v101card")}
        data-v101doc={"ISS-0044"}
        role={"button"}
        tabIndex={"0"}
        data-native-key={"inventory-dlv-" + (row[1] + 7)}
        onClick={(event) => ui.activate("inventory-dlv-" + (row[1] + 7), event)}
      >
        <div
          className={ui.className("inventory-dlv-" + (row[1] + 8), "h")}
          data-native-key={"inventory-dlv-" + (row[1] + 8)}
        >
          <b
            className={ui.className("inventory-dlv-" + (row[1] + 9), "mono")}
            data-native-key={"inventory-dlv-" + (row[1] + 9)}
          >
            {ui.text("inventory-dlv-" + (row[1] + 10), "ISS-0044")}
          </b>
          <span
            className={ui.className("inventory-dlv-" + (row[1] + 11), "pill hold")}
            data-native-key={"inventory-dlv-" + (row[1] + 11)}
          >
            {ui.text("inventory-dlv-" + (row[1] + 12), "Awaiting approval")}
          </span>
        </div>
        <b data-native-key={"inventory-dlv-" + (row[1] + 13)}>
          {ui.text("inventory-dlv-" + (row[1] + 14), "Bharat Polymers")}
        </b>
        <small data-native-key={"inventory-dlv-" + (row[1] + 15)}>
          {ui.text("inventory-dlv-" + (row[1] + 16), "Dulapally · 2 items · Installation at site · ₹5,240.00")}
        </small>
        <small data-native-key={"inventory-dlv-" + (row[1] + 17)}>
          {ui.text("inventory-dlv-" + (row[1] + 18), "Requested by Ravi Kumar · 03 Dec, 16:20")}
        </small>
      </div>
    </div>
  ),
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("inventory-dlv-" + row[1], "v101col")}
      data-native-key={"inventory-dlv-" + row[1]}
    >
      <h4
        data-native-key={"inventory-dlv-" + (row[1] + 1)}
        onClick={(event) => ui.fold("inventory-dlv-" + (row[1] + 1), event)}
      >
        {ui.text("inventory-dlv-" + (row[1] + 2), row[2])}
        <small data-native-key={"inventory-dlv-" + (row[1] + 3)}>{ui.text("inventory-dlv-" + (row[1] + 4), "1")}</small>
      </h4>
      <p
        className={ui.className("inventory-dlv-" + (row[1] + 5), "muted")}
        data-native-key={"inventory-dlv-" + (row[1] + 5)}
      >
        {ui.text("inventory-dlv-" + (row[1] + 6), row[3])}
      </p>
      <div
        className={ui.className("inventory-dlv-" + (row[1] + 7), "v101card")}
        data-v101doc={row[4]}
        role={"button"}
        tabIndex={"0"}
        data-native-key={"inventory-dlv-" + (row[1] + 7)}
        onClick={(event) => ui.activate("inventory-dlv-" + (row[1] + 7), event)}
      >
        <div
          className={ui.className("inventory-dlv-" + (row[1] + 8), "h")}
          data-native-key={"inventory-dlv-" + (row[1] + 8)}
        >
          <b
            className={ui.className("inventory-dlv-" + (row[1] + 9), "mono")}
            data-native-key={"inventory-dlv-" + (row[1] + 9)}
          >
            {ui.text("inventory-dlv-" + (row[1] + 10), row[5])}
          </b>
          <span
            className={ui.className("inventory-dlv-" + (row[1] + 11), row[6])}
            data-native-key={"inventory-dlv-" + (row[1] + 11)}
          >
            {ui.text("inventory-dlv-" + (row[1] + 12), row[7])}
          </span>
        </div>
        <b data-native-key={"inventory-dlv-" + (row[1] + 13)}>{ui.text("inventory-dlv-" + (row[1] + 14), row[8])}</b>
        <small data-native-key={"inventory-dlv-" + (row[1] + 15)}>
          {ui.text("inventory-dlv-" + (row[1] + 16), row[9])}
        </small>
        <small data-native-key={"inventory-dlv-" + (row[1] + 17)}>
          {ui.text("inventory-dlv-" + (row[1] + 18), row[10])}
        </small>
      </div>
    </div>
  ),
]
