// Row renderers for this screen. Each entry in data.json is [variant, keyBase, ...values]:
// `variant` picks the layout below, `keyBase` is the ui key of the row's first element and
// the remaining values fill the cells. Keys are kept identical to the original design.
// These are plain render functions (not components) on purpose: ui.rows() reads the rows' children.

export const renderRectItem1 = [
  (ui, row) => (
    <rect key={row[1]} x={row[2]} y={row[3]} width={"7"} height={"7"} data-native-key={"report-10-" + row[1]}></rect>
  ),
]

export const renderPathItem2 = [
  (ui, row) => <path key={row[1]} d={"M3 3v18h18"} data-native-key={"report-10-" + row[1]}></path>,
  (ui, row) => (
    <rect key={row[1]} x={row[2]} y={row[3]} width={"3"} height={row[4]} data-native-key={"report-10-" + row[1]}></rect>
  ),
]

export const renderDivItem3 = [
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("report-10-" + row[1], "v7libi")}
      data-q={row[2]}
      data-native-key={"report-10-" + row[1]}
      onClick={(event) => ui.activate("report-10-" + row[1], event)}
    >
      <div className={ui.className("report-10-" + (row[1] + 1), "n")} data-native-key={"report-10-" + (row[1] + 1)}>
        {ui.text("report-10-" + (row[1] + 2), row[3])}
      </div>
      <div className={ui.className("report-10-" + (row[1] + 3), "b")} data-native-key={"report-10-" + (row[1] + 3)}>
        <b data-native-key={"report-10-" + (row[1] + 4)}>{ui.text("report-10-" + (row[1] + 5), row[4])}</b>
        <small data-native-key={"report-10-" + (row[1] + 6)}>{ui.text("report-10-" + (row[1] + 7), row[5])}</small>
        <span
          className={ui.className("report-10-" + (row[1] + 8), "rv-open")}
          data-native-key={"report-10-" + (row[1] + 8)}
        >
          {ui.text("report-10-" + (row[1] + 9), "Open report ›")}
        </span>
      </div>
    </div>
  ),
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("report-10-" + row[1], "v7libi")}
      data-q={row[2]}
      data-native-key={"report-10-" + row[1]}
      onClick={(event) => ui.activate("report-10-" + row[1], event)}
    >
      <div className={ui.className("report-10-" + (row[1] + 1), "n")} data-native-key={"report-10-" + (row[1] + 1)}>
        {ui.text("report-10-" + (row[1] + 2), row[3])}
      </div>
      <div className={ui.className("report-10-" + (row[1] + 3), "b")} data-native-key={"report-10-" + (row[1] + 3)}>
        <b data-native-key={"report-10-" + (row[1] + 4)}>{ui.text("report-10-" + (row[1] + 5), row[4])}</b>
        <small data-native-key={"report-10-" + (row[1] + 6)}>{ui.text("report-10-" + (row[1] + 7), row[5])}</small>
        <span
          className={ui.className("report-10-" + (row[1] + 8), "rv-open")}
          data-native-key={"report-10-" + (row[1] + 8)}
        >
          {ui.text("report-10-" + (row[1] + 9), "Open report ›")}
        </span>
      </div>
    </div>
  ),
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("report-10-" + row[1], "v7libi")}
      data-adm={"1"}
      hidden={true}
      data-q={
        "retail margin (admin only) admin only — do not share with managers or members. margin per cylinder line after the discount we offer, and the margin that sets each retail score."
      }
      data-native-key={"report-10-" + row[1]}
      onClick={(event) => ui.activate("report-10-" + row[1], event)}
    >
      <div className={ui.className("report-10-" + (row[1] + 1), "n")} data-native-key={"report-10-" + (row[1] + 1)}>
        {ui.text("report-10-" + (row[1] + 2), "17")}
      </div>
      <div className={ui.className("report-10-" + (row[1] + 3), "b")} data-native-key={"report-10-" + (row[1] + 3)}>
        <b data-native-key={"report-10-" + (row[1] + 4)}>
          {ui.text("report-10-" + (row[1] + 5), "Retail margin (Admin only)")}
        </b>
        <small data-native-key={"report-10-" + (row[1] + 6)}>
          {ui.text(
            "report-10-" + (row[1] + 7),
            "ADMIN ONLY — do not share with Managers or Members. Margin per cylinder line after the discount we offer, and the margin that sets each retail score.",
          )}
        </small>
        <span
          className={ui.className("report-10-" + (row[1] + 8), "rv-open")}
          data-native-key={"report-10-" + (row[1] + 8)}
        >
          {ui.text("report-10-" + (row[1] + 9), "Open report ›")}
        </span>
      </div>
    </div>
  ),
]

