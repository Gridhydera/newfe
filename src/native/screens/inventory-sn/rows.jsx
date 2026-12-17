// Row renderers for this screen. Each entry in data.json is [variant, keyBase, ...values]:
// `variant` picks the layout below, `keyBase` is the ui key of the row's first element and
// the remaining values fill the cells. Keys are kept identical to the original design.
// These are plain render functions (not components) on purpose: ui.rows() reads the rows' children.

export const renderRectItem1 = [
  (ui, row) => (
    <rect key={row[1]} x={row[2]} y={row[3]} width={"7"} height={"7"} data-native-key={"inventory-sn-" + row[1]}></rect>
  ),
]

export const renderPathItem2 = [
  (ui, row) => <path key={row[1]} d={"M3 3v18h18"} data-native-key={"inventory-sn-" + row[1]}></path>,
  (ui, row) => (
    <rect
      key={row[1]}
      x={row[2]}
      y={row[3]}
      width={"3"}
      height={row[4]}
      data-native-key={"inventory-sn-" + row[1]}
    ></rect>
  ),
]

export const renderOption3 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"inventory-sn-" + row[1]}>
      {ui.text("inventory-sn-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderDivItem4 = [
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("inventory-sn-" + row[1], "kpi v101kpi")}
      data-v101kp={row[2]}
      role={"button"}
      tabIndex={"0"}
      data-native-key={"inventory-sn-" + row[1]}
      onClick={(event) => ui.activate("inventory-sn-" + row[1], event)}
    >
      <div
        className={ui.className("inventory-sn-" + (row[1] + 1), "v")}
        data-native-key={"inventory-sn-" + (row[1] + 1)}
      >
        {ui.text("inventory-sn-" + (row[1] + 2), row[3])}
      </div>
      <div
        className={ui.className("inventory-sn-" + (row[1] + 3), "l")}
        data-native-key={"inventory-sn-" + (row[1] + 3)}
      >
        {ui.text("inventory-sn-" + (row[1] + 4), row[4])}
      </div>
      <div
        className={ui.className("inventory-sn-" + (row[1] + 5), "s")}
        data-native-key={"inventory-sn-" + (row[1] + 5)}
      >
        {ui.text("inventory-sn-" + (row[1] + 6), row[5])}
      </div>
    </div>
  ),
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("inventory-sn-" + row[1], "kpi v101kpi")}
      data-v101kp={"dlv"}
      role={"button"}
      tabIndex={"0"}
      data-native-key={"inventory-sn-" + row[1]}
      onClick={(event) => ui.activate("inventory-sn-" + row[1], event)}
    >
      <div
        className={ui.className("inventory-sn-" + (row[1] + 1), "v")}
        data-native-key={"inventory-sn-" + (row[1] + 1)}
      >
        {ui.text("inventory-sn-" + (row[1] + 2), "0")}
      </div>
      <div
        className={ui.className("inventory-sn-" + (row[1] + 3), "l")}
        data-native-key={"inventory-sn-" + (row[1] + 3)}
      >
        {ui.text("inventory-sn-" + (row[1] + 4), "Delivered this month")}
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
      className={ui.className("inventory-sn-" + row[1], row[3])}
      data-native-key={"inventory-sn-" + row[1]}
      onClick={(event) => ui.activate("inventory-sn-" + row[1], event)}
    >
      {ui.text("inventory-sn-" + (row[1] + 1), row[4])}
    </button>
  ),
]

export const renderButtonItem6 = [
  (ui, row) => (
    <button
      key={row[1]}
      type={"button"}
      className={ui.className("inventory-sn-" + row[1], "btn sm")}
      data-v101new={row[2]}
      data-native-key={"inventory-sn-" + row[1]}
      onClick={(event) => ui.activate("inventory-sn-" + row[1], event)}
    >
      {ui.text("inventory-sn-" + (row[1] + 1), row[3])}
    </button>
  ),
]

export const renderHeaderCell7 = [
  (ui, row) => (
    <th
      key={row[1]}
      data-native-key={"inventory-sn-" + row[1]}
      onClick={(event) => ui.activate("inventory-sn-" + row[1], event)}
    >
      {ui.text("inventory-sn-" + (row[1] + 1), row[2])}
    </th>
  ),
]

