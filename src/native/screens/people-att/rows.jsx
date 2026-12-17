// Row renderers for this screen. Each entry in data.json is [variant, keyBase, ...values]:
// `variant` picks the layout below, `keyBase` is the ui key of the row's first element and
// the remaining values fill the cells. Keys are kept identical to the original design.
// These are plain render functions (not components) on purpose: ui.rows() reads the rows' children.

export const renderAItem1 = [
  (ui, row) => (
    <a
      key={row[1]}
      href={"#"}
      className={ui.className("people-att-" + row[1], "v4kp sm")}
      data-ppgo={row[2]}
      data-native-key={"people-att-" + row[1]}
      onClick={(event) => ui.activate("people-att-" + row[1], event)}
    >
      <small data-native-key={"people-att-" + (row[1] + 1)}>{ui.text("people-att-" + (row[1] + 2), row[3])}</small>
      <b className={ui.className("people-att-" + (row[1] + 3), row[4])} data-native-key={"people-att-" + (row[1] + 3)}>
        {ui.text("people-att-" + (row[1] + 4), row[5])}
      </b>
    </a>
  ),
]

export const renderRectItem2 = [
  (ui, row) => (
    <rect
      key={row[1]}
      x={row[2]}
      y={row[3]}
      width={"6"}
      height={"5"}
      rx={"1"}
      data-native-key={"people-att-" + row[1]}
    ></rect>
  ),
  (ui, row) => <path key={row[1]} d={"M12 7v4M5 16v-3h14v3"} data-native-key={"people-att-" + row[1]}></path>,
]

export const renderHeaderCell3 = [
  (ui, row) => (
    <th
      key={row[1]}
      data-native-key={"people-att-" + row[1]}
      onClick={(event) => ui.activate("people-att-" + row[1], event)}
    >
      {ui.text("people-att-" + (row[1] + 1), row[2])}
    </th>
  ),
  (ui, row) => (
    <th
      key={row[1]}
      data-native-key={"people-att-" + row[1]}
      onClick={(event) => ui.activate("people-att-" + row[1], event)}
    ></th>
  ),
]