export const renderOption4 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"report-10-" + row[1]}>
      {ui.text("report-10-" + (row[1] + 1), row[2])}
    </option>
  ),
  (ui, row) => (
    <option key={row[1]} data-native-key={"report-10-" + row[1]}>
      {ui.text("report-10-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderOption5 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"report-10-" + row[1]}>
      {ui.text("report-10-" + (row[1] + 1), row[2])}
    </option>
  ),
  (ui, row) => (
    <option key={row[1]} data-native-key={"report-10-" + row[1]}>
      {ui.text("report-10-" + (row[1] + 1), "Andhra Pradesh")}
    </option>
  ),
]

export const renderOption6 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"report-10-" + row[1]}>
      {ui.text("report-10-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderDivItem7 = [
  (ui, row) => (
    <div key={row[1]} className={ui.className("report-10-" + row[1], "rk")} data-native-key={"report-10-" + row[1]}>
      <div className={ui.className("report-10-" + (row[1] + 1), "l")} data-native-key={"report-10-" + (row[1] + 1)}>
        {ui.text("report-10-" + (row[1] + 2), row[2])}
      </div>
      <div className={ui.className("report-10-" + (row[1] + 3), "v")} data-native-key={"report-10-" + (row[1] + 3)}>
        {ui.text("report-10-" + (row[1] + 4), row[3])}
      </div>
      <div className={ui.className("report-10-" + (row[1] + 5), "s")} data-native-key={"report-10-" + (row[1] + 5)}>
        <span className={ui.className("report-10-" + (row[1] + 6), "dl")} data-native-key={"report-10-" + (row[1] + 6)}>
          {ui.text("report-10-" + (row[1] + 7), row[4])}
        </span>
      </div>
      <svg
        viewBox={"0 0 84 28"}
        width={"84"}
        height={"28"}
        className={ui.className("report-10-" + (row[1] + 8), "kpi-sp")}
        data-native-key={"report-10-" + (row[1] + 8)}
      >
        <polyline
          points={row[5]}
          fill={"none"}
          stroke={"#9A958A"}
          strokeWidth={"2"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key={"report-10-" + (row[1] + 9)}
        ></polyline>
        <circle
          cx={"82"}
          cy={row[6]}
          r={"3.5"}
          fill={"#1B5E3F"}
          stroke={"#fff"}
          strokeWidth={"2"}
          data-native-key={"report-10-" + (row[1] + 10)}
        ></circle>
      </svg>
    </div>
  ),
  (ui, row) => (
    <div key={row[1]} className={ui.className("report-10-" + row[1], "rk")} data-native-key={"report-10-" + row[1]}>
      <div className={ui.className("report-10-" + (row[1] + 1), "l")} data-native-key={"report-10-" + (row[1] + 1)}>
        {ui.text("report-10-" + (row[1] + 2), row[2])}
      </div>
      <div className={ui.className("report-10-" + (row[1] + 3), "v")} data-native-key={"report-10-" + (row[1] + 3)}>
        {ui.text("report-10-" + (row[1] + 4), row[3])}
      </div>
      <div className={ui.className("report-10-" + (row[1] + 5), "s")} data-native-key={"report-10-" + (row[1] + 5)}>
        <span className={ui.className("report-10-" + (row[1] + 6), "dl")} data-native-key={"report-10-" + (row[1] + 6)}>
          {ui.text("report-10-" + (row[1] + 7), row[4])}
        </span>
      </div>
      <svg
        viewBox={"0 0 84 28"}
        width={"84"}
        height={"28"}
        className={ui.className("report-10-" + (row[1] + 8), "kpi-sp")}
        data-native-key={"report-10-" + (row[1] + 8)}
      >
        <polyline
          points={row[5]}
          fill={"none"}
          stroke={"#9A958A"}
          strokeWidth={"2"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key={"report-10-" + (row[1] + 9)}
        ></polyline>
        <circle
          cx={"82"}
          cy={row[6]}
          r={"3.5"}
          fill={"#1B5E3F"}
          stroke={"#fff"}
          strokeWidth={"2"}
          data-native-key={"report-10-" + (row[1] + 10)}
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
      data-native-key={"report-10-" + row[1]}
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
      data-native-key={"report-10-" + row[1]}
    >
      {ui.text("report-10-" + (row[1] + 1), row[5])}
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
      data-native-key={"report-10-" + row[1]}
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
      data-native-key={"report-10-" + row[1]}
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
      data-native-key={"report-10-" + row[1]}
    >
      {ui.text("report-10-" + (row[1] + 1), row[3])}
    </text>
  ),
  (ui, row) => (
    <line
      key={row[1]}
      className={ui.className("report-10-" + row[1], "xh")}
      x1={"0"}
      x2={"0"}
      y1={"14"}
      y2={"208"}
      stroke={"#8A847C"}
      strokeWidth={"1"}
      style={{ display: "none" }}
      data-native-key={"report-10-" + row[1]}
    ></line>
  ),
  (ui, row) => (
    <g key={row[1]} className={ui.className("report-10-" + row[1], "xd")} data-native-key={"report-10-" + row[1]}></g>
  ),
  (ui, row) => (
    <rect
      key={row[1]}
      className={ui.className("report-10-" + row[1], "xhit")}
      x={"38"}
      y={"14"}
      width={"464"}
      height={"194"}
      fill={"transparent"}
      data-native-key={"report-10-" + row[1]}
    ></rect>
  ),
]

export const renderTableRow9 = [
  (ui, row) =>
    ui.visible("report-10-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-10-" + row[1]}
        onClick={(event) => ui.activate("report-10-" + row[1], event)}
      >
        <td data-native-key={"report-10-" + (row[1] + 1)}>{ui.text("report-10-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-10-" + (row[1] + 3)}>{ui.text("report-10-" + (row[1] + 4), row[3])}</td>
        <td data-native-key={"report-10-" + (row[1] + 5)}>{ui.text("report-10-" + (row[1] + 6), row[4])}</td>
      </tr>
    ),
]

export const renderGItem10 = [
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-10-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={"53"}
      data-tn={"all leads created in the range"}
      data-tt={"New"}
      data-tc={"#86b59c"}
      data-native-key={"report-10-" + row[1]}
      onClick={(event) => ui.activate("report-10-" + row[1], event)}
    >
      <rect
        x={"0"}
        y={"3"}
        width={"560"}
        height={"30"}
        fill={"transparent"}
        data-native-key={"report-10-" + (row[1] + 1)}
      ></rect>
      <text
        x={"0"}
        y={"20"}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        data-native-key={"report-10-" + (row[1] + 2)}
      >
        {ui.text("report-10-" + (row[1] + 3), "New")}
      </text>
      <path
        d={"M158 6h129.56a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-129.56z"}
        fill={"#86b59c"}
        data-native-key={"report-10-" + (row[1] + 4)}
      ></path>
      <text
        x={"299.56"}
        y={"20"}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        fontWeight={"600"}
        data-native-key={"report-10-" + (row[1] + 5)}
      >
        {ui.text("report-10-" + (row[1] + 6), "53")}
      </text>
    </g>
  ),
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-10-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={row[2]}
      data-tn={row[3]}
      data-tt={row[4]}
      data-tc={row[5]}
      data-native-key={"report-10-" + row[1]}
      onClick={(event) => ui.activate("report-10-" + row[1], event)}
    >
      <rect
        x={"0"}
        y={row[6]}
        width={"560"}
        height={"30"}
        fill={"transparent"}
        data-native-key={"report-10-" + (row[1] + 1)}
      ></rect>
      <text
        x={"0"}
        y={row[7]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        data-native-key={"report-10-" + (row[1] + 2)}
      >
        {ui.text("report-10-" + (row[1] + 3), row[8])}
      </text>
      <path d={row[9]} fill={row[10]} data-native-key={"report-10-" + (row[1] + 4)}></path>
      <text
        x={row[11]}
        y={row[12]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        fontWeight={"600"}
        data-native-key={"report-10-" + (row[1] + 5)}
      >
        {ui.text("report-10-" + (row[1] + 6), row[13])}
      </text>
      <text
        x={row[14]}
        y={row[15]}
        fontSize={"10.5"}
        fill={"#8A847C"}
        textAnchor={"start"}
        data-native-key={"report-10-" + (row[1] + 7)}
      >
        {ui.text("report-10-" + (row[1] + 8), row[16])}
      </text>
    </g>
  ),
]

export const renderTableRow11 = [
  (ui, row) =>
    ui.visible("report-10-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-10-" + row[1]}
        onClick={(event) => ui.activate("report-10-" + row[1], event)}
      >
        <td data-native-key={"report-10-" + (row[1] + 1)}>{ui.text("report-10-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-10-" + (row[1] + 3)}>{ui.text("report-10-" + (row[1] + 4), row[3])}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-10-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-10-" + row[1]}
        onClick={(event) => ui.activate("report-10-" + row[1], event)}
      >
        <td data-native-key={"report-10-" + (row[1] + 1)}>{ui.text("report-10-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-10-" + (row[1] + 3)}>{ui.text("report-10-" + (row[1] + 4), row[3])}</td>
      </tr>
    ),
]

export const renderGItem12 = [
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-10-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={row[2]}
      data-tn={"leads created in the range"}
      data-tt={row[3]}
      data-tc={"#1B5E3F"}
      data-native-key={"report-10-" + row[1]}
      onClick={(event) => ui.activate("report-10-" + row[1], event)}
    >
      <rect
        x={"0"}
        y={row[4]}
        width={"560"}
        height={"30"}
        fill={"transparent"}
        data-native-key={"report-10-" + (row[1] + 1)}
      ></rect>
      <text
        x={"0"}
        y={row[5]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        data-native-key={"report-10-" + (row[1] + 2)}
      >
        {ui.text("report-10-" + (row[1] + 3), row[6])}
      </text>
      <path d={row[7]} fill={"#1B5E3F"} data-native-key={"report-10-" + (row[1] + 4)}></path>
      <text
        x={row[8]}
        y={row[9]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        fontWeight={"600"}
        data-native-key={"report-10-" + (row[1] + 5)}
      >
        {ui.text("report-10-" + (row[1] + 6), row[10])}
      </text>
    </g>
  ),
]

export const renderTableRow13 = [
  (ui, row) =>
    ui.visible("report-10-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-10-" + row[1]}
        onClick={(event) => ui.activate("report-10-" + row[1], event)}
      >
        <td data-native-key={"report-10-" + (row[1] + 1)}>{ui.text("report-10-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-10-" + (row[1] + 3)}>{ui.text("report-10-" + (row[1] + 4), row[3])}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-10-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-10-" + row[1]}
        onClick={(event) => ui.activate("report-10-" + row[1], event)}
      >
        <td data-native-key={"report-10-" + (row[1] + 1)}>{ui.text("report-10-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-10-" + (row[1] + 3)}>{ui.text("report-10-" + (row[1] + 4), row[3])}</td>
      </tr>
    ),
]

export const renderGItem14 = [
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-10-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={row[2]}
      data-tn={"leads created in the range"}
      data-tt={row[3]}
      data-tc={"#1B5E3F"}
      data-native-key={"report-10-" + row[1]}
      onClick={(event) => ui.activate("report-10-" + row[1], event)}
    >
      <rect
        x={"0"}
        y={row[4]}
        width={"560"}
        height={"30"}
        fill={"transparent"}
        data-native-key={"report-10-" + (row[1] + 1)}
      ></rect>
      <text
        x={"0"}
        y={row[5]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        data-native-key={"report-10-" + (row[1] + 2)}
      >
        {ui.text("report-10-" + (row[1] + 3), row[6])}
      </text>
      <path d={row[7]} fill={"#1B5E3F"} data-native-key={"report-10-" + (row[1] + 4)}></path>
      <text
        x={row[8]}
        y={row[9]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        fontWeight={"600"}
        data-native-key={"report-10-" + (row[1] + 5)}
      >
        {ui.text("report-10-" + (row[1] + 6), row[10])}
      </text>
    </g>
  ),
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-10-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={row[2]}
      data-tn={"leads created in the range"}
      data-tt={row[3]}
      data-tc={"#1B5E3F"}
      data-native-key={"report-10-" + row[1]}
      onClick={(event) => ui.activate("report-10-" + row[1], event)}
    >
      <rect
        x={"0"}
        y={row[4]}
        width={"560"}
        height={"30"}
        fill={"transparent"}
        data-native-key={"report-10-" + (row[1] + 1)}
      ></rect>
      <text
        x={"0"}
        y={row[5]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        data-native-key={"report-10-" + (row[1] + 2)}
      >
        {ui.text("report-10-" + (row[1] + 3), row[6])}
      </text>
      <path d={row[7]} fill={"#1B5E3F"} data-native-key={"report-10-" + (row[1] + 4)}></path>
      <text
        x={row[8]}
        y={row[9]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        fontWeight={"600"}
        data-native-key={"report-10-" + (row[1] + 5)}
      >
        {ui.text("report-10-" + (row[1] + 6), row[10])}
      </text>
    </g>
  ),
]

export const renderTableRow15 = [
  (ui, row) =>
    ui.visible("report-10-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-10-" + row[1]}
        onClick={(event) => ui.activate("report-10-" + row[1], event)}
      >
        <td data-native-key={"report-10-" + (row[1] + 1)}>{ui.text("report-10-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-10-" + (row[1] + 3)}>{ui.text("report-10-" + (row[1] + 4), row[3])}</td>
      </tr>
    ),
]

export const renderSpanItem16 = [
  (ui, row) => (
    <span key={row[1]} data-native-key={"report-10-" + row[1]}>
      <i style={{ background: row[2] }} data-native-key={"report-10-" + (row[1] + 1)}></i>
      {ui.text("report-10-" + (row[1] + 2), row[3])}
    </span>
  ),
]

export const renderGItem17 = [
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-10-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={row[2]}
      data-tn={"of leads created"}
      data-tt={row[3]}
      data-tc={row[4]}
      data-native-key={"report-10-" + row[1]}
      onClick={(event) => ui.activate("report-10-" + row[1], event)}
    >
      <rect
        x={row[5]}
        y={"10"}
        width={row[6]}
        height={"30"}
        rx={"3"}
        fill={row[7]}
        data-native-key={"report-10-" + (row[1] + 1)}
      ></rect>
      <text
        x={row[8]}
        y={"30"}
        fontSize={"11"}
        fill={row[9]}
        textAnchor={"middle"}
        fontWeight={"700"}
        data-native-key={"report-10-" + (row[1] + 2)}
      >
        {ui.text("report-10-" + (row[1] + 3), row[10])}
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
      data-native-key={"report-10-" + row[1]}
    >
      {ui.text("report-10-" + (row[1] + 1), row[4])}
    </text>
  ),
]

export const renderTableRow18 = [
  (ui, row) =>
    ui.visible("report-10-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-10-" + row[1]}
        onClick={(event) => ui.activate("report-10-" + row[1], event)}
      >
        <td data-native-key={"report-10-" + (row[1] + 1)}>{ui.text("report-10-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-10-" + (row[1] + 3)}>{ui.text("report-10-" + (row[1] + 4), row[3])}</td>
        <td data-native-key={"report-10-" + (row[1] + 5)}>{ui.text("report-10-" + (row[1] + 6), row[4])}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-10-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-10-" + row[1]}
        onClick={(event) => ui.activate("report-10-" + row[1], event)}
      >
        <td data-native-key={"report-10-" + (row[1] + 1)}>{ui.text("report-10-" + (row[1] + 2), "Other")}</td>
        <td data-native-key={"report-10-" + (row[1] + 3)}>{ui.text("report-10-" + (row[1] + 4), "3")}</td>
        <td data-native-key={"report-10-" + (row[1] + 5)}>{ui.text("report-10-" + (row[1] + 6), "6 %")}</td>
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
      data-native-key={"report-10-" + row[1]}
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
      data-native-key={"report-10-" + row[1]}
    >
      {ui.text("report-10-" + (row[1] + 1), row[5])}
    </text>
  ),
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-10-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={row[2]}
      data-tn={"customer saving / year, leads created in the range"}
      data-tt={row[3]}
      data-tc={row[4]}
      data-native-key={"report-10-" + row[1]}
      onClick={(event) => ui.activate("report-10-" + row[1], event)}
    >
      <rect
        x={row[5]}
        y={"22"}
        width={"85"}
        height={"202"}
        fill={"transparent"}
        data-native-key={"report-10-" + (row[1] + 1)}
      ></rect>
      <path d={row[6]} fill={row[7]} data-native-key={"report-10-" + (row[1] + 2)}></path>
    </g>
  ),
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-10-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={row[2]}
      data-tn={"customer saving / year, leads created in the range"}
      data-tt={row[3]}
      data-tc={row[4]}
      data-native-key={"report-10-" + row[1]}
      onClick={(event) => ui.activate("report-10-" + row[1], event)}
    >
      <rect
        x={row[5]}
        y={"22"}
        width={"85"}
        height={"202"}
        fill={"transparent"}
        data-native-key={"report-10-" + (row[1] + 1)}
      ></rect>
      <path d={row[6]} fill={row[7]} data-native-key={"report-10-" + (row[1] + 2)}></path>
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
      data-native-key={"report-10-" + row[1]}
    >
      {ui.text("report-10-" + (row[1] + 1), row[4])}
    </text>
  ),
]

export const renderTableRow20 = [
  (ui, row) =>
    ui.visible("report-10-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-10-" + row[1]}
        onClick={(event) => ui.activate("report-10-" + row[1], event)}
      >
        <td data-native-key={"report-10-" + (row[1] + 1)}>{ui.text("report-10-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-10-" + (row[1] + 3)}>{ui.text("report-10-" + (row[1] + 4), row[3])}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-10-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-10-" + row[1]}
        onClick={(event) => ui.activate("report-10-" + row[1], event)}
      >
        <td data-native-key={"report-10-" + (row[1] + 1)}>{ui.text("report-10-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-10-" + (row[1] + 3)}>{ui.text("report-10-" + (row[1] + 4), row[3])}</td>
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
      data-native-key={"report-10-" + row[1]}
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
      data-native-key={"report-10-" + row[1]}
    >
      {ui.text("report-10-" + (row[1] + 1), row[5])}
    </text>
  ),
  (ui, row) => (
    <polygon
      key={row[1]}
      points={"38,208 38,208 130.8,176.96 223.6,95.48 316.4,94.3548 409.2,93.152 502,93.152 502,208"}
      fill={"#1B5E3F"}
      opacity={".1"}
      data-native-key={"report-10-" + row[1]}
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
      data-native-key={"report-10-" + row[1]}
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
      data-native-key={"report-10-" + row[1]}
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
      data-native-key={"report-10-" + row[1]}
    >
      {ui.text("report-10-" + (row[1] + 1), "296")}
    </text>
  ),
  (ui, row) => (
    <line
      key={row[1]}
      className={ui.className("report-10-" + row[1], "xh")}
      x1={"0"}
      x2={"0"}
      y1={"14"}
      y2={"208"}
      stroke={"#8A847C"}
      strokeWidth={"1"}
      style={{ display: "none" }}
      data-native-key={"report-10-" + row[1]}
    ></line>
  ),
  (ui, row) => (
    <g key={row[1]} className={ui.className("report-10-" + row[1], "xd")} data-native-key={"report-10-" + row[1]}></g>
  ),
  (ui, row) => (
    <rect
      key={row[1]}
      className={ui.className("report-10-" + row[1], "xhit")}
      x={"38"}
      y={"14"}
      width={"464"}
      height={"194"}
      fill={"transparent"}
      data-native-key={"report-10-" + row[1]}
    ></rect>
  ),
]

export const renderTableRow22 = [
  (ui, row) =>
    ui.visible("report-10-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-10-" + row[1]}
        onClick={(event) => ui.activate("report-10-" + row[1], event)}
      >
        <td data-native-key={"report-10-" + (row[1] + 1)}>{ui.text("report-10-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-10-" + (row[1] + 3)}>{ui.text("report-10-" + (row[1] + 4), row[3])}</td>
      </tr>
    ),
]

export const renderHeaderCell23 = [
  (ui, row) => (
    <th
      key={row[1]}
      className={ui.className("report-10-" + row[1], row[2])}
      tabIndex={"0"}
      title={row[3]}
      aria-sort={"none"}
      data-native-key={"report-10-" + row[1]}
      onClick={(event) => ui.activate("report-10-" + row[1], event)}
    >
      {ui.text("report-10-" + (row[1] + 1), row[4])}
    </th>
  ),
  (ui, row) => (
    <th
      key={row[1]}
      style={{ width: "28%" }}
      data-native-key={"report-10-" + row[1]}
      onClick={(event) => ui.activate("report-10-" + row[1], event)}
    ></th>
  ),
]

export const renderTableRow24 = [
  (ui, row) =>
    ui.visible("report-10-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-10-" + row[1]}
        onClick={(event) => ui.activate("report-10-" + row[1], event)}
      >
        <td
          className={ui.className("report-10-" + (row[1] + 1), "nowrap")}
          data-native-key={"report-10-" + (row[1] + 1)}
        >
          <b data-native-key={"report-10-" + (row[1] + 2)}>{ui.text("report-10-" + (row[1] + 3), row[2])}</b>
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 4), "r mono")}
          data-native-key={"report-10-" + (row[1] + 4)}
        >
          {ui.text("report-10-" + (row[1] + 5), row[3])}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 6)}>
          <span
            className={ui.className("report-10-" + (row[1] + 7), "v7bar")}
            style={{ width: row[4] }}
            data-native-key={"report-10-" + (row[1] + 7)}
          ></span>
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 8), "r mono")}
          data-native-key={"report-10-" + (row[1] + 8)}
        >
          {ui.text("report-10-" + (row[1] + 9), row[5])}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 10), "r mono")}
          data-native-key={"report-10-" + (row[1] + 10)}
        >
          {ui.text("report-10-" + (row[1] + 11), row[6])}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 12), "r mono")}
          data-native-key={"report-10-" + (row[1] + 12)}
        >
          {ui.text("report-10-" + (row[1] + 13), row[7])}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 14)}>{ui.text("report-10-" + (row[1] + 15), "1 record")}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-10-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-10-" + row[1]}
        onClick={(event) => ui.activate("report-10-" + row[1], event)}
      >
        <td
          className={ui.className("report-10-" + (row[1] + 1), "nowrap")}
          data-native-key={"report-10-" + (row[1] + 1)}
        >
          <b data-native-key={"report-10-" + (row[1] + 2)}>{ui.text("report-10-" + (row[1] + 3), "Nov-2026")}</b>
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 4), "r mono")}
          data-native-key={"report-10-" + (row[1] + 4)}
        >
          {ui.text("report-10-" + (row[1] + 5), "131.85")}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 6)}>
          <span
            className={ui.className("report-10-" + (row[1] + 7), "v7bar")}
            style={{ width: "63%" }}
            data-native-key={"report-10-" + (row[1] + 7)}
          ></span>
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 8), "r mono")}
          data-native-key={"report-10-" + (row[1] + 8)}
        >
          <s
            className={ui.className("report-10-" + (row[1] + 9), "muted")}
            data-native-key={"report-10-" + (row[1] + 9)}
          >
            {ui.text("report-10-" + (row[1] + 10), "109.00")}
          </s>
          {ui.text("report-10-" + (row[1] + 11), " 111.50")}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 12), "r mono")}
          data-native-key={"report-10-" + (row[1] + 12)}
        >
          {ui.text("report-10-" + (row[1] + 13), "74.40")}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 14), "r mono")}
          data-native-key={"report-10-" + (row[1] + 14)}
        >
          {ui.text("report-10-" + (row[1] + 15), "96.40")}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 16)}>
          {ui.text("report-10-" + (row[1] + 17), "2 records ")}
          <span
            className={ui.className("report-10-" + (row[1] + 18), "pill warn")}
            data-native-key={"report-10-" + (row[1] + 18)}
          >
            {ui.text("report-10-" + (row[1] + 19), "changed 16-Nov")}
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
      data-native-key={"report-10-" + row[1]}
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
      data-native-key={"report-10-" + row[1]}
    >
      {ui.text("report-10-" + (row[1] + 1), row[5])}
    </text>
  ),
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-10-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={row[2]}
      data-tn={"visits recorded in Field Activity"}
      data-tt={row[3]}
      data-tc={"#1B5E3F"}
      data-native-key={"report-10-" + row[1]}
      onClick={(event) => ui.activate("report-10-" + row[1], event)}
    >
      <rect
        x={row[4]}
        y={"22"}
        width={"85"}
        height={"202"}
        fill={"transparent"}
        data-native-key={"report-10-" + (row[1] + 1)}
      ></rect>
      <path d={row[5]} fill={"#1B5E3F"} data-native-key={"report-10-" + (row[1] + 2)}></path>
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
      data-native-key={"report-10-" + row[1]}
    >
      {ui.text("report-10-" + (row[1] + 1), row[4])}
    </text>
  ),
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-10-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={"474"}
      data-tn={"visits recorded in Field Activity"}
      data-tt={"Oct 26"}
      data-tc={"#1B5E3F"}
      data-native-key={"report-10-" + row[1]}
      onClick={(event) => ui.activate("report-10-" + row[1], event)}
    >
      <rect
        x={"380"}
        y={"22"}
        width={"85"}
        height={"202"}
        fill={"transparent"}
        data-native-key={"report-10-" + (row[1] + 1)}
      ></rect>
      <path
        d={"M410.5 198v-79.42399999999999a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v79.42399999999999z"}
        fill={"#1B5E3F"}
        data-native-key={"report-10-" + (row[1] + 2)}
      ></path>
    </g>
  ),
]

