// Row renderers for this screen. Each entry in data.json is [variant, keyBase, ...values]:
// `variant` picks the layout below, `keyBase` is the ui key of the row's first element and
// the remaining values fill the cells. Keys are kept identical to the original design.
// These are plain render functions (not components) on purpose: ui.rows() reads the rows' children.

export const renderRectItem1 = [
  (ui, row) => (
    <rect key={row[1]} x={row[2]} y={row[3]} width={"7"} height={"7"} data-native-key={"report-1-" + row[1]}></rect>
  ),
]

export const renderPathItem2 = [
  (ui, row) => <path key={row[1]} d={"M3 3v18h18"} data-native-key={"report-1-" + row[1]}></path>,
  (ui, row) => (
    <rect key={row[1]} x={row[2]} y={row[3]} width={"3"} height={row[4]} data-native-key={"report-1-" + row[1]}></rect>
  ),
]

export const renderDivItem3 = [
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("report-1-" + row[1], "v7libi")}
      data-q={row[2]}
      data-native-key={"report-1-" + row[1]}
      onClick={(event) => ui.activate("report-1-" + row[1], event)}
    >
      <div className={ui.className("report-1-" + (row[1] + 1), "n")} data-native-key={"report-1-" + (row[1] + 1)}>
        {ui.text("report-1-" + (row[1] + 2), row[3])}
      </div>
      <div className={ui.className("report-1-" + (row[1] + 3), "b")} data-native-key={"report-1-" + (row[1] + 3)}>
        <b data-native-key={"report-1-" + (row[1] + 4)}>{ui.text("report-1-" + (row[1] + 5), row[4])}</b>
        <small data-native-key={"report-1-" + (row[1] + 6)}>{ui.text("report-1-" + (row[1] + 7), row[5])}</small>
        <span
          className={ui.className("report-1-" + (row[1] + 8), "rv-open")}
          data-native-key={"report-1-" + (row[1] + 8)}
        >
          {ui.text("report-1-" + (row[1] + 9), "Open report ›")}
        </span>
      </div>
    </div>
  ),
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("report-1-" + row[1], "v7libi")}
      data-q={row[2]}
      data-native-key={"report-1-" + row[1]}
      onClick={(event) => ui.activate("report-1-" + row[1], event)}
    >
      <div className={ui.className("report-1-" + (row[1] + 1), "n")} data-native-key={"report-1-" + (row[1] + 1)}>
        {ui.text("report-1-" + (row[1] + 2), row[3])}
      </div>
      <div className={ui.className("report-1-" + (row[1] + 3), "b")} data-native-key={"report-1-" + (row[1] + 3)}>
        <b data-native-key={"report-1-" + (row[1] + 4)}>{ui.text("report-1-" + (row[1] + 5), row[4])}</b>
        <small data-native-key={"report-1-" + (row[1] + 6)}>{ui.text("report-1-" + (row[1] + 7), row[5])}</small>
        <span
          className={ui.className("report-1-" + (row[1] + 8), "rv-open")}
          data-native-key={"report-1-" + (row[1] + 8)}
        >
          {ui.text("report-1-" + (row[1] + 9), "Open report ›")}
        </span>
      </div>
    </div>
  ),
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("report-1-" + row[1], "v7libi")}
      data-adm={"1"}
      hidden={true}
      data-q={
        "retail margin (admin only) admin only — do not share with managers or members. margin per cylinder line after the discount we offer, and the margin that sets each retail score."
      }
      data-native-key={"report-1-" + row[1]}
      onClick={(event) => ui.activate("report-1-" + row[1], event)}
    >
      <div className={ui.className("report-1-" + (row[1] + 1), "n")} data-native-key={"report-1-" + (row[1] + 1)}>
        {ui.text("report-1-" + (row[1] + 2), "17")}
      </div>
      <div className={ui.className("report-1-" + (row[1] + 3), "b")} data-native-key={"report-1-" + (row[1] + 3)}>
        <b data-native-key={"report-1-" + (row[1] + 4)}>
          {ui.text("report-1-" + (row[1] + 5), "Retail margin (Admin only)")}
        </b>
        <small data-native-key={"report-1-" + (row[1] + 6)}>
          {ui.text(
            "report-1-" + (row[1] + 7),
            "ADMIN ONLY — do not share with Managers or Members. Margin per cylinder line after the discount we offer, and the margin that sets each retail score.",
          )}
        </small>
        <span
          className={ui.className("report-1-" + (row[1] + 8), "rv-open")}
          data-native-key={"report-1-" + (row[1] + 8)}
        >
          {ui.text("report-1-" + (row[1] + 9), "Open report ›")}
        </span>
      </div>
    </div>
  ),
]

export const renderOption4 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"report-1-" + row[1]}>
      {ui.text("report-1-" + (row[1] + 1), row[2])}
    </option>
  ),
  (ui, row) => (
    <option key={row[1]} data-native-key={"report-1-" + row[1]}>
      {ui.text("report-1-" + (row[1] + 1), "Last 12 months")}
    </option>
  ),
]

export const renderOption5 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"report-1-" + row[1]}>
      {ui.text("report-1-" + (row[1] + 1), row[2])}
    </option>
  ),
  (ui, row) => (
    <option key={row[1]} data-native-key={"report-1-" + row[1]}>
      {ui.text("report-1-" + (row[1] + 1), "Andhra Pradesh")}
    </option>
  ),
]

export const renderOption6 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"report-1-" + row[1]}>
      {ui.text("report-1-" + (row[1] + 1), "All engineers")}
    </option>
  ),
  (ui, row) => (
    <option key={row[1]} data-native-key={"report-1-" + row[1]}>
      {ui.text("report-1-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderDivItem7 = [
  (ui, row) => (
    <div key={row[1]} className={ui.className("report-1-" + row[1], "rk")} data-native-key={"report-1-" + row[1]}>
      <div className={ui.className("report-1-" + (row[1] + 1), "l")} data-native-key={"report-1-" + (row[1] + 1)}>
        {ui.text("report-1-" + (row[1] + 2), row[2])}
      </div>
      <div className={ui.className("report-1-" + (row[1] + 3), "v")} data-native-key={"report-1-" + (row[1] + 3)}>
        {ui.text("report-1-" + (row[1] + 4), row[3])}
      </div>
      <div className={ui.className("report-1-" + (row[1] + 5), "s")} data-native-key={"report-1-" + (row[1] + 5)}>
        <span className={ui.className("report-1-" + (row[1] + 6), "dl")} data-native-key={"report-1-" + (row[1] + 6)}>
          {ui.text("report-1-" + (row[1] + 7), row[4])}
        </span>
      </div>
      <svg
        viewBox={"0 0 84 28"}
        width={"84"}
        height={"28"}
        className={ui.className("report-1-" + (row[1] + 8), "kpi-sp")}
        data-native-key={"report-1-" + (row[1] + 8)}
      >
        <polyline
          points={row[5]}
          fill={"none"}
          stroke={"#9A958A"}
          strokeWidth={"2"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key={"report-1-" + (row[1] + 9)}
        ></polyline>
        <circle
          cx={"82"}
          cy={row[6]}
          r={"3.5"}
          fill={"#1B5E3F"}
          stroke={"#fff"}
          strokeWidth={"2"}
          data-native-key={"report-1-" + (row[1] + 10)}
        ></circle>
      </svg>
    </div>
  ),
  (ui, row) => (
    <div key={row[1]} className={ui.className("report-1-" + row[1], "rk")} data-native-key={"report-1-" + row[1]}>
      <div className={ui.className("report-1-" + (row[1] + 1), "l")} data-native-key={"report-1-" + (row[1] + 1)}>
        {ui.text("report-1-" + (row[1] + 2), row[2])}
      </div>
      <div className={ui.className("report-1-" + (row[1] + 3), "v")} data-native-key={"report-1-" + (row[1] + 3)}>
        {ui.text("report-1-" + (row[1] + 4), row[3])}
      </div>
      <div className={ui.className("report-1-" + (row[1] + 5), "s")} data-native-key={"report-1-" + (row[1] + 5)}>
        <span className={ui.className("report-1-" + (row[1] + 6), "dl")} data-native-key={"report-1-" + (row[1] + 6)}>
          {ui.text("report-1-" + (row[1] + 7), row[4])}
        </span>
      </div>
      <svg
        viewBox={"0 0 84 28"}
        width={"84"}
        height={"28"}
        className={ui.className("report-1-" + (row[1] + 8), "kpi-sp")}
        data-native-key={"report-1-" + (row[1] + 8)}
      >
        <polyline
          points={row[5]}
          fill={"none"}
          stroke={"#9A958A"}
          strokeWidth={"2"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key={"report-1-" + (row[1] + 9)}
        ></polyline>
        <circle
          cx={"82"}
          cy={row[6]}
          r={"3.5"}
          fill={"#1B5E3F"}
          stroke={"#fff"}
          strokeWidth={"2"}
          data-native-key={"report-1-" + (row[1] + 10)}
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
      data-native-key={"report-1-" + row[1]}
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
      data-native-key={"report-1-" + row[1]}
    >
      {ui.text("report-1-" + (row[1] + 1), row[5])}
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
      data-native-key={"report-1-" + row[1]}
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
      data-native-key={"report-1-" + row[1]}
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
      data-native-key={"report-1-" + row[1]}
    >
      {ui.text("report-1-" + (row[1] + 1), row[3])}
    </text>
  ),
  (ui, row) => (
    <line
      key={row[1]}
      className={ui.className("report-1-" + row[1], "xh")}
      x1={"0"}
      x2={"0"}
      y1={"14"}
      y2={"208"}
      stroke={"#8A847C"}
      strokeWidth={"1"}
      style={{ display: "none" }}
      data-native-key={"report-1-" + row[1]}
    ></line>
  ),
  (ui, row) => (
    <g key={row[1]} className={ui.className("report-1-" + row[1], "xd")} data-native-key={"report-1-" + row[1]}></g>
  ),
  (ui, row) => (
    <rect
      key={row[1]}
      className={ui.className("report-1-" + row[1], "xhit")}
      x={"38"}
      y={"14"}
      width={"464"}
      height={"194"}
      fill={"transparent"}
      data-native-key={"report-1-" + row[1]}
    ></rect>
  ),
]

export const renderTableRow9 = [
  (ui, row) =>
    ui.visible("report-1-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-1-" + row[1]}
        onClick={(event) => ui.activate("report-1-" + row[1], event)}
      >
        <td data-native-key={"report-1-" + (row[1] + 1)}>{ui.text("report-1-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-1-" + (row[1] + 3)}>{ui.text("report-1-" + (row[1] + 4), row[3])}</td>
        <td data-native-key={"report-1-" + (row[1] + 5)}>{ui.text("report-1-" + (row[1] + 6), row[4])}</td>
      </tr>
    ),
]

export const renderGItem10 = [
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-1-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={"53"}
      data-tn={"all leads created in the range"}
      data-tt={"New"}
      data-tc={"#86b59c"}
      data-native-key={"report-1-" + row[1]}
      onClick={(event) => ui.activate("report-1-" + row[1], event)}
    >
      <rect
        x={"0"}
        y={"3"}
        width={"560"}
        height={"30"}
        fill={"transparent"}
        data-native-key={"report-1-" + (row[1] + 1)}
      ></rect>
      <text
        x={"0"}
        y={"20"}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        data-native-key={"report-1-" + (row[1] + 2)}
      >
        {ui.text("report-1-" + (row[1] + 3), "New")}
      </text>
      <path
        d={"M158 6h129.56a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-129.56z"}
        fill={"#86b59c"}
        data-native-key={"report-1-" + (row[1] + 4)}
      ></path>
      <text
        x={"299.56"}
        y={"20"}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        fontWeight={"600"}
        data-native-key={"report-1-" + (row[1] + 5)}
      >
        {ui.text("report-1-" + (row[1] + 6), "53")}
      </text>
    </g>
  ),
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-1-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={row[2]}
      data-tn={row[3]}
      data-tt={row[4]}
      data-tc={row[5]}
      data-native-key={"report-1-" + row[1]}
      onClick={(event) => ui.activate("report-1-" + row[1], event)}
    >
      <rect
        x={"0"}
        y={row[6]}
        width={"560"}
        height={"30"}
        fill={"transparent"}
        data-native-key={"report-1-" + (row[1] + 1)}
      ></rect>
      <text
        x={"0"}
        y={row[7]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        data-native-key={"report-1-" + (row[1] + 2)}
      >
        {ui.text("report-1-" + (row[1] + 3), row[8])}
      </text>
      <path d={row[9]} fill={row[10]} data-native-key={"report-1-" + (row[1] + 4)}></path>
      <text
        x={row[11]}
        y={row[12]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        fontWeight={"600"}
        data-native-key={"report-1-" + (row[1] + 5)}
      >
        {ui.text("report-1-" + (row[1] + 6), row[13])}
      </text>
      <text
        x={row[14]}
        y={row[15]}
        fontSize={"10.5"}
        fill={"#8A847C"}
        textAnchor={"start"}
        data-native-key={"report-1-" + (row[1] + 7)}
      >
        {ui.text("report-1-" + (row[1] + 8), row[16])}
      </text>
    </g>
  ),
]

export const renderTableRow11 = [
  (ui, row) =>
    ui.visible("report-1-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-1-" + row[1]}
        onClick={(event) => ui.activate("report-1-" + row[1], event)}
      >
        <td data-native-key={"report-1-" + (row[1] + 1)}>{ui.text("report-1-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-1-" + (row[1] + 3)}>{ui.text("report-1-" + (row[1] + 4), row[3])}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-1-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-1-" + row[1]}
        onClick={(event) => ui.activate("report-1-" + row[1], event)}
      >
        <td data-native-key={"report-1-" + (row[1] + 1)}>{ui.text("report-1-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-1-" + (row[1] + 3)}>{ui.text("report-1-" + (row[1] + 4), row[3])}</td>
      </tr>
    ),
]

export const renderGItem12 = [
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-1-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={row[2]}
      data-tn={"leads created in the range"}
      data-tt={row[3]}
      data-tc={"#1B5E3F"}
      data-native-key={"report-1-" + row[1]}
      onClick={(event) => ui.activate("report-1-" + row[1], event)}
    >
      <rect
        x={"0"}
        y={row[4]}
        width={"560"}
        height={"30"}
        fill={"transparent"}
        data-native-key={"report-1-" + (row[1] + 1)}
      ></rect>
      <text
        x={"0"}
        y={row[5]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        data-native-key={"report-1-" + (row[1] + 2)}
      >
        {ui.text("report-1-" + (row[1] + 3), row[6])}
      </text>
      <path d={row[7]} fill={"#1B5E3F"} data-native-key={"report-1-" + (row[1] + 4)}></path>
      <text
        x={row[8]}
        y={row[9]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        fontWeight={"600"}
        data-native-key={"report-1-" + (row[1] + 5)}
      >
        {ui.text("report-1-" + (row[1] + 6), row[10])}
      </text>
    </g>
  ),
]

export const renderTableRow13 = [
  (ui, row) =>
    ui.visible("report-1-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-1-" + row[1]}
        onClick={(event) => ui.activate("report-1-" + row[1], event)}
      >
        <td data-native-key={"report-1-" + (row[1] + 1)}>{ui.text("report-1-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-1-" + (row[1] + 3)}>{ui.text("report-1-" + (row[1] + 4), row[3])}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-1-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-1-" + row[1]}
        onClick={(event) => ui.activate("report-1-" + row[1], event)}
      >
        <td data-native-key={"report-1-" + (row[1] + 1)}>{ui.text("report-1-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-1-" + (row[1] + 3)}>{ui.text("report-1-" + (row[1] + 4), row[3])}</td>
      </tr>
    ),
]

export const renderGItem14 = [
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-1-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={row[2]}
      data-tn={"leads created in the range"}
      data-tt={row[3]}
      data-tc={"#1B5E3F"}
      data-native-key={"report-1-" + row[1]}
      onClick={(event) => ui.activate("report-1-" + row[1], event)}
    >
      <rect
        x={"0"}
        y={row[4]}
        width={"560"}
        height={"30"}
        fill={"transparent"}
        data-native-key={"report-1-" + (row[1] + 1)}
      ></rect>
      <text
        x={"0"}
        y={row[5]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        data-native-key={"report-1-" + (row[1] + 2)}
      >
        {ui.text("report-1-" + (row[1] + 3), row[6])}
      </text>
      <path d={row[7]} fill={"#1B5E3F"} data-native-key={"report-1-" + (row[1] + 4)}></path>
      <text
        x={row[8]}
        y={row[9]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        fontWeight={"600"}
        data-native-key={"report-1-" + (row[1] + 5)}
      >
        {ui.text("report-1-" + (row[1] + 6), row[10])}
      </text>
    </g>
  ),
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-1-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={row[2]}
      data-tn={"leads created in the range"}
      data-tt={row[3]}
      data-tc={"#1B5E3F"}
      data-native-key={"report-1-" + row[1]}
      onClick={(event) => ui.activate("report-1-" + row[1], event)}
    >
      <rect
        x={"0"}
        y={row[4]}
        width={"560"}
        height={"30"}
        fill={"transparent"}
        data-native-key={"report-1-" + (row[1] + 1)}
      ></rect>
      <text
        x={"0"}
        y={row[5]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        data-native-key={"report-1-" + (row[1] + 2)}
      >
        {ui.text("report-1-" + (row[1] + 3), row[6])}
      </text>
      <path d={row[7]} fill={"#1B5E3F"} data-native-key={"report-1-" + (row[1] + 4)}></path>
      <text
        x={row[8]}
        y={row[9]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        fontWeight={"600"}
        data-native-key={"report-1-" + (row[1] + 5)}
      >
        {ui.text("report-1-" + (row[1] + 6), row[10])}
      </text>
    </g>
  ),
]

export const renderTableRow15 = [
  (ui, row) =>
    ui.visible("report-1-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-1-" + row[1]}
        onClick={(event) => ui.activate("report-1-" + row[1], event)}
      >
        <td data-native-key={"report-1-" + (row[1] + 1)}>{ui.text("report-1-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-1-" + (row[1] + 3)}>{ui.text("report-1-" + (row[1] + 4), row[3])}</td>
      </tr>
    ),
]

export const renderSpanItem16 = [
  (ui, row) => (
    <span key={row[1]} data-native-key={"report-1-" + row[1]}>
      <i style={{ background: row[2] }} data-native-key={"report-1-" + (row[1] + 1)}></i>
      {ui.text("report-1-" + (row[1] + 2), row[3])}
    </span>
  ),
]

export const renderGItem17 = [
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-1-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={row[2]}
      data-tn={"of leads created"}
      data-tt={row[3]}
      data-tc={row[4]}
      data-native-key={"report-1-" + row[1]}
      onClick={(event) => ui.activate("report-1-" + row[1], event)}
    >
      <rect
        x={row[5]}
        y={"10"}
        width={row[6]}
        height={"30"}
        rx={"3"}
        fill={row[7]}
        data-native-key={"report-1-" + (row[1] + 1)}
      ></rect>
      <text
        x={row[8]}
        y={"30"}
        fontSize={"11"}
        fill={row[9]}
        textAnchor={"middle"}
        fontWeight={"700"}
        data-native-key={"report-1-" + (row[1] + 2)}
      >
        {ui.text("report-1-" + (row[1] + 3), row[10])}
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
      data-native-key={"report-1-" + row[1]}
    >
      {ui.text("report-1-" + (row[1] + 1), row[4])}
    </text>
  ),
]

export const renderTableRow18 = [
  (ui, row) =>
    ui.visible("report-1-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-1-" + row[1]}
        onClick={(event) => ui.activate("report-1-" + row[1], event)}
      >
        <td data-native-key={"report-1-" + (row[1] + 1)}>{ui.text("report-1-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-1-" + (row[1] + 3)}>{ui.text("report-1-" + (row[1] + 4), row[3])}</td>
        <td data-native-key={"report-1-" + (row[1] + 5)}>{ui.text("report-1-" + (row[1] + 6), row[4])}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-1-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-1-" + row[1]}
        onClick={(event) => ui.activate("report-1-" + row[1], event)}
      >
        <td data-native-key={"report-1-" + (row[1] + 1)}>{ui.text("report-1-" + (row[1] + 2), "Other")}</td>
        <td data-native-key={"report-1-" + (row[1] + 3)}>{ui.text("report-1-" + (row[1] + 4), "3")}</td>
        <td data-native-key={"report-1-" + (row[1] + 5)}>{ui.text("report-1-" + (row[1] + 6), "6 %")}</td>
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
      data-native-key={"report-1-" + row[1]}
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
      data-native-key={"report-1-" + row[1]}
    >
      {ui.text("report-1-" + (row[1] + 1), row[5])}
    </text>
  ),
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-1-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={row[2]}
      data-tn={"customer saving / year, leads created in the range"}
      data-tt={row[3]}
      data-tc={row[4]}
      data-native-key={"report-1-" + row[1]}
      onClick={(event) => ui.activate("report-1-" + row[1], event)}
    >
      <rect
        x={row[5]}
        y={"22"}
        width={"85"}
        height={"202"}
        fill={"transparent"}
        data-native-key={"report-1-" + (row[1] + 1)}
      ></rect>
      <path d={row[6]} fill={row[7]} data-native-key={"report-1-" + (row[1] + 2)}></path>
    </g>
  ),
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-1-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={row[2]}
      data-tn={"customer saving / year, leads created in the range"}
      data-tt={row[3]}
      data-tc={row[4]}
      data-native-key={"report-1-" + row[1]}
      onClick={(event) => ui.activate("report-1-" + row[1], event)}
    >
      <rect
        x={row[5]}
        y={"22"}
        width={"85"}
        height={"202"}
        fill={"transparent"}
        data-native-key={"report-1-" + (row[1] + 1)}
      ></rect>
      <path d={row[6]} fill={row[7]} data-native-key={"report-1-" + (row[1] + 2)}></path>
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
      data-native-key={"report-1-" + row[1]}
    >
      {ui.text("report-1-" + (row[1] + 1), row[4])}
    </text>
  ),
]

export const renderTableRow20 = [
  (ui, row) =>
    ui.visible("report-1-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-1-" + row[1]}
        onClick={(event) => ui.activate("report-1-" + row[1], event)}
      >
        <td data-native-key={"report-1-" + (row[1] + 1)}>{ui.text("report-1-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-1-" + (row[1] + 3)}>{ui.text("report-1-" + (row[1] + 4), row[3])}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-1-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-1-" + row[1]}
        onClick={(event) => ui.activate("report-1-" + row[1], event)}
      >
        <td data-native-key={"report-1-" + (row[1] + 1)}>{ui.text("report-1-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-1-" + (row[1] + 3)}>{ui.text("report-1-" + (row[1] + 4), row[3])}</td>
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
      data-native-key={"report-1-" + row[1]}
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
      data-native-key={"report-1-" + row[1]}
    >
      {ui.text("report-1-" + (row[1] + 1), row[5])}
    </text>
  ),
  (ui, row) => (
    <polygon
      key={row[1]}
      points={"38,208 38,208 130.8,176.96 223.6,95.48 316.4,94.3548 409.2,93.152 502,93.152 502,208"}
      fill={"#1B5E3F"}
      opacity={".1"}
      data-native-key={"report-1-" + row[1]}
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
      data-native-key={"report-1-" + row[1]}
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
      data-native-key={"report-1-" + row[1]}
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
      data-native-key={"report-1-" + row[1]}
    >
      {ui.text("report-1-" + (row[1] + 1), "296")}
    </text>
  ),
  (ui, row) => (
    <line
      key={row[1]}
      className={ui.className("report-1-" + row[1], "xh")}
      x1={"0"}
      x2={"0"}
      y1={"14"}
      y2={"208"}
      stroke={"#8A847C"}
      strokeWidth={"1"}
      style={{ display: "none" }}
      data-native-key={"report-1-" + row[1]}
    ></line>
  ),
  (ui, row) => (
    <g key={row[1]} className={ui.className("report-1-" + row[1], "xd")} data-native-key={"report-1-" + row[1]}></g>
  ),
  (ui, row) => (
    <rect
      key={row[1]}
      className={ui.className("report-1-" + row[1], "xhit")}
      x={"38"}
      y={"14"}
      width={"464"}
      height={"194"}
      fill={"transparent"}
      data-native-key={"report-1-" + row[1]}
    ></rect>
  ),
]

export const renderTableRow22 = [
  (ui, row) =>
    ui.visible("report-1-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-1-" + row[1]}
        onClick={(event) => ui.activate("report-1-" + row[1], event)}
      >
        <td data-native-key={"report-1-" + (row[1] + 1)}>{ui.text("report-1-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-1-" + (row[1] + 3)}>{ui.text("report-1-" + (row[1] + 4), row[3])}</td>
      </tr>
    ),
]

export const renderHeaderCell23 = [
  (ui, row) => (
    <th
      key={row[1]}
      className={ui.className("report-1-" + row[1], row[2])}
      tabIndex={"0"}
      title={row[3]}
      aria-sort={"none"}
      data-native-key={"report-1-" + row[1]}
      onClick={(event) => ui.activate("report-1-" + row[1], event)}
    >
      {ui.text("report-1-" + (row[1] + 1), row[4])}
    </th>
  ),
  (ui, row) => (
    <th
      key={row[1]}
      style={{ width: "28%" }}
      data-native-key={"report-1-" + row[1]}
      onClick={(event) => ui.activate("report-1-" + row[1], event)}
    ></th>
  ),
]

export const renderTableRow24 = [
  (ui, row) =>
    ui.visible("report-1-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-1-" + row[1]}
        onClick={(event) => ui.activate("report-1-" + row[1], event)}
      >
        <td className={ui.className("report-1-" + (row[1] + 1), "nowrap")} data-native-key={"report-1-" + (row[1] + 1)}>
          <b data-native-key={"report-1-" + (row[1] + 2)}>{ui.text("report-1-" + (row[1] + 3), row[2])}</b>
        </td>
        <td className={ui.className("report-1-" + (row[1] + 4), "r mono")} data-native-key={"report-1-" + (row[1] + 4)}>
          {ui.text("report-1-" + (row[1] + 5), row[3])}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 6)}>
          <span
            className={ui.className("report-1-" + (row[1] + 7), "v7bar")}
            style={{ width: row[4] }}
            data-native-key={"report-1-" + (row[1] + 7)}
          ></span>
        </td>
        <td className={ui.className("report-1-" + (row[1] + 8), "r mono")} data-native-key={"report-1-" + (row[1] + 8)}>
          {ui.text("report-1-" + (row[1] + 9), row[5])}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 10), "r mono")}
          data-native-key={"report-1-" + (row[1] + 10)}
        >
          {ui.text("report-1-" + (row[1] + 11), row[6])}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 12), "r mono")}
          data-native-key={"report-1-" + (row[1] + 12)}
        >
          {ui.text("report-1-" + (row[1] + 13), row[7])}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 14)}>{ui.text("report-1-" + (row[1] + 15), "1 record")}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-1-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-1-" + row[1]}
        onClick={(event) => ui.activate("report-1-" + row[1], event)}
      >
        <td className={ui.className("report-1-" + (row[1] + 1), "nowrap")} data-native-key={"report-1-" + (row[1] + 1)}>
          <b data-native-key={"report-1-" + (row[1] + 2)}>{ui.text("report-1-" + (row[1] + 3), "Nov-2026")}</b>
        </td>
        <td className={ui.className("report-1-" + (row[1] + 4), "r mono")} data-native-key={"report-1-" + (row[1] + 4)}>
          {ui.text("report-1-" + (row[1] + 5), "131.85")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 6)}>
          <span
            className={ui.className("report-1-" + (row[1] + 7), "v7bar")}
            style={{ width: "63%" }}
            data-native-key={"report-1-" + (row[1] + 7)}
          ></span>
        </td>
        <td className={ui.className("report-1-" + (row[1] + 8), "r mono")} data-native-key={"report-1-" + (row[1] + 8)}>
          <s className={ui.className("report-1-" + (row[1] + 9), "muted")} data-native-key={"report-1-" + (row[1] + 9)}>
            {ui.text("report-1-" + (row[1] + 10), "109.00")}
          </s>
          {ui.text("report-1-" + (row[1] + 11), " 111.50")}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 12), "r mono")}
          data-native-key={"report-1-" + (row[1] + 12)}
        >
          {ui.text("report-1-" + (row[1] + 13), "74.40")}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 14), "r mono")}
          data-native-key={"report-1-" + (row[1] + 14)}
        >
          {ui.text("report-1-" + (row[1] + 15), "96.40")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 16)}>
          {ui.text("report-1-" + (row[1] + 17), "2 records ")}
          <span
            className={ui.className("report-1-" + (row[1] + 18), "pill warn")}
            data-native-key={"report-1-" + (row[1] + 18)}
          >
            {ui.text("report-1-" + (row[1] + 19), "changed 16-Nov")}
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
      data-native-key={"report-1-" + row[1]}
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
      data-native-key={"report-1-" + row[1]}
    >
      {ui.text("report-1-" + (row[1] + 1), row[5])}
    </text>
  ),
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-1-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={row[2]}
      data-tn={"visits recorded in Field Activity"}
      data-tt={row[3]}
      data-tc={"#1B5E3F"}
      data-native-key={"report-1-" + row[1]}
      onClick={(event) => ui.activate("report-1-" + row[1], event)}
    >
      <rect
        x={row[4]}
        y={"22"}
        width={"85"}
        height={"202"}
        fill={"transparent"}
        data-native-key={"report-1-" + (row[1] + 1)}
      ></rect>
      <path d={row[5]} fill={"#1B5E3F"} data-native-key={"report-1-" + (row[1] + 2)}></path>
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
      data-native-key={"report-1-" + row[1]}
    >
      {ui.text("report-1-" + (row[1] + 1), row[4])}
    </text>
  ),
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-1-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={"474"}
      data-tn={"visits recorded in Field Activity"}
      data-tt={"Oct 26"}
      data-tc={"#1B5E3F"}
      data-native-key={"report-1-" + row[1]}
      onClick={(event) => ui.activate("report-1-" + row[1], event)}
    >
      <rect
        x={"380"}
        y={"22"}
        width={"85"}
        height={"202"}
        fill={"transparent"}
        data-native-key={"report-1-" + (row[1] + 1)}
      ></rect>
      <path
        d={"M410.5 198v-79.42399999999999a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v79.42399999999999z"}
        fill={"#1B5E3F"}
        data-native-key={"report-1-" + (row[1] + 2)}
      ></path>
    </g>
  ),
]