export const renderTableRow8 = [
  (ui, row) =>
    ui.visible("inventory-sn-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"inventory-sn-" + row[1]}
        onClick={(event) => ui.activate("inventory-sn-" + row[1], event)}
      >
        <td data-native-key={"inventory-sn-" + (row[1] + 1)}>
          <b
            className={ui.className("inventory-sn-" + (row[1] + 2), "mono")}
            data-native-key={"inventory-sn-" + (row[1] + 2)}
          >
            {ui.text("inventory-sn-" + (row[1] + 3), row[2])}
          </b>
        </td>
        <td data-native-key={"inventory-sn-" + (row[1] + 4)}>{ui.text("inventory-sn-" + (row[1] + 5), row[3])}</td>
        <td data-native-key={"inventory-sn-" + (row[1] + 6)}>
          <span
            className={ui.className("inventory-sn-" + (row[1] + 7), "pill")}
            data-native-key={"inventory-sn-" + (row[1] + 7)}
          >
            {ui.text("inventory-sn-" + (row[1] + 8), row[4])}
          </span>
        </td>
        <td data-native-key={"inventory-sn-" + (row[1] + 9)}>
          <span
            className={ui.className("inventory-sn-" + (row[1] + 10), "muted")}
            data-native-key={"inventory-sn-" + (row[1] + 10)}
          >
            {ui.text("inventory-sn-" + (row[1] + 11), "—")}
          </span>
        </td>
        <td data-native-key={"inventory-sn-" + (row[1] + 12)}>
          <span
            className={ui.className("inventory-sn-" + (row[1] + 13), "muted")}
            data-native-key={"inventory-sn-" + (row[1] + 13)}
          >
            {ui.text("inventory-sn-" + (row[1] + 14), "—")}
          </span>
        </td>
        <td
          className={ui.className("inventory-sn-" + (row[1] + 15), "v101hist")}
          data-native-key={"inventory-sn-" + (row[1] + 15)}
        >
          <a
            href={"#"}
            data-v101doc={row[5]}
            className={ui.className("inventory-sn-" + (row[1] + 16), "mono")}
            data-native-key={"inventory-sn-" + (row[1] + 16)}
            onClick={(event) => ui.activate("inventory-sn-" + (row[1] + 16), event)}
          >
            {ui.text("inventory-sn-" + (row[1] + 17), row[6])}
          </a>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("inventory-sn-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"inventory-sn-" + row[1]}
        onClick={(event) => ui.activate("inventory-sn-" + row[1], event)}
      >
        <td data-native-key={"inventory-sn-" + (row[1] + 1)}>
          <b
            className={ui.className("inventory-sn-" + (row[1] + 2), "mono")}
            data-native-key={"inventory-sn-" + (row[1] + 2)}
          >
            {ui.text("inventory-sn-" + (row[1] + 3), row[2])}
          </b>
        </td>
        <td data-native-key={"inventory-sn-" + (row[1] + 4)}>{ui.text("inventory-sn-" + (row[1] + 5), row[3])}</td>
        <td data-native-key={"inventory-sn-" + (row[1] + 6)}>
          <span
            className={ui.className("inventory-sn-" + (row[1] + 7), "pill")}
            data-native-key={"inventory-sn-" + (row[1] + 7)}
          >
            {ui.text("inventory-sn-" + (row[1] + 8), "LB Nagar")}
          </span>
        </td>
        <td data-native-key={"inventory-sn-" + (row[1] + 9)}>
          <span
            className={ui.className("inventory-sn-" + (row[1] + 10), "muted")}
            data-native-key={"inventory-sn-" + (row[1] + 10)}
          >
            {ui.text("inventory-sn-" + (row[1] + 11), "—")}
          </span>
        </td>
        <td data-native-key={"inventory-sn-" + (row[1] + 12)}>
          <span
            className={ui.className("inventory-sn-" + (row[1] + 13), "muted")}
            data-native-key={"inventory-sn-" + (row[1] + 13)}
          >
            {ui.text("inventory-sn-" + (row[1] + 14), "—")}
          </span>
        </td>
        <td
          className={ui.className("inventory-sn-" + (row[1] + 15), "v101hist")}
          data-native-key={"inventory-sn-" + (row[1] + 15)}
        >
          <a
            href={"#"}
            data-v101doc={"OPN-0001"}
            className={ui.className("inventory-sn-" + (row[1] + 16), "mono")}
            data-native-key={"inventory-sn-" + (row[1] + 16)}
            onClick={(event) => ui.activate("inventory-sn-" + (row[1] + 16), event)}
          >
            {ui.text("inventory-sn-" + (row[1] + 17), "OPN-0001")}
          </a>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("inventory-sn-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"inventory-sn-" + row[1]}
        onClick={(event) => ui.activate("inventory-sn-" + row[1], event)}
      >
        <td data-native-key={"inventory-sn-" + (row[1] + 1)}>
          <b
            className={ui.className("inventory-sn-" + (row[1] + 2), "mono")}
            data-native-key={"inventory-sn-" + (row[1] + 2)}
          >
            {ui.text("inventory-sn-" + (row[1] + 3), row[2])}
          </b>
        </td>
        <td data-native-key={"inventory-sn-" + (row[1] + 4)}>
          {ui.text("inventory-sn-" + (row[1] + 5), "Riello Gas Burner FS20")}
        </td>
        <td data-native-key={"inventory-sn-" + (row[1] + 6)}>
          <span
            className={ui.className("inventory-sn-" + (row[1] + 7), "pill")}
            data-native-key={"inventory-sn-" + (row[1] + 7)}
          >
            {ui.text("inventory-sn-" + (row[1] + 8), "Dulapally")}
          </span>
        </td>
        <td data-native-key={"inventory-sn-" + (row[1] + 9)}>
          <span
            className={ui.className("inventory-sn-" + (row[1] + 10), "muted")}
            data-native-key={"inventory-sn-" + (row[1] + 10)}
          >
            {ui.text("inventory-sn-" + (row[1] + 11), "—")}
          </span>
        </td>
        <td data-native-key={"inventory-sn-" + (row[1] + 12)}>
          <span
            className={ui.className("inventory-sn-" + (row[1] + 13), "muted")}
            data-native-key={"inventory-sn-" + (row[1] + 13)}
          >
            {ui.text("inventory-sn-" + (row[1] + 14), "—")}
          </span>
        </td>
        <td
          className={ui.className("inventory-sn-" + (row[1] + 15), "v101hist")}
          data-native-key={"inventory-sn-" + (row[1] + 15)}
        >
          <a
            href={"#"}
            data-v101doc={"OPN-0001"}
            className={ui.className("inventory-sn-" + (row[1] + 16), "mono")}
            data-native-key={"inventory-sn-" + (row[1] + 16)}
            onClick={(event) => ui.activate("inventory-sn-" + (row[1] + 16), event)}
          >
            {ui.text("inventory-sn-" + (row[1] + 17), "OPN-0001")}
          </a>
          {ui.text("inventory-sn-" + (row[1] + 18), " → ")}
          <a
            href={"#"}
            data-v101doc={"XFR-0007"}
            className={ui.className("inventory-sn-" + (row[1] + 19), "mono")}
            data-native-key={"inventory-sn-" + (row[1] + 19)}
            onClick={(event) => ui.activate("inventory-sn-" + (row[1] + 19), event)}
          >
            {ui.text("inventory-sn-" + (row[1] + 20), "XFR-0007")}
          </a>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("inventory-sn-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"inventory-sn-" + row[1]}
        onClick={(event) => ui.activate("inventory-sn-" + row[1], event)}
      >
        <td data-native-key={"inventory-sn-" + (row[1] + 1)}>
          <b
            className={ui.className("inventory-sn-" + (row[1] + 2), "mono")}
            data-native-key={"inventory-sn-" + (row[1] + 2)}
          >
            {ui.text("inventory-sn-" + (row[1] + 3), "RR16E-2405-1121")}
          </b>
        </td>
        <td data-native-key={"inventory-sn-" + (row[1] + 4)}>
          {ui.text("inventory-sn-" + (row[1] + 5), "Regu Right Pressure Reducing Station - 16ERG1EGF15025")}
        </td>
        <td data-native-key={"inventory-sn-" + (row[1] + 6)}>
          <span
            className={ui.className("inventory-sn-" + (row[1] + 7), "pill active")}
            data-native-key={"inventory-sn-" + (row[1] + 7)}
          >
            {ui.text("inventory-sn-" + (row[1] + 8), "At customer")}
          </span>
        </td>
        <td data-native-key={"inventory-sn-" + (row[1] + 9)}>
          {ui.text("inventory-sn-" + (row[1] + 10), "KNR Constructions Ltd")}
          <span
            className={ui.className("inventory-sn-" + (row[1] + 11), "sub mono")}
            data-native-key={"inventory-sn-" + (row[1] + 11)}
          >
            {ui.text("inventory-sn-" + (row[1] + 12), "L-0398 · DC-0041")}
          </span>
        </td>
        <td data-native-key={"inventory-sn-" + (row[1] + 13)}>
          {ui.text("inventory-sn-" + (row[1] + 14), "20-Nov-2026")}
        </td>
        <td
          className={ui.className("inventory-sn-" + (row[1] + 15), "v101hist")}
          data-native-key={"inventory-sn-" + (row[1] + 15)}
        >
          <a
            href={"#"}
            data-v101doc={"OPN-0001"}
            className={ui.className("inventory-sn-" + (row[1] + 16), "mono")}
            data-native-key={"inventory-sn-" + (row[1] + 16)}
            onClick={(event) => ui.activate("inventory-sn-" + (row[1] + 16), event)}
          >
            {ui.text("inventory-sn-" + (row[1] + 17), "OPN-0001")}
          </a>
          {ui.text("inventory-sn-" + (row[1] + 18), " → ")}
          <a
            href={"#"}
            data-v101doc={"ISS-0041"}
            className={ui.className("inventory-sn-" + (row[1] + 19), "mono")}
            data-native-key={"inventory-sn-" + (row[1] + 19)}
            onClick={(event) => ui.activate("inventory-sn-" + (row[1] + 19), event)}
          >
            {ui.text("inventory-sn-" + (row[1] + 20), "DC-0041")}
          </a>
          {ui.text("inventory-sn-" + (row[1] + 21), " → ")}
          <a
            href={"#"}
            data-v101doc={"ISS-0041"}
            className={ui.className("inventory-sn-" + (row[1] + 22), "mono")}
            data-native-key={"inventory-sn-" + (row[1] + 22)}
            onClick={(event) => ui.activate("inventory-sn-" + (row[1] + 22), event)}
          >
            {ui.text("inventory-sn-" + (row[1] + 23), "DC-0041")}
          </a>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("inventory-sn-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"inventory-sn-" + row[1]}
        onClick={(event) => ui.activate("inventory-sn-" + row[1], event)}
      >
        <td data-native-key={"inventory-sn-" + (row[1] + 1)}>
          <b
            className={ui.className("inventory-sn-" + (row[1] + 2), "mono")}
            data-native-key={"inventory-sn-" + (row[1] + 2)}
          >
            {ui.text("inventory-sn-" + (row[1] + 3), "RR16E-2405-1122")}
          </b>
        </td>
        <td data-native-key={"inventory-sn-" + (row[1] + 4)}>
          {ui.text("inventory-sn-" + (row[1] + 5), "Regu Right Pressure Reducing Station - 16ERG1EGF15025")}
        </td>
        <td data-native-key={"inventory-sn-" + (row[1] + 6)}>
          <span
            className={ui.className("inventory-sn-" + (row[1] + 7), "pill")}
            data-native-key={"inventory-sn-" + (row[1] + 7)}
          >
            {ui.text("inventory-sn-" + (row[1] + 8), "LB Nagar")}
          </span>
        </td>
        <td data-native-key={"inventory-sn-" + (row[1] + 9)}>
          <span
            className={ui.className("inventory-sn-" + (row[1] + 10), "muted")}
            data-native-key={"inventory-sn-" + (row[1] + 10)}
          >
            {ui.text("inventory-sn-" + (row[1] + 11), "—")}
          </span>
        </td>
        <td data-native-key={"inventory-sn-" + (row[1] + 12)}>
          {ui.text("inventory-sn-" + (row[1] + 13), "20-Nov-2026")}
        </td>
        <td
          className={ui.className("inventory-sn-" + (row[1] + 14), "v101hist")}
          data-native-key={"inventory-sn-" + (row[1] + 14)}
        >
          <a
            href={"#"}
            data-v101doc={"OPN-0001"}
            className={ui.className("inventory-sn-" + (row[1] + 15), "mono")}
            data-native-key={"inventory-sn-" + (row[1] + 15)}
            onClick={(event) => ui.activate("inventory-sn-" + (row[1] + 15), event)}
          >
            {ui.text("inventory-sn-" + (row[1] + 16), "OPN-0001")}
          </a>
          {ui.text("inventory-sn-" + (row[1] + 17), " → ")}
          <a
            href={"#"}
            data-v101doc={"ISS-0041"}
            className={ui.className("inventory-sn-" + (row[1] + 18), "mono")}
            data-native-key={"inventory-sn-" + (row[1] + 18)}
            onClick={(event) => ui.activate("inventory-sn-" + (row[1] + 18), event)}
          >
            {ui.text("inventory-sn-" + (row[1] + 19), "DC-0041")}
          </a>
          {ui.text("inventory-sn-" + (row[1] + 20), " → ")}
          <a
            href={"#"}
            data-v101doc={"ISS-0041"}
            className={ui.className("inventory-sn-" + (row[1] + 21), "mono")}
            data-native-key={"inventory-sn-" + (row[1] + 21)}
            onClick={(event) => ui.activate("inventory-sn-" + (row[1] + 21), event)}
          >
            {ui.text("inventory-sn-" + (row[1] + 22), "DC-0041")}
          </a>
          {ui.text("inventory-sn-" + (row[1] + 23), " → ")}
          <a
            href={"#"}
            data-v101doc={"RET-0003"}
            className={ui.className("inventory-sn-" + (row[1] + 24), "mono")}
            data-native-key={"inventory-sn-" + (row[1] + 24)}
            onClick={(event) => ui.activate("inventory-sn-" + (row[1] + 24), event)}
          >
            {ui.text("inventory-sn-" + (row[1] + 25), "RET-0003")}
          </a>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("inventory-sn-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"inventory-sn-" + row[1]}
        onClick={(event) => ui.activate("inventory-sn-" + row[1], event)}
      >
        <td data-native-key={"inventory-sn-" + (row[1] + 1)}>
          <b
            className={ui.className("inventory-sn-" + (row[1] + 2), "mono")}
            data-native-key={"inventory-sn-" + (row[1] + 2)}
          >
            {ui.text("inventory-sn-" + (row[1] + 3), "TF439-2409-031")}
          </b>
        </td>
        <td data-native-key={"inventory-sn-" + (row[1] + 4)}>
          {ui.text("inventory-sn-" + (row[1] + 5), "Tecflame burner 439Kw")}
        </td>
        <td data-native-key={"inventory-sn-" + (row[1] + 6)}>
          <span
            className={ui.className("inventory-sn-" + (row[1] + 7), "pill active")}
            data-native-key={"inventory-sn-" + (row[1] + 7)}
          >
            {ui.text("inventory-sn-" + (row[1] + 8), "At customer")}
          </span>
        </td>
        <td data-native-key={"inventory-sn-" + (row[1] + 9)}>
          {ui.text("inventory-sn-" + (row[1] + 10), "KNR Constructions Ltd")}
          <span
            className={ui.className("inventory-sn-" + (row[1] + 11), "sub mono")}
            data-native-key={"inventory-sn-" + (row[1] + 11)}
          >
            {ui.text("inventory-sn-" + (row[1] + 12), "L-0398 · DC-0041")}
          </span>
        </td>
        <td data-native-key={"inventory-sn-" + (row[1] + 13)}>
          {ui.text("inventory-sn-" + (row[1] + 14), "20-Nov-2026")}
        </td>
        <td
          className={ui.className("inventory-sn-" + (row[1] + 15), "v101hist")}
          data-native-key={"inventory-sn-" + (row[1] + 15)}
        >
          <a
            href={"#"}
            data-v101doc={"OPN-0001"}
            className={ui.className("inventory-sn-" + (row[1] + 16), "mono")}
            data-native-key={"inventory-sn-" + (row[1] + 16)}
            onClick={(event) => ui.activate("inventory-sn-" + (row[1] + 16), event)}
          >
            {ui.text("inventory-sn-" + (row[1] + 17), "OPN-0001")}
          </a>
          {ui.text("inventory-sn-" + (row[1] + 18), " → ")}
          <a
            href={"#"}
            data-v101doc={"ISS-0041"}
            className={ui.className("inventory-sn-" + (row[1] + 19), "mono")}
            data-native-key={"inventory-sn-" + (row[1] + 19)}
            onClick={(event) => ui.activate("inventory-sn-" + (row[1] + 19), event)}
          >
            {ui.text("inventory-sn-" + (row[1] + 20), "DC-0041")}
          </a>
          {ui.text("inventory-sn-" + (row[1] + 21), " → ")}
          <a
            href={"#"}
            data-v101doc={"ISS-0041"}
            className={ui.className("inventory-sn-" + (row[1] + 22), "mono")}
            data-native-key={"inventory-sn-" + (row[1] + 22)}
            onClick={(event) => ui.activate("inventory-sn-" + (row[1] + 22), event)}
          >
            {ui.text("inventory-sn-" + (row[1] + 23), "DC-0041")}
          </a>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("inventory-sn-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"inventory-sn-" + row[1]}
        onClick={(event) => ui.activate("inventory-sn-" + row[1], event)}
      >
        <td data-native-key={"inventory-sn-" + (row[1] + 1)}>
          <b
            className={ui.className("inventory-sn-" + (row[1] + 2), "mono")}
            data-native-key={"inventory-sn-" + (row[1] + 2)}
          >
            {ui.text("inventory-sn-" + (row[1] + 3), "VR150-2405-022")}
          </b>
        </td>
        <td data-native-key={"inventory-sn-" + (row[1] + 4)}>
          {ui.text("inventory-sn-" + (row[1] + 5), "Vapo Right Heaterless Type LPG Vaporiser 150 Kg/hr")}
        </td>
        <td data-native-key={"inventory-sn-" + (row[1] + 6)}>
          <span
            className={ui.className("inventory-sn-" + (row[1] + 7), "pill v101blue")}
            data-native-key={"inventory-sn-" + (row[1] + 7)}
          >
            {ui.text("inventory-sn-" + (row[1] + 8), "In transit")}
          </span>
        </td>
        <td data-native-key={"inventory-sn-" + (row[1] + 9)}>
          <span
            className={ui.className("inventory-sn-" + (row[1] + 10), "muted")}
            data-native-key={"inventory-sn-" + (row[1] + 10)}
          >
            {ui.text("inventory-sn-" + (row[1] + 11), "—")}
          </span>
        </td>
        <td data-native-key={"inventory-sn-" + (row[1] + 12)}>
          <span
            className={ui.className("inventory-sn-" + (row[1] + 13), "muted")}
            data-native-key={"inventory-sn-" + (row[1] + 13)}
          >
            {ui.text("inventory-sn-" + (row[1] + 14), "—")}
          </span>
        </td>
        <td
          className={ui.className("inventory-sn-" + (row[1] + 15), "v101hist")}
          data-native-key={"inventory-sn-" + (row[1] + 15)}
        >
          <a
            href={"#"}
            data-v101doc={"OPN-0002"}
            className={ui.className("inventory-sn-" + (row[1] + 16), "mono")}
            data-native-key={"inventory-sn-" + (row[1] + 16)}
            onClick={(event) => ui.activate("inventory-sn-" + (row[1] + 16), event)}
          >
            {ui.text("inventory-sn-" + (row[1] + 17), "OPN-0002")}
          </a>
          {ui.text("inventory-sn-" + (row[1] + 18), " → ")}
          <a
            href={"#"}
            data-v101doc={"ISS-0042"}
            className={ui.className("inventory-sn-" + (row[1] + 19), "mono")}
            data-native-key={"inventory-sn-" + (row[1] + 19)}
            onClick={(event) => ui.activate("inventory-sn-" + (row[1] + 19), event)}
          >
            {ui.text("inventory-sn-" + (row[1] + 20), "DC-0042")}
          </a>
        </td>
      </tr>
    ),
]