export const renderTableRow26 = [
  (ui, row) =>
    ui.visible("report-10-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-10-" + row[1]}
        onClick={(event) => ui.activate("report-10-" + row[1], event)}
      >
        <td data-native-key={"report-10-" + (row[1] + 1)}>{ui.text("report-10-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-10-" + (row[1] + 3)}>{ui.text("report-10-" + (row[1] + 4), row[3])}</td>
      </tr>
    ),
]

export const renderGItem27 = [
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-10-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={row[2]}
      data-tn={"visits in the range"}
      data-tt={row[3]}
      data-tc={"#1B5E3F"}
      data-native-key={"report-10-" + row[1]}
      onClick={(event) => ui.activate("report-10-" + row[1], event)}
    >
      <rect
        x={"0"}
        y={row[4]}
        width={"560"}
        height={"30"}
        fill={"transparent"}
        data-native-key={"report-10-" + (row[1] + 1)}
      ></rect>
      <text
        x={"0"}
        y={row[5]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        data-native-key={"report-10-" + (row[1] + 2)}
      >
        {ui.text("report-10-" + (row[1] + 3), row[6])}
      </text>
      <path d={row[7]} fill={"#1B5E3F"} data-native-key={"report-10-" + (row[1] + 4)}></path>
      <text
        x={row[8]}
        y={row[9]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        fontWeight={"600"}
        data-native-key={"report-10-" + (row[1] + 5)}
      >
        {ui.text("report-10-" + (row[1] + 6), row[10])}
      </text>
    </g>
  ),
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-10-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={row[2]}
      data-tn={"visits in the range"}
      data-tt={row[3]}
      data-tc={"#1B5E3F"}
      data-native-key={"report-10-" + row[1]}
      onClick={(event) => ui.activate("report-10-" + row[1], event)}
    >
      <rect
        x={"0"}
        y={row[4]}
        width={"560"}
        height={"30"}
        fill={"transparent"}
        data-native-key={"report-10-" + (row[1] + 1)}
      ></rect>
      <text
        x={"0"}
        y={row[5]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        data-native-key={"report-10-" + (row[1] + 2)}
      >
        {ui.text("report-10-" + (row[1] + 3), row[6])}
      </text>
      <path d={row[7]} fill={"#1B5E3F"} data-native-key={"report-10-" + (row[1] + 4)}></path>
      <text
        x={row[8]}
        y={row[9]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        fontWeight={"600"}
        data-native-key={"report-10-" + (row[1] + 5)}
      >
        {ui.text("report-10-" + (row[1] + 6), row[10])}
      </text>
    </g>
  ),
]

export const renderTableRow28 = [
  (ui, row) =>
    ui.visible("report-10-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-10-" + row[1]}
        onClick={(event) => ui.activate("report-10-" + row[1], event)}
      >
        <td data-native-key={"report-10-" + (row[1] + 1)}>{ui.text("report-10-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-10-" + (row[1] + 3)}>{ui.text("report-10-" + (row[1] + 4), row[3])}</td>
      </tr>
    ),
]

export const renderGItem29 = [
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-10-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={row[2]}
      data-tn={row[3]}
      data-tt={row[4]}
      data-tc={"#1B5E3F"}
      data-native-key={"report-10-" + row[1]}
      onClick={(event) => ui.activate("report-10-" + row[1], event)}
    >
      <rect
        x={"0"}
        y={row[5]}
        width={"560"}
        height={"30"}
        fill={"transparent"}
        data-native-key={"report-10-" + (row[1] + 1)}
      ></rect>
      <text
        x={"0"}
        y={row[6]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        data-native-key={"report-10-" + (row[1] + 2)}
      >
        {ui.text("report-10-" + (row[1] + 3), row[7])}
      </text>
      <path d={row[8]} fill={"#1B5E3F"} data-native-key={"report-10-" + (row[1] + 4)}></path>
      <text
        x={row[9]}
        y={row[10]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        fontWeight={"600"}
        data-native-key={"report-10-" + (row[1] + 5)}
      >
        {ui.text("report-10-" + (row[1] + 6), row[11])}
      </text>
      <text
        x={row[12]}
        y={row[13]}
        fontSize={"10.5"}
        fill={"#8A847C"}
        textAnchor={"start"}
        data-native-key={"report-10-" + (row[1] + 7)}
      >
        {ui.text("report-10-" + (row[1] + 8), row[14])}
      </text>
    </g>
  ),
]

export const renderTableRow30 = [
  (ui, row) =>
    ui.visible("report-10-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-10-" + row[1]}
        onClick={(event) => ui.activate("report-10-" + row[1], event)}
      >
        <td data-native-key={"report-10-" + (row[1] + 1)}>{ui.text("report-10-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-10-" + (row[1] + 3)}>{ui.text("report-10-" + (row[1] + 4), row[3])}</td>
        <td data-native-key={"report-10-" + (row[1] + 5)}>{ui.text("report-10-" + (row[1] + 6), row[4])}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-10-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-10-" + row[1]}
        onClick={(event) => ui.activate("report-10-" + row[1], event)}
      >
        <td data-native-key={"report-10-" + (row[1] + 1)}>{ui.text("report-10-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-10-" + (row[1] + 3)}>{ui.text("report-10-" + (row[1] + 4), row[3])}</td>
        <td data-native-key={"report-10-" + (row[1] + 5)}>{ui.text("report-10-" + (row[1] + 6), row[4])}</td>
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
      data-native-key={"report-10-" + row[1]}
    >
      {ui.text("report-10-" + (row[1] + 1), row[7])}
    </text>
  ),
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-10-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={row[2]}
      data-tn={row[3]}
      data-tt={row[4]}
      data-tc={row[5]}
      data-native-key={"report-10-" + row[1]}
      onClick={(event) => ui.activate("report-10-" + row[1], event)}
    >
      <rect
        x={row[6]}
        y={row[7]}
        width={"101.2"}
        height={"30"}
        rx={"4"}
        fill={row[8]}
        data-native-key={"report-10-" + (row[1] + 1)}
      ></rect>
      <text
        x={row[9]}
        y={row[10]}
        fontSize={"11"}
        fill={row[11]}
        textAnchor={"middle"}
        fontWeight={"600"}
        data-native-key={"report-10-" + (row[1] + 2)}
      >
        {ui.text("report-10-" + (row[1] + 3), row[12])}
      </text>
    </g>
  ),
]

export const renderSpanItem32 = [
  (ui, row) => (
    <span key={row[1]} data-native-key={"report-10-" + row[1]}>
      {ui.text("report-10-" + (row[1] + 1), row[2])}
    </span>
  ),
  (ui, row) => <i key={row[1]} style={{ background: row[2] }} data-native-key={"report-10-" + row[1]}></i>,
]

export const renderHeaderCell33 = [
  (ui, row) => (
    <th
      key={row[1]}
      className={ui.className("report-10-" + row[1], "gs-h")}
      tabIndex={"0"}
      title={row[2]}
      aria-sort={"none"}
      data-native-key={"report-10-" + row[1]}
      onClick={(event) => ui.activate("report-10-" + row[1], event)}
    >
      {ui.text("report-10-" + (row[1] + 1), row[3])}
    </th>
  ),
]

export const renderTableRow34 = [
  (ui, row) =>
    ui.visible("report-10-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-10-" + row[1]}
        onClick={(event) => ui.activate("report-10-" + row[1], event)}
      >
        <td data-native-key={"report-10-" + (row[1] + 1)}>{ui.text("report-10-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-10-" + (row[1] + 3)}>{ui.text("report-10-" + (row[1] + 4), row[3])}</td>
        <td data-native-key={"report-10-" + (row[1] + 5)}>{ui.text("report-10-" + (row[1] + 6), row[4])}</td>
        <td data-native-key={"report-10-" + (row[1] + 7)}>{ui.text("report-10-" + (row[1] + 8), row[5])}</td>
        <td data-native-key={"report-10-" + (row[1] + 9)}>{ui.text("report-10-" + (row[1] + 10), row[6])}</td>
        <td data-native-key={"report-10-" + (row[1] + 11)}>{ui.text("report-10-" + (row[1] + 12), row[7])}</td>
      </tr>
    ),
]

export const renderGItem35 = [
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-10-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={row[2]}
      data-tn={"active vendors supplying this category"}
      data-tt={row[3]}
      data-tc={"#1B5E3F"}
      data-native-key={"report-10-" + row[1]}
      onClick={(event) => ui.activate("report-10-" + row[1], event)}
    >
      <rect
        x={"0"}
        y={row[4]}
        width={"560"}
        height={"30"}
        fill={"transparent"}
        data-native-key={"report-10-" + (row[1] + 1)}
      ></rect>
      <text
        x={"0"}
        y={row[5]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        data-native-key={"report-10-" + (row[1] + 2)}
      >
        {ui.text("report-10-" + (row[1] + 3), row[6])}
      </text>
      <path d={row[7]} fill={"#1B5E3F"} data-native-key={"report-10-" + (row[1] + 4)}></path>
      <text
        x={row[8]}
        y={row[9]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        fontWeight={"600"}
        data-native-key={"report-10-" + (row[1] + 5)}
      >
        {ui.text("report-10-" + (row[1] + 6), row[10])}
      </text>
    </g>
  ),
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-10-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={"3"}
      data-tn={"active vendors supplying this category"}
      data-tt={"Valves"}
      data-tc={"#1B5E3F"}
      data-native-key={"report-10-" + row[1]}
      onClick={(event) => ui.activate("report-10-" + row[1], event)}
    >
      <rect
        x={"0"}
        y={"33"}
        width={"560"}
        height={"30"}
        fill={"transparent"}
        data-native-key={"report-10-" + (row[1] + 1)}
      ></rect>
      <text
        x={"0"}
        y={"50"}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        data-native-key={"report-10-" + (row[1] + 2)}
      >
        {ui.text("report-10-" + (row[1] + 3), "Valves")}
      </text>
      <path
        d={"M168 36h180.79999999999998a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-180.79999999999998z"}
        fill={"#1B5E3F"}
        data-native-key={"report-10-" + (row[1] + 4)}
      ></path>
      <text
        x={"360.79999999999995"}
        y={"50"}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        fontWeight={"600"}
        data-native-key={"report-10-" + (row[1] + 5)}
      >
        {ui.text("report-10-" + (row[1] + 6), "3")}
      </text>
    </g>
  ),
]

export const renderTableRow36 = [
  (ui, row) =>
    ui.visible("report-10-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-10-" + row[1]}
        onClick={(event) => ui.activate("report-10-" + row[1], event)}
      >
        <td data-native-key={"report-10-" + (row[1] + 1)}>{ui.text("report-10-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-10-" + (row[1] + 3)}>{ui.text("report-10-" + (row[1] + 4), row[3])}</td>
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
      data-native-key={"report-10-" + row[1]}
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
      data-native-key={"report-10-" + row[1]}
    >
      {ui.text("report-10-" + (row[1] + 1), row[3])}
    </text>
  ),
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-10-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={row[2]}
      data-tn={row[3]}
      data-tt={row[4]}
      data-tc={"#1B5E3F"}
      data-native-key={"report-10-" + row[1]}
      onClick={(event) => ui.activate("report-10-" + row[1], event)}
    >
      <rect
        x={"0"}
        y={row[5]}
        width={"1000"}
        height={"34"}
        fill={"transparent"}
        data-native-key={"report-10-" + (row[1] + 1)}
      ></rect>
      <text
        x={"0"}
        y={row[6]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        data-native-key={"report-10-" + (row[1] + 2)}
      >
        {ui.text("report-10-" + (row[1] + 3), row[7])}
      </text>
      <line
        x1={"230"}
        x2={row[8]}
        y1={row[9]}
        y2={row[10]}
        stroke={"#86b59c"}
        strokeWidth={"2"}
        data-native-key={"report-10-" + (row[1] + 4)}
      ></line>
      <circle
        cx={"230"}
        cy={row[11]}
        r={"5"}
        fill={"#1B5E3F"}
        stroke={"#fff"}
        strokeWidth={"2"}
        data-native-key={"report-10-" + (row[1] + 5)}
      ></circle>
      <circle
        cx={row[12]}
        cy={row[13]}
        r={"5"}
        fill={"#86b59c"}
        stroke={"#fff"}
        strokeWidth={"2"}
        data-native-key={"report-10-" + (row[1] + 6)}
      ></circle>
      <text
        x={row[14]}
        y={row[15]}
        fontSize={"11"}
        fill={"#1F2421"}
        textAnchor={"start"}
        fontWeight={"600"}
        data-native-key={"report-10-" + (row[1] + 7)}
      >
        {ui.text("report-10-" + (row[1] + 8), row[16])}
      </text>
    </g>
  ),
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-10-" + row[1], "mk")}
      tabIndex={"0"}
      data-tv={"+24 % above L1"}
      data-tn={"L1 ₹268 · highest ₹331"}
      data-tt={"MS pipe 1"}
      c={""}
      data-tc={"#1B5E3F"}
      data-native-key={"report-10-" + row[1]}
      onClick={(event) => ui.activate("report-10-" + row[1], event)}
    >
      <rect
        x={"0"}
        y={"154"}
        width={"1000"}
        height={"34"}
        fill={"transparent"}
        data-native-key={"report-10-" + (row[1] + 1)}
      ></rect>
      <text
        x={"0"}
        y={"174"}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        data-native-key={"report-10-" + (row[1] + 2)}
      >
        {ui.text("report-10-" + (row[1] + 3), 'MS pipe 1" C class (per m)')}
      </text>
      <line
        x1={"230"}
        x2={"518"}
        y1={"170"}
        y2={"170"}
        stroke={"#86b59c"}
        strokeWidth={"2"}
        data-native-key={"report-10-" + (row[1] + 4)}
      ></line>
      <circle
        cx={"230"}
        cy={"170"}
        r={"5"}
        fill={"#1B5E3F"}
        stroke={"#fff"}
        strokeWidth={"2"}
        data-native-key={"report-10-" + (row[1] + 5)}
      ></circle>
      <circle
        cx={"518"}
        cy={"170"}
        r={"5"}
        fill={"#86b59c"}
        stroke={"#fff"}
        strokeWidth={"2"}
        data-native-key={"report-10-" + (row[1] + 6)}
      ></circle>
      <text
        x={"530"}
        y={"174"}
        fontSize={"11"}
        fill={"#1F2421"}
        textAnchor={"start"}
        fontWeight={"600"}
        data-native-key={"report-10-" + (row[1] + 7)}
      >
        {ui.text("report-10-" + (row[1] + 8), "₹63 saved / unit")}
      </text>
    </g>
  ),
]

export const renderHeaderCell38 = [
  (ui, row) => (
    <th
      key={row[1]}
      className={ui.className("report-10-" + row[1], "gs-h")}
      tabIndex={"0"}
      title={row[2]}
      aria-sort={"none"}
      data-native-key={"report-10-" + row[1]}
      onClick={(event) => ui.activate("report-10-" + row[1], event)}
    >
      {ui.text("report-10-" + (row[1] + 1), row[3])}
    </th>
  ),
]

export const renderTableRow39 = [
  (ui, row) =>
    ui.visible("report-10-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-10-" + row[1]}
        onClick={(event) => ui.activate("report-10-" + row[1], event)}
      >
        <td data-native-key={"report-10-" + (row[1] + 1)}>{ui.text("report-10-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-10-" + (row[1] + 3)}>{ui.text("report-10-" + (row[1] + 4), row[3])}</td>
        <td data-native-key={"report-10-" + (row[1] + 5)}>{ui.text("report-10-" + (row[1] + 6), row[4])}</td>
        <td data-native-key={"report-10-" + (row[1] + 7)}>{ui.text("report-10-" + (row[1] + 8), row[5])}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-10-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-10-" + row[1]}
        onClick={(event) => ui.activate("report-10-" + row[1], event)}
      >
        <td data-native-key={"report-10-" + (row[1] + 1)}>{ui.text("report-10-" + (row[1] + 2), row[2])}</td>
        <td data-native-key={"report-10-" + (row[1] + 3)}>{ui.text("report-10-" + (row[1] + 4), row[3])}</td>
        <td data-native-key={"report-10-" + (row[1] + 5)}>{ui.text("report-10-" + (row[1] + 6), row[4])}</td>
        <td data-native-key={"report-10-" + (row[1] + 7)}>{ui.text("report-10-" + (row[1] + 8), row[5])}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-10-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-10-" + row[1]}
        onClick={(event) => ui.activate("report-10-" + row[1], event)}
      >
        <td data-native-key={"report-10-" + (row[1] + 1)}>{ui.text("report-10-" + (row[1] + 2), "Regulator 2 bar")}</td>
        <td data-native-key={"report-10-" + (row[1] + 3)}>{ui.text("report-10-" + (row[1] + 4), "9,800")}</td>
        <td data-native-key={"report-10-" + (row[1] + 5)}>{ui.text("report-10-" + (row[1] + 6), "12,250")}</td>
        <td data-native-key={"report-10-" + (row[1] + 7)}>{ui.text("report-10-" + (row[1] + 8), "+25 %")}</td>
      </tr>
    ),
]

export const renderOption40 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"report-10-" + row[1]}>
      {ui.text("report-10-" + (row[1] + 1), row[2])}
    </option>
  ),
  (ui, row) => (
    <option key={row[1]} data-native-key={"report-10-" + row[1]}>
      {ui.text("report-10-" + (row[1] + 1), "Today")}
    </option>
  ),
]

