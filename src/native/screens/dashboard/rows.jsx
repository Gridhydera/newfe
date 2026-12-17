// Row renderers for this screen. Each entry in data.json is [variant, keyBase, ...values]:
// `variant` picks the layout below, `keyBase` is the ui key of the row's first element and
// the remaining values fill the cells. Keys are kept identical to the original design.
// These are plain render functions (not components) on purpose: ui.rows() reads the rows' children.

export const renderRectItem1 = [
  (ui, row) => (
    <rect key={row[1]} x={row[2]} y={row[3]} width={"7"} height={"7"} data-native-key={"dashboard-" + row[1]}></rect>
  ),
]

export const renderPathItem2 = [
  (ui, row) => <path key={row[1]} d={"M3 3v18h18"} data-native-key={"dashboard-" + row[1]}></path>,
  (ui, row) => (
    <rect key={row[1]} x={row[2]} y={row[3]} width={"3"} height={row[4]} data-native-key={"dashboard-" + row[1]}></rect>
  ),
]

export const renderOption3 = [
  (ui, row) => (
    <option key={row[1]} value={row[2]} data-native-key={"dashboard-" + row[1]}>
      {ui.text("dashboard-" + (row[1] + 1), row[3])}
    </option>
  ),
  (ui, row) => (
    <option key={row[1]} value="12" data-native-key={"dashboard-" + row[1]}>
      {ui.text("dashboard-" + (row[1] + 1), "Last 12 months")}
    </option>
  ),
]

export const renderAItem4 = [
  (ui, row) => (
    <a
      key={row[1]}
      href={"#"}
      className={ui.className("dashboard-" + row[1], "v4kp")}
      data-dbopen={"reports"}
      title={"Opens Reports"}
      data-native-key={"dashboard-" + row[1]}
      onClick={(event) => ui.activate("dashboard-" + row[1], event)}
    >
      <i
        className={ui.className("dashboard-" + (row[1] + 1), row[2])}
        data-native-key={"dashboard-" + (row[1] + 1)}
      ></i>
      <small data-native-key={"dashboard-" + (row[1] + 2)}>{ui.text("dashboard-" + (row[1] + 3), row[3])}</small>
      <b data-native-key={"dashboard-" + (row[1] + 4)}>{ui.text("dashboard-" + (row[1] + 5), row[4])}</b>
      <div data-native-key={"dashboard-" + (row[1] + 6)}>
        <span
          className={ui.className("dashboard-" + (row[1] + 7), "dl up")}
          data-native-key={"dashboard-" + (row[1] + 7)}
        >
          {ui.text("dashboard-" + (row[1] + 8), row[5])}
        </span>
        {ui.text("dashboard-" + (row[1] + 9), " ")}
        <span
          className={ui.className("dashboard-" + (row[1] + 10), "dl")}
          data-native-key={"dashboard-" + (row[1] + 10)}
        >
          {ui.text("dashboard-" + (row[1] + 11), "vs previous 6 months")}
        </span>
      </div>
      <svg
        className={ui.className("dashboard-" + (row[1] + 12), "v4spk")}
        width={"88"}
        height={"26"}
        viewBox={"0 0 88 26"}
        aria-hidden={"true"}
        data-native-key={"dashboard-" + (row[1] + 12)}
      >
        <polyline
          fill={"none"}
          stroke={"#1B5E3F"}
          strokeWidth={"1.6"}
          points={ui.dashboardSparkline(row[6])}
          data-native-key={"dashboard-" + (row[1] + 13)}
        ></polyline>
      </svg>
    </a>
  ),
  (ui, row) => (
    <a
      key={row[1]}
      href={"#"}
      className={ui.className("dashboard-" + row[1], "v4kp")}
      data-dbopen={"reports"}
      title={"Opens Reports"}
      data-native-key={"dashboard-" + row[1]}
      onClick={(event) => ui.activate("dashboard-" + row[1], event)}
    >
      <i
        className={ui.className("dashboard-" + (row[1] + 1), "v4bar3")}
        data-native-key={"dashboard-" + (row[1] + 1)}
      ></i>
      <small data-native-key={"dashboard-" + (row[1] + 2)}>
        {ui.text("dashboard-" + (row[1] + 3), "Saving pipeline / yr")}
      </small>
      <b data-native-key={"dashboard-" + (row[1] + 4)}>{ui.text("dashboard-" + (row[1] + 5), "₹69.1 Cr")}</b>
      <div data-native-key={"dashboard-" + (row[1] + 6)}>
        <span
          className={ui.className("dashboard-" + (row[1] + 7), "dl up")}
          data-native-key={"dashboard-" + (row[1] + 7)}
        >
          {ui.text("dashboard-" + (row[1] + 8), "▲ 62 %")}
        </span>
        {ui.text("dashboard-" + (row[1] + 9), " ")}
        <span
          className={ui.className("dashboard-" + (row[1] + 10), "dl")}
          data-native-key={"dashboard-" + (row[1] + 10)}
        >
          {ui.text("dashboard-" + (row[1] + 11), "vs previous 6 months")}
        </span>
      </div>
      <svg
        className={ui.className("dashboard-" + (row[1] + 12), "v4spk")}
        width={"88"}
        height={"26"}
        viewBox={"0 0 88 26"}
        aria-hidden={"true"}
        data-native-key={"dashboard-" + (row[1] + 12)}
      >
        <polyline
          fill={"none"}
          stroke={"#1B5E3F"}
          strokeWidth={"1.6"}
          points={ui.dashboardSparkline("saving")}
          data-native-key={"dashboard-" + (row[1] + 13)}
        ></polyline>
      </svg>
    </a>
  ),
]