export const renderTableRow26 = [
  (ui, row) =>
    ui.visible("report-1-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-1-" + row[1]}
        onClick={(event) => ui.activate("report-1-" + row[1], event)}
      >
        <td data-native-key={"report-1-" + (row[1] + 1)}>{ui.text("report-1-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-1-" + (row[1] + 3)}>{ui.text("report-1-" + (row[1] + 4), row[3])}</td>
      </tr>
    ),
]

export const renderGItem27 = [
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-1-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={row[2]}
      data-tn={"visits in the range"}
      data-tt={row[3]}
      data-tc={"#1B5E3F"}
      data-native-key={"report-1-" + row[1]}
      onClick={(event) => ui.activate("report-1-" + row[1], event)}
    >
      <rect
        x={"0"}
        y={row[4]}
        width={"560"}
        height={"30"}
        fill={"transparent"}
        data-native-key={"report-1-" + (row[1] + 1)}
      ></rect>
      <text
        x={"0"}
        y={row[5]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        data-native-key={"report-1-" + (row[1] + 2)}
      >
        {ui.text("report-1-" + (row[1] + 3), row[6])}
      </text>
      <path d={row[7]} fill={"#1B5E3F"} data-native-key={"report-1-" + (row[1] + 4)}></path>
      <text
        x={row[8]}
        y={row[9]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        fontWeight={"600"}
        data-native-key={"report-1-" + (row[1] + 5)}
      >
        {ui.text("report-1-" + (row[1] + 6), row[10])}
      </text>
    </g>
  ),
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-1-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={row[2]}
      data-tn={"visits in the range"}
      data-tt={row[3]}
      data-tc={"#1B5E3F"}
      data-native-key={"report-1-" + row[1]}
      onClick={(event) => ui.activate("report-1-" + row[1], event)}
    >
      <rect
        x={"0"}
        y={row[4]}
        width={"560"}
        height={"30"}
        fill={"transparent"}
        data-native-key={"report-1-" + (row[1] + 1)}
      ></rect>
      <text
        x={"0"}
        y={row[5]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        data-native-key={"report-1-" + (row[1] + 2)}
      >
        {ui.text("report-1-" + (row[1] + 3), row[6])}
      </text>
      <path d={row[7]} fill={"#1B5E3F"} data-native-key={"report-1-" + (row[1] + 4)}></path>
      <text
        x={row[8]}
        y={row[9]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        fontWeight={"600"}
        data-native-key={"report-1-" + (row[1] + 5)}
      >
        {ui.text("report-1-" + (row[1] + 6), row[10])}
      </text>
    </g>
  ),
]

export const renderTableRow28 = [
  (ui, row) =>
    ui.visible("report-1-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-1-" + row[1]}
        onClick={(event) => ui.activate("report-1-" + row[1], event)}
      >
        <td data-native-key={"report-1-" + (row[1] + 1)}>{ui.text("report-1-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-1-" + (row[1] + 3)}>{ui.text("report-1-" + (row[1] + 4), row[3])}</td>
      </tr>
    ),
]

export const renderGItem29 = [
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-1-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={row[2]}
      data-tn={row[3]}
      data-tt={row[4]}
      data-tc={"#1B5E3F"}
      data-native-key={"report-1-" + row[1]}
      onClick={(event) => ui.activate("report-1-" + row[1], event)}
    >
      <rect
        x={"0"}
        y={row[5]}
        width={"560"}
        height={"30"}
        fill={"transparent"}
        data-native-key={"report-1-" + (row[1] + 1)}
      ></rect>
      <text
        x={"0"}
        y={row[6]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        data-native-key={"report-1-" + (row[1] + 2)}
      >
        {ui.text("report-1-" + (row[1] + 3), row[7])}
      </text>
      <path d={row[8]} fill={"#1B5E3F"} data-native-key={"report-1-" + (row[1] + 4)}></path>
      <text
        x={row[9]}
        y={row[10]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        fontWeight={"600"}
        data-native-key={"report-1-" + (row[1] + 5)}
      >
        {ui.text("report-1-" + (row[1] + 6), row[11])}
      </text>
      <text
        x={row[12]}
        y={row[13]}
        fontSize={"10.5"}
        fill={"#8A847C"}
        textAnchor={"start"}
        data-native-key={"report-1-" + (row[1] + 7)}
      >
        {ui.text("report-1-" + (row[1] + 8), row[14])}
      </text>
    </g>
  ),
]

export const renderTableRow30 = [
  (ui, row) =>
    ui.visible("report-1-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-1-" + row[1]}
        onClick={(event) => ui.activate("report-1-" + row[1], event)}
      >
        <td data-native-key={"report-1-" + (row[1] + 1)}>{ui.text("report-1-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-1-" + (row[1] + 3)}>{ui.text("report-1-" + (row[1] + 4), row[3])}</td>
        <td data-native-key={"report-1-" + (row[1] + 5)}>{ui.text("report-1-" + (row[1] + 6), row[4])}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-1-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-1-" + row[1]}
        onClick={(event) => ui.activate("report-1-" + row[1], event)}
      >
        <td data-native-key={"report-1-" + (row[1] + 1)}>{ui.text("report-1-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-1-" + (row[1] + 3)}>{ui.text("report-1-" + (row[1] + 4), row[3])}</td>
        <td data-native-key={"report-1-" + (row[1] + 5)}>{ui.text("report-1-" + (row[1] + 6), row[4])}</td>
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
      data-native-key={"report-1-" + row[1]}
    >
      {ui.text("report-1-" + (row[1] + 1), row[7])}
    </text>
  ),
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-1-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={row[2]}
      data-tn={row[3]}
      data-tt={row[4]}
      data-tc={row[5]}
      data-native-key={"report-1-" + row[1]}
      onClick={(event) => ui.activate("report-1-" + row[1], event)}
    >
      <rect
        x={row[6]}
        y={row[7]}
        width={"101.2"}
        height={"30"}
        rx={"4"}
        fill={row[8]}
        data-native-key={"report-1-" + (row[1] + 1)}
      ></rect>
      <text
        x={row[9]}
        y={row[10]}
        fontSize={"11"}
        fill={row[11]}
        textAnchor={"middle"}
        fontWeight={"600"}
        data-native-key={"report-1-" + (row[1] + 2)}
      >
        {ui.text("report-1-" + (row[1] + 3), row[12])}
      </text>
    </g>
  ),
]

export const renderSpanItem32 = [
  (ui, row) => (
    <span key={row[1]} data-native-key={"report-1-" + row[1]}>
      {ui.text("report-1-" + (row[1] + 1), row[2])}
    </span>
  ),
  (ui, row) => <i key={row[1]} style={{ background: row[2] }} data-native-key={"report-1-" + row[1]}></i>,
]

export const renderHeaderCell33 = [
  (ui, row) => (
    <th
      key={row[1]}
      className={ui.className("report-1-" + row[1], "gs-h")}
      tabIndex={"0"}
      title={row[2]}
      aria-sort={"none"}
      data-native-key={"report-1-" + row[1]}
      onClick={(event) => ui.activate("report-1-" + row[1], event)}
    >
      {ui.text("report-1-" + (row[1] + 1), row[3])}
    </th>
  ),
]

export const renderTableRow34 = [
  (ui, row) =>
    ui.visible("report-1-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-1-" + row[1]}
        onClick={(event) => ui.activate("report-1-" + row[1], event)}
      >
        <td data-native-key={"report-1-" + (row[1] + 1)}>{ui.text("report-1-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-1-" + (row[1] + 3)}>{ui.text("report-1-" + (row[1] + 4), row[3])}</td>
        <td data-native-key={"report-1-" + (row[1] + 5)}>{ui.text("report-1-" + (row[1] + 6), row[4])}</td>
        <td data-native-key={"report-1-" + (row[1] + 7)}>{ui.text("report-1-" + (row[1] + 8), row[5])}</td>
        <td data-native-key={"report-1-" + (row[1] + 9)}>{ui.text("report-1-" + (row[1] + 10), row[6])}</td>
        <td data-native-key={"report-1-" + (row[1] + 11)}>{ui.text("report-1-" + (row[1] + 12), row[7])}</td>
      </tr>
    ),
]

export const renderGItem35 = [
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-1-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={row[2]}
      data-tn={"active vendors supplying this category"}
      data-tt={row[3]}
      data-tc={"#1B5E3F"}
      data-native-key={"report-1-" + row[1]}
      onClick={(event) => ui.activate("report-1-" + row[1], event)}
    >
      <rect
        x={"0"}
        y={row[4]}
        width={"560"}
        height={"30"}
        fill={"transparent"}
        data-native-key={"report-1-" + (row[1] + 1)}
      ></rect>
      <text
        x={"0"}
        y={row[5]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        data-native-key={"report-1-" + (row[1] + 2)}
      >
        {ui.text("report-1-" + (row[1] + 3), row[6])}
      </text>
      <path d={row[7]} fill={"#1B5E3F"} data-native-key={"report-1-" + (row[1] + 4)}></path>
      <text
        x={row[8]}
        y={row[9]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        fontWeight={"600"}
        data-native-key={"report-1-" + (row[1] + 5)}
      >
        {ui.text("report-1-" + (row[1] + 6), row[10])}
      </text>
    </g>
  ),
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-1-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={"3"}
      data-tn={"active vendors supplying this category"}
      data-tt={"Valves"}
      data-tc={"#1B5E3F"}
      data-native-key={"report-1-" + row[1]}
      onClick={(event) => ui.activate("report-1-" + row[1], event)}
    >
      <rect
        x={"0"}
        y={"33"}
        width={"560"}
        height={"30"}
        fill={"transparent"}
        data-native-key={"report-1-" + (row[1] + 1)}
      ></rect>
      <text
        x={"0"}
        y={"50"}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        data-native-key={"report-1-" + (row[1] + 2)}
      >
        {ui.text("report-1-" + (row[1] + 3), "Valves")}
      </text>
      <path
        d={"M168 36h180.79999999999998a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-180.79999999999998z"}
        fill={"#1B5E3F"}
        data-native-key={"report-1-" + (row[1] + 4)}
      ></path>
      <text
        x={"360.79999999999995"}
        y={"50"}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        fontWeight={"600"}
        data-native-key={"report-1-" + (row[1] + 5)}
      >
        {ui.text("report-1-" + (row[1] + 6), "3")}
      </text>
    </g>
  ),
]

export const renderTableRow36 = [
  (ui, row) =>
    ui.visible("report-1-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-1-" + row[1]}
        onClick={(event) => ui.activate("report-1-" + row[1], event)}
      >
        <td data-native-key={"report-1-" + (row[1] + 1)}>{ui.text("report-1-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-1-" + (row[1] + 3)}>{ui.text("report-1-" + (row[1] + 4), row[3])}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-1-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-1-" + row[1]}
        onClick={(event) => ui.activate("report-1-" + row[1], event)}
      >
        <td data-native-key={"report-1-" + (row[1] + 1)}>{ui.text("report-1-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-1-" + (row[1] + 3)}>{ui.text("report-1-" + (row[1] + 4), row[3])}</td>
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
      data-native-key={"report-1-" + row[1]}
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
      data-native-key={"report-1-" + row[1]}
    >
      {ui.text("report-1-" + (row[1] + 1), row[3])}
    </text>
  ),
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-1-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={row[2]}
      data-tn={row[3]}
      data-tt={row[4]}
      data-tc={"#1B5E3F"}
      data-native-key={"report-1-" + row[1]}
      onClick={(event) => ui.activate("report-1-" + row[1], event)}
    >
      <rect
        x={"0"}
        y={row[5]}
        width={"1000"}
        height={"34"}
        fill={"transparent"}
        data-native-key={"report-1-" + (row[1] + 1)}
      ></rect>
      <text
        x={"0"}
        y={row[6]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        data-native-key={"report-1-" + (row[1] + 2)}
      >
        {ui.text("report-1-" + (row[1] + 3), row[7])}
      </text>
      <line
        x1={"230"}
        x2={row[8]}
        y1={row[9]}
        y2={row[10]}
        stroke={"#86b59c"}
        strokeWidth={"2"}
        data-native-key={"report-1-" + (row[1] + 4)}
      ></line>
      <circle
        cx={"230"}
        cy={row[11]}
        r={"5"}
        fill={"#1B5E3F"}
        stroke={"#fff"}
        strokeWidth={"2"}
        data-native-key={"report-1-" + (row[1] + 5)}
      ></circle>
      <circle
        cx={row[12]}
        cy={row[13]}
        r={"5"}
        fill={"#86b59c"}
        stroke={"#fff"}
        strokeWidth={"2"}
        data-native-key={"report-1-" + (row[1] + 6)}
      ></circle>
      <text
        x={row[14]}
        y={row[15]}
        fontSize={"11"}
        fill={"#1F2421"}
        textAnchor={"start"}
        fontWeight={"600"}
        data-native-key={"report-1-" + (row[1] + 7)}
      >
        {ui.text("report-1-" + (row[1] + 8), row[16])}
      </text>
    </g>
  ),
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-1-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={"+24 % above L1"}
      data-tn={"L1 ₹268 · highest ₹331"}
      data-tt={"MS pipe 1"}
      c={""}
      data-tc={"#1B5E3F"}
      data-native-key={"report-1-" + row[1]}
      onClick={(event) => ui.activate("report-1-" + row[1], event)}
    >
      <rect
        x={"0"}
        y={"154"}
        width={"1000"}
        height={"34"}
        fill={"transparent"}
        data-native-key={"report-1-" + (row[1] + 1)}
      ></rect>
      <text
        x={"0"}
        y={"174"}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        data-native-key={"report-1-" + (row[1] + 2)}
      >
        {ui.text("report-1-" + (row[1] + 3), 'MS pipe 1" C class (per m)')}
      </text>
      <line
        x1={"230"}
        x2={"518"}
        y1={"170"}
        y2={"170"}
        stroke={"#86b59c"}
        strokeWidth={"2"}
        data-native-key={"report-1-" + (row[1] + 4)}
      ></line>
      <circle
        cx={"230"}
        cy={"170"}
        r={"5"}
        fill={"#1B5E3F"}
        stroke={"#fff"}
        strokeWidth={"2"}
        data-native-key={"report-1-" + (row[1] + 5)}
      ></circle>
      <circle
        cx={"518"}
        cy={"170"}
        r={"5"}
        fill={"#86b59c"}
        stroke={"#fff"}
        strokeWidth={"2"}
        data-native-key={"report-1-" + (row[1] + 6)}
      ></circle>
      <text
        x={"530"}
        y={"174"}
        fontSize={"11"}
        fill={"#1F2421"}
        textAnchor={"start"}
        fontWeight={"600"}
        data-native-key={"report-1-" + (row[1] + 7)}
      >
        {ui.text("report-1-" + (row[1] + 8), "₹63 saved / unit")}
      </text>
    </g>
  ),
]

export const renderHeaderCell38 = [
  (ui, row) => (
    <th
      key={row[1]}
      className={ui.className("report-1-" + row[1], "gs-h")}
      tabIndex={"0"}
      title={row[2]}
      aria-sort={"none"}
      data-native-key={"report-1-" + row[1]}
      onClick={(event) => ui.activate("report-1-" + row[1], event)}
    >
      {ui.text("report-1-" + (row[1] + 1), row[3])}
    </th>
  ),
]

export const renderTableRow39 = [
  (ui, row) =>
    ui.visible("report-1-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-1-" + row[1]}
        onClick={(event) => ui.activate("report-1-" + row[1], event)}
      >
        <td data-native-key={"report-1-" + (row[1] + 1)}>{ui.text("report-1-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-1-" + (row[1] + 3)}>{ui.text("report-1-" + (row[1] + 4), row[3])}</td>
        <td data-native-key={"report-1-" + (row[1] + 5)}>{ui.text("report-1-" + (row[1] + 6), row[4])}</td>
        <td data-native-key={"report-1-" + (row[1] + 7)}>{ui.text("report-1-" + (row[1] + 8), row[5])}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-1-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-1-" + row[1]}
        onClick={(event) => ui.activate("report-1-" + row[1], event)}
      >
        <td data-native-key={"report-1-" + (row[1] + 1)}>{ui.text("report-1-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-1-" + (row[1] + 3)}>{ui.text("report-1-" + (row[1] + 4), row[3])}</td>
        <td data-native-key={"report-1-" + (row[1] + 5)}>{ui.text("report-1-" + (row[1] + 6), row[4])}</td>
        <td data-native-key={"report-1-" + (row[1] + 7)}>{ui.text("report-1-" + (row[1] + 8), row[5])}</td>
      </tr>
    ),
]

export const renderOption40 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"report-1-" + row[1]}>
      {ui.text("report-1-" + (row[1] + 1), row[2])}
    </option>
  ),
  (ui, row) => (
    <option key={row[1]} data-native-key={"report-1-" + row[1]}>
      {ui.text("report-1-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderOption41 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"report-1-" + row[1]}>
      {ui.text("report-1-" + (row[1] + 1), row[2])}
    </option>
  ),
  (ui, row) => (
    <option key={row[1]} data-native-key={"report-1-" + row[1]}>
      {ui.text("report-1-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderOption42 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"report-1-" + row[1]}>
      {ui.text("report-1-" + (row[1] + 1), "All")}
    </option>
  ),
  (ui, row) => (
    <option key={row[1]} data-native-key={"report-1-" + row[1]}>
      {ui.text("report-1-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderOption43 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"report-1-" + row[1]}>
      {ui.text("report-1-" + (row[1] + 1), row[2])}
    </option>
  ),
  (ui, row) => (
    <option key={row[1]} data-native-key={"report-1-" + row[1]}>
      {ui.text("report-1-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderDivItem44 = [
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("report-1-" + row[1], "rv-tile")}
      data-kpi={row[2]}
      title={row[3]}
      style={{ "--a": row[4], "--t": row[5] }}
      data-native-key={"report-1-" + row[1]}
      onClick={(event) => ui.activate("report-1-" + row[1], event)}
    >
      <div className={ui.className("report-1-" + (row[1] + 1), "l")} data-native-key={"report-1-" + (row[1] + 1)}>
        {ui.text("report-1-" + (row[1] + 2), row[6])}
      </div>
      <div className={ui.className("report-1-" + (row[1] + 3), "v")} data-native-key={"report-1-" + (row[1] + 3)}>
        {ui.text("report-1-" + (row[1] + 4), row[7])}
      </div>
      <div className={ui.className("report-1-" + (row[1] + 5), "s")} data-native-key={"report-1-" + (row[1] + 5)}></div>
    </div>
  ),
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("report-1-" + row[1], "rv-tile")}
      data-kpi={row[2]}
      title={row[3]}
      style={{ "--a": row[4], "--t": row[5] }}
      data-native-key={"report-1-" + row[1]}
      onClick={(event) => ui.activate("report-1-" + row[1], event)}
    >
      <div className={ui.className("report-1-" + (row[1] + 1), "l")} data-native-key={"report-1-" + (row[1] + 1)}>
        {ui.text("report-1-" + (row[1] + 2), row[6])}
      </div>
      <div className={ui.className("report-1-" + (row[1] + 3), row[7])} data-native-key={"report-1-" + (row[1] + 3)}>
        {ui.text("report-1-" + (row[1] + 4), row[8])}
      </div>
      <div className={ui.className("report-1-" + (row[1] + 5), "s")} data-native-key={"report-1-" + (row[1] + 5)}>
        {ui.text("report-1-" + (row[1] + 6), row[9])}
      </div>
    </div>
  ),
]

export const renderLineItem45 = [
  (ui, row) => (
    <line
      key={row[1]}
      x1={"46"}
      x2={"552"}
      y1={row[2]}
      y2={row[3]}
      stroke={"#ECE6D8"}
      data-native-key={"report-1-" + row[1]}
    ></line>
  ),
  (ui, row) => (
    <text
      key={row[1]}
      x={"40"}
      y={row[2]}
      fontSize={"10"}
      fill={"#5E6A63"}
      textAnchor={"end"}
      data-native-key={"report-1-" + row[1]}
    >
      {ui.text("report-1-" + (row[1] + 1), row[3])}
    </text>
  ),
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-1-" + row[1], "dd")}
      data-dd={"0"}
      data-cat={row[2]}
      data-native-key={"report-1-" + row[1]}
      onClick={(event) => ui.activate("report-1-" + row[1], event)}
    >
      <rect
        x={row[3]}
        y={"22"}
        width={"63.25"}
        height={"208"}
        fill={"transparent"}
        data-native-key={"report-1-" + (row[1] + 1)}
      ></rect>
      <text
        x={row[4]}
        y={"220"}
        fontSize={"10"}
        fill={"#5E6A63"}
        textAnchor={"middle"}
        data-native-key={"report-1-" + (row[1] + 2)}
      >
        {ui.text("report-1-" + (row[1] + 3), row[5])}
      </text>
    </g>
  ),
  (ui, row) => (
    <rect
      key={row[1]}
      className={ui.className("report-1-" + row[1], "dd")}
      data-dd={"0"}
      data-cat={row[2]}
      x={row[3]}
      y={row[4]}
      width={"34"}
      height={row[5]}
      rx={"3"}
      fill={row[6]}
      data-native-key={"report-1-" + row[1]}
      onClick={(event) => ui.activate("report-1-" + row[1], event)}
    ></rect>
  ),
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-1-" + row[1], "dd")}
      data-dd={"0"}
      data-cat={row[2]}
      data-native-key={"report-1-" + row[1]}
      onClick={(event) => ui.activate("report-1-" + row[1], event)}
    >
      <text
        x={row[3]}
        y={row[4]}
        fontSize={"10.5"}
        fill={"#1F2421"}
        textAnchor={"middle"}
        fontWeight={"700"}
        data-native-key={"report-1-" + (row[1] + 1)}
      >
        {ui.text("report-1-" + (row[1] + 2), row[5])}
      </text>
    </g>
  ),
]

export const renderGItem46 = [
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-1-" + row[1], "dd")}
      data-dd={"1"}
      data-cat={row[2]}
      data-native-key={"report-1-" + row[1]}
      onClick={(event) => ui.activate("report-1-" + row[1], event)}
    >
      <rect
        x={"0"}
        y={row[3]}
        width={"560"}
        height={"24"}
        fill={"transparent"}
        data-native-key={"report-1-" + (row[1] + 1)}
      ></rect>
      <rect
        x={"180"}
        y={row[4]}
        width={"284"}
        height={"16"}
        rx={"4"}
        fill={"#F4F1EA"}
        data-native-key={"report-1-" + (row[1] + 2)}
      ></rect>
      <text
        x={"0"}
        y={row[5]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        data-native-key={"report-1-" + (row[1] + 3)}
      >
        {ui.text("report-1-" + (row[1] + 4), row[6])}
      </text>
      <text
        x={"560"}
        y={row[7]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"end"}
        fontWeight={"700"}
        data-native-key={"report-1-" + (row[1] + 5)}
      >
        {ui.text("report-1-" + (row[1] + 6), row[8])}
      </text>
    </g>
  ),
  (ui, row) => (
    <rect
      key={row[1]}
      className={ui.className("report-1-" + row[1], "dd")}
      data-dd={"1"}
      data-cat={row[2]}
      data-sv={row[3]}
      x={row[4]}
      y={row[5]}
      width={row[6]}
      height={"16"}
      rx={"0"}
      fill={row[7]}
      data-native-key={"report-1-" + row[1]}
      onClick={(event) => ui.activate("report-1-" + row[1], event)}
    ></rect>
  ),
]

export const renderGItem47 = [
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-1-" + row[1], "dd")}
      data-dd={"2"}
      data-cat={row[2]}
      data-native-key={"report-1-" + row[1]}
      onClick={(event) => ui.activate("report-1-" + row[1], event)}
    >
      <rect
        x={"0"}
        y={row[3]}
        width={"560"}
        height={"24"}
        fill={"transparent"}
        data-native-key={"report-1-" + (row[1] + 1)}
      ></rect>
      <rect
        x={"180"}
        y={row[4]}
        width={"284"}
        height={"16"}
        rx={"4"}
        fill={"#F4F1EA"}
        data-native-key={"report-1-" + (row[1] + 2)}
      ></rect>
      <text
        x={"0"}
        y={row[5]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        data-native-key={"report-1-" + (row[1] + 3)}
      >
        {ui.text("report-1-" + (row[1] + 4), row[6])}
      </text>
      <text
        x={"560"}
        y={row[7]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"end"}
        fontWeight={"700"}
        data-native-key={"report-1-" + (row[1] + 5)}
      >
        {ui.text("report-1-" + (row[1] + 6), row[8])}
      </text>
    </g>
  ),
  (ui, row) => (
    <rect
      key={row[1]}
      className={ui.className("report-1-" + row[1], "dd")}
      data-dd={"2"}
      data-cat={row[2]}
      data-sv={row[3]}
      x={row[4]}
      y={row[5]}
      width={row[6]}
      height={"16"}
      rx={"0"}
      fill={row[7]}
      data-native-key={"report-1-" + row[1]}
      onClick={(event) => ui.activate("report-1-" + row[1], event)}
    ></rect>
  ),
]

export const renderLineItem48 = [
  (ui, row) => (
    <line
      key={row[1]}
      x1={"46"}
      x2={"552"}
      y1={row[2]}
      y2={row[3]}
      stroke={"#ECE6D8"}
      data-native-key={"report-1-" + row[1]}
    ></line>
  ),
  (ui, row) => (
    <text
      key={row[1]}
      x={"40"}
      y={row[2]}
      fontSize={"10"}
      fill={"#5E6A63"}
      textAnchor={"end"}
      data-native-key={"report-1-" + row[1]}
    >
      {ui.text("report-1-" + (row[1] + 1), row[3])}
    </text>
  ),
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-1-" + row[1], "dd")}
      data-dd={"3"}
      data-cat={row[2]}
      data-native-key={"report-1-" + row[1]}
      onClick={(event) => ui.activate("report-1-" + row[1], event)}
    >
      <rect
        x={row[3]}
        y={"22"}
        width={"84.33333333333333"}
        height={"208"}
        fill={"transparent"}
        data-native-key={"report-1-" + (row[1] + 1)}
      ></rect>
      <text
        x={row[4]}
        y={"220"}
        fontSize={"10"}
        fill={"#5E6A63"}
        textAnchor={"middle"}
        data-native-key={"report-1-" + (row[1] + 2)}
      >
        {ui.text("report-1-" + (row[1] + 3), row[5])}
      </text>
    </g>
  ),
  (ui, row) => (
    <rect
      key={row[1]}
      className={ui.className("report-1-" + row[1], "dd")}
      data-dd={"3"}
      data-cat={row[2]}
      x={row[3]}
      y={row[4]}
      width={"34"}
      height={row[5]}
      rx={"3"}
      fill={"#2F5D8A"}
      data-native-key={"report-1-" + row[1]}
      onClick={(event) => ui.activate("report-1-" + row[1], event)}
    ></rect>
  ),
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-1-" + row[1], "dd")}
      data-dd={"3"}
      data-cat={row[2]}
      data-native-key={"report-1-" + row[1]}
      onClick={(event) => ui.activate("report-1-" + row[1], event)}
    >
      <text
        x={row[3]}
        y={row[4]}
        fontSize={"10.5"}
        fill={"#1F2421"}
        textAnchor={"middle"}
        fontWeight={"700"}
        data-native-key={"report-1-" + (row[1] + 1)}
      >
        {ui.text("report-1-" + (row[1] + 2), row[5])}
      </text>
    </g>
  ),
]

export const renderGItem49 = [
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-1-" + row[1], "dd")}
      data-dd={"4"}
      data-cat={row[2]}
      data-native-key={"report-1-" + row[1]}
      onClick={(event) => ui.activate("report-1-" + row[1], event)}
    >
      <rect
        x={"0"}
        y={row[3]}
        width={"560"}
        height={"24"}
        fill={"transparent"}
        data-native-key={"report-1-" + (row[1] + 1)}
      ></rect>
      <rect
        x={"180"}
        y={row[4]}
        width={"284"}
        height={"16"}
        rx={"4"}
        fill={"#F4F1EA"}
        data-native-key={"report-1-" + (row[1] + 2)}
      ></rect>
      <text
        x={"0"}
        y={row[5]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        data-native-key={"report-1-" + (row[1] + 3)}
      >
        {ui.text("report-1-" + (row[1] + 4), row[6])}
      </text>
      <text
        x={"560"}
        y={row[7]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"end"}
        fontWeight={"700"}
        data-native-key={"report-1-" + (row[1] + 5)}
      >
        {ui.text("report-1-" + (row[1] + 6), row[8])}
      </text>
    </g>
  ),
  (ui, row) => (
    <rect
      key={row[1]}
      className={ui.className("report-1-" + row[1], "dd")}
      data-dd={"4"}
      data-cat={row[2]}
      x={"180"}
      y={row[3]}
      width={row[4]}
      height={"16"}
      rx={"4"}
      fill={row[5]}
      data-native-key={"report-1-" + row[1]}
      onClick={(event) => ui.activate("report-1-" + row[1], event)}
    ></rect>
  ),
]

export const renderGItem50 = [
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-1-" + row[1], "dd")}
      data-dd={"5"}
      data-cat={row[2]}
      data-native-key={"report-1-" + row[1]}
      onClick={(event) => ui.activate("report-1-" + row[1], event)}
    >
      <rect
        x={"0"}
        y={row[3]}
        width={"560"}
        height={"24"}
        fill={"transparent"}
        data-native-key={"report-1-" + (row[1] + 1)}
      ></rect>
      <rect
        x={"180"}
        y={row[4]}
        width={"284"}
        height={"16"}
        rx={"4"}
        fill={"#F4F1EA"}
        data-native-key={"report-1-" + (row[1] + 2)}
      ></rect>
      <text
        x={"0"}
        y={row[5]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        data-native-key={"report-1-" + (row[1] + 3)}
      >
        {ui.text("report-1-" + (row[1] + 4), row[6])}
      </text>
      <text
        x={"560"}
        y={row[7]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"end"}
        fontWeight={"700"}
        data-native-key={"report-1-" + (row[1] + 5)}
      >
        {ui.text("report-1-" + (row[1] + 6), row[8])}
      </text>
    </g>
  ),
  (ui, row) => (
    <rect
      key={row[1]}
      className={ui.className("report-1-" + row[1], "dd")}
      data-dd={"5"}
      data-cat={row[2]}
      x={"180"}
      y={row[3]}
      width={row[4]}
      height={"16"}
      rx={"4"}
      fill={"#2E7D74"}
      data-native-key={"report-1-" + row[1]}
      onClick={(event) => ui.activate("report-1-" + row[1], event)}
    ></rect>
  ),
]

export const renderPathItem51 = [
  (ui, row) => (
    <path
      key={row[1]}
      className={ui.className("report-1-" + row[1], "dd")}
      data-dd={"6"}
      data-cat={row[2]}
      d={row[3]}
      fill={row[4]}
      stroke={"#fff"}
      strokeWidth={"2"}
      data-native-key={"report-1-" + row[1]}
      onClick={(event) => ui.activate("report-1-" + row[1], event)}
    ></path>
  ),
  (ui, row) => (
    <path
      key={row[1]}
      className={ui.className("report-1-" + row[1], "dd")}
      data-dd={"6"}
      data-cat={"Referral"}
      d={"M171.12 80.19 A80 80 0 0 1 51.32 160.88 L66.57 135.05 A50 50 0 0 0 141.45 84.62 Z"}
      fill={"#C08A1E"}
      stroke={"#fff"}
      strokeWidth={"2"}
      data-native-key={"report-1-" + row[1]}
      onClick={(event) => ui.activate("report-1-" + row[1], event)}
    ></path>
  ),
  (ui, row) => (
    <text
      key={row[1]}
      x={"92"}
      y={"90"}
      fontSize={"20"}
      fill={"#1F2421"}
      textAnchor={"middle"}
      fontWeight={"700"}
      data-native-key={"report-1-" + row[1]}
    >
      {ui.text("report-1-" + (row[1] + 1), "53")}
    </text>
  ),
  (ui, row) => (
    <text
      key={row[1]}
      x={"92"}
      y={"108"}
      fontSize={"10.5"}
      fill={"#5E6A63"}
      textAnchor={"middle"}
      data-native-key={"report-1-" + row[1]}
    >
      {ui.text("report-1-" + (row[1] + 1), "total")}
    </text>
  ),
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-1-" + row[1], "dd")}
      data-dd={"6"}
      data-cat={row[2]}
      data-native-key={"report-1-" + row[1]}
      onClick={(event) => ui.activate("report-1-" + row[1], event)}
    >
      <rect
        x={"204"}
        y={row[3]}
        width={"322"}
        height={"21"}
        fill={"transparent"}
        data-native-key={"report-1-" + (row[1] + 1)}
      ></rect>
      <rect
        x={"210"}
        y={row[4]}
        width={"12"}
        height={"12"}
        rx={"3"}
        fill={row[5]}
        data-native-key={"report-1-" + (row[1] + 2)}
      ></rect>
      <text
        x={"230"}
        y={row[6]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        data-native-key={"report-1-" + (row[1] + 3)}
      >
        {ui.text("report-1-" + (row[1] + 4), row[7])}
      </text>
      <text
        x={"520"}
        y={row[8]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"end"}
        fontWeight={"600"}
        data-native-key={"report-1-" + (row[1] + 5)}
      >
        {ui.text("report-1-" + (row[1] + 6), row[9])}
      </text>
    </g>
  ),
]

export const renderPathItem52 = [
  (ui, row) => (
    <path
      key={row[1]}
      className={ui.className("report-1-" + row[1], "dd")}
      data-dd={"7"}
      data-cat={row[2]}
      d={row[3]}
      fill={row[4]}
      stroke={"#fff"}
      strokeWidth={"2"}
      data-native-key={"report-1-" + row[1]}
      onClick={(event) => ui.activate("report-1-" + row[1], event)}
    ></path>
  ),
  (ui, row) => (
    <text
      key={row[1]}
      x={"92"}
      y={"90"}
      fontSize={"20"}
      fill={"#1F2421"}
      textAnchor={"middle"}
      fontWeight={"700"}
      data-native-key={"report-1-" + row[1]}
    >
      {ui.text("report-1-" + (row[1] + 1), "53")}
    </text>
  ),
  (ui, row) => (
    <text
      key={row[1]}
      x={"92"}
      y={"108"}
      fontSize={"10.5"}
      fill={"#5E6A63"}
      textAnchor={"middle"}
      data-native-key={"report-1-" + row[1]}
    >
      {ui.text("report-1-" + (row[1] + 1), "total")}
    </text>
  ),
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-1-" + row[1], "dd")}
      data-dd={"7"}
      data-cat={row[2]}
      data-native-key={"report-1-" + row[1]}
      onClick={(event) => ui.activate("report-1-" + row[1], event)}
    >
      <rect
        x={"204"}
        y={row[3]}
        width={"322"}
        height={"21"}
        fill={"transparent"}
        data-native-key={"report-1-" + (row[1] + 1)}
      ></rect>
      <rect
        x={"210"}
        y={row[4]}
        width={"12"}
        height={"12"}
        rx={"3"}
        fill={row[5]}
        data-native-key={"report-1-" + (row[1] + 2)}
      ></rect>
      <text
        x={"230"}
        y={row[6]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        data-native-key={"report-1-" + (row[1] + 3)}
      >
        {ui.text("report-1-" + (row[1] + 4), row[7])}
      </text>
      <text
        x={"520"}
        y={row[8]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"end"}
        fontWeight={"600"}
        data-native-key={"report-1-" + (row[1] + 5)}
      >
        {ui.text("report-1-" + (row[1] + 6), row[9])}
      </text>
    </g>
  ),
]

export const renderHeaderCell53 = [
  (ui, row) => (
    <th
      key={row[1]}
      className={ui.className("report-1-" + row[1], row[2])}
      data-rvs={row[3]}
      tabIndex={"0"}
      title={row[4]}
      aria-sort={"none"}
      data-native-key={"report-1-" + row[1]}
      onClick={(event) => ui.activate("report-1-" + row[1], event)}
    >
      {ui.text("report-1-" + (row[1] + 1), row[5])}
    </th>
  ),
  (ui, row) => (
    <th
      key={row[1]}
      className={ui.className("report-1-" + row[1], "w gs-h stk stk2")}
      data-rvs={"n"}
      tabIndex={"0"}
      title={"Sort by Company"}
      aria-sort={"none"}
      style={{ left: "0px" }}
      data-native-key={"report-1-" + row[1]}
      onClick={(event) => ui.activate("report-1-" + row[1], event)}
    >
      {ui.text("report-1-" + (row[1] + 1), "Company")}
    </th>
  ),
]

export const renderTableRow54 = [
  (ui, row) =>
    ui.visible("report-1-" + row[1]) && (
      <tr
        key={row[1]}
        data-lead={"L-0412"}
        title={"Open L-0412"}
        data-native-key={"report-1-" + row[1]}
        onClick={(event) => ui.activate("report-1-" + row[1], event)}
      >
        <td className={ui.className("report-1-" + (row[1] + 1), "stk")} data-native-key={"report-1-" + (row[1] + 1)}>
          {ui.text("report-1-" + (row[1] + 2), "L-0412")}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 3), "w stk stk2")}
          style={{ left: "0px" }}
          data-native-key={"report-1-" + (row[1] + 3)}
        >
          {ui.text("report-1-" + (row[1] + 4), "K2 Infragen Ltd")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 5)}>{ui.text("report-1-" + (row[1] + 6), "Industrial")}</td>
        <td data-native-key={"report-1-" + (row[1] + 7)}>{ui.text("report-1-" + (row[1] + 8), "Telangana")}</td>
        <td data-native-key={"report-1-" + (row[1] + 9)}>{ui.text("report-1-" + (row[1] + 10), "Bhongir")}</td>
        <td className={ui.className("report-1-" + (row[1] + 11), "w")} data-native-key={"report-1-" + (row[1] + 11)}>
          {ui.text("report-1-" + (row[1] + 12), "Asphalt / hot mix plants")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 13)}>{ui.text("report-1-" + (row[1] + 14), "LDO")}</td>
        <td data-native-key={"report-1-" + (row[1] + 15)}>{ui.text("report-1-" + (row[1] + 16), "Sneha Verma")}</td>
        <td data-native-key={"report-1-" + (row[1] + 17)}>
          {ui.text("report-1-" + (row[1] + 18), "Tender / award list")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 19)}>{ui.text("report-1-" + (row[1] + 20), "Negotiation")}</td>
        <td data-native-key={"report-1-" + (row[1] + 21)}>
          <span
            className={ui.className("report-1-" + (row[1] + 22), "rv-pill")}
            style={{ background: "#E4ECF5", color: "#2F5D8A" }}
            data-native-key={"report-1-" + (row[1] + 22)}
          >
            {ui.text("report-1-" + (row[1] + 23), "Open")}
          </span>
        </td>
        <td data-native-key={"report-1-" + (row[1] + 24)}>
          <span
            className={ui.className("report-1-" + (row[1] + 25), "rv-pill")}
            style={{ background: "#E3F1E7", color: "#1B5E3F" }}
            data-native-key={"report-1-" + (row[1] + 25)}
          >
            {ui.text("report-1-" + (row[1] + 26), "High")}
          </span>
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 27), "r num")}
          data-native-key={"report-1-" + (row[1] + 27)}
        >
          {ui.text("report-1-" + (row[1] + 28), "95")}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 29), "r num")}
          data-native-key={"report-1-" + (row[1] + 29)}
        >
          {ui.text("report-1-" + (row[1] + 30), "1,83,600")}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 31), "r num")}
          data-native-key={"report-1-" + (row[1] + 31)}
        >
          {ui.text("report-1-" + (row[1] + 32), "₹80.31 L")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 33)}>{ui.text("report-1-" + (row[1] + 34), "12-Aug-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 35)}>{ui.text("report-1-" + (row[1] + 36), "Aug-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 37)}>{ui.text("report-1-" + (row[1] + 38), "02-Dec-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 39)}>{ui.text("report-1-" + (row[1] + 40), "04-Dec-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 41)}>{ui.text("report-1-" + (row[1] + 42), "30-Oct-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 43)}>
          <span
            className={ui.className("report-1-" + (row[1] + 44), "rv-pill")}
            style={{ background: "#E3F1E7", color: "#1B5E3F" }}
            data-native-key={"report-1-" + (row[1] + 44)}
          >
            {ui.text("report-1-" + (row[1] + 45), "Yes")}
          </span>
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 46), "r num")}
          data-native-key={"report-1-" + (row[1] + 46)}
        >
          {ui.text("report-1-" + (row[1] + 47), "113")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 48)}>{ui.text("report-1-" + (row[1] + 49), "—")}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-1-" + row[1]) && (
      <tr
        key={row[1]}
        data-lead={row[2]}
        title={row[3]}
        data-native-key={"report-1-" + row[1]}
        onClick={(event) => ui.activate("report-1-" + row[1], event)}
      >
        <td className={ui.className("report-1-" + (row[1] + 1), "stk")} data-native-key={"report-1-" + (row[1] + 1)}>
          {ui.text("report-1-" + (row[1] + 2), row[4])}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 3), "w stk stk2")}
          style={{ left: "0px" }}
          data-native-key={"report-1-" + (row[1] + 3)}
        >
          {ui.text("report-1-" + (row[1] + 4), row[5])}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 5)}>{ui.text("report-1-" + (row[1] + 6), "Industrial")}</td>
        <td data-native-key={"report-1-" + (row[1] + 7)}>{ui.text("report-1-" + (row[1] + 8), row[6])}</td>
        <td data-native-key={"report-1-" + (row[1] + 9)}>{ui.text("report-1-" + (row[1] + 10), row[7])}</td>
        <td className={ui.className("report-1-" + (row[1] + 11), "w")} data-native-key={"report-1-" + (row[1] + 11)}>
          {ui.text("report-1-" + (row[1] + 12), row[8])}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 13)}>{ui.text("report-1-" + (row[1] + 14), "LDO")}</td>
        <td data-native-key={"report-1-" + (row[1] + 15)}>{ui.text("report-1-" + (row[1] + 16), row[9])}</td>
        <td data-native-key={"report-1-" + (row[1] + 17)}>{ui.text("report-1-" + (row[1] + 18), row[10])}</td>
        <td data-native-key={"report-1-" + (row[1] + 19)}>{ui.text("report-1-" + (row[1] + 20), row[11])}</td>
        <td data-native-key={"report-1-" + (row[1] + 21)}>
          <span
            className={ui.className("report-1-" + (row[1] + 22), "rv-pill")}
            style={{ background: "#E4ECF5", color: "#2F5D8A" }}
            data-native-key={"report-1-" + (row[1] + 22)}
          >
            {ui.text("report-1-" + (row[1] + 23), "Open")}
          </span>
        </td>
        <td data-native-key={"report-1-" + (row[1] + 24)}>
          <span
            className={ui.className("report-1-" + (row[1] + 25), "rv-pill")}
            style={{ background: "#E3F1E7", color: "#1B5E3F" }}
            data-native-key={"report-1-" + (row[1] + 25)}
          >
            {ui.text("report-1-" + (row[1] + 26), "High")}
          </span>
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 27), "r num")}
          data-native-key={"report-1-" + (row[1] + 27)}
        >
          {ui.text("report-1-" + (row[1] + 28), row[12])}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 29), "r num")}
          data-native-key={"report-1-" + (row[1] + 29)}
        >
          {ui.text("report-1-" + (row[1] + 30), row[13])}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 31), "r num")}
          data-native-key={"report-1-" + (row[1] + 31)}
        >
          {ui.text("report-1-" + (row[1] + 32), row[14])}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 33)}>{ui.text("report-1-" + (row[1] + 34), row[15])}</td>
        <td data-native-key={"report-1-" + (row[1] + 35)}>{ui.text("report-1-" + (row[1] + 36), row[16])}</td>
        <td data-native-key={"report-1-" + (row[1] + 37)}>{ui.text("report-1-" + (row[1] + 38), row[17])}</td>
        <td data-native-key={"report-1-" + (row[1] + 39)}>{ui.text("report-1-" + (row[1] + 40), row[18])}</td>
        <td data-native-key={"report-1-" + (row[1] + 41)}>{ui.text("report-1-" + (row[1] + 42), row[19])}</td>
        <td data-native-key={"report-1-" + (row[1] + 43)}>
          <span
            className={ui.className("report-1-" + (row[1] + 44), "rv-pill")}
            style={{ background: "#E3F1E7", color: "#1B5E3F" }}
            data-native-key={"report-1-" + (row[1] + 44)}
          >
            {ui.text("report-1-" + (row[1] + 45), "Yes")}
          </span>
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 46), "r num")}
          data-native-key={"report-1-" + (row[1] + 46)}
        >
          {ui.text("report-1-" + (row[1] + 47), row[20])}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 48)}>{ui.text("report-1-" + (row[1] + 49), "—")}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-1-" + row[1]) && (
      <tr
        key={row[1]}
        data-lead={"L-0507"}
        title={"Open L-0507"}
        data-native-key={"report-1-" + row[1]}
        onClick={(event) => ui.activate("report-1-" + row[1], event)}
      >
        <td className={ui.className("report-1-" + (row[1] + 1), "stk")} data-native-key={"report-1-" + (row[1] + 1)}>
          {ui.text("report-1-" + (row[1] + 2), "L-0507")}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 3), "w stk stk2")}
          style={{ left: "0px" }}
          data-native-key={"report-1-" + (row[1] + 3)}
        >
          {ui.text("report-1-" + (row[1] + 4), "Jharsuguda Alu Products Pvt Ltd")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 5)}>{ui.text("report-1-" + (row[1] + 6), "Industrial")}</td>
        <td data-native-key={"report-1-" + (row[1] + 7)}>{ui.text("report-1-" + (row[1] + 8), "Odisha")}</td>
        <td data-native-key={"report-1-" + (row[1] + 9)}>{ui.text("report-1-" + (row[1] + 10), "Jharsuguda")}</td>
        <td className={ui.className("report-1-" + (row[1] + 11), "w")} data-native-key={"report-1-" + (row[1] + 11)}>
          {ui.text("report-1-" + (row[1] + 12), "Aluminium & non-ferrous")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 13)}>{ui.text("report-1-" + (row[1] + 14), "LDO")}</td>
        <td data-native-key={"report-1-" + (row[1] + 15)}>{ui.text("report-1-" + (row[1] + 16), "Bijay Nayak")}</td>
        <td data-native-key={"report-1-" + (row[1] + 17)}>{ui.text("report-1-" + (row[1] + 18), "Referral")}</td>
        <td data-native-key={"report-1-" + (row[1] + 19)}>{ui.text("report-1-" + (row[1] + 20), "Site Survey")}</td>
        <td data-native-key={"report-1-" + (row[1] + 21)}>
          <span
            className={ui.className("report-1-" + (row[1] + 22), "rv-pill")}
            style={{ background: "#E4ECF5", color: "#2F5D8A" }}
            data-native-key={"report-1-" + (row[1] + 22)}
          >
            {ui.text("report-1-" + (row[1] + 23), "Open")}
          </span>
        </td>
        <td data-native-key={"report-1-" + (row[1] + 24)}>
          <span
            className={ui.className("report-1-" + (row[1] + 25), "rv-pill")}
            style={{ background: "#E3F1E7", color: "#1B5E3F" }}
            data-native-key={"report-1-" + (row[1] + 25)}
          >
            {ui.text("report-1-" + (row[1] + 26), "High")}
          </span>
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 27), "r num")}
          data-native-key={"report-1-" + (row[1] + 27)}
        >
          {ui.text("report-1-" + (row[1] + 28), "81")}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 29), "r num")}
          data-native-key={"report-1-" + (row[1] + 29)}
        >
          {ui.text("report-1-" + (row[1] + 30), "66,640")}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 31), "r num")}
          data-native-key={"report-1-" + (row[1] + 31)}
        >
          {ui.text("report-1-" + (row[1] + 32), "₹29.15 L")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 33)}>{ui.text("report-1-" + (row[1] + 34), "01-Oct-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 35)}>{ui.text("report-1-" + (row[1] + 36), "Oct-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 37)}>{ui.text("report-1-" + (row[1] + 38), "28-Nov-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 39)}>{ui.text("report-1-" + (row[1] + 40), "05-Dec-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 41)}></td>
        <td data-native-key={"report-1-" + (row[1] + 42)}>
          <span
            className={ui.className("report-1-" + (row[1] + 43), "rv-pill")}
            style={{ background: "#FBE4E0", color: "#A3241F" }}
            data-native-key={"report-1-" + (row[1] + 43)}
          >
            {ui.text("report-1-" + (row[1] + 44), "No")}
          </span>
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 45), "r num")}
          data-native-key={"report-1-" + (row[1] + 45)}
        >
          {ui.text("report-1-" + (row[1] + 46), "63")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 47)}>{ui.text("report-1-" + (row[1] + 48), "—")}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-1-" + row[1]) && (
      <tr
        key={row[1]}
        data-lead={"L-0512"}
        title={"Open L-0512"}
        data-native-key={"report-1-" + row[1]}
        onClick={(event) => ui.activate("report-1-" + row[1], event)}
      >
        <td className={ui.className("report-1-" + (row[1] + 1), "stk")} data-native-key={"report-1-" + (row[1] + 1)}>
          {ui.text("report-1-" + (row[1] + 2), "L-0512")}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 3), "w stk stk2")}
          style={{ left: "0px" }}
          data-native-key={"report-1-" + (row[1] + 3)}
        >
          {ui.text("report-1-" + (row[1] + 4), "Cuttack Agro Oils Ltd")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 5)}>{ui.text("report-1-" + (row[1] + 6), "Industrial")}</td>
        <td data-native-key={"report-1-" + (row[1] + 7)}>{ui.text("report-1-" + (row[1] + 8), "Odisha")}</td>
        <td data-native-key={"report-1-" + (row[1] + 9)}>{ui.text("report-1-" + (row[1] + 10), "Cuttack")}</td>
        <td className={ui.className("report-1-" + (row[1] + 11), "w")} data-native-key={"report-1-" + (row[1] + 11)}>
          {ui.text("report-1-" + (row[1] + 12), "Edible oil refinery / solvent extraction")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 13)}>{ui.text("report-1-" + (row[1] + 14), "Furnace oil")}</td>
        <td data-native-key={"report-1-" + (row[1] + 15)}>{ui.text("report-1-" + (row[1] + 16), "Bijay Nayak")}</td>
        <td data-native-key={"report-1-" + (row[1] + 17)}>
          {ui.text("report-1-" + (row[1] + 18), "Tender / award list")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 19)}>{ui.text("report-1-" + (row[1] + 20), "Proposal Sent")}</td>
        <td data-native-key={"report-1-" + (row[1] + 21)}>
          <span
            className={ui.className("report-1-" + (row[1] + 22), "rv-pill")}
            style={{ background: "#E4ECF5", color: "#2F5D8A" }}
            data-native-key={"report-1-" + (row[1] + 22)}
          >
            {ui.text("report-1-" + (row[1] + 23), "Open")}
          </span>
        </td>
        <td data-native-key={"report-1-" + (row[1] + 24)}>
          <span
            className={ui.className("report-1-" + (row[1] + 25), "rv-pill")}
            style={{ background: "#E3F1E7", color: "#1B5E3F" }}
            data-native-key={"report-1-" + (row[1] + 25)}
          >
            {ui.text("report-1-" + (row[1] + 26), "High")}
          </span>
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 27), "r num")}
          data-native-key={"report-1-" + (row[1] + 27)}
        >
          {ui.text("report-1-" + (row[1] + 28), "81")}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 29), "r num")}
          data-native-key={"report-1-" + (row[1] + 29)}
        >
          {ui.text("report-1-" + (row[1] + 30), "50,400")}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 31), "r num")}
          data-native-key={"report-1-" + (row[1] + 31)}
        >
          {ui.text("report-1-" + (row[1] + 32), "₹4.57 L")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 33)}>{ui.text("report-1-" + (row[1] + 34), "05-Oct-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 35)}>{ui.text("report-1-" + (row[1] + 36), "Oct-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 37)}>{ui.text("report-1-" + (row[1] + 38), "28-Nov-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 39)}>{ui.text("report-1-" + (row[1] + 40), "01-Dec-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 41)}>{ui.text("report-1-" + (row[1] + 42), "28-Nov-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 43)}>
          <span
            className={ui.className("report-1-" + (row[1] + 44), "rv-pill")}
            style={{ background: "#E3F1E7", color: "#1B5E3F" }}
            data-native-key={"report-1-" + (row[1] + 44)}
          >
            {ui.text("report-1-" + (row[1] + 45), "Yes")}
          </span>
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 46), "r num")}
          data-native-key={"report-1-" + (row[1] + 46)}
        >
          {ui.text("report-1-" + (row[1] + 47), "59")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 48)}>{ui.text("report-1-" + (row[1] + 49), "—")}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-1-" + row[1]) && (
      <tr
        key={row[1]}
        data-lead={"L-0501"}
        title={"Open L-0501"}
        data-native-key={"report-1-" + row[1]}
        onClick={(event) => ui.activate("report-1-" + row[1], event)}
      >
        <td className={ui.className("report-1-" + (row[1] + 1), "stk")} data-native-key={"report-1-" + (row[1] + 1)}>
          {ui.text("report-1-" + (row[1] + 2), "L-0501")}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 3), "w stk stk2")}
          style={{ left: "0px" }}
          data-native-key={"report-1-" + (row[1] + 3)}
        >
          {ui.text("report-1-" + (row[1] + 4), "Rourkela Steel Re-Rolling Mills Ltd")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 5)}>{ui.text("report-1-" + (row[1] + 6), "Industrial")}</td>
        <td data-native-key={"report-1-" + (row[1] + 7)}>{ui.text("report-1-" + (row[1] + 8), "Odisha")}</td>
        <td data-native-key={"report-1-" + (row[1] + 9)}>{ui.text("report-1-" + (row[1] + 10), "Rourkela")}</td>
        <td className={ui.className("report-1-" + (row[1] + 11), "w")} data-native-key={"report-1-" + (row[1] + 11)}>
          {ui.text("report-1-" + (row[1] + 12), "Steel re-rolling mills")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 13)}>{ui.text("report-1-" + (row[1] + 14), "Furnace oil")}</td>
        <td data-native-key={"report-1-" + (row[1] + 15)}>{ui.text("report-1-" + (row[1] + 16), "Bijay Nayak")}</td>
        <td data-native-key={"report-1-" + (row[1] + 17)}>{ui.text("report-1-" + (row[1] + 18), "Cold outreach")}</td>
        <td data-native-key={"report-1-" + (row[1] + 19)}>{ui.text("report-1-" + (row[1] + 20), "Qualified")}</td>
        <td data-native-key={"report-1-" + (row[1] + 21)}>
          <span
            className={ui.className("report-1-" + (row[1] + 22), "rv-pill")}
            style={{ background: "#E4ECF5", color: "#2F5D8A" }}
            data-native-key={"report-1-" + (row[1] + 22)}
          >
            {ui.text("report-1-" + (row[1] + 23), "Open")}
          </span>
        </td>
        <td data-native-key={"report-1-" + (row[1] + 24)}>
          <span
            className={ui.className("report-1-" + (row[1] + 25), "rv-pill")}
            style={{ background: "#E3F1E7", color: "#1B5E3F" }}
            data-native-key={"report-1-" + (row[1] + 25)}
          >
            {ui.text("report-1-" + (row[1] + 26), "High")}
          </span>
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 27), "r num")}
          data-native-key={"report-1-" + (row[1] + 27)}
        >
          {ui.text("report-1-" + (row[1] + 28), "80")}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 29), "r num")}
          data-native-key={"report-1-" + (row[1] + 29)}
        >
          {ui.text("report-1-" + (row[1] + 30), "93,600")}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 31), "r num")}
          data-native-key={"report-1-" + (row[1] + 31)}
        >
          {ui.text("report-1-" + (row[1] + 32), "₹8.48 L")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 33)}>{ui.text("report-1-" + (row[1] + 34), "26-Sep-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 35)}>{ui.text("report-1-" + (row[1] + 36), "Sep-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 37)}>{ui.text("report-1-" + (row[1] + 38), "30-Nov-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 39)}>{ui.text("report-1-" + (row[1] + 40), "07-Dec-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 41)}></td>
        <td data-native-key={"report-1-" + (row[1] + 42)}>
          <span
            className={ui.className("report-1-" + (row[1] + 43), "rv-pill")}
            style={{ background: "#FBE4E0", color: "#A3241F" }}
            data-native-key={"report-1-" + (row[1] + 43)}
          >
            {ui.text("report-1-" + (row[1] + 44), "No")}
          </span>
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 45), "r num")}
          data-native-key={"report-1-" + (row[1] + 45)}
        >
          {ui.text("report-1-" + (row[1] + 46), "68")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 47)}>{ui.text("report-1-" + (row[1] + 48), "—")}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-1-" + row[1]) && (
      <tr
        key={row[1]}
        data-lead={"L-0536"}
        title={"Open L-0536"}
        data-native-key={"report-1-" + row[1]}
        onClick={(event) => ui.activate("report-1-" + row[1], event)}
      >
        <td className={ui.className("report-1-" + (row[1] + 1), "stk")} data-native-key={"report-1-" + (row[1] + 1)}>
          {ui.text("report-1-" + (row[1] + 2), "L-0536")}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 3), "w stk stk2")}
          style={{ left: "0px" }}
          data-native-key={"report-1-" + (row[1] + 3)}
        >
          {ui.text("report-1-" + (row[1] + 4), "Hubli Textile Processors")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 5)}>{ui.text("report-1-" + (row[1] + 6), "Industrial")}</td>
        <td data-native-key={"report-1-" + (row[1] + 7)}>{ui.text("report-1-" + (row[1] + 8), "Karnataka")}</td>
        <td data-native-key={"report-1-" + (row[1] + 9)}>{ui.text("report-1-" + (row[1] + 10), "Hubballi")}</td>
        <td className={ui.className("report-1-" + (row[1] + 11), "w")} data-native-key={"report-1-" + (row[1] + 11)}>
          {ui.text("report-1-" + (row[1] + 12), "Textiles, dyeing & processing")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 13)}>{ui.text("report-1-" + (row[1] + 14), "Furnace oil")}</td>
        <td data-native-key={"report-1-" + (row[1] + 15)}>{ui.text("report-1-" + (row[1] + 16), "Ravi Teja")}</td>
        <td data-native-key={"report-1-" + (row[1] + 17)}>{ui.text("report-1-" + (row[1] + 18), "Other")}</td>
        <td data-native-key={"report-1-" + (row[1] + 19)}>{ui.text("report-1-" + (row[1] + 20), "Site Survey")}</td>
        <td data-native-key={"report-1-" + (row[1] + 21)}>
          <span
            className={ui.className("report-1-" + (row[1] + 22), "rv-pill")}
            style={{ background: "#E4ECF5", color: "#2F5D8A" }}
            data-native-key={"report-1-" + (row[1] + 22)}
          >
            {ui.text("report-1-" + (row[1] + 23), "Open")}
          </span>
        </td>
        <td data-native-key={"report-1-" + (row[1] + 24)}>
          <span
            className={ui.className("report-1-" + (row[1] + 25), "rv-pill")}
            style={{ background: "#E3F1E7", color: "#1B5E3F" }}
            data-native-key={"report-1-" + (row[1] + 25)}
          >
            {ui.text("report-1-" + (row[1] + 26), "High")}
          </span>
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 27), "r num")}
          data-native-key={"report-1-" + (row[1] + 27)}
        >
          {ui.text("report-1-" + (row[1] + 28), "78")}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 29), "r num")}
          data-native-key={"report-1-" + (row[1] + 29)}
        >
          {ui.text("report-1-" + (row[1] + 30), "50,400")}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 31), "r num")}
          data-native-key={"report-1-" + (row[1] + 31)}
        >
          {ui.text("report-1-" + (row[1] + 32), "₹4.57 L")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 33)}>{ui.text("report-1-" + (row[1] + 34), "27-Oct-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 35)}>{ui.text("report-1-" + (row[1] + 36), "Oct-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 37)}>{ui.text("report-1-" + (row[1] + 38), "02-Dec-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 39)}>{ui.text("report-1-" + (row[1] + 40), "09-Dec-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 41)}></td>
        <td data-native-key={"report-1-" + (row[1] + 42)}>
          <span
            className={ui.className("report-1-" + (row[1] + 43), "rv-pill")}
            style={{ background: "#FBE4E0", color: "#A3241F" }}
            data-native-key={"report-1-" + (row[1] + 43)}
          >
            {ui.text("report-1-" + (row[1] + 44), "No")}
          </span>
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 45), "r num")}
          data-native-key={"report-1-" + (row[1] + 45)}
        >
          {ui.text("report-1-" + (row[1] + 46), "37")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 47)}>{ui.text("report-1-" + (row[1] + 48), "—")}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-1-" + row[1]) && (
      <tr
        key={row[1]}
        data-lead={"L-0519"}
        title={"Open L-0519"}
        data-native-key={"report-1-" + row[1]}
        onClick={(event) => ui.activate("report-1-" + row[1], event)}
      >
        <td className={ui.className("report-1-" + (row[1] + 1), "stk")} data-native-key={"report-1-" + (row[1] + 1)}>
          {ui.text("report-1-" + (row[1] + 2), "L-0519")}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 3), "w stk stk2")}
          style={{ left: "0px" }}
          data-native-key={"report-1-" + (row[1] + 3)}
        >
          {ui.text("report-1-" + (row[1] + 4), "Paradip Agro Chemicals Pvt Ltd")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 5)}>{ui.text("report-1-" + (row[1] + 6), "Industrial")}</td>
        <td data-native-key={"report-1-" + (row[1] + 7)}>{ui.text("report-1-" + (row[1] + 8), "Odisha")}</td>
        <td data-native-key={"report-1-" + (row[1] + 9)}>{ui.text("report-1-" + (row[1] + 10), "Paradip")}</td>
        <td className={ui.className("report-1-" + (row[1] + 11), "w")} data-native-key={"report-1-" + (row[1] + 11)}>
          {ui.text("report-1-" + (row[1] + 12), "Chemicals, dyes & paints")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 13)}>{ui.text("report-1-" + (row[1] + 14), "LDO")}</td>
        <td data-native-key={"report-1-" + (row[1] + 15)}>{ui.text("report-1-" + (row[1] + 16), "Bijay Nayak")}</td>
        <td data-native-key={"report-1-" + (row[1] + 17)}>{ui.text("report-1-" + (row[1] + 18), "Referral")}</td>
        <td data-native-key={"report-1-" + (row[1] + 19)}>{ui.text("report-1-" + (row[1] + 20), "Contacted")}</td>
        <td data-native-key={"report-1-" + (row[1] + 21)}>
          <span
            className={ui.className("report-1-" + (row[1] + 22), "rv-pill")}
            style={{ background: "#E4ECF5", color: "#2F5D8A" }}
            data-native-key={"report-1-" + (row[1] + 22)}
          >
            {ui.text("report-1-" + (row[1] + 23), "Open")}
          </span>
        </td>
        <td data-native-key={"report-1-" + (row[1] + 24)}>
          <span
            className={ui.className("report-1-" + (row[1] + 25), "rv-pill")}
            style={{ background: "#FFF2CC", color: "#8A6400" }}
            data-native-key={"report-1-" + (row[1] + 25)}
          >
            {ui.text("report-1-" + (row[1] + 26), "Medium")}
          </span>
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 27), "r num")}
          data-native-key={"report-1-" + (row[1] + 27)}
        >
          {ui.text("report-1-" + (row[1] + 28), "67")}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 29), "r num")}
          data-native-key={"report-1-" + (row[1] + 29)}
        >
          {ui.text("report-1-" + (row[1] + 30), "41,888")}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 31), "r num")}
          data-native-key={"report-1-" + (row[1] + 31)}
        >
          {ui.text("report-1-" + (row[1] + 32), "₹18.32 L")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 33)}>{ui.text("report-1-" + (row[1] + 34), "12-Oct-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 35)}>{ui.text("report-1-" + (row[1] + 36), "Oct-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 37)}>{ui.text("report-1-" + (row[1] + 38), "30-Nov-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 39)}>{ui.text("report-1-" + (row[1] + 40), "03-Dec-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 41)}></td>
        <td data-native-key={"report-1-" + (row[1] + 42)}>
          <span
            className={ui.className("report-1-" + (row[1] + 43), "rv-pill")}
            style={{ background: "#FBE4E0", color: "#A3241F" }}
            data-native-key={"report-1-" + (row[1] + 43)}
          >
            {ui.text("report-1-" + (row[1] + 44), "No")}
          </span>
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 45), "r num")}
          data-native-key={"report-1-" + (row[1] + 45)}
        >
          {ui.text("report-1-" + (row[1] + 46), "52")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 47)}>{ui.text("report-1-" + (row[1] + 48), "—")}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-1-" + row[1]) && (
      <tr
        key={row[1]}
        data-lead={row[2]}
        title={row[3]}
        data-native-key={"report-1-" + row[1]}
        onClick={(event) => ui.activate("report-1-" + row[1], event)}
      >
        <td className={ui.className("report-1-" + (row[1] + 1), "stk")} data-native-key={"report-1-" + (row[1] + 1)}>
          {ui.text("report-1-" + (row[1] + 2), row[4])}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 3), "w stk stk2")}
          style={{ left: "0px" }}
          data-native-key={"report-1-" + (row[1] + 3)}
        >
          {ui.text("report-1-" + (row[1] + 4), row[5])}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 5)}>{ui.text("report-1-" + (row[1] + 6), row[6])}</td>
        <td data-native-key={"report-1-" + (row[1] + 7)}>{ui.text("report-1-" + (row[1] + 8), row[7])}</td>
        <td data-native-key={"report-1-" + (row[1] + 9)}>{ui.text("report-1-" + (row[1] + 10), row[8])}</td>
        <td className={ui.className("report-1-" + (row[1] + 11), "w")} data-native-key={"report-1-" + (row[1] + 11)}>
          {ui.text("report-1-" + (row[1] + 12), row[9])}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 13)}>{ui.text("report-1-" + (row[1] + 14), row[10])}</td>
        <td data-native-key={"report-1-" + (row[1] + 15)}>{ui.text("report-1-" + (row[1] + 16), row[11])}</td>
        <td data-native-key={"report-1-" + (row[1] + 17)}>{ui.text("report-1-" + (row[1] + 18), row[12])}</td>
        <td data-native-key={"report-1-" + (row[1] + 19)}>{ui.text("report-1-" + (row[1] + 20), row[13])}</td>
        <td data-native-key={"report-1-" + (row[1] + 21)}>
          <span
            className={ui.className("report-1-" + (row[1] + 22), "rv-pill")}
            style={{ background: "#E4ECF5", color: "#2F5D8A" }}
            data-native-key={"report-1-" + (row[1] + 22)}
          >
            {ui.text("report-1-" + (row[1] + 23), "Open")}
          </span>
        </td>
        <td data-native-key={"report-1-" + (row[1] + 24)}>
          <span
            className={ui.className("report-1-" + (row[1] + 25), "rv-pill")}
            style={{ background: row[14], color: row[15] }}
            data-native-key={"report-1-" + (row[1] + 25)}
          >
            {ui.text("report-1-" + (row[1] + 26), row[16])}
          </span>
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 27), "r num")}
          data-native-key={"report-1-" + (row[1] + 27)}
        >
          {ui.text("report-1-" + (row[1] + 28), row[17])}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 29), "r num")}
          data-native-key={"report-1-" + (row[1] + 29)}
        >
          {ui.text("report-1-" + (row[1] + 30), row[18])}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 31), "r num")}
          data-native-key={"report-1-" + (row[1] + 31)}
        >
          {ui.text("report-1-" + (row[1] + 32), row[19])}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 33)}>{ui.text("report-1-" + (row[1] + 34), row[20])}</td>
        <td data-native-key={"report-1-" + (row[1] + 35)}>{ui.text("report-1-" + (row[1] + 36), row[21])}</td>
        <td data-native-key={"report-1-" + (row[1] + 37)}>{ui.text("report-1-" + (row[1] + 38), row[22])}</td>
        <td data-native-key={"report-1-" + (row[1] + 39)}>{ui.text("report-1-" + (row[1] + 40), row[23])}</td>
        <td data-native-key={"report-1-" + (row[1] + 41)}></td>
        <td data-native-key={"report-1-" + (row[1] + 42)}>
          <span
            className={ui.className("report-1-" + (row[1] + 43), "rv-pill")}
            style={{ background: "#FBE4E0", color: "#A3241F" }}
            data-native-key={"report-1-" + (row[1] + 43)}
          >
            {ui.text("report-1-" + (row[1] + 44), "No")}
          </span>
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 45), "r num")}
          data-native-key={"report-1-" + (row[1] + 45)}
        >
          {ui.text("report-1-" + (row[1] + 46), row[24])}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 47)}>{ui.text("report-1-" + (row[1] + 48), "—")}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-1-" + row[1]) && (
      <tr
        key={row[1]}
        data-lead={"L-0526"}
        title={"Open L-0526"}
        data-native-key={"report-1-" + row[1]}
        onClick={(event) => ui.activate("report-1-" + row[1], event)}
      >
        <td className={ui.className("report-1-" + (row[1] + 1), "stk")} data-native-key={"report-1-" + (row[1] + 1)}>
          {ui.text("report-1-" + (row[1] + 2), "L-0526")}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 3), "w stk stk2")}
          style={{ left: "0px" }}
          data-native-key={"report-1-" + (row[1] + 3)}
        >
          {ui.text("report-1-" + (row[1] + 4), "Guntur Spices & Foods")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 5)}>{ui.text("report-1-" + (row[1] + 6), "Industrial")}</td>
        <td data-native-key={"report-1-" + (row[1] + 7)}>{ui.text("report-1-" + (row[1] + 8), "Andhra Pradesh")}</td>
        <td data-native-key={"report-1-" + (row[1] + 9)}>{ui.text("report-1-" + (row[1] + 10), "Guntur")}</td>
        <td className={ui.className("report-1-" + (row[1] + 11), "w")} data-native-key={"report-1-" + (row[1] + 11)}>
          {ui.text("report-1-" + (row[1] + 12), "Agro processing (rice, spices, tea, seeds)")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 13)}>{ui.text("report-1-" + (row[1] + 14), "Furnace oil")}</td>
        <td data-native-key={"report-1-" + (row[1] + 15)}>{ui.text("report-1-" + (row[1] + 16), "Naveen Kumar S")}</td>
        <td data-native-key={"report-1-" + (row[1] + 17)}>{ui.text("report-1-" + (row[1] + 18), "Other")}</td>
        <td data-native-key={"report-1-" + (row[1] + 19)}>{ui.text("report-1-" + (row[1] + 20), "Qualified")}</td>
        <td data-native-key={"report-1-" + (row[1] + 21)}>
          <span
            className={ui.className("report-1-" + (row[1] + 22), "rv-pill")}
            style={{ background: "#E4ECF5", color: "#2F5D8A" }}
            data-native-key={"report-1-" + (row[1] + 22)}
          >
            {ui.text("report-1-" + (row[1] + 23), "Open")}
          </span>
        </td>
        <td data-native-key={"report-1-" + (row[1] + 24)}>
          <span
            className={ui.className("report-1-" + (row[1] + 25), "rv-pill")}
            style={{ background: "#FFF2CC", color: "#8A6400" }}
            data-native-key={"report-1-" + (row[1] + 25)}
          >
            {ui.text("report-1-" + (row[1] + 26), "Medium")}
          </span>
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 27), "r num")}
          data-native-key={"report-1-" + (row[1] + 27)}
        >
          {ui.text("report-1-" + (row[1] + 28), "55")}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 29), "r num")}
          data-native-key={"report-1-" + (row[1] + 29)}
        >
          {ui.text("report-1-" + (row[1] + 30), "23,400")}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 31), "r num")}
          data-native-key={"report-1-" + (row[1] + 31)}
        >
          {ui.text("report-1-" + (row[1] + 32), "₹2.12 L")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 33)}>{ui.text("report-1-" + (row[1] + 34), "13-Oct-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 35)}>{ui.text("report-1-" + (row[1] + 36), "Oct-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 37)}>{ui.text("report-1-" + (row[1] + 38), "01-Dec-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 39)}>{ui.text("report-1-" + (row[1] + 40), "08-Dec-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 41)}></td>
        <td data-native-key={"report-1-" + (row[1] + 42)}>
          <span
            className={ui.className("report-1-" + (row[1] + 43), "rv-pill")}
            style={{ background: "#FBE4E0", color: "#A3241F" }}
            data-native-key={"report-1-" + (row[1] + 43)}
          >
            {ui.text("report-1-" + (row[1] + 44), "No")}
          </span>
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 45), "r num")}
          data-native-key={"report-1-" + (row[1] + 45)}
        >
          {ui.text("report-1-" + (row[1] + 46), "51")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 47)}>{ui.text("report-1-" + (row[1] + 48), "—")}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-1-" + row[1]) && (
      <tr
        key={row[1]}
        data-lead={row[2]}
        title={row[3]}
        data-native-key={"report-1-" + row[1]}
        onClick={(event) => ui.activate("report-1-" + row[1], event)}
      >
        <td className={ui.className("report-1-" + (row[1] + 1), "stk")} data-native-key={"report-1-" + (row[1] + 1)}>
          {ui.text("report-1-" + (row[1] + 2), row[4])}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 3), "w stk stk2")}
          style={{ left: "0px" }}
          data-native-key={"report-1-" + (row[1] + 3)}
        >
          {ui.text("report-1-" + (row[1] + 4), row[5])}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 5)}>{ui.text("report-1-" + (row[1] + 6), row[6])}</td>
        <td data-native-key={"report-1-" + (row[1] + 7)}>{ui.text("report-1-" + (row[1] + 8), row[7])}</td>
        <td data-native-key={"report-1-" + (row[1] + 9)}>{ui.text("report-1-" + (row[1] + 10), row[8])}</td>
        <td className={ui.className("report-1-" + (row[1] + 11), "w")} data-native-key={"report-1-" + (row[1] + 11)}>
          {ui.text("report-1-" + (row[1] + 12), row[9])}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 13)}>{ui.text("report-1-" + (row[1] + 14), row[10])}</td>
        <td data-native-key={"report-1-" + (row[1] + 15)}>{ui.text("report-1-" + (row[1] + 16), row[11])}</td>
        <td data-native-key={"report-1-" + (row[1] + 17)}>{ui.text("report-1-" + (row[1] + 18), row[12])}</td>
        <td data-native-key={"report-1-" + (row[1] + 19)}>{ui.text("report-1-" + (row[1] + 20), "New")}</td>
        <td data-native-key={"report-1-" + (row[1] + 21)}>
          <span
            className={ui.className("report-1-" + (row[1] + 22), "rv-pill")}
            style={{ background: "#E4ECF5", color: "#2F5D8A" }}
            data-native-key={"report-1-" + (row[1] + 22)}
          >
            {ui.text("report-1-" + (row[1] + 23), "Open")}
          </span>
        </td>
        <td data-native-key={"report-1-" + (row[1] + 24)}>
          <span
            className={ui.className("report-1-" + (row[1] + 25), "rv-pill")}
            style={{ background: "#FBE4E0", color: "#A3241F" }}
            data-native-key={"report-1-" + (row[1] + 25)}
          >
            {ui.text("report-1-" + (row[1] + 26), "Low")}
          </span>
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 27), "r num")}
          data-native-key={"report-1-" + (row[1] + 27)}
        >
          {ui.text("report-1-" + (row[1] + 28), row[13])}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 29), "r num")}
          data-native-key={"report-1-" + (row[1] + 29)}
        >
          {ui.text("report-1-" + (row[1] + 30), row[14])}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 31), "r num")}
          data-native-key={"report-1-" + (row[1] + 31)}
        >
          {ui.text("report-1-" + (row[1] + 32), row[15])}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 33)}>{ui.text("report-1-" + (row[1] + 34), row[16])}</td>
        <td data-native-key={"report-1-" + (row[1] + 35)}>{ui.text("report-1-" + (row[1] + 36), row[17])}</td>
        <td data-native-key={"report-1-" + (row[1] + 37)}>{ui.text("report-1-" + (row[1] + 38), row[18])}</td>
        <td data-native-key={"report-1-" + (row[1] + 39)}>{ui.text("report-1-" + (row[1] + 40), row[19])}</td>
        <td data-native-key={"report-1-" + (row[1] + 41)}></td>
        <td data-native-key={"report-1-" + (row[1] + 42)}>
          <span
            className={ui.className("report-1-" + (row[1] + 43), "rv-pill")}
            style={{ background: "#FBE4E0", color: "#A3241F" }}
            data-native-key={"report-1-" + (row[1] + 43)}
          >
            {ui.text("report-1-" + (row[1] + 44), "No")}
          </span>
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 45), "r num")}
          data-native-key={"report-1-" + (row[1] + 45)}
        >
          {ui.text("report-1-" + (row[1] + 46), row[20])}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 47)}>{ui.text("report-1-" + (row[1] + 48), "—")}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-1-" + row[1]) && (
      <tr
        key={row[1]}
        data-lead={row[2]}
        title={row[3]}
        data-native-key={"report-1-" + row[1]}
        onClick={(event) => ui.activate("report-1-" + row[1], event)}
      >
        <td className={ui.className("report-1-" + (row[1] + 1), "stk")} data-native-key={"report-1-" + (row[1] + 1)}>
          {ui.text("report-1-" + (row[1] + 2), row[4])}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 3), "w stk stk2")}
          style={{ left: "0px" }}
          data-native-key={"report-1-" + (row[1] + 3)}
        >
          {ui.text("report-1-" + (row[1] + 4), row[5])}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 5)}>{ui.text("report-1-" + (row[1] + 6), row[6])}</td>
        <td data-native-key={"report-1-" + (row[1] + 7)}>{ui.text("report-1-" + (row[1] + 8), row[7])}</td>
        <td data-native-key={"report-1-" + (row[1] + 9)}>{ui.text("report-1-" + (row[1] + 10), row[8])}</td>
        <td className={ui.className("report-1-" + (row[1] + 11), "w")} data-native-key={"report-1-" + (row[1] + 11)}>
          {ui.text("report-1-" + (row[1] + 12), row[9])}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 13)}>{ui.text("report-1-" + (row[1] + 14), row[10])}</td>
        <td data-native-key={"report-1-" + (row[1] + 15)}>{ui.text("report-1-" + (row[1] + 16), row[11])}</td>
        <td data-native-key={"report-1-" + (row[1] + 17)}>{ui.text("report-1-" + (row[1] + 18), row[12])}</td>
        <td data-native-key={"report-1-" + (row[1] + 19)}>{ui.text("report-1-" + (row[1] + 20), row[13])}</td>
        <td data-native-key={"report-1-" + (row[1] + 21)}>
          <span
            className={ui.className("report-1-" + (row[1] + 22), "rv-pill")}
            style={{ background: "#E4ECF5", color: "#2F5D8A" }}
            data-native-key={"report-1-" + (row[1] + 22)}
          >
            {ui.text("report-1-" + (row[1] + 23), "Open")}
          </span>
        </td>
        <td data-native-key={"report-1-" + (row[1] + 24)}>
          <span
            className={ui.className("report-1-" + (row[1] + 25), "rv-pill")}
            style={{ background: row[14], color: row[15] }}
            data-native-key={"report-1-" + (row[1] + 25)}
          >
            {ui.text("report-1-" + (row[1] + 26), row[16])}
          </span>
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 27), "r num")}
          data-native-key={"report-1-" + (row[1] + 27)}
        >
          {ui.text("report-1-" + (row[1] + 28), row[17])}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 29), "r num")}
          data-native-key={"report-1-" + (row[1] + 29)}
        >
          {ui.text("report-1-" + (row[1] + 30), row[18])}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 31), row[19])}
          data-native-key={"report-1-" + (row[1] + 31)}
        >
          {ui.text("report-1-" + (row[1] + 32), row[20])}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 33)}>{ui.text("report-1-" + (row[1] + 34), row[21])}</td>
        <td data-native-key={"report-1-" + (row[1] + 35)}>{ui.text("report-1-" + (row[1] + 36), row[22])}</td>
        <td data-native-key={"report-1-" + (row[1] + 37)}>{ui.text("report-1-" + (row[1] + 38), row[23])}</td>
        <td data-native-key={"report-1-" + (row[1] + 39)}>{ui.text("report-1-" + (row[1] + 40), row[24])}</td>
        <td data-native-key={"report-1-" + (row[1] + 41)}></td>
        <td data-native-key={"report-1-" + (row[1] + 42)}>
          <span
            className={ui.className("report-1-" + (row[1] + 43), "rv-pill")}
            style={{ background: "#FBE4E0", color: "#A3241F" }}
            data-native-key={"report-1-" + (row[1] + 43)}
          >
            {ui.text("report-1-" + (row[1] + 44), "No")}
          </span>
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 45), "r num")}
          data-native-key={"report-1-" + (row[1] + 45)}
        >
          {ui.text("report-1-" + (row[1] + 46), row[25])}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 47)}>{ui.text("report-1-" + (row[1] + 48), "—")}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-1-" + row[1]) && (
      <tr
        key={row[1]}
        data-lead={row[2]}
        title={row[3]}
        data-native-key={"report-1-" + row[1]}
        onClick={(event) => ui.activate("report-1-" + row[1], event)}
      >
        <td className={ui.className("report-1-" + (row[1] + 1), "stk")} data-native-key={"report-1-" + (row[1] + 1)}>
          {ui.text("report-1-" + (row[1] + 2), row[4])}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 3), "w stk stk2")}
          style={{ left: "0px" }}
          data-native-key={"report-1-" + (row[1] + 3)}
        >
          {ui.text("report-1-" + (row[1] + 4), row[5])}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 5)}>{ui.text("report-1-" + (row[1] + 6), row[6])}</td>
        <td data-native-key={"report-1-" + (row[1] + 7)}>{ui.text("report-1-" + (row[1] + 8), "Telangana")}</td>
        <td data-native-key={"report-1-" + (row[1] + 9)}>{ui.text("report-1-" + (row[1] + 10), row[7])}</td>
        <td className={ui.className("report-1-" + (row[1] + 11), "w")} data-native-key={"report-1-" + (row[1] + 11)}>
          {ui.text("report-1-" + (row[1] + 12), row[8])}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 13)}>{ui.text("report-1-" + (row[1] + 14), "Already on LPG")}</td>
        <td data-native-key={"report-1-" + (row[1] + 15)}>{ui.text("report-1-" + (row[1] + 16), row[9])}</td>
        <td data-native-key={"report-1-" + (row[1] + 17)}>{ui.text("report-1-" + (row[1] + 18), row[10])}</td>
        <td data-native-key={"report-1-" + (row[1] + 19)}>{ui.text("report-1-" + (row[1] + 20), "Won")}</td>
        <td data-native-key={"report-1-" + (row[1] + 21)}>
          <span
            className={ui.className("report-1-" + (row[1] + 22), "rv-pill")}
            style={{ background: "#E3F1E7", color: "#1B5E3F" }}
            data-native-key={"report-1-" + (row[1] + 22)}
          >
            {ui.text("report-1-" + (row[1] + 23), "Won")}
          </span>
        </td>
        <td data-native-key={"report-1-" + (row[1] + 24)}>
          <span
            className={ui.className("report-1-" + (row[1] + 25), "rv-pill")}
            style={{ background: row[11], color: row[12] }}
            data-native-key={"report-1-" + (row[1] + 25)}
          >
            {ui.text("report-1-" + (row[1] + 26), row[13])}
          </span>
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 27), "r num")}
          data-native-key={"report-1-" + (row[1] + 27)}
        >
          {ui.text("report-1-" + (row[1] + 28), row[14])}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 29), "r num")}
          data-native-key={"report-1-" + (row[1] + 29)}
        >
          {ui.text("report-1-" + (row[1] + 30), row[15])}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 31), "r num")}
          data-native-key={"report-1-" + (row[1] + 31)}
        >
          {ui.text("report-1-" + (row[1] + 32), row[16])}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 33)}>{ui.text("report-1-" + (row[1] + 34), row[17])}</td>
        <td data-native-key={"report-1-" + (row[1] + 35)}>{ui.text("report-1-" + (row[1] + 36), row[18])}</td>
        <td data-native-key={"report-1-" + (row[1] + 37)}>{ui.text("report-1-" + (row[1] + 38), row[19])}</td>
        <td data-native-key={"report-1-" + (row[1] + 39)}></td>
        <td data-native-key={"report-1-" + (row[1] + 40)}>{ui.text("report-1-" + (row[1] + 41), row[20])}</td>
        <td data-native-key={"report-1-" + (row[1] + 42)}>
          <span
            className={ui.className("report-1-" + (row[1] + 43), "rv-pill")}
            style={{ background: "#E3F1E7", color: "#1B5E3F" }}
            data-native-key={"report-1-" + (row[1] + 43)}
          >
            {ui.text("report-1-" + (row[1] + 44), "Yes")}
          </span>
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 45), "r num")}
          data-native-key={"report-1-" + (row[1] + 45)}
        >
          {ui.text("report-1-" + (row[1] + 46), row[21])}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 47)}>{ui.text("report-1-" + (row[1] + 48), row[22])}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-1-" + row[1]) && (
      <tr
        key={row[1]}
        data-lead={row[2]}
        title={row[3]}
        data-native-key={"report-1-" + row[1]}
        onClick={(event) => ui.activate("report-1-" + row[1], event)}
      >
        <td className={ui.className("report-1-" + (row[1] + 1), "stk")} data-native-key={"report-1-" + (row[1] + 1)}>
          {ui.text("report-1-" + (row[1] + 2), row[4])}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 3), "w stk stk2")}
          style={{ left: "0px" }}
          data-native-key={"report-1-" + (row[1] + 3)}
        >
          {ui.text("report-1-" + (row[1] + 4), row[5])}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 5)}>{ui.text("report-1-" + (row[1] + 6), row[6])}</td>
        <td data-native-key={"report-1-" + (row[1] + 7)}>{ui.text("report-1-" + (row[1] + 8), "Odisha")}</td>
        <td data-native-key={"report-1-" + (row[1] + 9)}>{ui.text("report-1-" + (row[1] + 10), row[7])}</td>
        <td className={ui.className("report-1-" + (row[1] + 11), "w")} data-native-key={"report-1-" + (row[1] + 11)}>
          {ui.text("report-1-" + (row[1] + 12), row[8])}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 13)}>{ui.text("report-1-" + (row[1] + 14), row[9])}</td>
        <td data-native-key={"report-1-" + (row[1] + 15)}>{ui.text("report-1-" + (row[1] + 16), "Bijay Nayak")}</td>
        <td data-native-key={"report-1-" + (row[1] + 17)}>{ui.text("report-1-" + (row[1] + 18), row[10])}</td>
        <td data-native-key={"report-1-" + (row[1] + 19)}>{ui.text("report-1-" + (row[1] + 20), "New")}</td>
        <td data-native-key={"report-1-" + (row[1] + 21)}>
          <span
            className={ui.className("report-1-" + (row[1] + 22), "rv-pill")}
            style={{ background: "#E4ECF5", color: "#2F5D8A" }}
            data-native-key={"report-1-" + (row[1] + 22)}
          >
            {ui.text("report-1-" + (row[1] + 23), "Open")}
          </span>
        </td>
        <td data-native-key={"report-1-" + (row[1] + 24)}>
          <span
            className={ui.className("report-1-" + (row[1] + 25), "rv-pill")}
            style={{ background: row[11], color: row[12] }}
            data-native-key={"report-1-" + (row[1] + 25)}
          >
            {ui.text("report-1-" + (row[1] + 26), row[13])}
          </span>
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 27), "r num")}
          data-native-key={"report-1-" + (row[1] + 27)}
        >
          {ui.text("report-1-" + (row[1] + 28), row[14])}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 29), "r num")}
          data-native-key={"report-1-" + (row[1] + 29)}
        >
          {ui.text("report-1-" + (row[1] + 30), "0")}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 31), "r num")}
          data-native-key={"report-1-" + (row[1] + 31)}
        >
          {ui.text("report-1-" + (row[1] + 32), row[15])}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 33)}>{ui.text("report-1-" + (row[1] + 34), row[16])}</td>
        <td data-native-key={"report-1-" + (row[1] + 35)}>{ui.text("report-1-" + (row[1] + 36), row[17])}</td>
        <td data-native-key={"report-1-" + (row[1] + 37)}>{ui.text("report-1-" + (row[1] + 38), row[18])}</td>
        <td data-native-key={"report-1-" + (row[1] + 39)}>{ui.text("report-1-" + (row[1] + 40), row[19])}</td>
        <td data-native-key={"report-1-" + (row[1] + 41)}></td>
        <td data-native-key={"report-1-" + (row[1] + 42)}>
          <span
            className={ui.className("report-1-" + (row[1] + 43), "rv-pill")}
            style={{ background: "#FBE4E0", color: "#A3241F" }}
            data-native-key={"report-1-" + (row[1] + 43)}
          >
            {ui.text("report-1-" + (row[1] + 44), "No")}
          </span>
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 45), "r num")}
          data-native-key={"report-1-" + (row[1] + 45)}
        >
          {ui.text("report-1-" + (row[1] + 46), row[20])}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 47)}>{ui.text("report-1-" + (row[1] + 48), "—")}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-1-" + row[1]) && (
      <tr
        key={row[1]}
        data-lead={row[2]}
        title={row[3]}
        data-native-key={"report-1-" + row[1]}
        onClick={(event) => ui.activate("report-1-" + row[1], event)}
      >
        <td className={ui.className("report-1-" + (row[1] + 1), "stk")} data-native-key={"report-1-" + (row[1] + 1)}>
          {ui.text("report-1-" + (row[1] + 2), row[4])}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 3), "w stk stk2")}
          style={{ left: "0px" }}
          data-native-key={"report-1-" + (row[1] + 3)}
        >
          {ui.text("report-1-" + (row[1] + 4), row[5])}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 5)}>{ui.text("report-1-" + (row[1] + 6), "Industrial")}</td>
        <td data-native-key={"report-1-" + (row[1] + 7)}>{ui.text("report-1-" + (row[1] + 8), "Telangana")}</td>
        <td data-native-key={"report-1-" + (row[1] + 9)}>{ui.text("report-1-" + (row[1] + 10), row[6])}</td>
        <td className={ui.className("report-1-" + (row[1] + 11), "w")} data-native-key={"report-1-" + (row[1] + 11)}>
          {ui.text("report-1-" + (row[1] + 12), row[7])}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 13)}>{ui.text("report-1-" + (row[1] + 14), "To confirm")}</td>
        <td data-native-key={"report-1-" + (row[1] + 15)}>{ui.text("report-1-" + (row[1] + 16), "Unassigned")}</td>
        <td data-native-key={"report-1-" + (row[1] + 17)}>{ui.text("report-1-" + (row[1] + 18), row[8])}</td>
        <td data-native-key={"report-1-" + (row[1] + 19)}>{ui.text("report-1-" + (row[1] + 20), "New")}</td>
        <td data-native-key={"report-1-" + (row[1] + 21)}>
          <span
            className={ui.className("report-1-" + (row[1] + 22), "rv-pill")}
            style={{ background: "#E4ECF5", color: "#2F5D8A" }}
            data-native-key={"report-1-" + (row[1] + 22)}
          >
            {ui.text("report-1-" + (row[1] + 23), "Open")}
          </span>
        </td>
        <td data-native-key={"report-1-" + (row[1] + 24)}>
          <span
            className={ui.className("report-1-" + (row[1] + 25), "rv-pill")}
            style={{ background: "#FBE4E0", color: "#A3241F" }}
            data-native-key={"report-1-" + (row[1] + 25)}
          >
            {ui.text("report-1-" + (row[1] + 26), "Low")}
          </span>
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 27), "r num")}
          data-native-key={"report-1-" + (row[1] + 27)}
        >
          {ui.text("report-1-" + (row[1] + 28), "7")}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 29), "r num")}
          data-native-key={"report-1-" + (row[1] + 29)}
        >
          {ui.text("report-1-" + (row[1] + 30), "0")}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 31), "r num")}
          data-native-key={"report-1-" + (row[1] + 31)}
        >
          {ui.text("report-1-" + (row[1] + 32), "₹0")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 33)}>{ui.text("report-1-" + (row[1] + 34), row[9])}</td>
        <td data-native-key={"report-1-" + (row[1] + 35)}>{ui.text("report-1-" + (row[1] + 36), "Aug-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 37)}>{ui.text("report-1-" + (row[1] + 38), row[10])}</td>
        <td data-native-key={"report-1-" + (row[1] + 39)}>{ui.text("report-1-" + (row[1] + 40), row[11])}</td>
        <td data-native-key={"report-1-" + (row[1] + 41)}></td>
        <td data-native-key={"report-1-" + (row[1] + 42)}>
          <span
            className={ui.className("report-1-" + (row[1] + 43), "rv-pill")}
            style={{ background: "#FBE4E0", color: "#A3241F" }}
            data-native-key={"report-1-" + (row[1] + 43)}
          >
            {ui.text("report-1-" + (row[1] + 44), "No")}
          </span>
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 45), "r num")}
          data-native-key={"report-1-" + (row[1] + 45)}
        >
          {ui.text("report-1-" + (row[1] + 46), row[12])}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 47)}>{ui.text("report-1-" + (row[1] + 48), "—")}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-1-" + row[1]) && (
      <tr
        key={row[1]}
        data-lead={row[2]}
        title={row[3]}
        data-native-key={"report-1-" + row[1]}
        onClick={(event) => ui.activate("report-1-" + row[1], event)}
      >
        <td className={ui.className("report-1-" + (row[1] + 1), "stk")} data-native-key={"report-1-" + (row[1] + 1)}>
          {ui.text("report-1-" + (row[1] + 2), row[4])}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 3), "w stk stk2")}
          style={{ left: "0px" }}
          data-native-key={"report-1-" + (row[1] + 3)}
        >
          {ui.text("report-1-" + (row[1] + 4), row[5])}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 5)}>{ui.text("report-1-" + (row[1] + 6), row[6])}</td>
        <td data-native-key={"report-1-" + (row[1] + 7)}>{ui.text("report-1-" + (row[1] + 8), "Telangana")}</td>
        <td data-native-key={"report-1-" + (row[1] + 9)}>{ui.text("report-1-" + (row[1] + 10), row[7])}</td>
        <td className={ui.className("report-1-" + (row[1] + 11), "w")} data-native-key={"report-1-" + (row[1] + 11)}>
          {ui.text("report-1-" + (row[1] + 12), row[8])}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 13)}>{ui.text("report-1-" + (row[1] + 14), row[9])}</td>
        <td data-native-key={"report-1-" + (row[1] + 15)}>{ui.text("report-1-" + (row[1] + 16), row[10])}</td>
        <td data-native-key={"report-1-" + (row[1] + 17)}>{ui.text("report-1-" + (row[1] + 18), row[11])}</td>
        <td data-native-key={"report-1-" + (row[1] + 19)}>{ui.text("report-1-" + (row[1] + 20), row[12])}</td>
        <td data-native-key={"report-1-" + (row[1] + 21)}>
          <span
            className={ui.className("report-1-" + (row[1] + 22), "rv-pill")}
            style={{ background: "#E4ECF5", color: "#2F5D8A" }}
            data-native-key={"report-1-" + (row[1] + 22)}
          >
            {ui.text("report-1-" + (row[1] + 23), "Open")}
          </span>
        </td>
        <td data-native-key={"report-1-" + (row[1] + 24)}>
          <span
            className={ui.className("report-1-" + (row[1] + 25), "rv-pill")}
            style={{ background: row[13], color: row[14] }}
            data-native-key={"report-1-" + (row[1] + 25)}
          >
            {ui.text("report-1-" + (row[1] + 26), row[15])}
          </span>
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 27), "r num")}
          data-native-key={"report-1-" + (row[1] + 27)}
        >
          {ui.text("report-1-" + (row[1] + 28), row[16])}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 29), "r num")}
          data-native-key={"report-1-" + (row[1] + 29)}
        >
          {ui.text("report-1-" + (row[1] + 30), row[17])}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 31), "r num")}
          data-native-key={"report-1-" + (row[1] + 31)}
        >
          {ui.text("report-1-" + (row[1] + 32), row[18])}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 33)}>{ui.text("report-1-" + (row[1] + 34), row[19])}</td>
        <td data-native-key={"report-1-" + (row[1] + 35)}>{ui.text("report-1-" + (row[1] + 36), row[20])}</td>
        <td data-native-key={"report-1-" + (row[1] + 37)}>{ui.text("report-1-" + (row[1] + 38), row[21])}</td>
        <td data-native-key={"report-1-" + (row[1] + 39)}>{ui.text("report-1-" + (row[1] + 40), row[22])}</td>
        <td data-native-key={"report-1-" + (row[1] + 41)}>{ui.text("report-1-" + (row[1] + 42), row[23])}</td>
        <td data-native-key={"report-1-" + (row[1] + 43)}>
          <span
            className={ui.className("report-1-" + (row[1] + 44), "rv-pill")}
            style={{ background: "#E3F1E7", color: "#1B5E3F" }}
            data-native-key={"report-1-" + (row[1] + 44)}
          >
            {ui.text("report-1-" + (row[1] + 45), "Yes")}
          </span>
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 46), "r num")}
          data-native-key={"report-1-" + (row[1] + 46)}
        >
          {ui.text("report-1-" + (row[1] + 47), row[24])}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 48)}>{ui.text("report-1-" + (row[1] + 49), "—")}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-1-" + row[1]) && (
      <tr
        key={row[1]}
        data-lead={row[2]}
        title={row[3]}
        data-native-key={"report-1-" + row[1]}
        onClick={(event) => ui.activate("report-1-" + row[1], event)}
      >
        <td className={ui.className("report-1-" + (row[1] + 1), "stk")} data-native-key={"report-1-" + (row[1] + 1)}>
          {ui.text("report-1-" + (row[1] + 2), row[4])}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 3), "w stk stk2")}
          style={{ left: "0px" }}
          data-native-key={"report-1-" + (row[1] + 3)}
        >
          {ui.text("report-1-" + (row[1] + 4), row[5])}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 5)}>{ui.text("report-1-" + (row[1] + 6), "Industrial")}</td>
        <td data-native-key={"report-1-" + (row[1] + 7)}>{ui.text("report-1-" + (row[1] + 8), "Telangana")}</td>
        <td data-native-key={"report-1-" + (row[1] + 9)}>{ui.text("report-1-" + (row[1] + 10), row[6])}</td>
        <td className={ui.className("report-1-" + (row[1] + 11), "w")} data-native-key={"report-1-" + (row[1] + 11)}>
          {ui.text("report-1-" + (row[1] + 12), row[7])}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 13)}>{ui.text("report-1-" + (row[1] + 14), "Furnace oil")}</td>
        <td data-native-key={"report-1-" + (row[1] + 15)}>{ui.text("report-1-" + (row[1] + 16), row[8])}</td>
        <td data-native-key={"report-1-" + (row[1] + 17)}>{ui.text("report-1-" + (row[1] + 18), "Referral")}</td>
        <td data-native-key={"report-1-" + (row[1] + 19)}>{ui.text("report-1-" + (row[1] + 20), row[9])}</td>
        <td data-native-key={"report-1-" + (row[1] + 21)}>
          <span
            className={ui.className("report-1-" + (row[1] + 22), "rv-pill")}
            style={{ background: "#E4ECF5", color: "#2F5D8A" }}
            data-native-key={"report-1-" + (row[1] + 22)}
          >
            {ui.text("report-1-" + (row[1] + 23), "Open")}
          </span>
        </td>
        <td data-native-key={"report-1-" + (row[1] + 24)}>
          <span
            className={ui.className("report-1-" + (row[1] + 25), "rv-pill")}
            style={{ background: "#FFF2CC", color: "#8A6400" }}
            data-native-key={"report-1-" + (row[1] + 25)}
          >
            {ui.text("report-1-" + (row[1] + 26), "Medium")}
          </span>
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 27), "r num")}
          data-native-key={"report-1-" + (row[1] + 27)}
        >
          {ui.text("report-1-" + (row[1] + 28), row[10])}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 29), "r num")}
          data-native-key={"report-1-" + (row[1] + 29)}
        >
          {ui.text("report-1-" + (row[1] + 30), row[11])}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 31), "r num")}
          data-native-key={"report-1-" + (row[1] + 31)}
        >
          {ui.text("report-1-" + (row[1] + 32), row[12])}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 33)}>{ui.text("report-1-" + (row[1] + 34), row[13])}</td>
        <td data-native-key={"report-1-" + (row[1] + 35)}>{ui.text("report-1-" + (row[1] + 36), row[14])}</td>
        <td data-native-key={"report-1-" + (row[1] + 37)}>{ui.text("report-1-" + (row[1] + 38), row[15])}</td>
        <td data-native-key={"report-1-" + (row[1] + 39)}>{ui.text("report-1-" + (row[1] + 40), row[16])}</td>
        <td data-native-key={"report-1-" + (row[1] + 41)}></td>
        <td data-native-key={"report-1-" + (row[1] + 42)}>
          <span
            className={ui.className("report-1-" + (row[1] + 43), "rv-pill")}
            style={{ background: "#FBE4E0", color: "#A3241F" }}
            data-native-key={"report-1-" + (row[1] + 43)}
          >
            {ui.text("report-1-" + (row[1] + 44), "No")}
          </span>
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 45), "r num")}
          data-native-key={"report-1-" + (row[1] + 45)}
        >
          {ui.text("report-1-" + (row[1] + 46), row[17])}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 47)}>{ui.text("report-1-" + (row[1] + 48), "—")}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-1-" + row[1]) && (
      <tr
        key={row[1]}
        data-lead={"L-0207"}
        title={"Open L-0207"}
        data-native-key={"report-1-" + row[1]}
        onClick={(event) => ui.activate("report-1-" + row[1], event)}
      >
        <td className={ui.className("report-1-" + (row[1] + 1), "stk")} data-native-key={"report-1-" + (row[1] + 1)}>
          {ui.text("report-1-" + (row[1] + 2), "L-0207")}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 3), "w stk stk2")}
          style={{ left: "0px" }}
          data-native-key={"report-1-" + (row[1] + 3)}
        >
          {ui.text("report-1-" + (row[1] + 4), "Venus Polymers")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 5)}>{ui.text("report-1-" + (row[1] + 6), "Industrial")}</td>
        <td data-native-key={"report-1-" + (row[1] + 7)}>{ui.text("report-1-" + (row[1] + 8), "Telangana")}</td>
        <td data-native-key={"report-1-" + (row[1] + 9)}>{ui.text("report-1-" + (row[1] + 10), "Cherlapally")}</td>
        <td className={ui.className("report-1-" + (row[1] + 11), "w")} data-native-key={"report-1-" + (row[1] + 11)}>
          {ui.text("report-1-" + (row[1] + 12), "Plastics & PVC")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 13)}>{ui.text("report-1-" + (row[1] + 14), "LDO")}</td>
        <td data-native-key={"report-1-" + (row[1] + 15)}>{ui.text("report-1-" + (row[1] + 16), "Akshay")}</td>
        <td data-native-key={"report-1-" + (row[1] + 17)}>
          {ui.text("report-1-" + (row[1] + 18), "Website / inbound")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 19)}>{ui.text("report-1-" + (row[1] + 20), "Site Survey")}</td>
        <td data-native-key={"report-1-" + (row[1] + 21)}>
          <span
            className={ui.className("report-1-" + (row[1] + 22), "rv-pill")}
            style={{ background: "#E4ECF5", color: "#2F5D8A" }}
            data-native-key={"report-1-" + (row[1] + 22)}
          >
            {ui.text("report-1-" + (row[1] + 23), "Open")}
          </span>
        </td>
        <td data-native-key={"report-1-" + (row[1] + 24)}>
          <span
            className={ui.className("report-1-" + (row[1] + 25), "rv-pill")}
            style={{ background: "#E3F1E7", color: "#1B5E3F" }}
            data-native-key={"report-1-" + (row[1] + 25)}
          >
            {ui.text("report-1-" + (row[1] + 26), "High")}
          </span>
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 27), "r num")}
          data-native-key={"report-1-" + (row[1] + 27)}
        >
          {ui.text("report-1-" + (row[1] + 28), "73")}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 29), "r num")}
          data-native-key={"report-1-" + (row[1] + 29)}
        >
          {ui.text("report-1-" + (row[1] + 30), "7,480")}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 31), "r num")}
          data-native-key={"report-1-" + (row[1] + 31)}
        >
          {ui.text("report-1-" + (row[1] + 32), "₹3.27 L")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 33)}>{ui.text("report-1-" + (row[1] + 34), "03-Jul-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 35)}>{ui.text("report-1-" + (row[1] + 36), "Jul-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 37)}>{ui.text("report-1-" + (row[1] + 38), "30-Nov-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 39)}>{ui.text("report-1-" + (row[1] + 40), "08-Dec-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 41)}></td>
        <td data-native-key={"report-1-" + (row[1] + 42)}>
          <span
            className={ui.className("report-1-" + (row[1] + 43), "rv-pill")}
            style={{ background: "#FBE4E0", color: "#A3241F" }}
            data-native-key={"report-1-" + (row[1] + 43)}
          >
            {ui.text("report-1-" + (row[1] + 44), "No")}
          </span>
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 45), "r num")}
          data-native-key={"report-1-" + (row[1] + 45)}
        >
          {ui.text("report-1-" + (row[1] + 46), "153")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 47)}>{ui.text("report-1-" + (row[1] + 48), "—")}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-1-" + row[1]) && (
      <tr
        key={row[1]}
        data-lead={"L-0190"}
        title={"Open L-0190"}
        data-native-key={"report-1-" + row[1]}
        onClick={(event) => ui.activate("report-1-" + row[1], event)}
      >
        <td className={ui.className("report-1-" + (row[1] + 1), "stk")} data-native-key={"report-1-" + (row[1] + 1)}>
          {ui.text("report-1-" + (row[1] + 2), "L-0190")}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 3), "w stk stk2")}
          style={{ left: "0px" }}
          data-native-key={"report-1-" + (row[1] + 3)}
        >
          {ui.text("report-1-" + (row[1] + 4), "Annapurna Rice Mills")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 5)}>{ui.text("report-1-" + (row[1] + 6), "Industrial")}</td>
        <td data-native-key={"report-1-" + (row[1] + 7)}>{ui.text("report-1-" + (row[1] + 8), "Telangana")}</td>
        <td data-native-key={"report-1-" + (row[1] + 9)}>{ui.text("report-1-" + (row[1] + 10), "Medchal")}</td>
        <td className={ui.className("report-1-" + (row[1] + 11), "w")} data-native-key={"report-1-" + (row[1] + 11)}>
          {ui.text("report-1-" + (row[1] + 12), "Agro processing (rice, spices, tea, seeds)")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 13)}>{ui.text("report-1-" + (row[1] + 14), "Coal")}</td>
        <td data-native-key={"report-1-" + (row[1] + 15)}>{ui.text("report-1-" + (row[1] + 16), "Anil")}</td>
        <td data-native-key={"report-1-" + (row[1] + 17)}>{ui.text("report-1-" + (row[1] + 18), "Cold outreach")}</td>
        <td data-native-key={"report-1-" + (row[1] + 19)}>{ui.text("report-1-" + (row[1] + 20), "Proposal Sent")}</td>
        <td data-native-key={"report-1-" + (row[1] + 21)}>
          <span
            className={ui.className("report-1-" + (row[1] + 22), "rv-pill")}
            style={{ background: "#E4ECF5", color: "#2F5D8A" }}
            data-native-key={"report-1-" + (row[1] + 22)}
          >
            {ui.text("report-1-" + (row[1] + 23), "Open")}
          </span>
        </td>
        <td data-native-key={"report-1-" + (row[1] + 24)}>
          <span
            className={ui.className("report-1-" + (row[1] + 25), "rv-pill")}
            style={{ background: "#FFF2CC", color: "#8A6400" }}
            data-native-key={"report-1-" + (row[1] + 25)}
          >
            {ui.text("report-1-" + (row[1] + 26), "Medium")}
          </span>
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 27), "r num")}
          data-native-key={"report-1-" + (row[1] + 27)}
        >
          {ui.text("report-1-" + (row[1] + 28), "58")}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 29), "r num")}
          data-native-key={"report-1-" + (row[1] + 29)}
        >
          {ui.text("report-1-" + (row[1] + 30), "0")}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 31), "r num")}
          data-native-key={"report-1-" + (row[1] + 31)}
        >
          {ui.text("report-1-" + (row[1] + 32), "₹0")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 33)}>{ui.text("report-1-" + (row[1] + 34), "29-Jun-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 35)}>{ui.text("report-1-" + (row[1] + 36), "Jun-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 37)}>{ui.text("report-1-" + (row[1] + 38), "27-Nov-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 39)}>{ui.text("report-1-" + (row[1] + 40), "02-Dec-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 41)}>{ui.text("report-1-" + (row[1] + 42), "24-Sep-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 43)}>
          <span
            className={ui.className("report-1-" + (row[1] + 44), "rv-pill")}
            style={{ background: "#E3F1E7", color: "#1B5E3F" }}
            data-native-key={"report-1-" + (row[1] + 44)}
          >
            {ui.text("report-1-" + (row[1] + 45), "Yes")}
          </span>
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 46), "r num")}
          data-native-key={"report-1-" + (row[1] + 46)}
        >
          {ui.text("report-1-" + (row[1] + 47), "157")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 48)}>{ui.text("report-1-" + (row[1] + 49), "—")}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-1-" + row[1]) && (
      <tr
        key={row[1]}
        data-lead={"L-0296"}
        title={"Open L-0296"}
        data-native-key={"report-1-" + row[1]}
        onClick={(event) => ui.activate("report-1-" + row[1], event)}
      >
        <td className={ui.className("report-1-" + (row[1] + 1), "stk")} data-native-key={"report-1-" + (row[1] + 1)}>
          {ui.text("report-1-" + (row[1] + 2), "L-0296")}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 3), "w stk stk2")}
          style={{ left: "0px" }}
          data-native-key={"report-1-" + (row[1] + 3)}
        >
          {ui.text("report-1-" + (row[1] + 4), "Sheela Foam Limited")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 5)}>{ui.text("report-1-" + (row[1] + 6), "Industrial")}</td>
        <td data-native-key={"report-1-" + (row[1] + 7)}>{ui.text("report-1-" + (row[1] + 8), "Telangana")}</td>
        <td data-native-key={"report-1-" + (row[1] + 9)}>{ui.text("report-1-" + (row[1] + 10), "Medchal")}</td>
        <td className={ui.className("report-1-" + (row[1] + 11), "w")} data-native-key={"report-1-" + (row[1] + 11)}>
          {ui.text("report-1-" + (row[1] + 12), "Foam, mattress & coir")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 13)}>{ui.text("report-1-" + (row[1] + 14), "Already on LPG")}</td>
        <td data-native-key={"report-1-" + (row[1] + 15)}>{ui.text("report-1-" + (row[1] + 16), "Dhiraj")}</td>
        <td data-native-key={"report-1-" + (row[1] + 17)}>{ui.text("report-1-" + (row[1] + 18), "Referral")}</td>
        <td data-native-key={"report-1-" + (row[1] + 19)}>{ui.text("report-1-" + (row[1] + 20), "Won")}</td>
        <td data-native-key={"report-1-" + (row[1] + 21)}>
          <span
            className={ui.className("report-1-" + (row[1] + 22), "rv-pill")}
            style={{ background: "#E3F1E7", color: "#1B5E3F" }}
            data-native-key={"report-1-" + (row[1] + 22)}
          >
            {ui.text("report-1-" + (row[1] + 23), "Won")}
          </span>
        </td>
        <td data-native-key={"report-1-" + (row[1] + 24)}>
          <span
            className={ui.className("report-1-" + (row[1] + 25), "rv-pill")}
            style={{ background: "#E3F1E7", color: "#1B5E3F" }}
            data-native-key={"report-1-" + (row[1] + 25)}
          >
            {ui.text("report-1-" + (row[1] + 26), "Won")}
          </span>
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 27), "r num")}
          data-native-key={"report-1-" + (row[1] + 27)}
        >
          {ui.text("report-1-" + (row[1] + 28), "22")}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 29), "r num")}
          data-native-key={"report-1-" + (row[1] + 29)}
        >
          {ui.text("report-1-" + (row[1] + 30), "60,000")}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 31), "r num")}
          data-native-key={"report-1-" + (row[1] + 31)}
        >
          {ui.text("report-1-" + (row[1] + 32), "₹7.13 L")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 33)}>{ui.text("report-1-" + (row[1] + 34), "16-Jul-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 35)}>{ui.text("report-1-" + (row[1] + 36), "Jul-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 37)}>{ui.text("report-1-" + (row[1] + 38), "16-Nov-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 39)}></td>
        <td data-native-key={"report-1-" + (row[1] + 40)}>{ui.text("report-1-" + (row[1] + 41), "07-Aug-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 42)}>
          <span
            className={ui.className("report-1-" + (row[1] + 43), "rv-pill")}
            style={{ background: "#E3F1E7", color: "#1B5E3F" }}
            data-native-key={"report-1-" + (row[1] + 43)}
          >
            {ui.text("report-1-" + (row[1] + 44), "Yes")}
          </span>
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 45), "r num")}
          data-native-key={"report-1-" + (row[1] + 45)}
        >
          {ui.text("report-1-" + (row[1] + 46), "140")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 47)}>{ui.text("report-1-" + (row[1] + 48), "Aug-2026")}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-1-" + row[1]) && (
      <tr
        key={row[1]}
        data-lead={"L-0372"}
        title={"Open L-0372"}
        data-native-key={"report-1-" + row[1]}
        onClick={(event) => ui.activate("report-1-" + row[1], event)}
      >
        <td className={ui.className("report-1-" + (row[1] + 1), "stk")} data-native-key={"report-1-" + (row[1] + 1)}>
          {ui.text("report-1-" + (row[1] + 2), "L-0372")}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 3), "w stk stk2")}
          style={{ left: "0px" }}
          data-native-key={"report-1-" + (row[1] + 3)}
        >
          {ui.text("report-1-" + (row[1] + 4), "SAPL Industries")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 5)}>{ui.text("report-1-" + (row[1] + 6), "Industrial")}</td>
        <td data-native-key={"report-1-" + (row[1] + 7)}>{ui.text("report-1-" + (row[1] + 8), "Telangana")}</td>
        <td data-native-key={"report-1-" + (row[1] + 9)}>{ui.text("report-1-" + (row[1] + 10), "Patancheru")}</td>
        <td className={ui.className("report-1-" + (row[1] + 11), "w")} data-native-key={"report-1-" + (row[1] + 11)}>
          {ui.text("report-1-" + (row[1] + 12), "Chemicals, dyes & paints")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 13)}>{ui.text("report-1-" + (row[1] + 14), "HSD / diesel")}</td>
        <td data-native-key={"report-1-" + (row[1] + 15)}>{ui.text("report-1-" + (row[1] + 16), "Dhiraj")}</td>
        <td data-native-key={"report-1-" + (row[1] + 17)}>
          {ui.text("report-1-" + (row[1] + 18), "Website / inbound")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 19)}>{ui.text("report-1-" + (row[1] + 20), "On Hold")}</td>
        <td data-native-key={"report-1-" + (row[1] + 21)}>
          <span
            className={ui.className("report-1-" + (row[1] + 22), "rv-pill")}
            style={{ background: "#FFF2CC", color: "#8A6400" }}
            data-native-key={"report-1-" + (row[1] + 22)}
          >
            {ui.text("report-1-" + (row[1] + 23), "On Hold")}
          </span>
        </td>
        <td data-native-key={"report-1-" + (row[1] + 24)}>
          <span
            className={ui.className("report-1-" + (row[1] + 25), "rv-pill")}
            style={{ background: "#FFF2CC", color: "#8A6400" }}
            data-native-key={"report-1-" + (row[1] + 25)}
          >
            {ui.text("report-1-" + (row[1] + 26), "Medium")}
          </span>
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 27), "r num")}
          data-native-key={"report-1-" + (row[1] + 27)}
        >
          {ui.text("report-1-" + (row[1] + 28), "48")}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 29), "r num")}
          data-native-key={"report-1-" + (row[1] + 29)}
        >
          {ui.text("report-1-" + (row[1] + 30), "7,800")}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 31), "r num")}
          data-native-key={"report-1-" + (row[1] + 31)}
        >
          {ui.text("report-1-" + (row[1] + 32), "₹2.39 L")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 33)}>{ui.text("report-1-" + (row[1] + 34), "16-Jul-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 35)}>{ui.text("report-1-" + (row[1] + 36), "Jul-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 37)}>{ui.text("report-1-" + (row[1] + 38), "15-Nov-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 39)}>{ui.text("report-1-" + (row[1] + 40), "15-Dec-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 41)}></td>
        <td data-native-key={"report-1-" + (row[1] + 42)}>
          <span
            className={ui.className("report-1-" + (row[1] + 43), "rv-pill")}
            style={{ background: "#FBE4E0", color: "#A3241F" }}
            data-native-key={"report-1-" + (row[1] + 43)}
          >
            {ui.text("report-1-" + (row[1] + 44), "No")}
          </span>
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 45), "r num")}
          data-native-key={"report-1-" + (row[1] + 45)}
        >
          {ui.text("report-1-" + (row[1] + 46), "140")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 47)}>{ui.text("report-1-" + (row[1] + 48), "—")}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-1-" + row[1]) && (
      <tr
        key={row[1]}
        data-lead={row[2]}
        title={row[3]}
        data-native-key={"report-1-" + row[1]}
        onClick={(event) => ui.activate("report-1-" + row[1], event)}
      >
        <td className={ui.className("report-1-" + (row[1] + 1), "stk")} data-native-key={"report-1-" + (row[1] + 1)}>
          {ui.text("report-1-" + (row[1] + 2), row[4])}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 3), "w stk stk2")}
          style={{ left: "0px" }}
          data-native-key={"report-1-" + (row[1] + 3)}
        >
          {ui.text("report-1-" + (row[1] + 4), row[5])}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 5)}>{ui.text("report-1-" + (row[1] + 6), "Retail Business")}</td>
        <td data-native-key={"report-1-" + (row[1] + 7)}>{ui.text("report-1-" + (row[1] + 8), "Telangana")}</td>
        <td data-native-key={"report-1-" + (row[1] + 9)}>{ui.text("report-1-" + (row[1] + 10), row[6])}</td>
        <td className={ui.className("report-1-" + (row[1] + 11), "w")} data-native-key={"report-1-" + (row[1] + 11)}>
          {ui.text("report-1-" + (row[1] + 12), row[7])}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 13)}>{ui.text("report-1-" + (row[1] + 14), "LPG cylinders")}</td>
        <td data-native-key={"report-1-" + (row[1] + 15)}>{ui.text("report-1-" + (row[1] + 16), "Akshay")}</td>
        <td data-native-key={"report-1-" + (row[1] + 17)}>{ui.text("report-1-" + (row[1] + 18), "Cold outreach")}</td>
        <td data-native-key={"report-1-" + (row[1] + 19)}>{ui.text("report-1-" + (row[1] + 20), "Negotiation")}</td>
        <td data-native-key={"report-1-" + (row[1] + 21)}>
          <span
            className={ui.className("report-1-" + (row[1] + 22), "rv-pill")}
            style={{ background: "#E4ECF5", color: "#2F5D8A" }}
            data-native-key={"report-1-" + (row[1] + 22)}
          >
            {ui.text("report-1-" + (row[1] + 23), "Open")}
          </span>
        </td>
        <td data-native-key={"report-1-" + (row[1] + 24)}>
          <span
            className={ui.className("report-1-" + (row[1] + 25), "rv-pill")}
            style={{ background: row[8], color: row[9] }}
            data-native-key={"report-1-" + (row[1] + 25)}
          >
            {ui.text("report-1-" + (row[1] + 26), row[10])}
          </span>
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 27), "r num")}
          data-native-key={"report-1-" + (row[1] + 27)}
        >
          {ui.text("report-1-" + (row[1] + 28), row[11])}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 29), "r num")}
          data-native-key={"report-1-" + (row[1] + 29)}
        >
          {ui.text("report-1-" + (row[1] + 30), "0")}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 31), "r num")}
          data-native-key={"report-1-" + (row[1] + 31)}
        >
          {ui.text("report-1-" + (row[1] + 32), "₹0")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 33)}>{ui.text("report-1-" + (row[1] + 34), row[12])}</td>
        <td data-native-key={"report-1-" + (row[1] + 35)}>{ui.text("report-1-" + (row[1] + 36), row[13])}</td>
        <td data-native-key={"report-1-" + (row[1] + 37)}>{ui.text("report-1-" + (row[1] + 38), row[14])}</td>
        <td data-native-key={"report-1-" + (row[1] + 39)}>{ui.text("report-1-" + (row[1] + 40), row[15])}</td>
        <td data-native-key={"report-1-" + (row[1] + 41)}>{ui.text("report-1-" + (row[1] + 42), row[16])}</td>
        <td data-native-key={"report-1-" + (row[1] + 43)}>
          <span
            className={ui.className("report-1-" + (row[1] + 44), "rv-pill")}
            style={{ background: "#E3F1E7", color: "#1B5E3F" }}
            data-native-key={"report-1-" + (row[1] + 44)}
          >
            {ui.text("report-1-" + (row[1] + 45), "Yes")}
          </span>
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 46), "r num")}
          data-native-key={"report-1-" + (row[1] + 46)}
        >
          {ui.text("report-1-" + (row[1] + 47), row[17])}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 48)}>{ui.text("report-1-" + (row[1] + 49), "—")}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-1-" + row[1]) && (
      <tr
        key={row[1]}
        data-lead={row[2]}
        title={row[3]}
        data-native-key={"report-1-" + row[1]}
        onClick={(event) => ui.activate("report-1-" + row[1], event)}
      >
        <td className={ui.className("report-1-" + (row[1] + 1), "stk")} data-native-key={"report-1-" + (row[1] + 1)}>
          {ui.text("report-1-" + (row[1] + 2), row[4])}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 3), "w stk stk2")}
          style={{ left: "0px" }}
          data-native-key={"report-1-" + (row[1] + 3)}
        >
          {ui.text("report-1-" + (row[1] + 4), row[5])}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 5)}>{ui.text("report-1-" + (row[1] + 6), "Retail Business")}</td>
        <td data-native-key={"report-1-" + (row[1] + 7)}>{ui.text("report-1-" + (row[1] + 8), "Telangana")}</td>
        <td data-native-key={"report-1-" + (row[1] + 9)}>{ui.text("report-1-" + (row[1] + 10), row[6])}</td>
        <td className={ui.className("report-1-" + (row[1] + 11), "w")} data-native-key={"report-1-" + (row[1] + 11)}>
          {ui.text("report-1-" + (row[1] + 12), row[7])}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 13)}>{ui.text("report-1-" + (row[1] + 14), "Already on LPG")}</td>
        <td data-native-key={"report-1-" + (row[1] + 15)}>{ui.text("report-1-" + (row[1] + 16), row[8])}</td>
        <td data-native-key={"report-1-" + (row[1] + 17)}>{ui.text("report-1-" + (row[1] + 18), row[9])}</td>
        <td data-native-key={"report-1-" + (row[1] + 19)}>{ui.text("report-1-" + (row[1] + 20), "Won")}</td>
        <td data-native-key={"report-1-" + (row[1] + 21)}>
          <span
            className={ui.className("report-1-" + (row[1] + 22), "rv-pill")}
            style={{ background: "#E3F1E7", color: "#1B5E3F" }}
            data-native-key={"report-1-" + (row[1] + 22)}
          >
            {ui.text("report-1-" + (row[1] + 23), "Won")}
          </span>
        </td>
        <td data-native-key={"report-1-" + (row[1] + 24)}>
          <span
            className={ui.className("report-1-" + (row[1] + 25), "rv-pill")}
            style={{ background: "#FBE4E0", color: "#A3241F" }}
            data-native-key={"report-1-" + (row[1] + 25)}
          >
            {ui.text("report-1-" + (row[1] + 26), "Low")}
          </span>
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 27), "r num")}
          data-native-key={"report-1-" + (row[1] + 27)}
        >
          {ui.text("report-1-" + (row[1] + 28), "0")}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 29), "r num")}
          data-native-key={"report-1-" + (row[1] + 29)}
        >
          {ui.text("report-1-" + (row[1] + 30), "0")}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 31), "r num")}
          data-native-key={"report-1-" + (row[1] + 31)}
        >
          {ui.text("report-1-" + (row[1] + 32), "₹0")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 33)}>{ui.text("report-1-" + (row[1] + 34), row[10])}</td>
        <td data-native-key={"report-1-" + (row[1] + 35)}>{ui.text("report-1-" + (row[1] + 36), row[11])}</td>
        <td data-native-key={"report-1-" + (row[1] + 37)}>{ui.text("report-1-" + (row[1] + 38), row[12])}</td>
        <td data-native-key={"report-1-" + (row[1] + 39)}></td>
        <td data-native-key={"report-1-" + (row[1] + 40)}>{ui.text("report-1-" + (row[1] + 41), row[13])}</td>
        <td data-native-key={"report-1-" + (row[1] + 42)}>
          <span
            className={ui.className("report-1-" + (row[1] + 43), "rv-pill")}
            style={{ background: "#E3F1E7", color: "#1B5E3F" }}
            data-native-key={"report-1-" + (row[1] + 43)}
          >
            {ui.text("report-1-" + (row[1] + 44), "Yes")}
          </span>
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 45), "r num")}
          data-native-key={"report-1-" + (row[1] + 45)}
        >
          {ui.text("report-1-" + (row[1] + 46), row[14])}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 47)}>{ui.text("report-1-" + (row[1] + 48), row[15])}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-1-" + row[1]) && (
      <tr
        key={row[1]}
        data-lead={"L-0546"}
        title={"Open L-0546"}
        data-native-key={"report-1-" + row[1]}
        onClick={(event) => ui.activate("report-1-" + row[1], event)}
      >
        <td className={ui.className("report-1-" + (row[1] + 1), "stk")} data-native-key={"report-1-" + (row[1] + 1)}>
          {ui.text("report-1-" + (row[1] + 2), "L-0546")}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 3), "w stk stk2")}
          style={{ left: "0px" }}
          data-native-key={"report-1-" + (row[1] + 3)}
        >
          {ui.text("report-1-" + (row[1] + 4), "Mahaveer Textile Processors")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 5)}>{ui.text("report-1-" + (row[1] + 6), "SAAS / TEaaS")}</td>
        <td data-native-key={"report-1-" + (row[1] + 7)}>{ui.text("report-1-" + (row[1] + 8), "Maharashtra")}</td>
        <td data-native-key={"report-1-" + (row[1] + 9)}>{ui.text("report-1-" + (row[1] + 10), "Ichalkaranji")}</td>
        <td className={ui.className("report-1-" + (row[1] + 11), "w")} data-native-key={"report-1-" + (row[1] + 11)}>
          {ui.text("report-1-" + (row[1] + 12), "Textiles, dyeing & processing")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 13)}>{ui.text("report-1-" + (row[1] + 14), "Coal")}</td>
        <td data-native-key={"report-1-" + (row[1] + 15)}>{ui.text("report-1-" + (row[1] + 16), "Amit Patil")}</td>
        <td data-native-key={"report-1-" + (row[1] + 17)}>
          {ui.text("report-1-" + (row[1] + 18), "Website / inbound")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 19)}>{ui.text("report-1-" + (row[1] + 20), "Qualified")}</td>
        <td data-native-key={"report-1-" + (row[1] + 21)}>
          <span
            className={ui.className("report-1-" + (row[1] + 22), "rv-pill")}
            style={{ background: "#E4ECF5", color: "#2F5D8A" }}
            data-native-key={"report-1-" + (row[1] + 22)}
          >
            {ui.text("report-1-" + (row[1] + 23), "Open")}
          </span>
        </td>
        <td data-native-key={"report-1-" + (row[1] + 24)}>
          <span
            className={ui.className("report-1-" + (row[1] + 25), "rv-pill")}
            style={{ background: "#FFF2CC", color: "#8A6400" }}
            data-native-key={"report-1-" + (row[1] + 25)}
          >
            {ui.text("report-1-" + (row[1] + 26), "Medium")}
          </span>
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 27), "r num")}
          data-native-key={"report-1-" + (row[1] + 27)}
        >
          {ui.text("report-1-" + (row[1] + 28), "55")}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 29), "r num")}
          data-native-key={"report-1-" + (row[1] + 29)}
        >
          {ui.text("report-1-" + (row[1] + 30), "0")}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 31), "r num neg")}
          data-native-key={"report-1-" + (row[1] + 31)}
        >
          {ui.text("report-1-" + (row[1] + 32), "₹-3.73 L")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 33)}>{ui.text("report-1-" + (row[1] + 34), "09-Nov-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 35)}>{ui.text("report-1-" + (row[1] + 36), "Nov-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 37)}>{ui.text("report-1-" + (row[1] + 38), "01-Dec-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 39)}>{ui.text("report-1-" + (row[1] + 40), "08-Dec-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 41)}></td>
        <td data-native-key={"report-1-" + (row[1] + 42)}>
          <span
            className={ui.className("report-1-" + (row[1] + 43), "rv-pill")}
            style={{ background: "#FBE4E0", color: "#A3241F" }}
            data-native-key={"report-1-" + (row[1] + 43)}
          >
            {ui.text("report-1-" + (row[1] + 44), "No")}
          </span>
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 45), "r num")}
          data-native-key={"report-1-" + (row[1] + 45)}
        >
          {ui.text("report-1-" + (row[1] + 46), "24")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 47)}>{ui.text("report-1-" + (row[1] + 48), "—")}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-1-" + row[1]) && (
      <tr
        key={row[1]}
        data-lead={"L-0547"}
        title={"Open L-0547"}
        data-native-key={"report-1-" + row[1]}
        onClick={(event) => ui.activate("report-1-" + row[1], event)}
      >
        <td className={ui.className("report-1-" + (row[1] + 1), "stk")} data-native-key={"report-1-" + (row[1] + 1)}>
          {ui.text("report-1-" + (row[1] + 2), "L-0547")}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 3), "w stk stk2")}
          style={{ left: "0px" }}
          data-native-key={"report-1-" + (row[1] + 3)}
        >
          {ui.text("report-1-" + (row[1] + 4), "Medchal Pharma Labs Pvt Ltd")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 5)}>{ui.text("report-1-" + (row[1] + 6), "SAAS / TEaaS")}</td>
        <td data-native-key={"report-1-" + (row[1] + 7)}>{ui.text("report-1-" + (row[1] + 8), "Telangana")}</td>
        <td data-native-key={"report-1-" + (row[1] + 9)}>{ui.text("report-1-" + (row[1] + 10), "Medchal")}</td>
        <td className={ui.className("report-1-" + (row[1] + 11), "w")} data-native-key={"report-1-" + (row[1] + 11)}>
          {ui.text("report-1-" + (row[1] + 12), "Pharma & bulk drugs")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 13)}>{ui.text("report-1-" + (row[1] + 14), "HSD / diesel")}</td>
        <td data-native-key={"report-1-" + (row[1] + 15)}>{ui.text("report-1-" + (row[1] + 16), "Akshay")}</td>
        <td data-native-key={"report-1-" + (row[1] + 17)}>{ui.text("report-1-" + (row[1] + 18), "Other")}</td>
        <td data-native-key={"report-1-" + (row[1] + 19)}>{ui.text("report-1-" + (row[1] + 20), "Proposal Sent")}</td>
        <td data-native-key={"report-1-" + (row[1] + 21)}>
          <span
            className={ui.className("report-1-" + (row[1] + 22), "rv-pill")}
            style={{ background: "#E4ECF5", color: "#2F5D8A" }}
            data-native-key={"report-1-" + (row[1] + 22)}
          >
            {ui.text("report-1-" + (row[1] + 23), "Open")}
          </span>
        </td>
        <td data-native-key={"report-1-" + (row[1] + 24)}>
          <span
            className={ui.className("report-1-" + (row[1] + 25), "rv-pill")}
            style={{ background: "#E3F1E7", color: "#1B5E3F" }}
            data-native-key={"report-1-" + (row[1] + 25)}
          >
            {ui.text("report-1-" + (row[1] + 26), "High")}
          </span>
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 27), "r num")}
          data-native-key={"report-1-" + (row[1] + 27)}
        >
          {ui.text("report-1-" + (row[1] + 28), "85")}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 29), "r num")}
          data-native-key={"report-1-" + (row[1] + 29)}
        >
          {ui.text("report-1-" + (row[1] + 30), "0")}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 31), "r num")}
          data-native-key={"report-1-" + (row[1] + 31)}
        >
          {ui.text("report-1-" + (row[1] + 32), "₹93.95 L")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 33)}>{ui.text("report-1-" + (row[1] + 34), "10-Nov-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 35)}>{ui.text("report-1-" + (row[1] + 36), "Nov-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 37)}>{ui.text("report-1-" + (row[1] + 38), "27-Nov-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 39)}>{ui.text("report-1-" + (row[1] + 40), "04-Dec-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 41)}>{ui.text("report-1-" + (row[1] + 42), "21-Nov-2026")}</td>
        <td data-native-key={"report-1-" + (row[1] + 43)}>
          <span
            className={ui.className("report-1-" + (row[1] + 44), "rv-pill")}
            style={{ background: "#E3F1E7", color: "#1B5E3F" }}
            data-native-key={"report-1-" + (row[1] + 44)}
          >
            {ui.text("report-1-" + (row[1] + 45), "Yes")}
          </span>
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 46), "r num")}
          data-native-key={"report-1-" + (row[1] + 46)}
        >
          {ui.text("report-1-" + (row[1] + 47), "23")}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 48)}>{ui.text("report-1-" + (row[1] + 49), "—")}</td>
      </tr>
    ),
]