export const renderOption41 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"report-10-" + row[1]}>
      {ui.text("report-10-" + (row[1] + 1), row[2])}
    </option>
  ),
  (ui, row) => (
    <option key={row[1]} data-native-key={"report-10-" + row[1]}>
      {ui.text("report-10-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderOption42 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"report-10-" + row[1]}>
      {ui.text("report-10-" + (row[1] + 1), row[2])}
    </option>
  ),
  (ui, row) => (
    <option key={row[1]} data-native-key={"report-10-" + row[1]}>
      {ui.text("report-10-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderOption43 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"report-10-" + row[1]}>
      {ui.text("report-10-" + (row[1] + 1), "All")}
    </option>
  ),
  (ui, row) => (
    <option key={row[1]} data-native-key={"report-10-" + row[1]}>
      {ui.text("report-10-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderDivItem44 = [
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("report-10-" + row[1], "rv-tile")}
      data-kpi={row[2]}
      title={row[3]}
      style={{ "--a": row[4], "--t": row[5] }}
      data-native-key={"report-10-" + row[1]}
      onClick={(event) => ui.activate("report-10-" + row[1], event)}
    >
      <div className={ui.className("report-10-" + (row[1] + 1), "l")} data-native-key={"report-10-" + (row[1] + 1)}>
        {ui.text("report-10-" + (row[1] + 2), row[6])}
      </div>
      <div className={ui.className("report-10-" + (row[1] + 3), "v")} data-native-key={"report-10-" + (row[1] + 3)}>
        {ui.text("report-10-" + (row[1] + 4), row[7])}
      </div>
      <div
        className={ui.className("report-10-" + (row[1] + 5), "s")}
        data-native-key={"report-10-" + (row[1] + 5)}
      ></div>
    </div>
  ),
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("report-10-" + row[1], "rv-tile")}
      data-kpi={"2"}
      title={"Click to see the rows behind Open value"}
      style={{ "--a": "#B5462B", "--t": "#F8E5DF" }}
      data-native-key={"report-10-" + row[1]}
      onClick={(event) => ui.activate("report-10-" + row[1], event)}
    >
      <div className={ui.className("report-10-" + (row[1] + 1), "l")} data-native-key={"report-10-" + (row[1] + 1)}>
        {ui.text("report-10-" + (row[1] + 2), "Open value")}
      </div>
      <div className={ui.className("report-10-" + (row[1] + 3), "v")} data-native-key={"report-10-" + (row[1] + 3)}>
        {ui.text("report-10-" + (row[1] + 4), "₹79.72 L")}
      </div>
      <div className={ui.className("report-10-" + (row[1] + 5), "s")} data-native-key={"report-10-" + (row[1] + 5)}>
        {ui.text("report-10-" + (row[1] + 6), "not fully received")}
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
      data-native-key={"report-10-" + row[1]}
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
      data-native-key={"report-10-" + row[1]}
    >
      {ui.text("report-10-" + (row[1] + 1), row[3])}
    </text>
  ),
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-10-" + row[1], "dd")}
      data-dd={"0"}
      data-cat={row[2]}
      data-native-key={"report-10-" + row[1]}
      onClick={(event) => ui.activate("report-10-" + row[1], event)}
    >
      <rect
        x={row[3]}
        y={"22"}
        width={"84.33333333333333"}
        height={"208"}
        fill={"transparent"}
        data-native-key={"report-10-" + (row[1] + 1)}
      ></rect>
      <text
        x={row[4]}
        y={"220"}
        fontSize={"10"}
        fill={"#5E6A63"}
        textAnchor={"middle"}
        data-native-key={"report-10-" + (row[1] + 2)}
      >
        {ui.text("report-10-" + (row[1] + 3), row[5])}
      </text>
    </g>
  ),
  (ui, row) => (
    <rect
      key={row[1]}
      className={ui.className("report-10-" + row[1], "dd")}
      data-dd={"0"}
      data-cat={row[2]}
      x={row[3]}
      y={row[4]}
      width={"34"}
      height={row[5]}
      rx={"3"}
      fill={"#1B5E3F"}
      data-native-key={"report-10-" + row[1]}
      onClick={(event) => ui.activate("report-10-" + row[1], event)}
    ></rect>
  ),
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-10-" + row[1], "dd")}
      data-dd={"0"}
      data-cat={row[2]}
      data-native-key={"report-10-" + row[1]}
      onClick={(event) => ui.activate("report-10-" + row[1], event)}
    >
      <text
        x={row[3]}
        y={row[4]}
        fontSize={"10.5"}
        fill={"#1F2421"}
        textAnchor={"middle"}
        fontWeight={"700"}
        data-native-key={"report-10-" + (row[1] + 1)}
      >
        {ui.text("report-10-" + (row[1] + 2), row[5])}
      </text>
    </g>
  ),
]

export const renderGItem46 = [
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-10-" + row[1], "dd")}
      data-dd={"1"}
      data-cat={row[2]}
      data-native-key={"report-10-" + row[1]}
      onClick={(event) => ui.activate("report-10-" + row[1], event)}
    >
      <rect
        x={"0"}
        y={row[3]}
        width={"560"}
        height={"24"}
        fill={"transparent"}
        data-native-key={"report-10-" + (row[1] + 1)}
      ></rect>
      <rect
        x={"180"}
        y={row[4]}
        width={"284"}
        height={"16"}
        rx={"4"}
        fill={"#F4F1EA"}
        data-native-key={"report-10-" + (row[1] + 2)}
      ></rect>
      <text
        x={"0"}
        y={row[5]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        data-native-key={"report-10-" + (row[1] + 3)}
      >
        {ui.text("report-10-" + (row[1] + 4), row[6])}
      </text>
      <text
        x={"560"}
        y={row[7]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"end"}
        fontWeight={"700"}
        data-native-key={"report-10-" + (row[1] + 5)}
      >
        {ui.text("report-10-" + (row[1] + 6), row[8])}
      </text>
    </g>
  ),
  (ui, row) => (
    <rect
      key={row[1]}
      className={ui.className("report-10-" + row[1], "dd")}
      data-dd={"1"}
      data-cat={row[2]}
      x={"180"}
      y={row[3]}
      width={row[4]}
      height={"16"}
      rx={"4"}
      fill={"#C08A1E"}
      data-native-key={"report-10-" + row[1]}
      onClick={(event) => ui.activate("report-10-" + row[1], event)}
    ></rect>
  ),
]

