// Row renderers for this screen. Each entry in data.json is [variant, keyBase, ...values]:
// `variant` picks the layout below, `keyBase` is the ui key of the row's first element and
// the remaining values fill the cells. Keys are kept identical to the original design.
// These are plain render functions (not components) on purpose: ui.rows() reads the rows' children.

export const renderRectItem1 = [
  (ui, row) => (
    <rect key={row[1]} x={row[2]} y={row[3]} width={"7"} height={"7"} data-native-key={"report-4-" + row[1]}></rect>
  ),
]

export const renderPathItem2 = [
  (ui, row) => <path key={row[1]} d={"M3 3v18h18"} data-native-key={"report-4-" + row[1]}></path>,
  (ui, row) => (
    <rect key={row[1]} x={row[2]} y={row[3]} width={"3"} height={row[4]} data-native-key={"report-4-" + row[1]}></rect>
  ),
]

export const renderDivItem3 = [
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("report-4-" + row[1], "v7libi")}
      data-q={row[2]}
      data-native-key={"report-4-" + row[1]}
      onClick={(event) => ui.activate("report-4-" + row[1], event)}
    >
      <div className={ui.className("report-4-" + (row[1] + 1), "n")} data-native-key={"report-4-" + (row[1] + 1)}>
        {ui.text("report-4-" + (row[1] + 2), row[3])}
      </div>
      <div className={ui.className("report-4-" + (row[1] + 3), "b")} data-native-key={"report-4-" + (row[1] + 3)}>
        <b data-native-key={"report-4-" + (row[1] + 4)}>{ui.text("report-4-" + (row[1] + 5), row[4])}</b>
        <small data-native-key={"report-4-" + (row[1] + 6)}>{ui.text("report-4-" + (row[1] + 7), row[5])}</small>
        <span
          className={ui.className("report-4-" + (row[1] + 8), "rv-open")}
          data-native-key={"report-4-" + (row[1] + 8)}
        >
          {ui.text("report-4-" + (row[1] + 9), "Open report ›")}
        </span>
      </div>
    </div>
  ),
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("report-4-" + row[1], "v7libi")}
      data-q={row[2]}
      data-native-key={"report-4-" + row[1]}
      onClick={(event) => ui.activate("report-4-" + row[1], event)}
    >
      <div className={ui.className("report-4-" + (row[1] + 1), "n")} data-native-key={"report-4-" + (row[1] + 1)}>
        {ui.text("report-4-" + (row[1] + 2), row[3])}
      </div>
      <div className={ui.className("report-4-" + (row[1] + 3), "b")} data-native-key={"report-4-" + (row[1] + 3)}>
        <b data-native-key={"report-4-" + (row[1] + 4)}>{ui.text("report-4-" + (row[1] + 5), row[4])}</b>
        <small data-native-key={"report-4-" + (row[1] + 6)}>{ui.text("report-4-" + (row[1] + 7), row[5])}</small>
        <span
          className={ui.className("report-4-" + (row[1] + 8), "rv-open")}
          data-native-key={"report-4-" + (row[1] + 8)}
        >
          {ui.text("report-4-" + (row[1] + 9), "Open report ›")}
        </span>
      </div>
    </div>
  ),
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("report-4-" + row[1], "v7libi")}
      data-adm={"1"}
      hidden={true}
      data-q={
        "retail margin (admin only) admin only — do not share with managers or members. margin per cylinder line after the discount we offer, and the margin that sets each retail score."
      }
      data-native-key={"report-4-" + row[1]}
      onClick={(event) => ui.activate("report-4-" + row[1], event)}
    >
      <div className={ui.className("report-4-" + (row[1] + 1), "n")} data-native-key={"report-4-" + (row[1] + 1)}>
        {ui.text("report-4-" + (row[1] + 2), "17")}
      </div>
      <div className={ui.className("report-4-" + (row[1] + 3), "b")} data-native-key={"report-4-" + (row[1] + 3)}>
        <b data-native-key={"report-4-" + (row[1] + 4)}>
          {ui.text("report-4-" + (row[1] + 5), "Retail margin (Admin only)")}
        </b>
        <small data-native-key={"report-4-" + (row[1] + 6)}>
          {ui.text(
            "report-4-" + (row[1] + 7),
            "ADMIN ONLY — do not share with Managers or Members. Margin per cylinder line after the discount we offer, and the margin that sets each retail score.",
          )}
        </small>
        <span
          className={ui.className("report-4-" + (row[1] + 8), "rv-open")}
          data-native-key={"report-4-" + (row[1] + 8)}
        >
          {ui.text("report-4-" + (row[1] + 9), "Open report ›")}
        </span>
      </div>
    </div>
  ),
]

export const renderOption4 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"report-4-" + row[1]}>
      {ui.text("report-4-" + (row[1] + 1), row[2])}
    </option>
  ),
  (ui, row) => (
    <option key={row[1]} data-native-key={"report-4-" + row[1]}>
      {ui.text("report-4-" + (row[1] + 1), "Last 12 months")}
    </option>
  ),
]

export const renderOption5 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"report-4-" + row[1]}>
      {ui.text("report-4-" + (row[1] + 1), row[2])}
    </option>
  ),
  (ui, row) => (
    <option key={row[1]} data-native-key={"report-4-" + row[1]}>
      {ui.text("report-4-" + (row[1] + 1), "Andhra Pradesh")}
    </option>
  ),
]