export const renderTableRow4 = [
  (ui, row) =>
    ui.visible("people-att-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("people-att-" + row[1], "v4row")}
        data-ppp={row[2]}
        data-native-key={"people-att-" + row[1]}
        onClick={(event) => ui.activate("people-att-" + row[1], event)}
      >
        <td data-native-key={"people-att-" + (row[1] + 1)}>
          <span
            style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
            data-native-key={"people-att-" + (row[1] + 2)}
          >
            <span
              className={ui.className("people-att-" + (row[1] + 3), "avt")}
              title={row[3]}
              style={{
                background: row[4],
                width: "26px",
                height: "26px",
                fontSize: "10px",
              }}
              data-native-key={"people-att-" + (row[1] + 3)}
            >
              {ui.text("people-att-" + (row[1] + 4), row[5])}
            </span>
            <b data-native-key={"people-att-" + (row[1] + 5)}>{ui.text("people-att-" + (row[1] + 6), row[6])}</b>
          </span>
        </td>
        <td data-native-key={"people-att-" + (row[1] + 7)}>
          <span
            className={ui.className("people-att-" + (row[1] + 8), "v4att g")}
            data-native-key={"people-att-" + (row[1] + 8)}
          >
            {ui.text("people-att-" + (row[1] + 9), "Present")}
          </span>
        </td>
        <td data-native-key={"people-att-" + (row[1] + 10)}>{ui.text("people-att-" + (row[1] + 11), row[7])}</td>
        <td data-native-key={"people-att-" + (row[1] + 12)}>{ui.text("people-att-" + (row[1] + 13), row[8])}</td>
        <td data-native-key={"people-att-" + (row[1] + 14)}>{ui.text("people-att-" + (row[1] + 15), row[9])}</td>
        <td data-native-key={"people-att-" + (row[1] + 16)}>{ui.text("people-att-" + (row[1] + 17), row[10])}</td>
        <td style={{ textAlign: "right" }} data-native-key={"people-att-" + (row[1] + 18)}></td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("people-att-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("people-att-" + row[1], "v4row")}
        data-ppp={"Amit Patil"}
        data-native-key={"people-att-" + row[1]}
        onClick={(event) => ui.activate("people-att-" + row[1], event)}
      >
        <td data-native-key={"people-att-" + (row[1] + 1)}>
          <span
            style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
            data-native-key={"people-att-" + (row[1] + 2)}
          >
            <span
              className={ui.className("people-att-" + (row[1] + 3), "avt")}
              title={"Amit Patil"}
              style={{
                background: "#9D174D",
                width: "26px",
                height: "26px",
                fontSize: "10px",
              }}
              data-native-key={"people-att-" + (row[1] + 3)}
            >
              {ui.text("people-att-" + (row[1] + 4), "AP")}
            </span>
            <b data-native-key={"people-att-" + (row[1] + 5)}>{ui.text("people-att-" + (row[1] + 6), "Amit Patil")}</b>
          </span>
        </td>
        <td data-native-key={"people-att-" + (row[1] + 7)}>
          <span
            className={ui.className("people-att-" + (row[1] + 8), "v4att r")}
            data-native-key={"people-att-" + (row[1] + 8)}
          >
            {ui.text("people-att-" + (row[1] + 9), "Absent")}
          </span>
        </td>
        <td data-native-key={"people-att-" + (row[1] + 10)}>{ui.text("people-att-" + (row[1] + 11), "—")}</td>
        <td data-native-key={"people-att-" + (row[1] + 12)}>{ui.text("people-att-" + (row[1] + 13), "—")}</td>
        <td data-native-key={"people-att-" + (row[1] + 14)}>
          {ui.text("people-att-" + (row[1] + 15), "09:30 am · 15 min")}
        </td>
        <td data-native-key={"people-att-" + (row[1] + 16)}>{ui.text("people-att-" + (row[1] + 17), "—")}</td>
        <td style={{ textAlign: "right" }} data-native-key={"people-att-" + (row[1] + 18)}>
          <button
            className={ui.className("people-att-" + (row[1] + 19), "btn sm")}
            data-ppreg={"Amit Patil"}
            type={"button"}
            data-native-key={"people-att-" + (row[1] + 19)}
            onClick={(event) => ui.activate("people-att-" + (row[1] + 19), event)}
          >
            {ui.text("people-att-" + (row[1] + 20), "Regularise")}
          </button>
        </td>
      </tr>
    ),
]

export const renderRectItem5 = [
  (ui, row) => (
    <rect key={row[1]} x={row[2]} y={row[3]} width={"7"} height={"7"} data-native-key={"people-att-" + row[1]}></rect>
  ),
]

export const renderPathItem6 = [
  (ui, row) => <path key={row[1]} d={"M3 3v18h18"} data-native-key={"people-att-" + row[1]}></path>,
  (ui, row) => (
    <rect
      key={row[1]}
      x={row[2]}
      y={row[3]}
      width={"3"}
      height={row[4]}
      data-native-key={"people-att-" + row[1]}
    ></rect>
  ),
]

export const renderAItem7 = [
  (ui, row) => (
    <a
      key={row[1]}
      href={"#"}
      className={ui.className("people-att-" + row[1], "v4kp sm")}
      data-ppgo={row[2]}
      data-native-key={"people-att-" + row[1]}
      onClick={(event) => ui.activate("people-att-" + row[1], event)}
    >
      <small data-native-key={"people-att-" + (row[1] + 1)}>{ui.text("people-att-" + (row[1] + 2), row[3])}</small>
      <b className={ui.className("people-att-" + (row[1] + 3), row[4])} data-native-key={"people-att-" + (row[1] + 3)}>
        {ui.text("people-att-" + (row[1] + 4), row[5])}
      </b>
    </a>
  ),
]

export const renderRectItem8 = [
  (ui, row) => (
    <rect
      key={row[1]}
      x={row[2]}
      y={row[3]}
      width={"6"}
      height={"5"}
      rx={"1"}
      data-native-key={"people-att-" + row[1]}
    ></rect>
  ),
  (ui, row) => <path key={row[1]} d={"M12 7v4M5 16v-3h14v3"} data-native-key={"people-att-" + row[1]}></path>,
]

export const renderHeaderCell9 = [
  (ui, row) => (
    <th
      key={row[1]}
      data-native-key={"people-att-" + row[1]}
      onClick={(event) => ui.activate("people-att-" + row[1], event)}
    >
      {ui.text("people-att-" + (row[1] + 1), row[2])}
    </th>
  ),
  (ui, row) => (
    <th
      key={row[1]}
      data-native-key={"people-att-" + row[1]}
      onClick={(event) => ui.activate("people-att-" + row[1], event)}
    ></th>
  ),
]

export const renderTableRow10 = [
  (ui, row) =>
    ui.visible("people-att-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("people-att-" + row[1], "v4row")}
        data-ppp={row[2]}
        data-native-key={"people-att-" + row[1]}
        onClick={(event) => ui.activate("people-att-" + row[1], event)}
      >
        <td data-native-key={"people-att-" + (row[1] + 1)}>
          <span
            style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
            data-native-key={"people-att-" + (row[1] + 2)}
          >
            <span
              className={ui.className("people-att-" + (row[1] + 3), "avt")}
              title={row[3]}
              style={{
                background: row[4],
                width: "26px",
                height: "26px",
                fontSize: "10px",
              }}
              data-native-key={"people-att-" + (row[1] + 3)}
            >
              {ui.text("people-att-" + (row[1] + 4), row[5])}
            </span>
            <b data-native-key={"people-att-" + (row[1] + 5)}>{ui.text("people-att-" + (row[1] + 6), row[6])}</b>
          </span>
        </td>
        <td data-native-key={"people-att-" + (row[1] + 7)}>
          <span
            className={ui.className("people-att-" + (row[1] + 8), "v4att g")}
            data-native-key={"people-att-" + (row[1] + 8)}
          >
            {ui.text("people-att-" + (row[1] + 9), "Present")}
          </span>
        </td>
        <td data-native-key={"people-att-" + (row[1] + 10)}>{ui.text("people-att-" + (row[1] + 11), row[7])}</td>
        <td data-native-key={"people-att-" + (row[1] + 12)}>{ui.text("people-att-" + (row[1] + 13), row[8])}</td>
        <td data-native-key={"people-att-" + (row[1] + 14)}>{ui.text("people-att-" + (row[1] + 15), row[9])}</td>
        <td data-native-key={"people-att-" + (row[1] + 16)}>{ui.text("people-att-" + (row[1] + 17), row[10])}</td>
        <td style={{ textAlign: "right" }} data-native-key={"people-att-" + (row[1] + 18)}></td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("people-att-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("people-att-" + row[1], "v4row")}
        data-ppp={"Amit Patil"}
        data-native-key={"people-att-" + row[1]}
        onClick={(event) => ui.activate("people-att-" + row[1], event)}
      >
        <td data-native-key={"people-att-" + (row[1] + 1)}>
          <span
            style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
            data-native-key={"people-att-" + (row[1] + 2)}
          >
            <span
              className={ui.className("people-att-" + (row[1] + 3), "avt")}
              title={"Amit Patil"}
              style={{
                background: "#9D174D",
                width: "26px",
                height: "26px",
                fontSize: "10px",
              }}
              data-native-key={"people-att-" + (row[1] + 3)}
            >
              {ui.text("people-att-" + (row[1] + 4), "AP")}
            </span>
            <b data-native-key={"people-att-" + (row[1] + 5)}>{ui.text("people-att-" + (row[1] + 6), "Amit Patil")}</b>
          </span>
        </td>
        <td data-native-key={"people-att-" + (row[1] + 7)}>
          <span
            className={ui.className("people-att-" + (row[1] + 8), "v4att r")}
            data-native-key={"people-att-" + (row[1] + 8)}
          >
            {ui.text("people-att-" + (row[1] + 9), "Absent")}
          </span>
        </td>
        <td data-native-key={"people-att-" + (row[1] + 10)}>{ui.text("people-att-" + (row[1] + 11), "—")}</td>
        <td data-native-key={"people-att-" + (row[1] + 12)}>{ui.text("people-att-" + (row[1] + 13), "—")}</td>
        <td data-native-key={"people-att-" + (row[1] + 14)}>
          {ui.text("people-att-" + (row[1] + 15), "09:30 am · 15 min")}
        </td>
        <td data-native-key={"people-att-" + (row[1] + 16)}>{ui.text("people-att-" + (row[1] + 17), "—")}</td>
        <td style={{ textAlign: "right" }} data-native-key={"people-att-" + (row[1] + 18)}>
          <button
            className={ui.className("people-att-" + (row[1] + 19), "btn sm")}
            data-ppreg={"Amit Patil"}
            type={"button"}
            data-native-key={"people-att-" + (row[1] + 19)}
            onClick={(event) => ui.activate("people-att-" + (row[1] + 19), event)}
          >
            {ui.text("people-att-" + (row[1] + 20), "Regularise")}
          </button>
        </td>
      </tr>
    ),
]