export const renderGItem47 = [
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-10-" + row[1], "dd")}
      data-dd={"2"}
      data-cat={row[2]}
      data-native-key={"report-10-" + row[1]}
      onClick={(event) => ui.activate("report-10-" + row[1], event)}
    >
      <rect
        x={"0"}
        y={row[3]}
        width={"560"}
        height={"24"}
        fill={"transparent"}
        data-native-key={"report-10-" + (row[1] + 1)}
      ></rect>
      <rect
        x={"180"}
        y={row[4]}
        width={"284"}
        height={"16"}
        rx={"4"}
        fill={"#F4F1EA"}
        data-native-key={"report-10-" + (row[1] + 2)}
      ></rect>
      <text
        x={"0"}
        y={row[5]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"start"}
        data-native-key={"report-10-" + (row[1] + 3)}
      >
        {ui.text("report-10-" + (row[1] + 4), row[6])}
      </text>
      <text
        x={"560"}
        y={row[7]}
        fontSize={"11.5"}
        fill={"#1F2421"}
        textAnchor={"end"}
        fontWeight={"700"}
        data-native-key={"report-10-" + (row[1] + 5)}
      >
        {ui.text("report-10-" + (row[1] + 6), row[8])}
      </text>
    </g>
  ),
  (ui, row) => (
    <rect
      key={row[1]}
      className={ui.className("report-10-" + row[1], "dd")}
      data-dd={"2"}
      data-cat={row[2]}
      x={"180"}
      y={row[3]}
      width={row[4]}
      height={"16"}
      rx={"4"}
      fill={"#B5462B"}
      data-native-key={"report-10-" + row[1]}
      onClick={(event) => ui.activate("report-10-" + row[1], event)}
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
      data-native-key={"report-10-" + row[1]}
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
      data-native-key={"report-10-" + row[1]}
    >
      {ui.text("report-10-" + (row[1] + 1), row[3])}
    </text>
  ),
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-10-" + row[1], "dd")}
      data-dd={"3"}
      data-cat={row[2]}
      data-native-key={"report-10-" + row[1]}
      onClick={(event) => ui.activate("report-10-" + row[1], event)}
    >
      <rect
        x={row[3]}
        y={"22"}
        width={"84.33333333333333"}
        height={"208"}
        fill={"transparent"}
        data-native-key={"report-10-" + (row[1] + 1)}
      ></rect>
      <text
        x={row[4]}
        y={"220"}
        fontSize={"10"}
        fill={"#5E6A63"}
        textAnchor={"middle"}
        data-native-key={"report-10-" + (row[1] + 2)}
      >
        {ui.text("report-10-" + (row[1] + 3), row[5])}
      </text>
    </g>
  ),
  (ui, row) => (
    <rect
      key={row[1]}
      className={ui.className("report-10-" + row[1], "dd")}
      data-dd={"3"}
      data-cat={row[2]}
      x={row[3]}
      y={row[4]}
      width={"34"}
      height={row[5]}
      rx={"3"}
      fill={row[6]}
      data-native-key={"report-10-" + row[1]}
      onClick={(event) => ui.activate("report-10-" + row[1], event)}
    ></rect>
  ),
  (ui, row) => (
    <g
      key={row[1]}
      className={ui.className("report-10-" + row[1], "dd")}
      data-dd={"3"}
      data-cat={row[2]}
      data-native-key={"report-10-" + row[1]}
      onClick={(event) => ui.activate("report-10-" + row[1], event)}
    >
      <text
        x={row[3]}
        y={row[4]}
        fontSize={"10.5"}
        fill={"#1F2421"}
        textAnchor={"middle"}
        fontWeight={"700"}
        data-native-key={"report-10-" + (row[1] + 1)}
      >
        {ui.text("report-10-" + (row[1] + 2), row[5])}
      </text>
    </g>
  ),
]

export const renderHeaderCell49 = [
  (ui, row) => (
    <th
      key={row[1]}
      className={ui.className("report-10-" + row[1], row[2])}
      data-rvs={row[3]}
      tabIndex={"0"}
      title={row[4]}
      aria-sort={"none"}
      data-native-key={"report-10-" + row[1]}
      onClick={(event) => ui.activate("report-10-" + row[1], event)}
    >
      {ui.text("report-10-" + (row[1] + 1), row[5])}
    </th>
  ),
  (ui, row) => (
    <th
      key={row[1]}
      className={ui.className("report-10-" + row[1], "gs-h stk stk2")}
      data-rvs={"d"}
      tabIndex={"0"}
      title={"Sort by PO date"}
      aria-sort={"none"}
      style={{ left: "0px" }}
      data-native-key={"report-10-" + row[1]}
      onClick={(event) => ui.activate("report-10-" + row[1], event)}
    >
      {ui.text("report-10-" + (row[1] + 1), "PO date")}
    </th>
  ),
]