export const renderLineItem5 = [
  (ui, row) => (
    <line
      key={row[1]}
      x1={"0"}
      x2={"560"}
      y1={row[2]}
      y2={row[3]}
      stroke={"#EBE2CD"}
      data-native-key={"dashboard-" + row[1]}
    ></line>
  ),
  (ui, row) => (
    <text key={row[1]} x={"2"} y={row[2]} fontSize={"9"} fill={"#8A847C"} data-native-key={"dashboard-" + row[1]}>
      {ui.text("dashboard-" + (row[1] + 1), row[3])}
    </text>
  ),
  (ui, row) => (
    <polyline
      key={row[1]}
      fill={"none"}
      stroke={row[2]}
      strokeWidth={"2"}
      points={ui.dashboardLinePoints(row[3])}
      data-native-key={"dashboard-" + row[1]}
    ></polyline>
  ),
  (ui, row) => (
    <text
      key={row[1]}
      x={row[2]}
      y={"170"}
      fontSize={"9"}
      fill={"#8A847C"}
      textAnchor={"middle"}
      data-native-key={"dashboard-" + row[1]}
    >
      {ui.text("dashboard-" + (row[1] + 1), row[3])}
    </text>
  ),
]

export const renderTableRow6 = [
  (ui, row) => (
    <tr
      key={row[1]}
      data-native-key={"dashboard-" + row[1]}
      onClick={(event) => ui.activate("dashboard-" + row[1], event)}
    >
      <th
        data-native-key={"dashboard-" + (row[1] + 1)}
        onClick={(event) => ui.activate("dashboard-" + (row[1] + 1), event)}
      >
        {ui.text("dashboard-" + (row[1] + 2), "Sales engineer")}
      </th>
      <th
        data-native-key={"dashboard-" + (row[1] + 3)}
        onClick={(event) => ui.activate("dashboard-" + (row[1] + 3), event)}
      >
        {ui.text("dashboard-" + (row[1] + 4), "State")}
      </th>
      <th
        className={ui.className("dashboard-" + (row[1] + 5), "r")}
        data-native-key={"dashboard-" + (row[1] + 5)}
        onClick={(event) => ui.activate("dashboard-" + (row[1] + 5), event)}
      >
        {ui.text("dashboard-" + (row[1] + 6), "Leads")}
      </th>
      <th
        className={ui.className("dashboard-" + (row[1] + 7), "r")}
        data-native-key={"dashboard-" + (row[1] + 7)}
        onClick={(event) => ui.activate("dashboard-" + (row[1] + 7), event)}
      >
        {ui.text("dashboard-" + (row[1] + 8), "Proposals")}
      </th>
      <th
        className={ui.className("dashboard-" + (row[1] + 9), "r")}
        data-native-key={"dashboard-" + (row[1] + 9)}
        onClick={(event) => ui.activate("dashboard-" + (row[1] + 9), event)}
      >
        {ui.text("dashboard-" + (row[1] + 10), "Won")}
      </th>
      <th
        className={ui.className("dashboard-" + (row[1] + 11), "r")}
        data-native-key={"dashboard-" + (row[1] + 11)}
        onClick={(event) => ui.activate("dashboard-" + (row[1] + 11), event)}
      >
        {ui.text("dashboard-" + (row[1] + 12), "Win rate")}
      </th>
      <th
        className={ui.className("dashboard-" + (row[1] + 13), "r")}
        data-native-key={"dashboard-" + (row[1] + 13)}
        onClick={(event) => ui.activate("dashboard-" + (row[1] + 13), event)}
      >
        {ui.text("dashboard-" + (row[1] + 14), "Visits")}
      </th>
    </tr>
  ),
  (ui, row) =>
    ui.visible("dashboard-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("dashboard-" + row[1], "v4row")}
        data-dbp={row[2]}
        data-native-key={"dashboard-" + row[1]}
        onClick={(event) => ui.activate("dashboard-" + row[1], event)}
      >
        <td data-native-key={"dashboard-" + (row[1] + 1)}>
          <span
            style={{ display: "inline-flex", gap: "8px", alignItems: "center" }}
            data-native-key={"dashboard-" + (row[1] + 2)}
          >
            <span
              className={ui.className("dashboard-" + (row[1] + 3), "avt")}
              title={row[3]}
              style={{
                background: row[4],
                width: "22px",
                height: "22px",
                fontSize: "8px",
              }}
              data-native-key={"dashboard-" + (row[1] + 3)}
            >
              {ui.text("dashboard-" + (row[1] + 4), row[5])}
            </span>
            <b data-native-key={"dashboard-" + (row[1] + 5)}>{ui.text("dashboard-" + (row[1] + 6), row[6])}</b>
          </span>
        </td>
        <td data-native-key={"dashboard-" + (row[1] + 7)}>{ui.text("dashboard-" + (row[1] + 8), row[7])}</td>
        <td className={ui.className("dashboard-" + (row[1] + 9), "r")} data-native-key={"dashboard-" + (row[1] + 9)}>
          {ui.text("dashboard-" + (row[1] + 10), row[8])}
        </td>
        <td className={ui.className("dashboard-" + (row[1] + 11), "r")} data-native-key={"dashboard-" + (row[1] + 11)}>
          {ui.text("dashboard-" + (row[1] + 12), row[9])}
        </td>
        <td className={ui.className("dashboard-" + (row[1] + 13), "r")} data-native-key={"dashboard-" + (row[1] + 13)}>
          {ui.text("dashboard-" + (row[1] + 14), row[10])}
        </td>
        <td className={ui.className("dashboard-" + (row[1] + 15), "r")} data-native-key={"dashboard-" + (row[1] + 15)}>
          {ui.text("dashboard-" + (row[1] + 16), row[11])}
        </td>
        <td className={ui.className("dashboard-" + (row[1] + 17), "r")} data-native-key={"dashboard-" + (row[1] + 17)}>
          {ui.text("dashboard-" + (row[1] + 18), row[12])}
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("dashboard-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("dashboard-" + row[1], "v4row")}
        data-dbp={row[2]}
        data-native-key={"dashboard-" + row[1]}
        onClick={(event) => ui.activate("dashboard-" + row[1], event)}
      >
        <td data-native-key={"dashboard-" + (row[1] + 1)}>
          <span
            style={{ display: "inline-flex", gap: "8px", alignItems: "center" }}
            data-native-key={"dashboard-" + (row[1] + 2)}
          >
            <span
              className={ui.className("dashboard-" + (row[1] + 3), "avt")}
              title={row[3]}
              style={{
                background: row[4],
                width: "22px",
                height: "22px",
                fontSize: "8px",
              }}
              data-native-key={"dashboard-" + (row[1] + 3)}
            >
              {ui.text("dashboard-" + (row[1] + 4), row[5])}
            </span>
            <b data-native-key={"dashboard-" + (row[1] + 5)}>{ui.text("dashboard-" + (row[1] + 6), row[6])}</b>
          </span>
        </td>
        <td data-native-key={"dashboard-" + (row[1] + 7)}>{ui.text("dashboard-" + (row[1] + 8), row[7])}</td>
        <td className={ui.className("dashboard-" + (row[1] + 9), "r")} data-native-key={"dashboard-" + (row[1] + 9)}>
          {ui.text("dashboard-" + (row[1] + 10), row[8])}
        </td>
        <td className={ui.className("dashboard-" + (row[1] + 11), "r")} data-native-key={"dashboard-" + (row[1] + 11)}>
          {ui.text("dashboard-" + (row[1] + 12), row[9])}
        </td>
        <td className={ui.className("dashboard-" + (row[1] + 13), "r")} data-native-key={"dashboard-" + (row[1] + 13)}>
          {ui.text("dashboard-" + (row[1] + 14), "6")}
        </td>
        <td className={ui.className("dashboard-" + (row[1] + 15), "r")} data-native-key={"dashboard-" + (row[1] + 15)}>
          {ui.text("dashboard-" + (row[1] + 16), row[10])}
        </td>
        <td className={ui.className("dashboard-" + (row[1] + 17), "r")} data-native-key={"dashboard-" + (row[1] + 17)}>
          {ui.text("dashboard-" + (row[1] + 18), row[11])}
        </td>
      </tr>
    ),
]

export const renderDivItem7 = [
  (ui, row) => (
    <div key={row[1]} className={ui.className("dashboard-" + row[1], "v4fr")} data-native-key={"dashboard-" + row[1]}>
      <span data-native-key={"dashboard-" + (row[1] + 1)}>{ui.text("dashboard-" + (row[1] + 2), "New")}</span>
      <div data-native-key={"dashboard-" + (row[1] + 3)}>
        <i style={{ width: "100%", background: "#86b59c" }} data-native-key={"dashboard-" + (row[1] + 4)}></i>
      </div>
      <b data-native-key={"dashboard-" + (row[1] + 5)}>{ui.text("dashboard-" + (row[1] + 6), "292")}</b>
      <small data-native-key={"dashboard-" + (row[1] + 7)}></small>
    </div>
  ),
  (ui, row) => (
    <div key={row[1]} className={ui.className("dashboard-" + row[1], "v4fr")} data-native-key={"dashboard-" + row[1]}>
      <span data-native-key={"dashboard-" + (row[1] + 1)}>{ui.text("dashboard-" + (row[1] + 2), row[2])}</span>
      <div data-native-key={"dashboard-" + (row[1] + 3)}>
        <i style={{ width: row[3], background: row[4] }} data-native-key={"dashboard-" + (row[1] + 4)}></i>
      </div>
      <b data-native-key={"dashboard-" + (row[1] + 5)}>{ui.text("dashboard-" + (row[1] + 6), row[5])}</b>
      <small data-native-key={"dashboard-" + (row[1] + 7)}>{ui.text("dashboard-" + (row[1] + 8), row[6])}</small>
    </div>
  ),
  (ui, row) => (
    <div key={row[1]} className={ui.className("dashboard-" + row[1], "v4fr")} data-native-key={"dashboard-" + row[1]}>
      <span data-native-key={"dashboard-" + (row[1] + 1)}>
        {ui.text("dashboard-" + (row[1] + 2), "Proposal & negotiation")}
      </span>
      <div data-native-key={"dashboard-" + (row[1] + 3)}>
        <i
          style={{ width: "30.82191780821918%", background: "#1b5e3f" }}
          data-native-key={"dashboard-" + (row[1] + 4)}
        ></i>
      </div>
      <b data-native-key={"dashboard-" + (row[1] + 5)}>{ui.text("dashboard-" + (row[1] + 6), "90")}</b>
      <small data-native-key={"dashboard-" + (row[1] + 7)}>{ui.text("dashboard-" + (row[1] + 8), "70 %")}</small>
    </div>
  ),
]