export const renderOption6 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"report-4-" + row[1]}>
      {ui.text("report-4-" + (row[1] + 1), "All engineers")}
    </option>
  ),
  (ui, row) => (
    <option key={row[1]} data-native-key={"report-4-" + row[1]}>
      {ui.text("report-4-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderDivItem7 = [
  (ui, row) => (
    <div key={row[1]} className={ui.className("report-4-" + row[1], "rk")} data-native-key={"report-4-" + row[1]}>
      <div className={ui.className("report-4-" + (row[1] + 1), "l")} data-native-key={"report-4-" + (row[1] + 1)}>
        {ui.text("report-4-" + (row[1] + 2), row[2])}
      </div>
      <div className={ui.className("report-4-" + (row[1] + 3), "v")} data-native-key={"report-4-" + (row[1] + 3)}>
        {ui.text("report-4-" + (row[1] + 4), row[3])}
      </div>
      <div className={ui.className("report-4-" + (row[1] + 5), "s")} data-native-key={"report-4-" + (row[1] + 5)}>
        <span className={ui.className("report-4-" + (row[1] + 6), "dl")} data-native-key={"report-4-" + (row[1] + 6)}>
          {ui.text("report-4-" + (row[1] + 7), row[4])}
        </span>
      </div>
      <svg
        viewBox={"0 0 84 28"}
        width={"84"}
        height={"28"}
        className={ui.className("report-4-" + (row[1] + 8), "kpi-sp")}
        data-native-key={"report-4-" + (row[1] + 8)}
      >
        <polyline
          points={row[5]}
          fill={"none"}
          stroke={"#9A958A"}
          strokeWidth={"2"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key={"report-4-" + (row[1] + 9)}
        ></polyline>
        <circle
          cx={"82"}
          cy={row[6]}
          r={"3.5"}
          fill={"#1B5E3F"}
          stroke={"#fff"}
          strokeWidth={"2"}
          data-native-key={"report-4-" + (row[1] + 10)}
        ></circle>
      </svg>
    </div>
  ),
  (ui, row) => (
    <div key={row[1]} className={ui.className("report-4-" + row[1], "rk")} data-native-key={"report-4-" + row[1]}>
      <div className={ui.className("report-4-" + (row[1] + 1), "l")} data-native-key={"report-4-" + (row[1] + 1)}>
        {ui.text("report-4-" + (row[1] + 2), row[2])}
      </div>
      <div className={ui.className("report-4-" + (row[1] + 3), "v")} data-native-key={"report-4-" + (row[1] + 3)}>
        {ui.text("report-4-" + (row[1] + 4), row[3])}
      </div>
      <div className={ui.className("report-4-" + (row[1] + 5), "s")} data-native-key={"report-4-" + (row[1] + 5)}>
        <span className={ui.className("report-4-" + (row[1] + 6), "dl")} data-native-key={"report-4-" + (row[1] + 6)}>
          {ui.text("report-4-" + (row[1] + 7), row[4])}
        </span>
      </div>
      <svg
        viewBox={"0 0 84 28"}
        width={"84"}
        height={"28"}
        className={ui.className("report-4-" + (row[1] + 8), "kpi-sp")}
        data-native-key={"report-4-" + (row[1] + 8)}
      >
        <polyline
          points={row[5]}
          fill={"none"}
          stroke={"#9A958A"}
          strokeWidth={"2"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key={"report-4-" + (row[1] + 9)}
        ></polyline>
        <circle
          cx={"82"}
          cy={row[6]}
          r={"3.5"}
          fill={"#1B5E3F"}
          stroke={"#fff"}
          strokeWidth={"2"}
          data-native-key={"report-4-" + (row[1] + 10)}
        ></circle>
      </svg>
    </div>
  ),
]

export const renderLineItem8 = [
  (ui, row) => (
    <line
      key={row[1]}
      x1={"38"}
      x2={"502"}
      y1={row[2]}
      y2={row[3]}
      stroke={"#EBE2CD"}
      data-native-key={"report-4-" + row[1]}
    ></line>
  ),
  (ui, row) => (
    <text
      key={row[1]}
      x={row[2]}
      y={row[3]}
      fontSize={"10.5"}
      fill={"#8A847C"}
      textAnchor={row[4]}
      data-native-key={"report-4-" + row[1]}
    >
      {ui.text("report-4-" + (row[1] + 1), row[5])}
    </text>
  ),
  (ui, row) => (
    <polyline
      key={row[1]}
      points={row[2]}
      fill={"none"}
      stroke={row[3]}
      strokeWidth={"2"}
      strokeLinejoin={"round"}
      strokeLinecap={"round"}
      data-native-key={"report-4-" + row[1]}
    ></polyline>
  ),
  (ui, row) => (
    <circle
      key={row[1]}
      cx={"502"}
      cy={row[2]}
      r={"4"}
      fill={row[3]}
      stroke={"#FFFFFF"}
      strokeWidth={"2"}
      data-native-key={"report-4-" + row[1]}
    ></circle>
  ),
  (ui, row) => (
    <text
      key={row[1]}
      x={"511"}
      y={row[2]}
      fontSize={"11"}
      fill={"#1F2421"}
      textAnchor={"start"}
      fontWeight={"600"}
      data-native-key={"report-4-" + row[1]}
    >
      {ui.text("report-4-" + (row[1] + 1), row[3])}
    </text>
  ),
  (ui, row) => (
    <line
      key={row[1]}
      className={ui.className("report-4-" + row[1], "xh")}
      x1={"0"}
      x2={"0"}
      y1={"14"}
      y2={"208"}
      stroke={"#8A847C"}
      strokeWidth={"1"}
      style={{ display: "none" }}
      data-native-key={"report-4-" + row[1]}
    ></line>
  ),
  (ui, row) => (
    <g key={row[1]} className={ui.className("report-4-" + row[1], "xd")} data-native-key={"report-4-" + row[1]}></g>
  ),
  (ui, row) => (
    <rect
      key={row[1]}
      className={ui.className("report-4-" + row[1], "xhit")}
      x={"38"}
      y={"14"}
      width={"464"}
      height={"194"}
      fill={"transparent"}
      data-native-key={"report-4-" + row[1]}
    ></rect>
  ),
]

export const renderTableRow9 = [
  (ui, row) =>
    ui.visible("report-4-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-4-" + row[1]}
        onClick={(event) => ui.activate("report-4-" + row[1], event)}
      >
        <td data-native-key={"report-4-" + (row[1] + 1)}>{ui.text("report-4-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-4-" + (row[1] + 3)}>{ui.text("report-4-" + (row[1] + 4), row[3])}</td>
        <td data-native-key={"report-4-" + (row[1] + 5)}>{ui.text("report-4-" + (row[1] + 6), row[4])}</td>
      </tr>
    ),
]

export const renderGItem10 = [
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-4-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={"53"}
      data-tn={"all leads created in the range"}
      data-tt={"New"}
      data-tc={"#86b59c"}
      data-native-key={"report-4-" + row[1]}
      onClick={(event) => ui.activate("report-4-" + row[1], event)}
    >
      <rect
        x={"0"}
        y={"3"}
        width={"560"}
        height={"30"}
        fill={"transparent"}
        data-native-key={"report-4-" + (row[1] + 1)}
      ></rect>
      <text
        x={"0"}
        y={"20"}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        data-native-key={"report-4-" + (row[1] + 2)}
      >
        {ui.text("report-4-" + (row[1] + 3), "New")}
      </text>
      <path
        d={"M158 6h129.56a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-129.56z"}
        fill={"#86b59c"}
        data-native-key={"report-4-" + (row[1] + 4)}
      ></path>
      <text
        x={"299.56"}
        y={"20"}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        fontWeight={"600"}
        data-native-key={"report-4-" + (row[1] + 5)}
      >
        {ui.text("report-4-" + (row[1] + 6), "53")}
      </text>
    </g>
  ),
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-4-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={row[2]}
      data-tn={row[3]}
      data-tt={row[4]}
      data-tc={row[5]}
      data-native-key={"report-4-" + row[1]}
      onClick={(event) => ui.activate("report-4-" + row[1], event)}
    >
      <rect
        x={"0"}
        y={row[6]}
        width={"560"}
        height={"30"}
        fill={"transparent"}
        data-native-key={"report-4-" + (row[1] + 1)}
      ></rect>
      <text
        x={"0"}
        y={row[7]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        data-native-key={"report-4-" + (row[1] + 2)}
      >
        {ui.text("report-4-" + (row[1] + 3), row[8])}
      </text>
      <path d={row[9]} fill={row[10]} data-native-key={"report-4-" + (row[1] + 4)}></path>
      <text
        x={row[11]}
        y={row[12]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        fontWeight={"600"}
        data-native-key={"report-4-" + (row[1] + 5)}
      >
        {ui.text("report-4-" + (row[1] + 6), row[13])}
      </text>
      <text
        x={row[14]}
        y={row[15]}
        fontSize={"10.5"}
        fill={"#8A847C"}
        textAnchor={"start"}
        data-native-key={"report-4-" + (row[1] + 7)}
      >
        {ui.text("report-4-" + (row[1] + 8), row[16])}
      </text>
    </g>
  ),
]

export const renderTableRow11 = [
  (ui, row) =>
    ui.visible("report-4-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-4-" + row[1]}
        onClick={(event) => ui.activate("report-4-" + row[1], event)}
      >
        <td data-native-key={"report-4-" + (row[1] + 1)}>{ui.text("report-4-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-4-" + (row[1] + 3)}>{ui.text("report-4-" + (row[1] + 4), row[3])}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-4-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-4-" + row[1]}
        onClick={(event) => ui.activate("report-4-" + row[1], event)}
      >
        <td data-native-key={"report-4-" + (row[1] + 1)}>{ui.text("report-4-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-4-" + (row[1] + 3)}>{ui.text("report-4-" + (row[1] + 4), row[3])}</td>
      </tr>
    ),
]

export const renderGItem12 = [
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-4-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={row[2]}
      data-tn={"leads created in the range"}
      data-tt={row[3]}
      data-tc={"#1B5E3F"}
      data-native-key={"report-4-" + row[1]}
      onClick={(event) => ui.activate("report-4-" + row[1], event)}
    >
      <rect
        x={"0"}
        y={row[4]}
        width={"560"}
        height={"30"}
        fill={"transparent"}
        data-native-key={"report-4-" + (row[1] + 1)}
      ></rect>
      <text
        x={"0"}
        y={row[5]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        data-native-key={"report-4-" + (row[1] + 2)}
      >
        {ui.text("report-4-" + (row[1] + 3), row[6])}
      </text>
      <path d={row[7]} fill={"#1B5E3F"} data-native-key={"report-4-" + (row[1] + 4)}></path>
      <text
        x={row[8]}
        y={row[9]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        fontWeight={"600"}
        data-native-key={"report-4-" + (row[1] + 5)}
      >
        {ui.text("report-4-" + (row[1] + 6), row[10])}
      </text>
    </g>
  ),
]

export const renderTableRow13 = [
  (ui, row) =>
    ui.visible("report-4-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-4-" + row[1]}
        onClick={(event) => ui.activate("report-4-" + row[1], event)}
      >
        <td data-native-key={"report-4-" + (row[1] + 1)}>{ui.text("report-4-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-4-" + (row[1] + 3)}>{ui.text("report-4-" + (row[1] + 4), row[3])}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-4-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-4-" + row[1]}
        onClick={(event) => ui.activate("report-4-" + row[1], event)}
      >
        <td data-native-key={"report-4-" + (row[1] + 1)}>{ui.text("report-4-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-4-" + (row[1] + 3)}>{ui.text("report-4-" + (row[1] + 4), row[3])}</td>
      </tr>
    ),
]

export const renderGItem14 = [
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-4-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={row[2]}
      data-tn={"leads created in the range"}
      data-tt={row[3]}
      data-tc={"#1B5E3F"}
      data-native-key={"report-4-" + row[1]}
      onClick={(event) => ui.activate("report-4-" + row[1], event)}
    >
      <rect
        x={"0"}
        y={row[4]}
        width={"560"}
        height={"30"}
        fill={"transparent"}
        data-native-key={"report-4-" + (row[1] + 1)}
      ></rect>
      <text
        x={"0"}
        y={row[5]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        data-native-key={"report-4-" + (row[1] + 2)}
      >
        {ui.text("report-4-" + (row[1] + 3), row[6])}
      </text>
      <path d={row[7]} fill={"#1B5E3F"} data-native-key={"report-4-" + (row[1] + 4)}></path>
      <text
        x={row[8]}
        y={row[9]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        fontWeight={"600"}
        data-native-key={"report-4-" + (row[1] + 5)}
      >
        {ui.text("report-4-" + (row[1] + 6), row[10])}
      </text>
    </g>
  ),
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-4-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={row[2]}
      data-tn={"leads created in the range"}
      data-tt={row[3]}
      data-tc={"#1B5E3F"}
      data-native-key={"report-4-" + row[1]}
      onClick={(event) => ui.activate("report-4-" + row[1], event)}
    >
      <rect
        x={"0"}
        y={row[4]}
        width={"560"}
        height={"30"}
        fill={"transparent"}
        data-native-key={"report-4-" + (row[1] + 1)}
      ></rect>
      <text
        x={"0"}
        y={row[5]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        data-native-key={"report-4-" + (row[1] + 2)}
      >
        {ui.text("report-4-" + (row[1] + 3), row[6])}
      </text>
      <path d={row[7]} fill={"#1B5E3F"} data-native-key={"report-4-" + (row[1] + 4)}></path>
      <text
        x={row[8]}
        y={row[9]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        fontWeight={"600"}
        data-native-key={"report-4-" + (row[1] + 5)}
      >
        {ui.text("report-4-" + (row[1] + 6), row[10])}
      </text>
    </g>
  ),
]

export const renderTableRow15 = [
  (ui, row) =>
    ui.visible("report-4-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-4-" + row[1]}
        onClick={(event) => ui.activate("report-4-" + row[1], event)}
      >
        <td data-native-key={"report-4-" + (row[1] + 1)}>{ui.text("report-4-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-4-" + (row[1] + 3)}>{ui.text("report-4-" + (row[1] + 4), row[3])}</td>
      </tr>
    ),
]

export const renderSpanItem16 = [
  (ui, row) => (
    <span key={row[1]} data-native-key={"report-4-" + row[1]}>
      <i style={{ background: row[2] }} data-native-key={"report-4-" + (row[1] + 1)}></i>
      {ui.text("report-4-" + (row[1] + 2), row[3])}
    </span>
  ),
]

export const renderGItem17 = [
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-4-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={row[2]}
      data-tn={"of leads created"}
      data-tt={row[3]}
      data-tc={row[4]}
      data-native-key={"report-4-" + row[1]}
      onClick={(event) => ui.activate("report-4-" + row[1], event)}
    >
      <rect
        x={row[5]}
        y={"10"}
        width={row[6]}
        height={"30"}
        rx={"3"}
        fill={row[7]}
        data-native-key={"report-4-" + (row[1] + 1)}
      ></rect>
      <text
        x={row[8]}
        y={"30"}
        fontSize={"11"}
        fill={row[9]}
        textAnchor={"middle"}
        fontWeight={"700"}
        data-native-key={"report-4-" + (row[1] + 2)}
      >
        {ui.text("report-4-" + (row[1] + 3), row[10])}
      </text>
    </g>
  ),
  (ui, row) => (
    <text
      key={row[1]}
      x={row[2]}
      y={"56"}
      fontSize={"10"}
      fill={"#8A847C"}
      textAnchor={row[3]}
      data-native-key={"report-4-" + row[1]}
    >
      {ui.text("report-4-" + (row[1] + 1), row[4])}
    </text>
  ),
]

export const renderTableRow18 = [
  (ui, row) =>
    ui.visible("report-4-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-4-" + row[1]}
        onClick={(event) => ui.activate("report-4-" + row[1], event)}
      >
        <td data-native-key={"report-4-" + (row[1] + 1)}>{ui.text("report-4-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-4-" + (row[1] + 3)}>{ui.text("report-4-" + (row[1] + 4), row[3])}</td>
        <td data-native-key={"report-4-" + (row[1] + 5)}>{ui.text("report-4-" + (row[1] + 6), row[4])}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-4-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-4-" + row[1]}
        onClick={(event) => ui.activate("report-4-" + row[1], event)}
      >
        <td data-native-key={"report-4-" + (row[1] + 1)}>{ui.text("report-4-" + (row[1] + 2), "Other")}</td>
        <td data-native-key={"report-4-" + (row[1] + 3)}>{ui.text("report-4-" + (row[1] + 4), "3")}</td>
        <td data-native-key={"report-4-" + (row[1] + 5)}>{ui.text("report-4-" + (row[1] + 6), "6 %")}</td>
      </tr>
    ),
]

export const renderLineItem19 = [
  (ui, row) => (
    <line
      key={row[1]}
      x1={"40"}
      x2={"550"}
      y1={row[2]}
      y2={row[3]}
      stroke={"#EBE2CD"}
      data-native-key={"report-4-" + row[1]}
    ></line>
  ),
  (ui, row) => (
    <text
      key={row[1]}
      x={row[2]}
      y={row[3]}
      fontSize={"10.5"}
      fill={"#8A847C"}
      textAnchor={row[4]}
      data-native-key={"report-4-" + row[1]}
    >
      {ui.text("report-4-" + (row[1] + 1), row[5])}
    </text>
  ),
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-4-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={row[2]}
      data-tn={"customer saving / year, leads created in the range"}
      data-tt={row[3]}
      data-tc={row[4]}
      data-native-key={"report-4-" + row[1]}
      onClick={(event) => ui.activate("report-4-" + row[1], event)}
    >
      <rect
        x={row[5]}
        y={"22"}
        width={"85"}
        height={"202"}
        fill={"transparent"}
        data-native-key={"report-4-" + (row[1] + 1)}
      ></rect>
      <path d={row[6]} fill={row[7]} data-native-key={"report-4-" + (row[1] + 2)}></path>
    </g>
  ),
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-4-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={row[2]}
      data-tn={"customer saving / year, leads created in the range"}
      data-tt={row[3]}
      data-tc={row[4]}
      data-native-key={"report-4-" + row[1]}
      onClick={(event) => ui.activate("report-4-" + row[1], event)}
    >
      <rect
        x={row[5]}
        y={"22"}
        width={"85"}
        height={"202"}
        fill={"transparent"}
        data-native-key={"report-4-" + (row[1] + 1)}
      ></rect>
      <path d={row[6]} fill={row[7]} data-native-key={"report-4-" + (row[1] + 2)}></path>
    </g>
  ),
  (ui, row) => (
    <text
      key={row[1]}
      x={row[2]}
      y={row[3]}
      fontSize={"11"}
      fill={"#1F2421"}
      textAnchor={"middle"}
      fontWeight={"600"}
      data-native-key={"report-4-" + row[1]}
    >
      {ui.text("report-4-" + (row[1] + 1), row[4])}
    </text>
  ),
]

export const renderTableRow20 = [
  (ui, row) =>
    ui.visible("report-4-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-4-" + row[1]}
        onClick={(event) => ui.activate("report-4-" + row[1], event)}
      >
        <td data-native-key={"report-4-" + (row[1] + 1)}>{ui.text("report-4-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-4-" + (row[1] + 3)}>{ui.text("report-4-" + (row[1] + 4), row[3])}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-4-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-4-" + row[1]}
        onClick={(event) => ui.activate("report-4-" + row[1], event)}
      >
        <td data-native-key={"report-4-" + (row[1] + 1)}>{ui.text("report-4-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-4-" + (row[1] + 3)}>{ui.text("report-4-" + (row[1] + 4), row[3])}</td>
      </tr>
    ),
]

export const renderLineItem21 = [
  (ui, row) => (
    <line
      key={row[1]}
      x1={"38"}
      x2={"502"}
      y1={row[2]}
      y2={row[3]}
      stroke={"#EBE2CD"}
      data-native-key={"report-4-" + row[1]}
    ></line>
  ),
  (ui, row) => (
    <text
      key={row[1]}
      x={row[2]}
      y={row[3]}
      fontSize={"10.5"}
      fill={"#8A847C"}
      textAnchor={row[4]}
      data-native-key={"report-4-" + row[1]}
    >
      {ui.text("report-4-" + (row[1] + 1), row[5])}
    </text>
  ),
  (ui, row) => (
    <polygon
      key={row[1]}
      points={"38,208 38,208 130.8,176.96 223.6,95.48 316.4,94.3548 409.2,93.152 502,93.152 502,208"}
      fill={"#1B5E3F"}
      opacity={".1"}
      data-native-key={"report-4-" + row[1]}
    ></polygon>
  ),
  (ui, row) => (
    <polyline
      key={row[1]}
      points={"38,208 130.8,176.96 223.6,95.48 316.4,94.3548 409.2,93.152 502,93.152"}
      fill={"none"}
      stroke={"#1B5E3F"}
      strokeWidth={"2"}
      strokeLinejoin={"round"}
      strokeLinecap={"round"}
      data-native-key={"report-4-" + row[1]}
    ></polyline>
  ),
  (ui, row) => (
    <circle
      key={row[1]}
      cx={"502"}
      cy={"93.152"}
      r={"4"}
      fill={"#1B5E3F"}
      stroke={"#FFFFFF"}
      strokeWidth={"2"}
      data-native-key={"report-4-" + row[1]}
    ></circle>
  ),
  (ui, row) => (
    <text
      key={row[1]}
      x={"511"}
      y={"97.152"}
      fontSize={"11"}
      fill={"#1F2421"}
      textAnchor={"start"}
      fontWeight={"600"}
      data-native-key={"report-4-" + row[1]}
    >
      {ui.text("report-4-" + (row[1] + 1), "296")}
    </text>
  ),
  (ui, row) => (
    <line
      key={row[1]}
      className={ui.className("report-4-" + row[1], "xh")}
      x1={"0"}
      x2={"0"}
      y1={"14"}
      y2={"208"}
      stroke={"#8A847C"}
      strokeWidth={"1"}
      style={{ display: "none" }}
      data-native-key={"report-4-" + row[1]}
    ></line>
  ),
  (ui, row) => (
    <g key={row[1]} className={ui.className("report-4-" + row[1], "xd")} data-native-key={"report-4-" + row[1]}></g>
  ),
  (ui, row) => (
    <rect
      key={row[1]}
      className={ui.className("report-4-" + row[1], "xhit")}
      x={"38"}
      y={"14"}
      width={"464"}
      height={"194"}
      fill={"transparent"}
      data-native-key={"report-4-" + row[1]}
    ></rect>
  ),
]

export const renderTableRow22 = [
  (ui, row) =>
    ui.visible("report-4-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-4-" + row[1]}
        onClick={(event) => ui.activate("report-4-" + row[1], event)}
      >
        <td data-native-key={"report-4-" + (row[1] + 1)}>{ui.text("report-4-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-4-" + (row[1] + 3)}>{ui.text("report-4-" + (row[1] + 4), row[3])}</td>
      </tr>
    ),
]

export const renderHeaderCell23 = [
  (ui, row) => (
    <th
      key={row[1]}
      className={ui.className("report-4-" + row[1], row[2])}
      tabIndex={"0"}
      title={row[3]}
      aria-sort={"none"}
      data-native-key={"report-4-" + row[1]}
      onClick={(event) => ui.activate("report-4-" + row[1], event)}
    >
      {ui.text("report-4-" + (row[1] + 1), row[4])}
    </th>
  ),
  (ui, row) => (
    <th
      key={row[1]}
      style={{ width: "28%" }}
      data-native-key={"report-4-" + row[1]}
      onClick={(event) => ui.activate("report-4-" + row[1], event)}
    ></th>
  ),
]

export const renderTableRow24 = [
  (ui, row) =>
    ui.visible("report-4-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-4-" + row[1]}
        onClick={(event) => ui.activate("report-4-" + row[1], event)}
      >
        <td className={ui.className("report-4-" + (row[1] + 1), "nowrap")} data-native-key={"report-4-" + (row[1] + 1)}>
          <b data-native-key={"report-4-" + (row[1] + 2)}>{ui.text("report-4-" + (row[1] + 3), row[2])}</b>
        </td>
        <td className={ui.className("report-4-" + (row[1] + 4), "r mono")} data-native-key={"report-4-" + (row[1] + 4)}>
          {ui.text("report-4-" + (row[1] + 5), row[3])}
        </td>
        <td data-native-key={"report-4-" + (row[1] + 6)}>
          <span
            className={ui.className("report-4-" + (row[1] + 7), "v7bar")}
            style={{ width: row[4] }}
            data-native-key={"report-4-" + (row[1] + 7)}
          ></span>
        </td>
        <td className={ui.className("report-4-" + (row[1] + 8), "r mono")} data-native-key={"report-4-" + (row[1] + 8)}>
          {ui.text("report-4-" + (row[1] + 9), row[5])}
        </td>
        <td
          className={ui.className("report-4-" + (row[1] + 10), "r mono")}
          data-native-key={"report-4-" + (row[1] + 10)}
        >
          {ui.text("report-4-" + (row[1] + 11), row[6])}
        </td>
        <td
          className={ui.className("report-4-" + (row[1] + 12), "r mono")}
          data-native-key={"report-4-" + (row[1] + 12)}
        >
          {ui.text("report-4-" + (row[1] + 13), row[7])}
        </td>
        <td data-native-key={"report-4-" + (row[1] + 14)}>{ui.text("report-4-" + (row[1] + 15), "1 record")}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-4-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-4-" + row[1]}
        onClick={(event) => ui.activate("report-4-" + row[1], event)}
      >
        <td className={ui.className("report-4-" + (row[1] + 1), "nowrap")} data-native-key={"report-4-" + (row[1] + 1)}>
          <b data-native-key={"report-4-" + (row[1] + 2)}>{ui.text("report-4-" + (row[1] + 3), "Nov-2026")}</b>
        </td>
        <td className={ui.className("report-4-" + (row[1] + 4), "r mono")} data-native-key={"report-4-" + (row[1] + 4)}>
          {ui.text("report-4-" + (row[1] + 5), "131.85")}
        </td>
        <td data-native-key={"report-4-" + (row[1] + 6)}>
          <span
            className={ui.className("report-4-" + (row[1] + 7), "v7bar")}
            style={{ width: "63%" }}
            data-native-key={"report-4-" + (row[1] + 7)}
          ></span>
        </td>
        <td className={ui.className("report-4-" + (row[1] + 8), "r mono")} data-native-key={"report-4-" + (row[1] + 8)}>
          <s className={ui.className("report-4-" + (row[1] + 9), "muted")} data-native-key={"report-4-" + (row[1] + 9)}>
            {ui.text("report-4-" + (row[1] + 10), "109.00")}
          </s>
          {ui.text("report-4-" + (row[1] + 11), " 111.50")}
        </td>
        <td
          className={ui.className("report-4-" + (row[1] + 12), "r mono")}
          data-native-key={"report-4-" + (row[1] + 12)}
        >
          {ui.text("report-4-" + (row[1] + 13), "74.40")}
        </td>
        <td
          className={ui.className("report-4-" + (row[1] + 14), "r mono")}
          data-native-key={"report-4-" + (row[1] + 14)}
        >
          {ui.text("report-4-" + (row[1] + 15), "96.40")}
        </td>
        <td data-native-key={"report-4-" + (row[1] + 16)}>
          {ui.text("report-4-" + (row[1] + 17), "2 records ")}
          <span
            className={ui.className("report-4-" + (row[1] + 18), "pill warn")}
            data-native-key={"report-4-" + (row[1] + 18)}
          >
            {ui.text("report-4-" + (row[1] + 19), "changed 16-Nov")}
          </span>
        </td>
      </tr>
    ),
]

export const renderLineItem25 = [
  (ui, row) => (
    <line
      key={row[1]}
      x1={"40"}
      x2={"550"}
      y1={row[2]}
      y2={row[3]}
      stroke={"#EBE2CD"}
      data-native-key={"report-4-" + row[1]}
    ></line>
  ),
  (ui, row) => (
    <text
      key={row[1]}
      x={row[2]}
      y={row[3]}
      fontSize={"10.5"}
      fill={"#8A847C"}
      textAnchor={row[4]}
      data-native-key={"report-4-" + row[1]}
    >
      {ui.text("report-4-" + (row[1] + 1), row[5])}
    </text>
  ),
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-4-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={row[2]}
      data-tn={"visits recorded in Field Activity"}
      data-tt={row[3]}
      data-tc={"#1B5E3F"}
      data-native-key={"report-4-" + row[1]}
      onClick={(event) => ui.activate("report-4-" + row[1], event)}
    >
      <rect
        x={row[4]}
        y={"22"}
        width={"85"}
        height={"202"}
        fill={"transparent"}
        data-native-key={"report-4-" + (row[1] + 1)}
      ></rect>
      <path d={row[5]} fill={"#1B5E3F"} data-native-key={"report-4-" + (row[1] + 2)}></path>
    </g>
  ),
  (ui, row) => (
    <text
      key={row[1]}
      x={row[2]}
      y={row[3]}
      fontSize={"11"}
      fill={"#1F2421"}
      textAnchor={"middle"}
      fontWeight={"600"}
      data-native-key={"report-4-" + row[1]}
    >
      {ui.text("report-4-" + (row[1] + 1), row[4])}
    </text>
  ),
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-4-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={"474"}
      data-tn={"visits recorded in Field Activity"}
      data-tt={"Oct 26"}
      data-tc={"#1B5E3F"}
      data-native-key={"report-4-" + row[1]}
      onClick={(event) => ui.activate("report-4-" + row[1], event)}
    >
      <rect
        x={"380"}
        y={"22"}
        width={"85"}
        height={"202"}
        fill={"transparent"}
        data-native-key={"report-4-" + (row[1] + 1)}
      ></rect>
      <path
        d={"M410.5 198v-79.42399999999999a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v79.42399999999999z"}
        fill={"#1B5E3F"}
        data-native-key={"report-4-" + (row[1] + 2)}
      ></path>
    </g>
  ),
]

export const renderTableRow26 = [
  (ui, row) =>
    ui.visible("report-4-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-4-" + row[1]}
        onClick={(event) => ui.activate("report-4-" + row[1], event)}
      >
        <td data-native-key={"report-4-" + (row[1] + 1)}>{ui.text("report-4-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-4-" + (row[1] + 3)}>{ui.text("report-4-" + (row[1] + 4), row[3])}</td>
      </tr>
    ),
]

export const renderGItem27 = [
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-4-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={row[2]}
      data-tn={"visits in the range"}
      data-tt={row[3]}
      data-tc={"#1B5E3F"}
      data-native-key={"report-4-" + row[1]}
      onClick={(event) => ui.activate("report-4-" + row[1], event)}
    >
      <rect
        x={"0"}
        y={row[4]}
        width={"560"}
        height={"30"}
        fill={"transparent"}
        data-native-key={"report-4-" + (row[1] + 1)}
      ></rect>
      <text
        x={"0"}
        y={row[5]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        data-native-key={"report-4-" + (row[1] + 2)}
      >
        {ui.text("report-4-" + (row[1] + 3), row[6])}
      </text>
      <path d={row[7]} fill={"#1B5E3F"} data-native-key={"report-4-" + (row[1] + 4)}></path>
      <text
        x={row[8]}
        y={row[9]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        fontWeight={"600"}
        data-native-key={"report-4-" + (row[1] + 5)}
      >
        {ui.text("report-4-" + (row[1] + 6), row[10])}
      </text>
    </g>
  ),
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-4-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={row[2]}
      data-tn={"visits in the range"}
      data-tt={row[3]}
      data-tc={"#1B5E3F"}
      data-native-key={"report-4-" + row[1]}
      onClick={(event) => ui.activate("report-4-" + row[1], event)}
    >
      <rect
        x={"0"}
        y={row[4]}
        width={"560"}
        height={"30"}
        fill={"transparent"}
        data-native-key={"report-4-" + (row[1] + 1)}
      ></rect>
      <text
        x={"0"}
        y={row[5]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        data-native-key={"report-4-" + (row[1] + 2)}
      >
        {ui.text("report-4-" + (row[1] + 3), row[6])}
      </text>
      <path d={row[7]} fill={"#1B5E3F"} data-native-key={"report-4-" + (row[1] + 4)}></path>
      <text
        x={row[8]}
        y={row[9]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        fontWeight={"600"}
        data-native-key={"report-4-" + (row[1] + 5)}
      >
        {ui.text("report-4-" + (row[1] + 6), row[10])}
      </text>
    </g>
  ),
]

export const renderTableRow28 = [
  (ui, row) =>
    ui.visible("report-4-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-4-" + row[1]}
        onClick={(event) => ui.activate("report-4-" + row[1], event)}
      >
        <td data-native-key={"report-4-" + (row[1] + 1)}>{ui.text("report-4-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-4-" + (row[1] + 3)}>{ui.text("report-4-" + (row[1] + 4), row[3])}</td>
      </tr>
    ),
]

export const renderGItem29 = [
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-4-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={row[2]}
      data-tn={row[3]}
      data-tt={row[4]}
      data-tc={"#1B5E3F"}
      data-native-key={"report-4-" + row[1]}
      onClick={(event) => ui.activate("report-4-" + row[1], event)}
    >
      <rect
        x={"0"}
        y={row[5]}
        width={"560"}
        height={"30"}
        fill={"transparent"}
        data-native-key={"report-4-" + (row[1] + 1)}
      ></rect>
      <text
        x={"0"}
        y={row[6]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        data-native-key={"report-4-" + (row[1] + 2)}
      >
        {ui.text("report-4-" + (row[1] + 3), row[7])}
      </text>
      <path d={row[8]} fill={"#1B5E3F"} data-native-key={"report-4-" + (row[1] + 4)}></path>
      <text
        x={row[9]}
        y={row[10]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        fontWeight={"600"}
        data-native-key={"report-4-" + (row[1] + 5)}
      >
        {ui.text("report-4-" + (row[1] + 6), row[11])}
      </text>
      <text
        x={row[12]}
        y={row[13]}
        fontSize={"10.5"}
        fill={"#8A847C"}
        textAnchor={"start"}
        data-native-key={"report-4-" + (row[1] + 7)}
      >
        {ui.text("report-4-" + (row[1] + 8), row[14])}
      </text>
    </g>
  ),
]

export const renderTableRow30 = [
  (ui, row) =>
    ui.visible("report-4-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-4-" + row[1]}
        onClick={(event) => ui.activate("report-4-" + row[1], event)}
      >
        <td data-native-key={"report-4-" + (row[1] + 1)}>{ui.text("report-4-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-4-" + (row[1] + 3)}>{ui.text("report-4-" + (row[1] + 4), row[3])}</td>
        <td data-native-key={"report-4-" + (row[1] + 5)}>{ui.text("report-4-" + (row[1] + 6), row[4])}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-4-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-4-" + row[1]}
        onClick={(event) => ui.activate("report-4-" + row[1], event)}
      >
        <td data-native-key={"report-4-" + (row[1] + 1)}>{ui.text("report-4-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-4-" + (row[1] + 3)}>{ui.text("report-4-" + (row[1] + 4), row[3])}</td>
        <td data-native-key={"report-4-" + (row[1] + 5)}>{ui.text("report-4-" + (row[1] + 6), row[4])}</td>
      </tr>
    ),
]

export const renderTextItem31 = [
  (ui, row) => (
    <text
      key={row[1]}
      x={row[2]}
      y={row[3]}
      fontSize={row[4]}
      fill={row[5]}
      textAnchor={row[6]}
      data-native-key={"report-4-" + row[1]}
    >
      {ui.text("report-4-" + (row[1] + 1), row[7])}
    </text>
  ),
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-4-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={row[2]}
      data-tn={row[3]}
      data-tt={row[4]}
      data-tc={row[5]}
      data-native-key={"report-4-" + row[1]}
      onClick={(event) => ui.activate("report-4-" + row[1], event)}
    >
      <rect
        x={row[6]}
        y={row[7]}
        width={"101.2"}
        height={"30"}
        rx={"4"}
        fill={row[8]}
        data-native-key={"report-4-" + (row[1] + 1)}
      ></rect>
      <text
        x={row[9]}
        y={row[10]}
        fontSize={"11"}
        fill={row[11]}
        textAnchor={"middle"}
        fontWeight={"600"}
        data-native-key={"report-4-" + (row[1] + 2)}
      >
        {ui.text("report-4-" + (row[1] + 3), row[12])}
      </text>
    </g>
  ),
]

export const renderSpanItem32 = [
  (ui, row) => (
    <span key={row[1]} data-native-key={"report-4-" + row[1]}>
      {ui.text("report-4-" + (row[1] + 1), row[2])}
    </span>
  ),
  (ui, row) => <i key={row[1]} style={{ background: row[2] }} data-native-key={"report-4-" + row[1]}></i>,
]

export const renderHeaderCell33 = [
  (ui, row) => (
    <th
      key={row[1]}
      className={ui.className("report-4-" + row[1], "gs-h")}
      tabIndex={"0"}
      title={row[2]}
      aria-sort={"none"}
      data-native-key={"report-4-" + row[1]}
      onClick={(event) => ui.activate("report-4-" + row[1], event)}
    >
      {ui.text("report-4-" + (row[1] + 1), row[3])}
    </th>
  ),
]

export const renderTableRow34 = [
  (ui, row) =>
    ui.visible("report-4-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-4-" + row[1]}
        onClick={(event) => ui.activate("report-4-" + row[1], event)}
      >
        <td data-native-key={"report-4-" + (row[1] + 1)}>{ui.text("report-4-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-4-" + (row[1] + 3)}>{ui.text("report-4-" + (row[1] + 4), row[3])}</td>
        <td data-native-key={"report-4-" + (row[1] + 5)}>{ui.text("report-4-" + (row[1] + 6), row[4])}</td>
        <td data-native-key={"report-4-" + (row[1] + 7)}>{ui.text("report-4-" + (row[1] + 8), row[5])}</td>
        <td data-native-key={"report-4-" + (row[1] + 9)}>{ui.text("report-4-" + (row[1] + 10), row[6])}</td>
        <td data-native-key={"report-4-" + (row[1] + 11)}>{ui.text("report-4-" + (row[1] + 12), row[7])}</td>
      </tr>
    ),
]

export const renderGItem35 = [
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-4-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={row[2]}
      data-tn={"active vendors supplying this category"}
      data-tt={row[3]}
      data-tc={"#1B5E3F"}
      data-native-key={"report-4-" + row[1]}
      onClick={(event) => ui.activate("report-4-" + row[1], event)}
    >
      <rect
        x={"0"}
        y={row[4]}
        width={"560"}
        height={"30"}
        fill={"transparent"}
        data-native-key={"report-4-" + (row[1] + 1)}
      ></rect>
      <text
        x={"0"}
        y={row[5]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        data-native-key={"report-4-" + (row[1] + 2)}
      >
        {ui.text("report-4-" + (row[1] + 3), row[6])}
      </text>
      <path d={row[7]} fill={"#1B5E3F"} data-native-key={"report-4-" + (row[1] + 4)}></path>
      <text
        x={row[8]}
        y={row[9]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        fontWeight={"600"}
        data-native-key={"report-4-" + (row[1] + 5)}
      >
        {ui.text("report-4-" + (row[1] + 6), row[10])}
      </text>
    </g>
  ),
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-4-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={"3"}
      data-tn={"active vendors supplying this category"}
      data-tt={"Valves"}
      data-tc={"#1B5E3F"}
      data-native-key={"report-4-" + row[1]}
      onClick={(event) => ui.activate("report-4-" + row[1], event)}
    >
      <rect
        x={"0"}
        y={"33"}
        width={"560"}
        height={"30"}
        fill={"transparent"}
        data-native-key={"report-4-" + (row[1] + 1)}
      ></rect>
      <text
        x={"0"}
        y={"50"}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        data-native-key={"report-4-" + (row[1] + 2)}
      >
        {ui.text("report-4-" + (row[1] + 3), "Valves")}
      </text>
      <path
        d={"M168 36h180.79999999999998a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-180.79999999999998z"}
        fill={"#1B5E3F"}
        data-native-key={"report-4-" + (row[1] + 4)}
      ></path>
      <text
        x={"360.79999999999995"}
        y={"50"}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        fontWeight={"600"}
        data-native-key={"report-4-" + (row[1] + 5)}
      >
        {ui.text("report-4-" + (row[1] + 6), "3")}
      </text>
    </g>
  ),
]

export const renderTableRow36 = [
  (ui, row) =>
    ui.visible("report-4-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-4-" + row[1]}
        onClick={(event) => ui.activate("report-4-" + row[1], event)}
      >
        <td data-native-key={"report-4-" + (row[1] + 1)}>{ui.text("report-4-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-4-" + (row[1] + 3)}>{ui.text("report-4-" + (row[1] + 4), row[3])}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-4-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-4-" + row[1]}
        onClick={(event) => ui.activate("report-4-" + row[1], event)}
      >
        <td data-native-key={"report-4-" + (row[1] + 1)}>{ui.text("report-4-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-4-" + (row[1] + 3)}>{ui.text("report-4-" + (row[1] + 4), row[3])}</td>
      </tr>
    ),
]

export const renderLineItem37 = [
  (ui, row) => (
    <line
      key={row[1]}
      x1={row[2]}
      x2={row[3]}
      y1={"16"}
      y2={"228"}
      stroke={"#EBE2CD"}
      data-native-key={"report-4-" + row[1]}
    ></line>
  ),
  (ui, row) => (
    <text
      key={row[1]}
      x={row[2]}
      y={"10"}
      fontSize={"10"}
      fill={"#8A847C"}
      textAnchor={"middle"}
      data-native-key={"report-4-" + row[1]}
    >
      {ui.text("report-4-" + (row[1] + 1), row[3])}
    </text>
  ),
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-4-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={row[2]}
      data-tn={row[3]}
      data-tt={row[4]}
      data-tc={"#1B5E3F"}
      data-native-key={"report-4-" + row[1]}
      onClick={(event) => ui.activate("report-4-" + row[1], event)}
    >
      <rect
        x={"0"}
        y={row[5]}
        width={"1000"}
        height={"34"}
        fill={"transparent"}
        data-native-key={"report-4-" + (row[1] + 1)}
      ></rect>
      <text
        x={"0"}
        y={row[6]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        data-native-key={"report-4-" + (row[1] + 2)}
      >
        {ui.text("report-4-" + (row[1] + 3), row[7])}
      </text>
      <line
        x1={"230"}
        x2={row[8]}
        y1={row[9]}
        y2={row[10]}
        stroke={"#86b59c"}
        strokeWidth={"2"}
        data-native-key={"report-4-" + (row[1] + 4)}
      ></line>
      <circle
        cx={"230"}
        cy={row[11]}
        r={"5"}
        fill={"#1B5E3F"}
        stroke={"#fff"}
        strokeWidth={"2"}
        data-native-key={"report-4-" + (row[1] + 5)}
      ></circle>
      <circle
        cx={row[12]}
        cy={row[13]}
        r={"5"}
        fill={"#86b59c"}
        stroke={"#fff"}
        strokeWidth={"2"}
        data-native-key={"report-4-" + (row[1] + 6)}
      ></circle>
      <text
        x={row[14]}
        y={row[15]}
        fontSize={"11"}
        fill={"#1F2421"}
        textAnchor={"start"}
        fontWeight={"600"}
        data-native-key={"report-4-" + (row[1] + 7)}
      >
        {ui.text("report-4-" + (row[1] + 8), row[16])}
      </text>
    </g>
  ),
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-4-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={"+24 % above L1"}
      data-tn={"L1 ₹268 · highest ₹331"}
      data-tt={"MS pipe 1"}
      c={""}
      data-tc={"#1B5E3F"}
      data-native-key={"report-4-" + row[1]}
      onClick={(event) => ui.activate("report-4-" + row[1], event)}
    >
      <rect
        x={"0"}
        y={"154"}
        width={"1000"}
        height={"34"}
        fill={"transparent"}
        data-native-key={"report-4-" + (row[1] + 1)}
      ></rect>
      <text
        x={"0"}
        y={"174"}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        data-native-key={"report-4-" + (row[1] + 2)}
      >
        {ui.text("report-4-" + (row[1] + 3), 'MS pipe 1" C class (per m)')}
      </text>
      <line
        x1={"230"}
        x2={"518"}
        y1={"170"}
        y2={"170"}
        stroke={"#86b59c"}
        strokeWidth={"2"}
        data-native-key={"report-4-" + (row[1] + 4)}
      ></line>
      <circle
        cx={"230"}
        cy={"170"}
        r={"5"}
        fill={"#1B5E3F"}
        stroke={"#fff"}
        strokeWidth={"2"}
        data-native-key={"report-4-" + (row[1] + 5)}
      ></circle>
      <circle
        cx={"518"}
        cy={"170"}
        r={"5"}
        fill={"#86b59c"}
        stroke={"#fff"}
        strokeWidth={"2"}
        data-native-key={"report-4-" + (row[1] + 6)}
      ></circle>
      <text
        x={"530"}
        y={"174"}
        fontSize={"11"}
        fill={"#1F2421"}
        textAnchor={"start"}
        fontWeight={"600"}
        data-native-key={"report-4-" + (row[1] + 7)}
      >
        {ui.text("report-4-" + (row[1] + 8), "₹63 saved / unit")}
      </text>
    </g>
  ),
]

export const renderHeaderCell38 = [
  (ui, row) => (
    <th
      key={row[1]}
      className={ui.className("report-4-" + row[1], "gs-h")}
      tabIndex={"0"}
      title={row[2]}
      aria-sort={"none"}
      data-native-key={"report-4-" + row[1]}
      onClick={(event) => ui.activate("report-4-" + row[1], event)}
    >
      {ui.text("report-4-" + (row[1] + 1), row[3])}
    </th>
  ),
]

export const renderTableRow39 = [
  (ui, row) =>
    ui.visible("report-4-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-4-" + row[1]}
        onClick={(event) => ui.activate("report-4-" + row[1], event)}
      >
        <td data-native-key={"report-4-" + (row[1] + 1)}>{ui.text("report-4-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-4-" + (row[1] + 3)}>{ui.text("report-4-" + (row[1] + 4), row[3])}</td>
        <td data-native-key={"report-4-" + (row[1] + 5)}>{ui.text("report-4-" + (row[1] + 6), row[4])}</td>
        <td data-native-key={"report-4-" + (row[1] + 7)}>{ui.text("report-4-" + (row[1] + 8), row[5])}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-4-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-4-" + row[1]}
        onClick={(event) => ui.activate("report-4-" + row[1], event)}
      >
        <td data-native-key={"report-4-" + (row[1] + 1)}>{ui.text("report-4-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-4-" + (row[1] + 3)}>{ui.text("report-4-" + (row[1] + 4), row[3])}</td>
        <td data-native-key={"report-4-" + (row[1] + 5)}>{ui.text("report-4-" + (row[1] + 6), row[4])}</td>
        <td data-native-key={"report-4-" + (row[1] + 7)}>{ui.text("report-4-" + (row[1] + 8), row[5])}</td>
      </tr>
    ),
]

export const renderOption40 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"report-4-" + row[1]}>
      {ui.text("report-4-" + (row[1] + 1), row[2])}
    </option>
  ),
  (ui, row) => (
    <option key={row[1]} data-native-key={"report-4-" + row[1]}>
      {ui.text("report-4-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderOption41 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"report-4-" + row[1]}>
      {ui.text("report-4-" + (row[1] + 1), row[2])}
    </option>
  ),
  (ui, row) => (
    <option key={row[1]} data-native-key={"report-4-" + row[1]}>
      {ui.text("report-4-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderOption42 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"report-4-" + row[1]}>
      {ui.text("report-4-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderDivItem43 = [
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("report-4-" + row[1], "rv-tile")}
      data-kpi={row[2]}
      title={row[3]}
      style={{ "--a": row[4], "--t": row[5] }}
      data-native-key={"report-4-" + row[1]}
      onClick={(event) => ui.activate("report-4-" + row[1], event)}
    >
      <div className={ui.className("report-4-" + (row[1] + 1), "l")} data-native-key={"report-4-" + (row[1] + 1)}>
        {ui.text("report-4-" + (row[1] + 2), row[6])}
      </div>
      <div className={ui.className("report-4-" + (row[1] + 3), "v")} data-native-key={"report-4-" + (row[1] + 3)}>
        {ui.text("report-4-" + (row[1] + 4), row[7])}
      </div>
      <div className={ui.className("report-4-" + (row[1] + 5), "s")} data-native-key={"report-4-" + (row[1] + 5)}></div>
    </div>
  ),
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("report-4-" + row[1], "rv-tile")}
      data-kpi={row[2]}
      title={row[3]}
      style={{ "--a": row[4], "--t": row[5] }}
      data-native-key={"report-4-" + row[1]}
      onClick={(event) => ui.activate("report-4-" + row[1], event)}
    >
      <div className={ui.className("report-4-" + (row[1] + 1), "l")} data-native-key={"report-4-" + (row[1] + 1)}>
        {ui.text("report-4-" + (row[1] + 2), row[6])}
      </div>
      <div className={ui.className("report-4-" + (row[1] + 3), row[7])} data-native-key={"report-4-" + (row[1] + 3)}>
        {ui.text("report-4-" + (row[1] + 4), row[8])}
      </div>
      <div className={ui.className("report-4-" + (row[1] + 5), "s")} data-native-key={"report-4-" + (row[1] + 5)}>
        {ui.text("report-4-" + (row[1] + 6), row[9])}
      </div>
    </div>
  ),
]

export const renderDivItem44 = [
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("report-4-" + row[1], "rv-card")}
      style={{ "--a": row[2] }}
      data-native-key={"report-4-" + row[1]}
    >
      <h4 data-native-key={"report-4-" + (row[1] + 1)} onClick={(event) => ui.fold("report-4-" + (row[1] + 1), event)}>
        {ui.text("report-4-" + (row[1] + 2), row[3])}
      </h4>
      <div className={ui.className("report-4-" + (row[1] + 3), "sub")} data-native-key={"report-4-" + (row[1] + 3)}>
        {ui.text("report-4-" + (row[1] + 4), row[4])}
      </div>
      <svg
        viewBox={"0 0 560 186"}
        width={"100%"}
        role={"img"}
        style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
        data-native-key={"report-4-" + (row[1] + 5)}
        onClick={(event) => ui.activate("report-4-" + (row[1] + 5), event)}
      >
        <g
          className={ui.className("report-4-" + (row[1] + 6), "dd")}
          data-dd={row[5]}
          data-cat={"Sneha Verma"}
          data-native-key={"report-4-" + (row[1] + 6)}
          onClick={(event) => ui.activate("report-4-" + (row[1] + 6), event)}
        >
          <rect
            x={"0"}
            y={"4"}
            width={"560"}
            height={"24"}
            fill={"transparent"}
            data-native-key={"report-4-" + (row[1] + 7)}
          ></rect>
          <rect
            x={"180"}
            y={"7"}
            width={"284"}
            height={"16"}
            rx={"4"}
            fill={"#F4F1EA"}
            data-native-key={"report-4-" + (row[1] + 8)}
          ></rect>
          <text
            x={"0"}
            y={"19"}
            fontSize={"11.5"}
            fill={"#1F2421"}
            textAnchor={"start"}
            data-native-key={"report-4-" + (row[1] + 9)}
          >
            {ui.text("report-4-" + (row[1] + 10), "Sneha Verma")}
          </text>
          <text
            x={"560"}
            y={"19"}
            fontSize={"11.5"}
            fill={"#1F2421"}
            textAnchor={"end"}
            fontWeight={"700"}
            data-native-key={"report-4-" + (row[1] + 11)}
          >
            {ui.text("report-4-" + (row[1] + 12), row[6])}
          </text>
        </g>
        <rect
          className={ui.className("report-4-" + (row[1] + 13), "dd")}
          data-dd={row[7]}
          data-cat={"Sneha Verma"}
          x={"180"}
          y={"7"}
          width={row[8]}
          height={"16"}
          rx={"4"}
          fill={row[9]}
          data-native-key={"report-4-" + (row[1] + 13)}
          onClick={(event) => ui.activate("report-4-" + (row[1] + 13), event)}
        ></rect>
        <g
          className={ui.className("report-4-" + (row[1] + 15), "dd")}
          data-dd={row[10]}
          data-cat={"Akshay"}
          data-native-key={"report-4-" + (row[1] + 15)}
          onClick={(event) => ui.activate("report-4-" + (row[1] + 15), event)}
        >
          <rect
            x={"0"}
            y={"30"}
            width={"560"}
            height={"24"}
            fill={"transparent"}
            data-native-key={"report-4-" + (row[1] + 16)}
          ></rect>
          <rect
            x={"180"}
            y={"33"}
            width={"284"}
            height={"16"}
            rx={"4"}
            fill={"#F4F1EA"}
            data-native-key={"report-4-" + (row[1] + 17)}
          ></rect>
          <text
            x={"0"}
            y={"45"}
            fontSize={"11.5"}
            fill={"#1F2421"}
            textAnchor={"start"}
            data-native-key={"report-4-" + (row[1] + 18)}
          >
            {ui.text("report-4-" + (row[1] + 19), "Akshay")}
          </text>
          <text
            x={"560"}
            y={"45"}
            fontSize={"11.5"}
            fill={"#1F2421"}
            textAnchor={"end"}
            fontWeight={"700"}
            data-native-key={"report-4-" + (row[1] + 20)}
          >
            {ui.text("report-4-" + (row[1] + 21), row[11])}
          </text>
        </g>
        <rect
          className={ui.className("report-4-" + (row[1] + 22), "dd")}
          data-dd={row[12]}
          data-cat={"Akshay"}
          x={"180"}
          y={"33"}
          width={row[13]}
          height={"16"}
          rx={"4"}
          fill={row[14]}
          data-native-key={"report-4-" + (row[1] + 22)}
          onClick={(event) => ui.activate("report-4-" + (row[1] + 22), event)}
        ></rect>
        <g
          className={ui.className("report-4-" + (row[1] + 24), "dd")}
          data-dd={row[15]}
          data-cat={"Ravi Kumar"}
          data-native-key={"report-4-" + (row[1] + 24)}
          onClick={(event) => ui.activate("report-4-" + (row[1] + 24), event)}
        >
          <rect
            x={"0"}
            y={"56"}
            width={"560"}
            height={"24"}
            fill={"transparent"}
            data-native-key={"report-4-" + (row[1] + 25)}
          ></rect>
          <rect
            x={"180"}
            y={"59"}
            width={"284"}
            height={"16"}
            rx={"4"}
            fill={"#F4F1EA"}
            data-native-key={"report-4-" + (row[1] + 26)}
          ></rect>
          <text
            x={"0"}
            y={"71"}
            fontSize={"11.5"}
            fill={"#1F2421"}
            textAnchor={"start"}
            data-native-key={"report-4-" + (row[1] + 27)}
          >
            {ui.text("report-4-" + (row[1] + 28), "Ravi Kumar")}
          </text>
          <text
            x={"560"}
            y={"71"}
            fontSize={"11.5"}
            fill={"#1F2421"}
            textAnchor={"end"}
            fontWeight={"700"}
            data-native-key={"report-4-" + (row[1] + 29)}
          >
            {ui.text("report-4-" + (row[1] + 30), row[16])}
          </text>
        </g>
        <rect
          className={ui.className("report-4-" + (row[1] + 31), "dd")}
          data-dd={row[17]}
          data-cat={"Ravi Kumar"}
          x={"180"}
          y={"59"}
          width={row[18]}
          height={"16"}
          rx={"4"}
          fill={row[19]}
          data-native-key={"report-4-" + (row[1] + 31)}
          onClick={(event) => ui.activate("report-4-" + (row[1] + 31), event)}
        ></rect>
        <g
          className={ui.className("report-4-" + (row[1] + 33), "dd")}
          data-dd={row[20]}
          data-cat={"Anil"}
          data-native-key={"report-4-" + (row[1] + 33)}
          onClick={(event) => ui.activate("report-4-" + (row[1] + 33), event)}
        >
          <rect
            x={"0"}
            y={"82"}
            width={"560"}
            height={"24"}
            fill={"transparent"}
            data-native-key={"report-4-" + (row[1] + 34)}
          ></rect>
          <rect
            x={"180"}
            y={"85"}
            width={"284"}
            height={"16"}
            rx={"4"}
            fill={"#F4F1EA"}
            data-native-key={"report-4-" + (row[1] + 35)}
          ></rect>
          <text
            x={"0"}
            y={"97"}
            fontSize={"11.5"}
            fill={"#1F2421"}
            textAnchor={"start"}
            data-native-key={"report-4-" + (row[1] + 36)}
          >
            {ui.text("report-4-" + (row[1] + 37), "Anil")}
          </text>
          <text
            x={"560"}
            y={"97"}
            fontSize={"11.5"}
            fill={"#1F2421"}
            textAnchor={"end"}
            fontWeight={"700"}
            data-native-key={"report-4-" + (row[1] + 38)}
          >
            {ui.text("report-4-" + (row[1] + 39), row[21])}
          </text>
        </g>
        <rect
          className={ui.className("report-4-" + (row[1] + 40), "dd")}
          data-dd={row[22]}
          data-cat={"Anil"}
          x={"180"}
          y={"85"}
          width={row[23]}
          height={"16"}
          rx={"4"}
          fill={row[24]}
          data-native-key={"report-4-" + (row[1] + 40)}
          onClick={(event) => ui.activate("report-4-" + (row[1] + 40), event)}
        ></rect>
        <g
          className={ui.className("report-4-" + (row[1] + 42), "dd")}
          data-dd={row[25]}
          data-cat={"Ravi Teja"}
          data-native-key={"report-4-" + (row[1] + 42)}
          onClick={(event) => ui.activate("report-4-" + (row[1] + 42), event)}
        >
          <rect
            x={"0"}
            y={"108"}
            width={"560"}
            height={"24"}
            fill={"transparent"}
            data-native-key={"report-4-" + (row[1] + 43)}
          ></rect>
          <rect
            x={"180"}
            y={"111"}
            width={"284"}
            height={"16"}
            rx={"4"}
            fill={"#F4F1EA"}
            data-native-key={"report-4-" + (row[1] + 44)}
          ></rect>
          <text
            x={"0"}
            y={"123"}
            fontSize={"11.5"}
            fill={"#1F2421"}
            textAnchor={"start"}
            data-native-key={"report-4-" + (row[1] + 45)}
          >
            {ui.text("report-4-" + (row[1] + 46), "Ravi Teja")}
          </text>
          <text
            x={"560"}
            y={"123"}
            fontSize={"11.5"}
            fill={"#1F2421"}
            textAnchor={"end"}
            fontWeight={"700"}
            data-native-key={"report-4-" + (row[1] + 47)}
          >
            {ui.text("report-4-" + (row[1] + 48), row[26])}
          </text>
        </g>
        <rect
          className={ui.className("report-4-" + (row[1] + 49), "dd")}
          data-dd={row[27]}
          data-cat={"Ravi Teja"}
          x={"180"}
          y={"111"}
          width={row[28]}
          height={"16"}
          rx={"4"}
          fill={row[29]}
          data-native-key={"report-4-" + (row[1] + 49)}
          onClick={(event) => ui.activate("report-4-" + (row[1] + 49), event)}
        ></rect>
        <g
          className={ui.className("report-4-" + (row[1] + 51), "dd")}
          data-dd={row[30]}
          data-cat={"Bijay Nayak"}
          data-native-key={"report-4-" + (row[1] + 51)}
          onClick={(event) => ui.activate("report-4-" + (row[1] + 51), event)}
        >
          <rect
            x={"0"}
            y={"134"}
            width={"560"}
            height={"24"}
            fill={"transparent"}
            data-native-key={"report-4-" + (row[1] + 52)}
          ></rect>
          <rect
            x={"180"}
            y={"137"}
            width={"284"}
            height={"16"}
            rx={"4"}
            fill={"#F4F1EA"}
            data-native-key={"report-4-" + (row[1] + 53)}
          ></rect>
          <text
            x={"0"}
            y={"149"}
            fontSize={"11.5"}
            fill={"#1F2421"}
            textAnchor={"start"}
            data-native-key={"report-4-" + (row[1] + 54)}
          >
            {ui.text("report-4-" + (row[1] + 55), "Bijay Nayak")}
          </text>
          <text
            x={"560"}
            y={"149"}
            fontSize={"11.5"}
            fill={"#1F2421"}
            textAnchor={"end"}
            fontWeight={"700"}
            data-native-key={"report-4-" + (row[1] + 56)}
          >
            {ui.text("report-4-" + (row[1] + 57), row[31])}
          </text>
        </g>
        <rect
          className={ui.className("report-4-" + (row[1] + 58), "dd")}
          data-dd={row[32]}
          data-cat={"Bijay Nayak"}
          x={"180"}
          y={"137"}
          width={row[33]}
          height={"16"}
          rx={"4"}
          fill={row[34]}
          data-native-key={"report-4-" + (row[1] + 58)}
          onClick={(event) => ui.activate("report-4-" + (row[1] + 58), event)}
        ></rect>
        <g
          className={ui.className("report-4-" + (row[1] + 60), "dd")}
          data-dd={row[35]}
          data-cat={"Amit Patil"}
          data-native-key={"report-4-" + (row[1] + 60)}
          onClick={(event) => ui.activate("report-4-" + (row[1] + 60), event)}
        >
          <rect
            x={"0"}
            y={"160"}
            width={"560"}
            height={"24"}
            fill={"transparent"}
            data-native-key={"report-4-" + (row[1] + 61)}
          ></rect>
          <rect
            x={"180"}
            y={"163"}
            width={"284"}
            height={"16"}
            rx={"4"}
            fill={"#F4F1EA"}
            data-native-key={"report-4-" + (row[1] + 62)}
          ></rect>
          <text
            x={"0"}
            y={"175"}
            fontSize={"11.5"}
            fill={"#1F2421"}
            textAnchor={"start"}
            data-native-key={"report-4-" + (row[1] + 63)}
          >
            {ui.text("report-4-" + (row[1] + 64), "Amit Patil")}
          </text>
          <text
            x={"560"}
            y={"175"}
            fontSize={"11.5"}
            fill={"#1F2421"}
            textAnchor={"end"}
            fontWeight={"700"}
            data-native-key={"report-4-" + (row[1] + 65)}
          >
            {ui.text("report-4-" + (row[1] + 66), row[36])}
          </text>
        </g>
        <rect
          className={ui.className("report-4-" + (row[1] + 67), "dd")}
          data-dd={row[37]}
          data-cat={"Amit Patil"}
          x={"180"}
          y={"163"}
          width={row[38]}
          height={"16"}
          rx={"4"}
          fill={row[39]}
          data-native-key={"report-4-" + (row[1] + 67)}
          onClick={(event) => ui.activate("report-4-" + (row[1] + 67), event)}
        ></rect>
      </svg>
    </div>
  ),
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("report-4-" + row[1], "rv-card")}
      style={{ "--a": row[2] }}
      data-native-key={"report-4-" + row[1]}
    >
      <h4 data-native-key={"report-4-" + (row[1] + 1)} onClick={(event) => ui.fold("report-4-" + (row[1] + 1), event)}>
        {ui.text("report-4-" + (row[1] + 2), row[3])}
      </h4>
      <div className={ui.className("report-4-" + (row[1] + 3), "sub")} data-native-key={"report-4-" + (row[1] + 3)}>
        {ui.text("report-4-" + (row[1] + 4), row[4])}
      </div>
      <svg
        viewBox={"0 0 560 230"}
        width={"100%"}
        role={"img"}
        style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
        data-native-key={"report-4-" + (row[1] + 5)}
        onClick={(event) => ui.activate("report-4-" + (row[1] + 5), event)}
      >
        <line
          x1={"46"}
          x2={"552"}
          y1={"200"}
          y2={"200"}
          stroke={"#ECE6D8"}
          data-native-key={"report-4-" + (row[1] + 6)}
        ></line>
        <text
          x={"40"}
          y={"204"}
          fontSize={"10"}
          fill={"#5E6A63"}
          textAnchor={"end"}
          data-native-key={"report-4-" + (row[1] + 7)}
        >
          {ui.text("report-4-" + (row[1] + 8), row[5])}
        </text>
        <line
          x1={"46"}
          x2={"552"}
          y1={"155.5"}
          y2={"155.5"}
          stroke={"#ECE6D8"}
          data-native-key={"report-4-" + (row[1] + 9)}
        ></line>
        <text
          x={"40"}
          y={"159.5"}
          fontSize={"10"}
          fill={"#5E6A63"}
          textAnchor={"end"}
          data-native-key={"report-4-" + (row[1] + 10)}
        >
          {ui.text("report-4-" + (row[1] + 11), row[6])}
        </text>
        <line
          x1={"46"}
          x2={"552"}
          y1={"111"}
          y2={"111"}
          stroke={"#ECE6D8"}
          data-native-key={"report-4-" + (row[1] + 12)}
        ></line>
        <text
          x={"40"}
          y={"115"}
          fontSize={"10"}
          fill={"#5E6A63"}
          textAnchor={"end"}
          data-native-key={"report-4-" + (row[1] + 13)}
        >
          {ui.text("report-4-" + (row[1] + 14), row[7])}
        </text>
        <line
          x1={"46"}
          x2={"552"}
          y1={"66.5"}
          y2={"66.5"}
          stroke={"#ECE6D8"}
          data-native-key={"report-4-" + (row[1] + 15)}
        ></line>
        <text
          x={"40"}
          y={"70.5"}
          fontSize={"10"}
          fill={"#5E6A63"}
          textAnchor={"end"}
          data-native-key={"report-4-" + (row[1] + 16)}
        >
          {ui.text("report-4-" + (row[1] + 17), row[8])}
        </text>
        <line
          x1={"46"}
          x2={"552"}
          y1={"22"}
          y2={"22"}
          stroke={"#ECE6D8"}
          data-native-key={"report-4-" + (row[1] + 18)}
        ></line>
        <text
          x={"40"}
          y={"26"}
          fontSize={"10"}
          fill={"#5E6A63"}
          textAnchor={"end"}
          data-native-key={"report-4-" + (row[1] + 19)}
        >
          {ui.text("report-4-" + (row[1] + 20), row[9])}
        </text>
        <g
          className={ui.className("report-4-" + (row[1] + 21), "dd")}
          data-dd={row[10]}
          data-cat={"Jul-2026"}
          data-native-key={"report-4-" + (row[1] + 21)}
          onClick={(event) => ui.activate("report-4-" + (row[1] + 21), event)}
        >
          <rect
            x={"46"}
            y={"22"}
            width={"84.33333333333333"}
            height={"208"}
            fill={"transparent"}
            data-native-key={"report-4-" + (row[1] + 22)}
          ></rect>
          <text
            x={"88.16666666666666"}
            y={"220"}
            fontSize={"10"}
            fill={"#5E6A63"}
            textAnchor={"middle"}
            data-native-key={"report-4-" + (row[1] + 23)}
          >
            {ui.text("report-4-" + (row[1] + 24), "Jul-2026")}
          </text>
        </g>
        <rect
          className={ui.className("report-4-" + (row[1] + 25), "dd")}
          data-dd={row[11]}
          data-cat={"Jul-2026"}
          x={"71.16666666666666"}
          y={row[12]}
          width={"34"}
          height={row[13]}
          rx={"3"}
          fill={row[14]}
          data-native-key={"report-4-" + (row[1] + 25)}
          onClick={(event) => ui.activate("report-4-" + (row[1] + 25), event)}
        ></rect>
        <g
          className={ui.className("report-4-" + (row[1] + 27), "dd")}
          data-dd={row[15]}
          data-cat={"Jul-2026"}
          data-native-key={"report-4-" + (row[1] + 27)}
          onClick={(event) => ui.activate("report-4-" + (row[1] + 27), event)}
        >
          <text
            x={"88.16666666666666"}
            y={row[16]}
            fontSize={"10.5"}
            fill={"#1F2421"}
            textAnchor={"middle"}
            fontWeight={"700"}
            data-native-key={"report-4-" + (row[1] + 28)}
          >
            {ui.text("report-4-" + (row[1] + 29), row[17])}
          </text>
        </g>
        <g
          className={ui.className("report-4-" + (row[1] + 30), "dd")}
          data-dd={row[18]}
          data-cat={"Aug-2026"}
          data-native-key={"report-4-" + (row[1] + 30)}
          onClick={(event) => ui.activate("report-4-" + (row[1] + 30), event)}
        >
          <rect
            x={"130.33333333333331"}
            y={"22"}
            width={"84.33333333333333"}
            height={"208"}
            fill={"transparent"}
            data-native-key={"report-4-" + (row[1] + 31)}
          ></rect>
          <text
            x={"172.49999999999997"}
            y={"220"}
            fontSize={"10"}
            fill={"#5E6A63"}
            textAnchor={"middle"}
            data-native-key={"report-4-" + (row[1] + 32)}
          >
            {ui.text("report-4-" + (row[1] + 33), "Aug-2026")}
          </text>
        </g>
        <rect
          className={ui.className("report-4-" + (row[1] + 34), "dd")}
          data-dd={row[19]}
          data-cat={"Aug-2026"}
          x={"155.49999999999997"}
          y={row[20]}
          width={"34"}
          height={row[21]}
          rx={"3"}
          fill={row[22]}
          data-native-key={"report-4-" + (row[1] + 34)}
          onClick={(event) => ui.activate("report-4-" + (row[1] + 34), event)}
        ></rect>
        <g
          className={ui.className("report-4-" + (row[1] + 36), "dd")}
          data-dd={row[23]}
          data-cat={"Aug-2026"}
          data-native-key={"report-4-" + (row[1] + 36)}
          onClick={(event) => ui.activate("report-4-" + (row[1] + 36), event)}
        >
          <text
            x={"172.49999999999997"}
            y={row[24]}
            fontSize={"10.5"}
            fill={"#1F2421"}
            textAnchor={"middle"}
            fontWeight={"700"}
            data-native-key={"report-4-" + (row[1] + 37)}
          >
            {ui.text("report-4-" + (row[1] + 38), row[25])}
          </text>
        </g>
        <g
          className={ui.className("report-4-" + (row[1] + 39), "dd")}
          data-dd={row[26]}
          data-cat={"Sep-2026"}
          data-native-key={"report-4-" + (row[1] + 39)}
          onClick={(event) => ui.activate("report-4-" + (row[1] + 39), event)}
        >
          <rect
            x={"214.66666666666666"}
            y={"22"}
            width={"84.33333333333333"}
            height={"208"}
            fill={"transparent"}
            data-native-key={"report-4-" + (row[1] + 40)}
          ></rect>
          <text
            x={"256.8333333333333"}
            y={"220"}
            fontSize={"10"}
            fill={"#5E6A63"}
            textAnchor={"middle"}
            data-native-key={"report-4-" + (row[1] + 41)}
          >
            {ui.text("report-4-" + (row[1] + 42), "Sep-2026")}
          </text>
        </g>
        <rect
          className={ui.className("report-4-" + (row[1] + 43), "dd")}
          data-dd={row[27]}
          data-cat={"Sep-2026"}
          x={"239.83333333333331"}
          y={row[28]}
          width={"34"}
          height={row[29]}
          rx={"3"}
          fill={row[30]}
          data-native-key={"report-4-" + (row[1] + 43)}
          onClick={(event) => ui.activate("report-4-" + (row[1] + 43), event)}
        ></rect>
        <g
          className={ui.className("report-4-" + (row[1] + 45), "dd")}
          data-dd={row[31]}
          data-cat={"Sep-2026"}
          data-native-key={"report-4-" + (row[1] + 45)}
          onClick={(event) => ui.activate("report-4-" + (row[1] + 45), event)}
        >
          <text
            x={"256.8333333333333"}
            y={row[32]}
            fontSize={"10.5"}
            fill={"#1F2421"}
            textAnchor={"middle"}
            fontWeight={"700"}
            data-native-key={"report-4-" + (row[1] + 46)}
          >
            {ui.text("report-4-" + (row[1] + 47), row[33])}
          </text>
        </g>
        <g
          className={ui.className("report-4-" + (row[1] + 48), "dd")}
          data-dd={row[34]}
          data-cat={"Oct-2026"}
          data-native-key={"report-4-" + (row[1] + 48)}
          onClick={(event) => ui.activate("report-4-" + (row[1] + 48), event)}
        >
          <rect
            x={"299"}
            y={"22"}
            width={"84.33333333333333"}
            height={"208"}
            fill={"transparent"}
            data-native-key={"report-4-" + (row[1] + 49)}
          ></rect>
          <text
            x={"341.1666666666667"}
            y={"220"}
            fontSize={"10"}
            fill={"#5E6A63"}
            textAnchor={"middle"}
            data-native-key={"report-4-" + (row[1] + 50)}
          >
            {ui.text("report-4-" + (row[1] + 51), "Oct-2026")}
          </text>
        </g>
        <rect
          className={ui.className("report-4-" + (row[1] + 52), "dd")}
          data-dd={row[35]}
          data-cat={"Oct-2026"}
          x={"324.1666666666667"}
          y={row[36]}
          width={"34"}
          height={row[37]}
          rx={"3"}
          fill={row[38]}
          data-native-key={"report-4-" + (row[1] + 52)}
          onClick={(event) => ui.activate("report-4-" + (row[1] + 52), event)}
        ></rect>
        <g
          className={ui.className("report-4-" + (row[1] + 54), "dd")}
          data-dd={row[39]}
          data-cat={"Oct-2026"}
          data-native-key={"report-4-" + (row[1] + 54)}
          onClick={(event) => ui.activate("report-4-" + (row[1] + 54), event)}
        >
          <text
            x={"341.1666666666667"}
            y={row[40]}
            fontSize={"10.5"}
            fill={"#1F2421"}
            textAnchor={"middle"}
            fontWeight={"700"}
            data-native-key={"report-4-" + (row[1] + 55)}
          >
            {ui.text("report-4-" + (row[1] + 56), row[41])}
          </text>
        </g>
        <g
          className={ui.className("report-4-" + (row[1] + 57), "dd")}
          data-dd={row[42]}
          data-cat={"Nov-2026"}
          data-native-key={"report-4-" + (row[1] + 57)}
          onClick={(event) => ui.activate("report-4-" + (row[1] + 57), event)}
        >
          <rect
            x={"383.3333333333333"}
            y={"22"}
            width={"84.33333333333333"}
            height={"208"}
            fill={"transparent"}
            data-native-key={"report-4-" + (row[1] + 58)}
          ></rect>
          <text
            x={"425.5"}
            y={"220"}
            fontSize={"10"}
            fill={"#5E6A63"}
            textAnchor={"middle"}
            data-native-key={"report-4-" + (row[1] + 59)}
          >
            {ui.text("report-4-" + (row[1] + 60), "Nov-2026")}
          </text>
        </g>
        <rect
          className={ui.className("report-4-" + (row[1] + 61), "dd")}
          data-dd={row[43]}
          data-cat={"Nov-2026"}
          x={"408.5"}
          y={row[44]}
          width={"34"}
          height={row[45]}
          rx={"3"}
          fill={row[46]}
          data-native-key={"report-4-" + (row[1] + 61)}
          onClick={(event) => ui.activate("report-4-" + (row[1] + 61), event)}
        ></rect>
        <g
          className={ui.className("report-4-" + (row[1] + 63), "dd")}
          data-dd={row[47]}
          data-cat={"Nov-2026"}
          data-native-key={"report-4-" + (row[1] + 63)}
          onClick={(event) => ui.activate("report-4-" + (row[1] + 63), event)}
        >
          <text
            x={"425.5"}
            y={row[48]}
            fontSize={"10.5"}
            fill={"#1F2421"}
            textAnchor={"middle"}
            fontWeight={"700"}
            data-native-key={"report-4-" + (row[1] + 64)}
          >
            {ui.text("report-4-" + (row[1] + 65), row[49])}
          </text>
        </g>
        <g
          className={ui.className("report-4-" + (row[1] + 66), "dd")}
          data-dd={row[50]}
          data-cat={"Dec-2026"}
          data-native-key={"report-4-" + (row[1] + 66)}
          onClick={(event) => ui.activate("report-4-" + (row[1] + 66), event)}
        >
          <rect
            x={"467.66666666666663"}
            y={"22"}
            width={"84.33333333333333"}
            height={"208"}
            fill={"transparent"}
            data-native-key={"report-4-" + (row[1] + 67)}
          ></rect>
          <text
            x={"509.8333333333333"}
            y={"220"}
            fontSize={"10"}
            fill={"#5E6A63"}
            textAnchor={"middle"}
            data-native-key={"report-4-" + (row[1] + 68)}
          >
            {ui.text("report-4-" + (row[1] + 69), "Dec-2026")}
          </text>
        </g>
        <rect
          className={ui.className("report-4-" + (row[1] + 70), "dd")}
          data-dd={row[51]}
          data-cat={"Dec-2026"}
          x={"492.8333333333333"}
          y={row[52]}
          width={"34"}
          height={row[53]}
          rx={"3"}
          fill={row[54]}
          data-native-key={"report-4-" + (row[1] + 70)}
          onClick={(event) => ui.activate("report-4-" + (row[1] + 70), event)}
        ></rect>
        <g
          className={ui.className("report-4-" + (row[1] + 72), "dd")}
          data-dd={row[55]}
          data-cat={"Dec-2026"}
          data-native-key={"report-4-" + (row[1] + 72)}
          onClick={(event) => ui.activate("report-4-" + (row[1] + 72), event)}
        >
          <text
            x={"509.8333333333333"}
            y={row[56]}
            fontSize={"10.5"}
            fill={"#1F2421"}
            textAnchor={"middle"}
            fontWeight={"700"}
            data-native-key={"report-4-" + (row[1] + 73)}
          >
            {ui.text("report-4-" + (row[1] + 74), row[57])}
          </text>
        </g>
      </svg>
    </div>
  ),
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("report-4-" + row[1], "rv-card")}
      style={{ "--a": "#6B4E8C" }}
      data-native-key={"report-4-" + row[1]}
    >
      <h4 data-native-key={"report-4-" + (row[1] + 1)} onClick={(event) => ui.fold("report-4-" + (row[1] + 1), event)}>
        {ui.text("report-4-" + (row[1] + 2), "Leads won by member")}
      </h4>
      <div className={ui.className("report-4-" + (row[1] + 3), "sub")} data-native-key={"report-4-" + (row[1] + 3)}>
        {ui.text("report-4-" + (row[1] + 4), "Total won")}
      </div>
      <svg
        viewBox={"0 0 540 190"}
        width={"100%"}
        role={"img"}
        style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
        data-native-key={"report-4-" + (row[1] + 5)}
        onClick={(event) => ui.activate("report-4-" + (row[1] + 5), event)}
      >
        <path
          className={ui.className("report-4-" + (row[1] + 6), "dd")}
          data-dd={"4"}
          data-cat={"Sneha Verma"}
          d={"M92.00 12.00 A80 80 0 0 1 148.57 148.57 L127.36 127.36 A50 50 0 0 0 92.00 42.00 Z"}
          fill={"#1B5E3F"}
          stroke={"#fff"}
          strokeWidth={"2"}
          data-native-key={"report-4-" + (row[1] + 6)}
          onClick={(event) => ui.activate("report-4-" + (row[1] + 6), event)}
        ></path>
        <path
          className={ui.className("report-4-" + (row[1] + 8), "dd")}
          data-dd={"4"}
          data-cat={"Akshay"}
          d={"M148.57 148.57 A80 80 0 0 1 35.43 35.43 L56.64 56.64 A50 50 0 0 0 127.36 127.36 Z"}
          fill={"#C08A1E"}
          stroke={"#fff"}
          strokeWidth={"2"}
          data-native-key={"report-4-" + (row[1] + 8)}
          onClick={(event) => ui.activate("report-4-" + (row[1] + 8), event)}
        ></path>
        <path
          className={ui.className("report-4-" + (row[1] + 10), "dd")}
          data-dd={"4"}
          data-cat={"Ravi Kumar"}
          d={"M35.43 35.43 A80 80 0 0 1 92.00 12.00 L92.00 42.00 A50 50 0 0 0 56.64 56.64 Z"}
          fill={"#2F5D8A"}
          stroke={"#fff"}
          strokeWidth={"2"}
          data-native-key={"report-4-" + (row[1] + 10)}
          onClick={(event) => ui.activate("report-4-" + (row[1] + 10), event)}
        ></path>
        <text
          x={"92"}
          y={"90"}
          fontSize={"20"}
          fill={"#1F2421"}
          textAnchor={"middle"}
          fontWeight={"700"}
          data-native-key={"report-4-" + (row[1] + 12)}
        >
          {ui.text("report-4-" + (row[1] + 13), "8")}
        </text>
        <text
          x={"92"}
          y={"108"}
          fontSize={"10.5"}
          fill={"#5E6A63"}
          textAnchor={"middle"}
          data-native-key={"report-4-" + (row[1] + 14)}
        >
          {ui.text("report-4-" + (row[1] + 15), "total")}
        </text>
        <g
          className={ui.className("report-4-" + (row[1] + 16), "dd")}
          data-dd={"4"}
          data-cat={"Sneha Verma"}
          data-native-key={"report-4-" + (row[1] + 16)}
          onClick={(event) => ui.activate("report-4-" + (row[1] + 16), event)}
        >
          <rect
            x={"204"}
            y={"7"}
            width={"322"}
            height={"21"}
            fill={"transparent"}
            data-native-key={"report-4-" + (row[1] + 17)}
          ></rect>
          <rect
            x={"210"}
            y={"12"}
            width={"12"}
            height={"12"}
            rx={"3"}
            fill={"#1B5E3F"}
            data-native-key={"report-4-" + (row[1] + 18)}
          ></rect>
          <text
            x={"230"}
            y={"22"}
            fontSize={"11.5"}
            fill={"#1F2421"}
            textAnchor={"start"}
            data-native-key={"report-4-" + (row[1] + 19)}
          >
            {ui.text("report-4-" + (row[1] + 20), "Sneha Verma")}
          </text>
          <text
            x={"520"}
            y={"22"}
            fontSize={"11.5"}
            fill={"#1F2421"}
            textAnchor={"end"}
            fontWeight={"600"}
            data-native-key={"report-4-" + (row[1] + 21)}
          >
            {ui.text("report-4-" + (row[1] + 22), "3  ·  38%")}
          </text>
        </g>
        <g
          className={ui.className("report-4-" + (row[1] + 23), "dd")}
          data-dd={"4"}
          data-cat={"Akshay"}
          data-native-key={"report-4-" + (row[1] + 23)}
          onClick={(event) => ui.activate("report-4-" + (row[1] + 23), event)}
        >
          <rect
            x={"204"}
            y={"29"}
            width={"322"}
            height={"21"}
            fill={"transparent"}
            data-native-key={"report-4-" + (row[1] + 24)}
          ></rect>
          <rect
            x={"210"}
            y={"34"}
            width={"12"}
            height={"12"}
            rx={"3"}
            fill={"#C08A1E"}
            data-native-key={"report-4-" + (row[1] + 25)}
          ></rect>
          <text
            x={"230"}
            y={"44"}
            fontSize={"11.5"}
            fill={"#1F2421"}
            textAnchor={"start"}
            data-native-key={"report-4-" + (row[1] + 26)}
          >
            {ui.text("report-4-" + (row[1] + 27), "Akshay")}
          </text>
          <text
            x={"520"}
            y={"44"}
            fontSize={"11.5"}
            fill={"#1F2421"}
            textAnchor={"end"}
            fontWeight={"600"}
            data-native-key={"report-4-" + (row[1] + 28)}
          >
            {ui.text("report-4-" + (row[1] + 29), "4  ·  50%")}
          </text>
        </g>
        <g
          className={ui.className("report-4-" + (row[1] + 30), "dd")}
          data-dd={"4"}
          data-cat={"Ravi Kumar"}
          data-native-key={"report-4-" + (row[1] + 30)}
          onClick={(event) => ui.activate("report-4-" + (row[1] + 30), event)}
        >
          <rect
            x={"204"}
            y={"51"}
            width={"322"}
            height={"21"}
            fill={"transparent"}
            data-native-key={"report-4-" + (row[1] + 31)}
          ></rect>
          <rect
            x={"210"}
            y={"56"}
            width={"12"}
            height={"12"}
            rx={"3"}
            fill={"#2F5D8A"}
            data-native-key={"report-4-" + (row[1] + 32)}
          ></rect>
          <text
            x={"230"}
            y={"66"}
            fontSize={"11.5"}
            fill={"#1F2421"}
            textAnchor={"start"}
            data-native-key={"report-4-" + (row[1] + 33)}
          >
            {ui.text("report-4-" + (row[1] + 34), "Ravi Kumar")}
          </text>
          <text
            x={"520"}
            y={"66"}
            fontSize={"11.5"}
            fill={"#1F2421"}
            textAnchor={"end"}
            fontWeight={"600"}
            data-native-key={"report-4-" + (row[1] + 35)}
          >
            {ui.text("report-4-" + (row[1] + 36), "1  ·  13%")}
          </text>
        </g>
      </svg>
    </div>
  ),
]

export const renderHeaderCell45 = [
  (ui, row) => (
    <th
      key={row[1]}
      className={ui.className("report-4-" + row[1], row[2])}
      data-rvs={row[3]}
      tabIndex={"0"}
      title={row[4]}
      aria-sort={"none"}
      data-native-key={"report-4-" + row[1]}
      onClick={(event) => ui.activate("report-4-" + row[1], event)}
    >
      {ui.text("report-4-" + (row[1] + 1), row[5])}
    </th>
  ),
  (ui, row) => (
    <th
      key={row[1]}
      className={ui.className("report-4-" + row[1], "gs-h stk stk2")}
      data-rvs={"mgr"}
      tabIndex={"0"}
      title={"Sort by Manager"}
      aria-sort={"none"}
      style={{ left: "0px" }}
      data-native-key={"report-4-" + row[1]}
      onClick={(event) => ui.activate("report-4-" + row[1], event)}
    >
      {ui.text("report-4-" + (row[1] + 1), "Manager")}
    </th>
  ),
]

export const renderTableRow46 = [
  (ui, row) =>
    ui.visible("report-4-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-4-" + row[1]}
        onClick={(event) => ui.activate("report-4-" + row[1], event)}
      >
        <td className={ui.className("report-4-" + (row[1] + 1), "stk")} data-native-key={"report-4-" + (row[1] + 1)}>
          {ui.text("report-4-" + (row[1] + 2), row[2])}
        </td>
        <td
          className={ui.className("report-4-" + (row[1] + 3), "stk stk2")}
          style={{ left: "0px" }}
          data-native-key={"report-4-" + (row[1] + 3)}
        >
          {ui.text("report-4-" + (row[1] + 4), row[3])}
        </td>
        <td data-native-key={"report-4-" + (row[1] + 5)}>{ui.text("report-4-" + (row[1] + 6), row[4])}</td>
        <td data-native-key={"report-4-" + (row[1] + 7)}>{ui.text("report-4-" + (row[1] + 8), row[5])}</td>
        <td className={ui.className("report-4-" + (row[1] + 9), "r num")} data-native-key={"report-4-" + (row[1] + 9)}>
          {ui.text("report-4-" + (row[1] + 10), row[6])}
        </td>
        <td
          className={ui.className("report-4-" + (row[1] + 11), "r num")}
          data-native-key={"report-4-" + (row[1] + 11)}
        >
          {ui.text("report-4-" + (row[1] + 12), row[7])}
        </td>
        <td
          className={ui.className("report-4-" + (row[1] + 13), "r num")}
          data-native-key={"report-4-" + (row[1] + 13)}
        >
          {ui.text("report-4-" + (row[1] + 14), row[8])}
        </td>
        <td
          className={ui.className("report-4-" + (row[1] + 15), "r num")}
          data-native-key={"report-4-" + (row[1] + 15)}
        >
          {ui.text("report-4-" + (row[1] + 16), row[9])}
        </td>
        <td
          className={ui.className("report-4-" + (row[1] + 17), "r num")}
          data-native-key={"report-4-" + (row[1] + 17)}
        >
          {ui.text("report-4-" + (row[1] + 18), row[10])}
        </td>
        <td
          className={ui.className("report-4-" + (row[1] + 19), "r num")}
          data-native-key={"report-4-" + (row[1] + 19)}
        >
          {ui.text("report-4-" + (row[1] + 20), row[11])}
        </td>
        <td
          className={ui.className("report-4-" + (row[1] + 21), "r num")}
          data-native-key={"report-4-" + (row[1] + 21)}
        >
          {ui.text("report-4-" + (row[1] + 22), row[12])}
        </td>
        <td
          className={ui.className("report-4-" + (row[1] + 23), "r num")}
          data-native-key={"report-4-" + (row[1] + 23)}
        >
          {ui.text("report-4-" + (row[1] + 24), row[13])}
        </td>
        <td
          className={ui.className("report-4-" + (row[1] + 25), "r num")}
          data-native-key={"report-4-" + (row[1] + 25)}
        >
          {ui.text("report-4-" + (row[1] + 26), row[14])}
        </td>
        <td
          className={ui.className("report-4-" + (row[1] + 27), "r num")}
          data-native-key={"report-4-" + (row[1] + 27)}
        >
          {ui.text("report-4-" + (row[1] + 28), row[15])}
        </td>
        <td
          className={ui.className("report-4-" + (row[1] + 29), "r num")}
          data-native-key={"report-4-" + (row[1] + 29)}
        >
          {ui.text("report-4-" + (row[1] + 30), row[16])}
        </td>
        <td
          className={ui.className("report-4-" + (row[1] + 31), "r num")}
          data-native-key={"report-4-" + (row[1] + 31)}
        >
          {ui.text("report-4-" + (row[1] + 32), row[17])}
        </td>
      </tr>
    ),
]