export const renderTableRow50 = [
  (ui, row) =>
    ui.visible("report-10-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-10-" + row[1]}
        onClick={(event) => ui.activate("report-10-" + row[1], event)}
      >
        <td className={ui.className("report-10-" + (row[1] + 1), "stk")} data-native-key={"report-10-" + (row[1] + 1)}>
          {ui.text("report-10-" + (row[1] + 2), row[2])}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 3), "stk stk2")}
          style={{ left: "0px" }}
          data-native-key={"report-10-" + (row[1] + 3)}
        >
          {ui.text("report-10-" + (row[1] + 4), row[3])}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 5)}>{ui.text("report-10-" + (row[1] + 6), row[4])}</td>
        <td className={ui.className("report-10-" + (row[1] + 7), "w")} data-native-key={"report-10-" + (row[1] + 7)}>
          {ui.text("report-10-" + (row[1] + 8), row[5])}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 9)}>{ui.text("report-10-" + (row[1] + 10), row[6])}</td>
        <td data-native-key={"report-10-" + (row[1] + 11)}>{ui.text("report-10-" + (row[1] + 12), row[7])}</td>
        <td className={ui.className("report-10-" + (row[1] + 13), "w")} data-native-key={"report-10-" + (row[1] + 13)}>
          {ui.text("report-10-" + (row[1] + 14), row[8])}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 15)}>{ui.text("report-10-" + (row[1] + 16), row[9])}</td>
        <td
          className={ui.className("report-10-" + (row[1] + 17), "r num")}
          data-native-key={"report-10-" + (row[1] + 17)}
        >
          {ui.text("report-10-" + (row[1] + 18), row[10])}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 19), "r num")}
          data-native-key={"report-10-" + (row[1] + 19)}
        >
          {ui.text("report-10-" + (row[1] + 20), row[11])}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 21), "r num")}
          data-native-key={"report-10-" + (row[1] + 21)}
        >
          {ui.text("report-10-" + (row[1] + 22), row[12])}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 23), "r num")}
          data-native-key={"report-10-" + (row[1] + 23)}
        >
          {ui.text("report-10-" + (row[1] + 24), row[13])}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 25)}>
          <span
            className={ui.className("report-10-" + (row[1] + 26), "rv-pill")}
            style={{ background: row[14], color: row[15] }}
            data-native-key={"report-10-" + (row[1] + 26)}
          >
            {ui.text("report-10-" + (row[1] + 27), row[16])}
          </span>
        </td>
        <td data-native-key={"report-10-" + (row[1] + 28)}>{ui.text("report-10-" + (row[1] + 29), row[17])}</td>
        <td data-native-key={"report-10-" + (row[1] + 30)}></td>
        <td
          className={ui.className("report-10-" + (row[1] + 31), "r num")}
          data-native-key={"report-10-" + (row[1] + 31)}
        ></td>
        <td data-native-key={"report-10-" + (row[1] + 32)}>{ui.text("report-10-" + (row[1] + 33), "—")}</td>
        <td data-native-key={"report-10-" + (row[1] + 34)}>{ui.text("report-10-" + (row[1] + 35), row[18])}</td>
        <td data-native-key={"report-10-" + (row[1] + 36)}>{ui.text("report-10-" + (row[1] + 37), row[19])}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-10-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-10-" + row[1]}
        onClick={(event) => ui.activate("report-10-" + row[1], event)}
      >
        <td className={ui.className("report-10-" + (row[1] + 1), "stk")} data-native-key={"report-10-" + (row[1] + 1)}>
          {ui.text("report-10-" + (row[1] + 2), row[2])}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 3), "stk stk2")}
          style={{ left: "0px" }}
          data-native-key={"report-10-" + (row[1] + 3)}
        >
          {ui.text("report-10-" + (row[1] + 4), row[3])}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 5)}>{ui.text("report-10-" + (row[1] + 6), row[4])}</td>
        <td className={ui.className("report-10-" + (row[1] + 7), "w")} data-native-key={"report-10-" + (row[1] + 7)}>
          {ui.text("report-10-" + (row[1] + 8), row[5])}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 9)}>{ui.text("report-10-" + (row[1] + 10), row[6])}</td>
        <td data-native-key={"report-10-" + (row[1] + 11)}>{ui.text("report-10-" + (row[1] + 12), row[7])}</td>
        <td className={ui.className("report-10-" + (row[1] + 13), "w")} data-native-key={"report-10-" + (row[1] + 13)}>
          {ui.text("report-10-" + (row[1] + 14), row[8])}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 15)}>{ui.text("report-10-" + (row[1] + 16), row[9])}</td>
        <td
          className={ui.className("report-10-" + (row[1] + 17), "r num")}
          data-native-key={"report-10-" + (row[1] + 17)}
        >
          {ui.text("report-10-" + (row[1] + 18), row[10])}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 19), "r num")}
          data-native-key={"report-10-" + (row[1] + 19)}
        >
          {ui.text("report-10-" + (row[1] + 20), row[11])}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 21), "r num")}
          data-native-key={"report-10-" + (row[1] + 21)}
        >
          {ui.text("report-10-" + (row[1] + 22), row[12])}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 23), "r num")}
          data-native-key={"report-10-" + (row[1] + 23)}
        >
          {ui.text("report-10-" + (row[1] + 24), row[13])}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 25)}>
          <span
            className={ui.className("report-10-" + (row[1] + 26), "rv-pill")}
            style={{ background: "#E3F1E7", color: "#1B5E3F" }}
            data-native-key={"report-10-" + (row[1] + 26)}
          >
            {ui.text("report-10-" + (row[1] + 27), "Received")}
          </span>
        </td>
        <td data-native-key={"report-10-" + (row[1] + 28)}>{ui.text("report-10-" + (row[1] + 29), row[14])}</td>
        <td data-native-key={"report-10-" + (row[1] + 30)}>{ui.text("report-10-" + (row[1] + 31), row[15])}</td>
        <td
          className={ui.className("report-10-" + (row[1] + 32), row[16])}
          data-native-key={"report-10-" + (row[1] + 32)}
        >
          {ui.text("report-10-" + (row[1] + 33), row[17])}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 34)}>
          <span
            className={ui.className("report-10-" + (row[1] + 35), "rv-pill")}
            style={{ background: row[18], color: row[19] }}
            data-native-key={"report-10-" + (row[1] + 35)}
          >
            {ui.text("report-10-" + (row[1] + 36), row[20])}
          </span>
        </td>
        <td data-native-key={"report-10-" + (row[1] + 37)}>{ui.text("report-10-" + (row[1] + 38), row[21])}</td>
        <td data-native-key={"report-10-" + (row[1] + 39)}>{ui.text("report-10-" + (row[1] + 40), row[22])}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-10-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-10-" + row[1]}
        onClick={(event) => ui.activate("report-10-" + row[1], event)}
      >
        <td className={ui.className("report-10-" + (row[1] + 1), "stk")} data-native-key={"report-10-" + (row[1] + 1)}>
          {ui.text("report-10-" + (row[1] + 2), row[2])}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 3), "stk stk2")}
          style={{ left: "0px" }}
          data-native-key={"report-10-" + (row[1] + 3)}
        >
          {ui.text("report-10-" + (row[1] + 4), row[3])}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 5)}>{ui.text("report-10-" + (row[1] + 6), row[4])}</td>
        <td className={ui.className("report-10-" + (row[1] + 7), "w")} data-native-key={"report-10-" + (row[1] + 7)}>
          {ui.text("report-10-" + (row[1] + 8), row[5])}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 9)}>{ui.text("report-10-" + (row[1] + 10), row[6])}</td>
        <td data-native-key={"report-10-" + (row[1] + 11)}>{ui.text("report-10-" + (row[1] + 12), row[7])}</td>
        <td className={ui.className("report-10-" + (row[1] + 13), "w")} data-native-key={"report-10-" + (row[1] + 13)}>
          {ui.text("report-10-" + (row[1] + 14), row[8])}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 15)}>{ui.text("report-10-" + (row[1] + 16), row[9])}</td>
        <td
          className={ui.className("report-10-" + (row[1] + 17), "r num")}
          data-native-key={"report-10-" + (row[1] + 17)}
        >
          {ui.text("report-10-" + (row[1] + 18), row[10])}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 19), "r num")}
          data-native-key={"report-10-" + (row[1] + 19)}
        >
          {ui.text("report-10-" + (row[1] + 20), row[11])}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 21), "r num")}
          data-native-key={"report-10-" + (row[1] + 21)}
        >
          {ui.text("report-10-" + (row[1] + 22), row[12])}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 23), "r num")}
          data-native-key={"report-10-" + (row[1] + 23)}
        >
          {ui.text("report-10-" + (row[1] + 24), row[13])}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 25)}>
          {ui.text("report-10-" + (row[1] + 26), "Partly received")}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 27)}>{ui.text("report-10-" + (row[1] + 28), row[14])}</td>
        <td data-native-key={"report-10-" + (row[1] + 29)}>{ui.text("report-10-" + (row[1] + 30), row[15])}</td>
        <td
          className={ui.className("report-10-" + (row[1] + 31), row[16])}
          data-native-key={"report-10-" + (row[1] + 31)}
        >
          {ui.text("report-10-" + (row[1] + 32), row[17])}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 33)}>
          <span
            className={ui.className("report-10-" + (row[1] + 34), "rv-pill")}
            style={{ background: row[18], color: row[19] }}
            data-native-key={"report-10-" + (row[1] + 34)}
          >
            {ui.text("report-10-" + (row[1] + 35), row[20])}
          </span>
        </td>
        <td data-native-key={"report-10-" + (row[1] + 36)}>{ui.text("report-10-" + (row[1] + 37), row[21])}</td>
        <td data-native-key={"report-10-" + (row[1] + 38)}>
          {ui.text("report-10-" + (row[1] + 39), "Naveen Kumar S")}
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-10-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-10-" + row[1]}
        onClick={(event) => ui.activate("report-10-" + row[1], event)}
      >
        <td className={ui.className("report-10-" + (row[1] + 1), "stk")} data-native-key={"report-10-" + (row[1] + 1)}>
          {ui.text("report-10-" + (row[1] + 2), row[2])}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 3), "stk stk2")}
          style={{ left: "0px" }}
          data-native-key={"report-10-" + (row[1] + 3)}
        >
          {ui.text("report-10-" + (row[1] + 4), row[3])}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 5)}>{ui.text("report-10-" + (row[1] + 6), row[4])}</td>
        <td className={ui.className("report-10-" + (row[1] + 7), "w")} data-native-key={"report-10-" + (row[1] + 7)}>
          {ui.text("report-10-" + (row[1] + 8), row[5])}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 9)}>{ui.text("report-10-" + (row[1] + 10), row[6])}</td>
        <td data-native-key={"report-10-" + (row[1] + 11)}>{ui.text("report-10-" + (row[1] + 12), row[7])}</td>
        <td className={ui.className("report-10-" + (row[1] + 13), "w")} data-native-key={"report-10-" + (row[1] + 13)}>
          {ui.text("report-10-" + (row[1] + 14), row[8])}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 15)}>{ui.text("report-10-" + (row[1] + 16), row[9])}</td>
        <td
          className={ui.className("report-10-" + (row[1] + 17), "r num")}
          data-native-key={"report-10-" + (row[1] + 17)}
        >
          {ui.text("report-10-" + (row[1] + 18), row[10])}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 19), "r num")}
          data-native-key={"report-10-" + (row[1] + 19)}
        >
          {ui.text("report-10-" + (row[1] + 20), row[11])}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 21), "r num")}
          data-native-key={"report-10-" + (row[1] + 21)}
        >
          {ui.text("report-10-" + (row[1] + 22), row[12])}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 23), "r num")}
          data-native-key={"report-10-" + (row[1] + 23)}
        >
          {ui.text("report-10-" + (row[1] + 24), row[13])}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 25)}>
          {ui.text("report-10-" + (row[1] + 26), "Sent to vendor")}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 27)}>{ui.text("report-10-" + (row[1] + 28), row[14])}</td>
        <td data-native-key={"report-10-" + (row[1] + 29)}></td>
        <td
          className={ui.className("report-10-" + (row[1] + 30), "r num")}
          data-native-key={"report-10-" + (row[1] + 30)}
        ></td>
        <td data-native-key={"report-10-" + (row[1] + 31)}>{ui.text("report-10-" + (row[1] + 32), "—")}</td>
        <td data-native-key={"report-10-" + (row[1] + 33)}>{ui.text("report-10-" + (row[1] + 34), row[15])}</td>
        <td data-native-key={"report-10-" + (row[1] + 35)}>
          {ui.text("report-10-" + (row[1] + 36), "Rajender Reddy")}
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-10-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-10-" + row[1]}
        onClick={(event) => ui.activate("report-10-" + row[1], event)}
      >
        <td className={ui.className("report-10-" + (row[1] + 1), "stk")} data-native-key={"report-10-" + (row[1] + 1)}>
          {ui.text("report-10-" + (row[1] + 2), row[2])}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 3), "stk stk2")}
          style={{ left: "0px" }}
          data-native-key={"report-10-" + (row[1] + 3)}
        >
          {ui.text("report-10-" + (row[1] + 4), row[3])}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 5)}>{ui.text("report-10-" + (row[1] + 6), row[4])}</td>
        <td className={ui.className("report-10-" + (row[1] + 7), "w")} data-native-key={"report-10-" + (row[1] + 7)}>
          {ui.text("report-10-" + (row[1] + 8), "Vaporiser OEM (forced draft)")}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 9)}>{ui.text("report-10-" + (row[1] + 10), "Ahmedabad")}</td>
        <td data-native-key={"report-10-" + (row[1] + 11)}>{ui.text("report-10-" + (row[1] + 12), "Vaporisers")}</td>
        <td className={ui.className("report-10-" + (row[1] + 13), "w")} data-native-key={"report-10-" + (row[1] + 13)}>
          {ui.text("report-10-" + (row[1] + 14), "VapoRight WBC Hot Water Bath Vaporiser 150 kg/hr")}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 15)}>{ui.text("report-10-" + (row[1] + 16), row[5])}</td>
        <td
          className={ui.className("report-10-" + (row[1] + 17), "r num")}
          data-native-key={"report-10-" + (row[1] + 17)}
        >
          {ui.text("report-10-" + (row[1] + 18), "2")}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 19), "r num")}
          data-native-key={"report-10-" + (row[1] + 19)}
        >
          {ui.text("report-10-" + (row[1] + 20), row[6])}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 21), "r num")}
          data-native-key={"report-10-" + (row[1] + 21)}
        >
          {ui.text("report-10-" + (row[1] + 22), row[7])}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 23), "r num")}
          data-native-key={"report-10-" + (row[1] + 23)}
        >
          {ui.text("report-10-" + (row[1] + 24), row[8])}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 25)}>
          {ui.text("report-10-" + (row[1] + 26), "Partly received")}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 27)}>{ui.text("report-10-" + (row[1] + 28), row[9])}</td>
        <td data-native-key={"report-10-" + (row[1] + 29)}>{ui.text("report-10-" + (row[1] + 30), row[10])}</td>
        <td
          className={ui.className("report-10-" + (row[1] + 31), "r num")}
          data-native-key={"report-10-" + (row[1] + 31)}
        >
          {ui.text("report-10-" + (row[1] + 32), row[11])}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 33)}>
          <span
            className={ui.className("report-10-" + (row[1] + 34), "rv-pill")}
            style={{ background: row[12], color: row[13] }}
            data-native-key={"report-10-" + (row[1] + 34)}
          >
            {ui.text("report-10-" + (row[1] + 35), row[14])}
          </span>
        </td>
        <td data-native-key={"report-10-" + (row[1] + 36)}>{ui.text("report-10-" + (row[1] + 37), row[15])}</td>
        <td data-native-key={"report-10-" + (row[1] + 38)}>
          {ui.text("report-10-" + (row[1] + 39), "Rajender Reddy")}
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-10-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-10-" + row[1]}
        onClick={(event) => ui.activate("report-10-" + row[1], event)}
      >
        <td className={ui.className("report-10-" + (row[1] + 1), "stk")} data-native-key={"report-10-" + (row[1] + 1)}>
          {ui.text("report-10-" + (row[1] + 2), row[2])}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 3), "stk stk2")}
          style={{ left: "0px" }}
          data-native-key={"report-10-" + (row[1] + 3)}
        >
          {ui.text("report-10-" + (row[1] + 4), row[3])}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 5)}>{ui.text("report-10-" + (row[1] + 6), row[4])}</td>
        <td className={ui.className("report-10-" + (row[1] + 7), "w")} data-native-key={"report-10-" + (row[1] + 7)}>
          {ui.text("report-10-" + (row[1] + 8), row[5])}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 9)}>{ui.text("report-10-" + (row[1] + 10), row[6])}</td>
        <td data-native-key={"report-10-" + (row[1] + 11)}>{ui.text("report-10-" + (row[1] + 12), row[7])}</td>
        <td className={ui.className("report-10-" + (row[1] + 13), "w")} data-native-key={"report-10-" + (row[1] + 13)}>
          {ui.text("report-10-" + (row[1] + 14), row[8])}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 15)}>{ui.text("report-10-" + (row[1] + 16), row[9])}</td>
        <td
          className={ui.className("report-10-" + (row[1] + 17), "r num")}
          data-native-key={"report-10-" + (row[1] + 17)}
        >
          {ui.text("report-10-" + (row[1] + 18), row[10])}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 19), "r num")}
          data-native-key={"report-10-" + (row[1] + 19)}
        >
          {ui.text("report-10-" + (row[1] + 20), row[11])}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 21), "r num")}
          data-native-key={"report-10-" + (row[1] + 21)}
        >
          {ui.text("report-10-" + (row[1] + 22), row[12])}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 23), "r num")}
          data-native-key={"report-10-" + (row[1] + 23)}
        >
          {ui.text("report-10-" + (row[1] + 24), row[13])}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 25)}>
          {ui.text("report-10-" + (row[1] + 26), "Sent to vendor")}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 27)}>{ui.text("report-10-" + (row[1] + 28), row[14])}</td>
        <td data-native-key={"report-10-" + (row[1] + 29)}></td>
        <td
          className={ui.className("report-10-" + (row[1] + 30), "r num")}
          data-native-key={"report-10-" + (row[1] + 30)}
        ></td>
        <td data-native-key={"report-10-" + (row[1] + 31)}>{ui.text("report-10-" + (row[1] + 32), "—")}</td>
        <td data-native-key={"report-10-" + (row[1] + 33)}>{ui.text("report-10-" + (row[1] + 34), row[15])}</td>
        <td data-native-key={"report-10-" + (row[1] + 35)}>{ui.text("report-10-" + (row[1] + 36), row[16])}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-10-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-10-" + row[1]}
        onClick={(event) => ui.activate("report-10-" + row[1], event)}
      >
        <td className={ui.className("report-10-" + (row[1] + 1), "stk")} data-native-key={"report-10-" + (row[1] + 1)}>
          {ui.text("report-10-" + (row[1] + 2), row[2])}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 3), "stk stk2")}
          style={{ left: "0px" }}
          data-native-key={"report-10-" + (row[1] + 3)}
        >
          {ui.text("report-10-" + (row[1] + 4), row[3])}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 5)}>{ui.text("report-10-" + (row[1] + 6), row[4])}</td>
        <td className={ui.className("report-10-" + (row[1] + 7), "w")} data-native-key={"report-10-" + (row[1] + 7)}>
          {ui.text("report-10-" + (row[1] + 8), "Valves & instrumentation stockist (Secunderabad)")}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 9)}>{ui.text("report-10-" + (row[1] + 10), "Secunderabad")}</td>
        <td data-native-key={"report-10-" + (row[1] + 11)}>{ui.text("report-10-" + (row[1] + 12), row[5])}</td>
        <td className={ui.className("report-10-" + (row[1] + 13), "w")} data-native-key={"report-10-" + (row[1] + 13)}>
          {ui.text("report-10-" + (row[1] + 14), row[6])}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 15)}>{ui.text("report-10-" + (row[1] + 16), row[7])}</td>
        <td
          className={ui.className("report-10-" + (row[1] + 17), "r num")}
          data-native-key={"report-10-" + (row[1] + 17)}
        >
          {ui.text("report-10-" + (row[1] + 18), row[8])}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 19), "r num")}
          data-native-key={"report-10-" + (row[1] + 19)}
        >
          {ui.text("report-10-" + (row[1] + 20), row[9])}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 21), "r num")}
          data-native-key={"report-10-" + (row[1] + 21)}
        >
          {ui.text("report-10-" + (row[1] + 22), row[10])}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 23), "r num")}
          data-native-key={"report-10-" + (row[1] + 23)}
        >
          {ui.text("report-10-" + (row[1] + 24), row[11])}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 25)}>
          {ui.text("report-10-" + (row[1] + 26), "Sent to vendor")}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 27)}>{ui.text("report-10-" + (row[1] + 28), row[12])}</td>
        <td data-native-key={"report-10-" + (row[1] + 29)}></td>
        <td
          className={ui.className("report-10-" + (row[1] + 30), "r num")}
          data-native-key={"report-10-" + (row[1] + 30)}
        ></td>
        <td data-native-key={"report-10-" + (row[1] + 31)}>{ui.text("report-10-" + (row[1] + 32), "—")}</td>
        <td data-native-key={"report-10-" + (row[1] + 33)}>{ui.text("report-10-" + (row[1] + 34), row[13])}</td>
        <td data-native-key={"report-10-" + (row[1] + 35)}>{ui.text("report-10-" + (row[1] + 36), row[14])}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-10-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-10-" + row[1]}
        onClick={(event) => ui.activate("report-10-" + row[1], event)}
      >
        <td className={ui.className("report-10-" + (row[1] + 1), "stk")} data-native-key={"report-10-" + (row[1] + 1)}>
          {ui.text("report-10-" + (row[1] + 2), "PO-2026-217")}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 3), "stk stk2")}
          style={{ left: "0px" }}
          data-native-key={"report-10-" + (row[1] + 3)}
        >
          {ui.text("report-10-" + (row[1] + 4), "17-Aug-2026")}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 5)}>{ui.text("report-10-" + (row[1] + 6), "Aug-2026")}</td>
        <td className={ui.className("report-10-" + (row[1] + 7), "w")} data-native-key={"report-10-" + (row[1] + 7)}>
          {ui.text("report-10-" + (row[1] + 8), "Burner OEM – TBR")}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 9)}>{ui.text("report-10-" + (row[1] + 10), "Pune")}</td>
        <td data-native-key={"report-10-" + (row[1] + 11)}>{ui.text("report-10-" + (row[1] + 12), "Burners")}</td>
        <td className={ui.className("report-10-" + (row[1] + 13), "w")} data-native-key={"report-10-" + (row[1] + 13)}>
          {ui.text("report-10-" + (row[1] + 14), "Modulating gas burner 10,00,000 kcal TFH")}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 15)}>
          {ui.text("report-10-" + (row[1] + 16), "Unibic Biscuits")}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 17), "r num")}
          data-native-key={"report-10-" + (row[1] + 17)}
        >
          {ui.text("report-10-" + (row[1] + 18), "10")}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 19), "r num")}
          data-native-key={"report-10-" + (row[1] + 19)}
        >
          {ui.text("report-10-" + (row[1] + 20), "₹43.15 L")}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 21), "r num")}
          data-native-key={"report-10-" + (row[1] + 21)}
        >
          {ui.text("report-10-" + (row[1] + 22), "₹7.77 L")}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 23), "r num")}
          data-native-key={"report-10-" + (row[1] + 23)}
        >
          {ui.text("report-10-" + (row[1] + 24), "₹50.92 L")}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 25)}>
          <span
            className={ui.className("report-10-" + (row[1] + 26), "rv-pill")}
            style={{ background: "#E3F1E7", color: "#1B5E3F" }}
            data-native-key={"report-10-" + (row[1] + 26)}
          >
            {ui.text("report-10-" + (row[1] + 27), "Received")}
          </span>
        </td>
        <td data-native-key={"report-10-" + (row[1] + 28)}>{ui.text("report-10-" + (row[1] + 29), "16-Sep-2026")}</td>
        <td data-native-key={"report-10-" + (row[1] + 30)}>{ui.text("report-10-" + (row[1] + 31), "22-Sep-2026")}</td>
        <td
          className={ui.className("report-10-" + (row[1] + 32), "r num")}
          data-native-key={"report-10-" + (row[1] + 32)}
        >
          {ui.text("report-10-" + (row[1] + 33), "6")}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 34)}>
          <span
            className={ui.className("report-10-" + (row[1] + 35), "rv-pill")}
            style={{ background: "#FBE4E0", color: "#A3241F" }}
            data-native-key={"report-10-" + (row[1] + 35)}
          >
            {ui.text("report-10-" + (row[1] + 36), "Late")}
          </span>
        </td>
        <td data-native-key={"report-10-" + (row[1] + 37)}>{ui.text("report-10-" + (row[1] + 38), "Swapnil Rawal")}</td>
        <td data-native-key={"report-10-" + (row[1] + 39)}>
          {ui.text("report-10-" + (row[1] + 40), "Rajender Reddy")}
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-10-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-10-" + row[1]}
        onClick={(event) => ui.activate("report-10-" + row[1], event)}
      >
        <td className={ui.className("report-10-" + (row[1] + 1), "stk")} data-native-key={"report-10-" + (row[1] + 1)}>
          {ui.text("report-10-" + (row[1] + 2), row[2])}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 3), "stk stk2")}
          style={{ left: "0px" }}
          data-native-key={"report-10-" + (row[1] + 3)}
        >
          {ui.text("report-10-" + (row[1] + 4), row[3])}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 5)}>{ui.text("report-10-" + (row[1] + 6), row[4])}</td>
        <td className={ui.className("report-10-" + (row[1] + 7), "w")} data-native-key={"report-10-" + (row[1] + 7)}>
          {ui.text("report-10-" + (row[1] + 8), row[5])}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 9)}>{ui.text("report-10-" + (row[1] + 10), row[6])}</td>
        <td data-native-key={"report-10-" + (row[1] + 11)}>{ui.text("report-10-" + (row[1] + 12), row[7])}</td>
        <td className={ui.className("report-10-" + (row[1] + 13), "w")} data-native-key={"report-10-" + (row[1] + 13)}>
          {ui.text("report-10-" + (row[1] + 14), row[8])}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 15)}>{ui.text("report-10-" + (row[1] + 16), row[9])}</td>
        <td
          className={ui.className("report-10-" + (row[1] + 17), "r num")}
          data-native-key={"report-10-" + (row[1] + 17)}
        >
          {ui.text("report-10-" + (row[1] + 18), row[10])}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 19), "r num")}
          data-native-key={"report-10-" + (row[1] + 19)}
        >
          {ui.text("report-10-" + (row[1] + 20), row[11])}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 21), "r num")}
          data-native-key={"report-10-" + (row[1] + 21)}
        >
          {ui.text("report-10-" + (row[1] + 22), row[12])}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 23), "r num")}
          data-native-key={"report-10-" + (row[1] + 23)}
        >
          {ui.text("report-10-" + (row[1] + 24), row[13])}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 25)}>
          <span
            className={ui.className("report-10-" + (row[1] + 26), "rv-pill")}
            style={{ background: row[14], color: row[15] }}
            data-native-key={"report-10-" + (row[1] + 26)}
          >
            {ui.text("report-10-" + (row[1] + 27), row[16])}
          </span>
        </td>
        <td data-native-key={"report-10-" + (row[1] + 28)}>{ui.text("report-10-" + (row[1] + 29), row[17])}</td>
        <td data-native-key={"report-10-" + (row[1] + 30)}></td>
        <td
          className={ui.className("report-10-" + (row[1] + 31), "r num")}
          data-native-key={"report-10-" + (row[1] + 31)}
        ></td>
        <td data-native-key={"report-10-" + (row[1] + 32)}>{ui.text("report-10-" + (row[1] + 33), "—")}</td>
        <td data-native-key={"report-10-" + (row[1] + 34)}>{ui.text("report-10-" + (row[1] + 35), row[18])}</td>
        <td data-native-key={"report-10-" + (row[1] + 36)}>{ui.text("report-10-" + (row[1] + 37), row[19])}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-10-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-10-" + row[1]}
        onClick={(event) => ui.activate("report-10-" + row[1], event)}
      >
        <td className={ui.className("report-10-" + (row[1] + 1), "stk")} data-native-key={"report-10-" + (row[1] + 1)}>
          {ui.text("report-10-" + (row[1] + 2), row[2])}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 3), "stk stk2")}
          style={{ left: "0px" }}
          data-native-key={"report-10-" + (row[1] + 3)}
        >
          {ui.text("report-10-" + (row[1] + 4), row[3])}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 5)}>{ui.text("report-10-" + (row[1] + 6), row[4])}</td>
        <td className={ui.className("report-10-" + (row[1] + 7), "w")} data-native-key={"report-10-" + (row[1] + 7)}>
          {ui.text("report-10-" + (row[1] + 8), row[5])}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 9)}>{ui.text("report-10-" + (row[1] + 10), row[6])}</td>
        <td data-native-key={"report-10-" + (row[1] + 11)}>{ui.text("report-10-" + (row[1] + 12), row[7])}</td>
        <td className={ui.className("report-10-" + (row[1] + 13), "w")} data-native-key={"report-10-" + (row[1] + 13)}>
          {ui.text("report-10-" + (row[1] + 14), row[8])}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 15)}>{ui.text("report-10-" + (row[1] + 16), row[9])}</td>
        <td
          className={ui.className("report-10-" + (row[1] + 17), "r num")}
          data-native-key={"report-10-" + (row[1] + 17)}
        >
          {ui.text("report-10-" + (row[1] + 18), row[10])}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 19), "r num")}
          data-native-key={"report-10-" + (row[1] + 19)}
        >
          {ui.text("report-10-" + (row[1] + 20), row[11])}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 21), "r num")}
          data-native-key={"report-10-" + (row[1] + 21)}
        >
          {ui.text("report-10-" + (row[1] + 22), row[12])}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 23), "r num")}
          data-native-key={"report-10-" + (row[1] + 23)}
        >
          {ui.text("report-10-" + (row[1] + 24), row[13])}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 25)}>
          <span
            className={ui.className("report-10-" + (row[1] + 26), "rv-pill")}
            style={{ background: "#E3F1E7", color: "#1B5E3F" }}
            data-native-key={"report-10-" + (row[1] + 26)}
          >
            {ui.text("report-10-" + (row[1] + 27), "Received")}
          </span>
        </td>
        <td data-native-key={"report-10-" + (row[1] + 28)}>{ui.text("report-10-" + (row[1] + 29), row[14])}</td>
        <td data-native-key={"report-10-" + (row[1] + 30)}>{ui.text("report-10-" + (row[1] + 31), row[15])}</td>
        <td
          className={ui.className("report-10-" + (row[1] + 32), row[16])}
          data-native-key={"report-10-" + (row[1] + 32)}
        >
          {ui.text("report-10-" + (row[1] + 33), row[17])}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 34)}>
          <span
            className={ui.className("report-10-" + (row[1] + 35), "rv-pill")}
            style={{ background: row[18], color: row[19] }}
            data-native-key={"report-10-" + (row[1] + 35)}
          >
            {ui.text("report-10-" + (row[1] + 36), row[20])}
          </span>
        </td>
        <td data-native-key={"report-10-" + (row[1] + 37)}>{ui.text("report-10-" + (row[1] + 38), row[21])}</td>
        <td data-native-key={"report-10-" + (row[1] + 39)}>
          {ui.text("report-10-" + (row[1] + 40), "Rajender Reddy")}
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-10-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-10-" + row[1]}
        onClick={(event) => ui.activate("report-10-" + row[1], event)}
      >
        <td className={ui.className("report-10-" + (row[1] + 1), "stk")} data-native-key={"report-10-" + (row[1] + 1)}>
          {ui.text("report-10-" + (row[1] + 2), row[2])}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 3), "stk stk2")}
          style={{ left: "0px" }}
          data-native-key={"report-10-" + (row[1] + 3)}
        >
          {ui.text("report-10-" + (row[1] + 4), row[3])}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 5)}>{ui.text("report-10-" + (row[1] + 6), row[4])}</td>
        <td className={ui.className("report-10-" + (row[1] + 7), "w")} data-native-key={"report-10-" + (row[1] + 7)}>
          {ui.text("report-10-" + (row[1] + 8), "Valves & instrumentation stockist (Secunderabad)")}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 9)}>{ui.text("report-10-" + (row[1] + 10), "Secunderabad")}</td>
        <td data-native-key={"report-10-" + (row[1] + 11)}>{ui.text("report-10-" + (row[1] + 12), row[5])}</td>
        <td className={ui.className("report-10-" + (row[1] + 13), "w")} data-native-key={"report-10-" + (row[1] + 13)}>
          {ui.text("report-10-" + (row[1] + 14), row[6])}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 15)}>{ui.text("report-10-" + (row[1] + 16), row[7])}</td>
        <td
          className={ui.className("report-10-" + (row[1] + 17), "r num")}
          data-native-key={"report-10-" + (row[1] + 17)}
        >
          {ui.text("report-10-" + (row[1] + 18), row[8])}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 19), "r num")}
          data-native-key={"report-10-" + (row[1] + 19)}
        >
          {ui.text("report-10-" + (row[1] + 20), row[9])}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 21), "r num")}
          data-native-key={"report-10-" + (row[1] + 21)}
        >
          {ui.text("report-10-" + (row[1] + 22), row[10])}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 23), "r num")}
          data-native-key={"report-10-" + (row[1] + 23)}
        >
          {ui.text("report-10-" + (row[1] + 24), row[11])}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 25)}>
          <span
            className={ui.className("report-10-" + (row[1] + 26), "rv-pill")}
            style={{ background: "#E3F1E7", color: "#1B5E3F" }}
            data-native-key={"report-10-" + (row[1] + 26)}
          >
            {ui.text("report-10-" + (row[1] + 27), "Received")}
          </span>
        </td>
        <td data-native-key={"report-10-" + (row[1] + 28)}>{ui.text("report-10-" + (row[1] + 29), row[12])}</td>
        <td data-native-key={"report-10-" + (row[1] + 30)}>{ui.text("report-10-" + (row[1] + 31), row[13])}</td>
        <td
          className={ui.className("report-10-" + (row[1] + 32), "r num")}
          data-native-key={"report-10-" + (row[1] + 32)}
        >
          {ui.text("report-10-" + (row[1] + 33), row[14])}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 34)}>
          <span
            className={ui.className("report-10-" + (row[1] + 35), "rv-pill")}
            style={{ background: row[15], color: row[16] }}
            data-native-key={"report-10-" + (row[1] + 35)}
          >
            {ui.text("report-10-" + (row[1] + 36), row[17])}
          </span>
        </td>
        <td data-native-key={"report-10-" + (row[1] + 37)}>{ui.text("report-10-" + (row[1] + 38), row[18])}</td>
        <td data-native-key={"report-10-" + (row[1] + 39)}>
          {ui.text("report-10-" + (row[1] + 40), "Naveen Kumar S")}
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-10-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-10-" + row[1]}
        onClick={(event) => ui.activate("report-10-" + row[1], event)}
      >
        <td className={ui.className("report-10-" + (row[1] + 1), "stk")} data-native-key={"report-10-" + (row[1] + 1)}>
          {ui.text("report-10-" + (row[1] + 2), "PO-2026-203")}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 3), "stk stk2")}
          style={{ left: "0px" }}
          data-native-key={"report-10-" + (row[1] + 3)}
        >
          {ui.text("report-10-" + (row[1] + 4), "29-Sep-2026")}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 5)}>{ui.text("report-10-" + (row[1] + 6), "Sep-2026")}</td>
        <td className={ui.className("report-10-" + (row[1] + 7), "w")} data-native-key={"report-10-" + (row[1] + 7)}>
          {ui.text("report-10-" + (row[1] + 8), "Valves & instrumentation stockist (Secunderabad)")}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 9)}>{ui.text("report-10-" + (row[1] + 10), "Secunderabad")}</td>
        <td data-native-key={"report-10-" + (row[1] + 11)}>
          {ui.text("report-10-" + (row[1] + 12), "Filters & strainers")}
        </td>
        <td className={ui.className("report-10-" + (row[1] + 13), "w")} data-native-key={"report-10-" + (row[1] + 13)}>
          {ui.text("report-10-" + (row[1] + 14), "Y Strainer 25MM 300# Flanged")}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 15)}>
          {ui.text("report-10-" + (row[1] + 16), "Sheela Foam Limited")}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 17), "r num")}
          data-native-key={"report-10-" + (row[1] + 17)}
        >
          {ui.text("report-10-" + (row[1] + 18), "2")}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 19), "r num")}
          data-native-key={"report-10-" + (row[1] + 19)}
        >
          {ui.text("report-10-" + (row[1] + 20), "₹4,919")}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 21), "r num")}
          data-native-key={"report-10-" + (row[1] + 21)}
        >
          {ui.text("report-10-" + (row[1] + 22), "₹885")}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 23), "r num")}
          data-native-key={"report-10-" + (row[1] + 23)}
        >
          {ui.text("report-10-" + (row[1] + 24), "₹5,804")}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 25)}>
          {ui.text("report-10-" + (row[1] + 26), "Partly received")}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 27)}>{ui.text("report-10-" + (row[1] + 28), "13-Oct-2026")}</td>
        <td data-native-key={"report-10-" + (row[1] + 29)}>{ui.text("report-10-" + (row[1] + 30), "13-Oct-2026")}</td>
        <td
          className={ui.className("report-10-" + (row[1] + 31), "r num")}
          data-native-key={"report-10-" + (row[1] + 31)}
        >
          {ui.text("report-10-" + (row[1] + 32), "0")}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 33)}>
          <span
            className={ui.className("report-10-" + (row[1] + 34), "rv-pill")}
            style={{ background: "#E3F1E7", color: "#1B5E3F" }}
            data-native-key={"report-10-" + (row[1] + 34)}
          >
            {ui.text("report-10-" + (row[1] + 35), "On time")}
          </span>
        </td>
        <td data-native-key={"report-10-" + (row[1] + 36)}>{ui.text("report-10-" + (row[1] + 37), "Swapnil Rawal")}</td>
        <td data-native-key={"report-10-" + (row[1] + 38)}>
          {ui.text("report-10-" + (row[1] + 39), "Naveen Kumar S")}
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-10-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-10-" + row[1]}
        onClick={(event) => ui.activate("report-10-" + row[1], event)}
      >
        <td className={ui.className("report-10-" + (row[1] + 1), "stk")} data-native-key={"report-10-" + (row[1] + 1)}>
          {ui.text("report-10-" + (row[1] + 2), row[2])}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 3), "stk stk2")}
          style={{ left: "0px" }}
          data-native-key={"report-10-" + (row[1] + 3)}
        >
          {ui.text("report-10-" + (row[1] + 4), row[3])}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 5)}>{ui.text("report-10-" + (row[1] + 6), row[4])}</td>
        <td className={ui.className("report-10-" + (row[1] + 7), "w")} data-native-key={"report-10-" + (row[1] + 7)}>
          {ui.text("report-10-" + (row[1] + 8), "Valves & instrumentation stockist (Secunderabad)")}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 9)}>{ui.text("report-10-" + (row[1] + 10), "Secunderabad")}</td>
        <td data-native-key={"report-10-" + (row[1] + 11)}>{ui.text("report-10-" + (row[1] + 12), row[5])}</td>
        <td className={ui.className("report-10-" + (row[1] + 13), "w")} data-native-key={"report-10-" + (row[1] + 13)}>
          {ui.text("report-10-" + (row[1] + 14), row[6])}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 15)}>
          {ui.text("report-10-" + (row[1] + 16), "Karachi Bakery")}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 17), "r num")}
          data-native-key={"report-10-" + (row[1] + 17)}
        >
          {ui.text("report-10-" + (row[1] + 18), row[7])}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 19), "r num")}
          data-native-key={"report-10-" + (row[1] + 19)}
        >
          {ui.text("report-10-" + (row[1] + 20), row[8])}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 21), "r num")}
          data-native-key={"report-10-" + (row[1] + 21)}
        >
          {ui.text("report-10-" + (row[1] + 22), row[9])}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 23), "r num")}
          data-native-key={"report-10-" + (row[1] + 23)}
        >
          {ui.text("report-10-" + (row[1] + 24), row[10])}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 25)}>
          <span
            className={ui.className("report-10-" + (row[1] + 26), "rv-pill")}
            style={{ background: row[11], color: row[12] }}
            data-native-key={"report-10-" + (row[1] + 26)}
          >
            {ui.text("report-10-" + (row[1] + 27), row[13])}
          </span>
        </td>
        <td data-native-key={"report-10-" + (row[1] + 28)}>{ui.text("report-10-" + (row[1] + 29), row[14])}</td>
        <td data-native-key={"report-10-" + (row[1] + 30)}></td>
        <td
          className={ui.className("report-10-" + (row[1] + 31), "r num")}
          data-native-key={"report-10-" + (row[1] + 31)}
        ></td>
        <td data-native-key={"report-10-" + (row[1] + 32)}>{ui.text("report-10-" + (row[1] + 33), "—")}</td>
        <td data-native-key={"report-10-" + (row[1] + 34)}>{ui.text("report-10-" + (row[1] + 35), row[15])}</td>
        <td data-native-key={"report-10-" + (row[1] + 36)}>
          {ui.text("report-10-" + (row[1] + 37), "Naveen Kumar S")}
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-10-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-10-" + row[1]}
        onClick={(event) => ui.activate("report-10-" + row[1], event)}
      >
        <td className={ui.className("report-10-" + (row[1] + 1), "stk")} data-native-key={"report-10-" + (row[1] + 1)}>
          {ui.text("report-10-" + (row[1] + 2), row[2])}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 3), "stk stk2")}
          style={{ left: "0px" }}
          data-native-key={"report-10-" + (row[1] + 3)}
        >
          {ui.text("report-10-" + (row[1] + 4), row[3])}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 5)}>{ui.text("report-10-" + (row[1] + 6), "Nov-2026")}</td>
        <td className={ui.className("report-10-" + (row[1] + 7), "w")} data-native-key={"report-10-" + (row[1] + 7)}>
          {ui.text("report-10-" + (row[1] + 8), row[4])}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 9)}>{ui.text("report-10-" + (row[1] + 10), row[5])}</td>
        <td data-native-key={"report-10-" + (row[1] + 11)}>{ui.text("report-10-" + (row[1] + 12), row[6])}</td>
        <td className={ui.className("report-10-" + (row[1] + 13), "w")} data-native-key={"report-10-" + (row[1] + 13)}>
          {ui.text("report-10-" + (row[1] + 14), row[7])}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 15)}>{ui.text("report-10-" + (row[1] + 16), row[8])}</td>
        <td
          className={ui.className("report-10-" + (row[1] + 17), "r num")}
          data-native-key={"report-10-" + (row[1] + 17)}
        >
          {ui.text("report-10-" + (row[1] + 18), row[9])}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 19), "r num")}
          data-native-key={"report-10-" + (row[1] + 19)}
        >
          {ui.text("report-10-" + (row[1] + 20), row[10])}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 21), "r num")}
          data-native-key={"report-10-" + (row[1] + 21)}
        >
          {ui.text("report-10-" + (row[1] + 22), row[11])}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 23), "r num")}
          data-native-key={"report-10-" + (row[1] + 23)}
        >
          {ui.text("report-10-" + (row[1] + 24), row[12])}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 25)}>{ui.text("report-10-" + (row[1] + 26), "Draft")}</td>
        <td data-native-key={"report-10-" + (row[1] + 27)}>{ui.text("report-10-" + (row[1] + 28), row[13])}</td>
        <td data-native-key={"report-10-" + (row[1] + 29)}></td>
        <td
          className={ui.className("report-10-" + (row[1] + 30), "r num")}
          data-native-key={"report-10-" + (row[1] + 30)}
        ></td>
        <td data-native-key={"report-10-" + (row[1] + 31)}>{ui.text("report-10-" + (row[1] + 32), "—")}</td>
        <td data-native-key={"report-10-" + (row[1] + 33)}>{ui.text("report-10-" + (row[1] + 34), row[14])}</td>
        <td data-native-key={"report-10-" + (row[1] + 35)}>{ui.text("report-10-" + (row[1] + 36), row[15])}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("report-10-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"report-10-" + row[1]}
        onClick={(event) => ui.activate("report-10-" + row[1], event)}
      >
        <td className={ui.className("report-10-" + (row[1] + 1), "stk")} data-native-key={"report-10-" + (row[1] + 1)}>
          {ui.text("report-10-" + (row[1] + 2), "PO-2026-155")}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 3), "stk stk2")}
          style={{ left: "0px" }}
          data-native-key={"report-10-" + (row[1] + 3)}
        >
          {ui.text("report-10-" + (row[1] + 4), "27-Nov-2026")}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 5)}>{ui.text("report-10-" + (row[1] + 6), "Nov-2026")}</td>
        <td className={ui.className("report-10-" + (row[1] + 7), "w")} data-native-key={"report-10-" + (row[1] + 7)}>
          {ui.text("report-10-" + (row[1] + 8), "Burner OEM – TBR")}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 9)}>{ui.text("report-10-" + (row[1] + 10), "Pune")}</td>
        <td data-native-key={"report-10-" + (row[1] + 11)}>{ui.text("report-10-" + (row[1] + 12), "Burners")}</td>
        <td className={ui.className("report-10-" + (row[1] + 13), "w")} data-native-key={"report-10-" + (row[1] + 13)}>
          {ui.text("report-10-" + (row[1] + 14), "Modulating gas burner 10,00,000 kcal TFH")}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 15)}>
          {ui.text("report-10-" + (row[1] + 16), "Telangana Foods")}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 17), "r num")}
          data-native-key={"report-10-" + (row[1] + 17)}
        >
          {ui.text("report-10-" + (row[1] + 18), "1")}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 19), "r num")}
          data-native-key={"report-10-" + (row[1] + 19)}
        >
          {ui.text("report-10-" + (row[1] + 20), "₹4.29 L")}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 21), "r num")}
          data-native-key={"report-10-" + (row[1] + 21)}
        >
          {ui.text("report-10-" + (row[1] + 22), "₹77,205")}
        </td>
        <td
          className={ui.className("report-10-" + (row[1] + 23), "r num")}
          data-native-key={"report-10-" + (row[1] + 23)}
        >
          {ui.text("report-10-" + (row[1] + 24), "₹5.06 L")}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 25)}>
          {ui.text("report-10-" + (row[1] + 26), "Sent to vendor")}
        </td>
        <td data-native-key={"report-10-" + (row[1] + 27)}>{ui.text("report-10-" + (row[1] + 28), "18-Dec-2026")}</td>
        <td data-native-key={"report-10-" + (row[1] + 29)}></td>
        <td
          className={ui.className("report-10-" + (row[1] + 30), "r num")}
          data-native-key={"report-10-" + (row[1] + 30)}
        ></td>
        <td data-native-key={"report-10-" + (row[1] + 31)}>{ui.text("report-10-" + (row[1] + 32), "—")}</td>
        <td data-native-key={"report-10-" + (row[1] + 33)}>{ui.text("report-10-" + (row[1] + 34), "Dhiraj")}</td>
        <td data-native-key={"report-10-" + (row[1] + 35)}>
          {ui.text("report-10-" + (row[1] + 36), "Rajender Reddy")}
        </td>
      </tr>
    ),
]