export const renderHeaderCell55 = [
  (ui, row) => (
    <th
      key={row[1]}
      className={ui.className("report-1-" + row[1], row[2])}
      data-native-key={"report-1-" + row[1]}
      onClick={(event) => ui.activate("report-1-" + row[1], event)}
    >
      {ui.text("report-1-" + (row[1] + 1), row[3])}
    </th>
  ),
  (ui, row) => (
    <th
      key={row[1]}
      className={ui.className("report-1-" + row[1], "stk stk2")}
      style={{ left: "0px" }}
      data-native-key={"report-1-" + row[1]}
      onClick={(event) => ui.activate("report-1-" + row[1], event)}
    >
      {ui.text("report-1-" + (row[1] + 1), "Basis record")}
    </th>
  ),
  (ui, row) => (
    <th
      key={row[1]}
      data-native-key={"report-1-" + row[1]}
      onClick={(event) => ui.activate("report-1-" + row[1], event)}
    >
      {ui.text("report-1-" + (row[1] + 1), "In force from")}
    </th>
  ),
]

export const renderTableRow56 = [
  (ui, row) =>
    ui.visible("report-1-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-1-" + row[1]}
        onClick={(event) => ui.activate("report-1-" + row[1], event)}
      >
        <td className={ui.className("report-1-" + (row[1] + 1), "stk")} data-native-key={"report-1-" + (row[1] + 1)}>
          {ui.text("report-1-" + (row[1] + 2), row[2])}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 3), "stk stk2")}
          style={{ left: "0px" }}
          data-native-key={"report-1-" + (row[1] + 3)}
        >
          {ui.text("report-1-" + (row[1] + 4), row[3])}
        </td>
        <td data-native-key={"report-1-" + (row[1] + 5)}>{ui.text("report-1-" + (row[1] + 6), row[4])}</td>
        <td className={ui.className("report-1-" + (row[1] + 7), "r num")} data-native-key={"report-1-" + (row[1] + 7)}>
          {ui.text("report-1-" + (row[1] + 8), row[5])}
        </td>
        <td className={ui.className("report-1-" + (row[1] + 9), "r num")} data-native-key={"report-1-" + (row[1] + 9)}>
          {ui.text("report-1-" + (row[1] + 10), row[6])}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 11), "r num")}
          data-native-key={"report-1-" + (row[1] + 11)}
        >
          {ui.text("report-1-" + (row[1] + 12), row[7])}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 13), "r num")}
          data-native-key={"report-1-" + (row[1] + 13)}
        >
          {ui.text("report-1-" + (row[1] + 14), row[8])}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 15), "r num")}
          data-native-key={"report-1-" + (row[1] + 15)}
        >
          {ui.text("report-1-" + (row[1] + 16), row[9])}
        </td>
        <td
          className={ui.className("report-1-" + (row[1] + 17), "r num")}
          data-native-key={"report-1-" + (row[1] + 17)}
        >
          {ui.text("report-1-" + (row[1] + 18), row[10])}
        </td>
      </tr>
    ),
]
