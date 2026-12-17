// Row renderers for this screen. Each entry in data.json is [variant, keyBase, ...values]:
// `variant` picks the layout below, `keyBase` is the ui key of the row's first element and
// the remaining values fill the cells. Keys are kept identical to the original design.
// These are plain render functions (not components) on purpose: ui.rows() reads the rows' children.

export const renderAItem1 = [
  (ui, row) => (
    <a
      key={row[1]}
      href={"#"}
      data-pft={"over"}
      className={ui.className("people-detail-" + row[1], "on")}
      data-native-key={"people-detail-" + row[1]}
      onClick={(event) => ui.activate("people-detail-" + row[1], event)}
    >
      {ui.text("people-detail-" + (row[1] + 1), "Overview")}
    </a>
  ),
  (ui, row) => (
    <a
      key={row[1]}
      href={"#"}
      data-pft={row[2]}
      data-native-key={"people-detail-" + row[1]}
      onClick={(event) => ui.activate("people-detail-" + row[1], event)}
    >
      {ui.text("people-detail-" + (row[1] + 1), row[3])}
    </a>
  ),
]

export const renderDivItem2 = [
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("people-detail-" + row[1], "v4kp sm static")}
      data-native-key={"people-detail-" + row[1]}
    >
      <small data-native-key={"people-detail-" + (row[1] + 1)}>
        {ui.text("people-detail-" + (row[1] + 2), row[2])}
      </small>
      <b data-native-key={"people-detail-" + (row[1] + 3)}>{ui.text("people-detail-" + (row[1] + 4), row[3])}</b>
      <div
        className={ui.className("people-detail-" + (row[1] + 5), "note")}
        data-native-key={"people-detail-" + (row[1] + 5)}
      >
        {ui.text("people-detail-" + (row[1] + 6), row[4])}
      </div>
    </div>
  ),
]

export const renderDivItem3 = [
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("people-detail-" + row[1], "v4kp sm static")}
      data-native-key={"people-detail-" + row[1]}
    >
      <small data-native-key={"people-detail-" + (row[1] + 1)}>
        {ui.text("people-detail-" + (row[1] + 2), row[2])}
      </small>
      <b data-native-key={"people-detail-" + (row[1] + 3)}>{ui.text("people-detail-" + (row[1] + 4), row[3])}</b>
    </div>
  ),
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("people-detail-" + row[1], "v4kp sm static")}
      data-native-key={"people-detail-" + row[1]}
    >
      <small data-native-key={"people-detail-" + (row[1] + 1)}>{ui.text("people-detail-" + (row[1] + 2), "Won")}</small>
      <b data-native-key={"people-detail-" + (row[1] + 3)}>{ui.text("people-detail-" + (row[1] + 4), "9")}</b>
    </div>
  ),
]

export const renderDivItem4 = [
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("people-detail-" + row[1], "v4ch")}
      data-native-key={"people-detail-" + row[1]}
    >
      <h3
        data-native-key={"people-detail-" + (row[1] + 1)}
        onClick={(event) => ui.fold("people-detail-" + (row[1] + 1), event)}
      >
        {ui.text("people-detail-" + (row[1] + 2), "Leads owned · 14")}
      </h3>
      <a
        href={"#"}
        className={ui.className("people-detail-" + (row[1] + 3), "v4l")}
        data-pfopen={"lead-followups"}
        data-native-key={"people-detail-" + (row[1] + 3)}
        onClick={(event) => ui.activate("people-detail-" + (row[1] + 3), event)}
      >
        {ui.text("people-detail-" + (row[1] + 4), "Follow-ups →")}
      </a>
    </div>
  ),
  (ui, row) => (
    <a
      key={row[1]}
      href={"#"}
      className={ui.className("people-detail-" + row[1], "v4wk")}
      data-pflead={row[2]}
      data-native-key={"people-detail-" + row[1]}
      onClick={(event) => ui.activate("people-detail-" + row[1], event)}
    >
      <span
        className={ui.className("people-detail-" + (row[1] + 1), "v4wd")}
        data-native-key={"people-detail-" + (row[1] + 1)}
      >
        <svg
          width={"14"}
          height={"14"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key={"people-detail-" + (row[1] + 2)}
        >
          <circle cx={"12"} cy={"12"} r={"9"} data-native-key={"people-detail-" + (row[1] + 3)}></circle>
          <circle cx={"12"} cy={"12"} r={"5"} data-native-key={"people-detail-" + (row[1] + 4)}></circle>
          <circle cx={"12"} cy={"12"} r={"1.5"} data-native-key={"people-detail-" + (row[1] + 5)}></circle>
        </svg>
      </span>
      <span data-native-key={"people-detail-" + (row[1] + 6)}>
        <b data-native-key={"people-detail-" + (row[1] + 7)}>{ui.text("people-detail-" + (row[1] + 8), row[3])}</b>
        {ui.text("people-detail-" + (row[1] + 9), row[4])}
      </span>
    </a>
  ),
  (ui, row) => (
    <a
      key={row[1]}
      href={"#"}
      className={ui.className("people-detail-" + row[1], "v4wk")}
      data-pflead={row[2]}
      data-native-key={"people-detail-" + row[1]}
      onClick={(event) => ui.activate("people-detail-" + row[1], event)}
    >
      <span
        className={ui.className("people-detail-" + (row[1] + 1), "v4wd")}
        data-native-key={"people-detail-" + (row[1] + 1)}
      >
        <svg
          width={"14"}
          height={"14"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key={"people-detail-" + (row[1] + 2)}
        >
          <circle cx={"12"} cy={"12"} r={"9"} data-native-key={"people-detail-" + (row[1] + 3)}></circle>
          <circle cx={"12"} cy={"12"} r={"5"} data-native-key={"people-detail-" + (row[1] + 4)}></circle>
          <circle cx={"12"} cy={"12"} r={"1.5"} data-native-key={"people-detail-" + (row[1] + 5)}></circle>
        </svg>
      </span>
      <span data-native-key={"people-detail-" + (row[1] + 6)}>
        <b data-native-key={"people-detail-" + (row[1] + 7)}>{ui.text("people-detail-" + (row[1] + 8), row[3])}</b>
        {ui.text("people-detail-" + (row[1] + 9), row[4])}
        <span
          className={ui.className("people-detail-" + (row[1] + 10), "v4att r")}
          data-native-key={"people-detail-" + (row[1] + 10)}
        >
          {ui.text("people-detail-" + (row[1] + 11), "overdue")}
        </span>
      </span>
    </a>
  ),
  (ui, row) => (
    <a
      key={row[1]}
      href={"#"}
      className={ui.className("people-detail-" + row[1], "v4wk")}
      data-pflead={row[2]}
      data-native-key={"people-detail-" + row[1]}
      onClick={(event) => ui.activate("people-detail-" + row[1], event)}
    >
      <span
        className={ui.className("people-detail-" + (row[1] + 1), "v4wd")}
        data-native-key={"people-detail-" + (row[1] + 1)}
      >
        <svg
          width={"14"}
          height={"14"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key={"people-detail-" + (row[1] + 2)}
        >
          <circle cx={"12"} cy={"12"} r={"9"} data-native-key={"people-detail-" + (row[1] + 3)}></circle>
          <circle cx={"12"} cy={"12"} r={"5"} data-native-key={"people-detail-" + (row[1] + 4)}></circle>
          <circle cx={"12"} cy={"12"} r={"1.5"} data-native-key={"people-detail-" + (row[1] + 5)}></circle>
        </svg>
      </span>
      <span data-native-key={"people-detail-" + (row[1] + 6)}>
        <b data-native-key={"people-detail-" + (row[1] + 7)}>{ui.text("people-detail-" + (row[1] + 8), row[3])}</b>
        {ui.text("people-detail-" + (row[1] + 9), row[4])}
      </span>
    </a>
  ),
]

export const renderRectItem5 = [
  (ui, row) => (
    <rect
      key={row[1]}
      x={row[2]}
      y={row[3]}
      width={"7"}
      height={"7"}
      data-native-key={"people-detail-" + row[1]}
    ></rect>
  ),
]

export const renderPathItem6 = [
  (ui, row) => <path key={row[1]} d={"M3 3v18h18"} data-native-key={"people-detail-" + row[1]}></path>,
  (ui, row) => (
    <rect
      key={row[1]}
      x={row[2]}
      y={row[3]}
      width={"3"}
      height={row[4]}
      data-native-key={"people-detail-" + row[1]}
    ></rect>
  ),
]

export const renderAItem7 = [
  (ui, row) => (
    <a
      key={row[1]}
      href={"#"}
      data-pft={"over"}
      className={ui.className("people-detail-" + row[1], "on")}
      data-native-key={"people-detail-" + row[1]}
      onClick={(event) => ui.activate("people-detail-" + row[1], event)}
    >
      {ui.text("people-detail-" + (row[1] + 1), "Overview")}
    </a>
  ),
  (ui, row) => (
    <a
      key={row[1]}
      href={"#"}
      data-pft={row[2]}
      data-native-key={"people-detail-" + row[1]}
      onClick={(event) => ui.activate("people-detail-" + row[1], event)}
    >
      {ui.text("people-detail-" + (row[1] + 1), row[3])}
    </a>
  ),
]

export const renderDivItem8 = [
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("people-detail-" + row[1], "v4kp sm static")}
      data-native-key={"people-detail-" + row[1]}
    >
      <small data-native-key={"people-detail-" + (row[1] + 1)}>
        {ui.text("people-detail-" + (row[1] + 2), row[2])}
      </small>
      <b data-native-key={"people-detail-" + (row[1] + 3)}>{ui.text("people-detail-" + (row[1] + 4), row[3])}</b>
      <div
        className={ui.className("people-detail-" + (row[1] + 5), "note")}
        data-native-key={"people-detail-" + (row[1] + 5)}
      >
        {ui.text("people-detail-" + (row[1] + 6), row[4])}
      </div>
    </div>
  ),
]

export const renderDivItem9 = [
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("people-detail-" + row[1], "v4kp sm static")}
      data-native-key={"people-detail-" + row[1]}
    >
      <small data-native-key={"people-detail-" + (row[1] + 1)}>
        {ui.text("people-detail-" + (row[1] + 2), row[2])}
      </small>
      <b data-native-key={"people-detail-" + (row[1] + 3)}>{ui.text("people-detail-" + (row[1] + 4), row[3])}</b>
    </div>
  ),
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("people-detail-" + row[1], "v4kp sm static")}
      data-native-key={"people-detail-" + row[1]}
    >
      <small data-native-key={"people-detail-" + (row[1] + 1)}>{ui.text("people-detail-" + (row[1] + 2), "Won")}</small>
      <b data-native-key={"people-detail-" + (row[1] + 3)}>{ui.text("people-detail-" + (row[1] + 4), "9")}</b>
    </div>
  ),
]

export const renderDivItem10 = [
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("people-detail-" + row[1], "v4ch")}
      data-native-key={"people-detail-" + row[1]}
    >
      <h3
        data-native-key={"people-detail-" + (row[1] + 1)}
        onClick={(event) => ui.fold("people-detail-" + (row[1] + 1), event)}
      >
        {ui.text("people-detail-" + (row[1] + 2), "Leads owned · 14")}
      </h3>
      <a
        href={"#"}
        className={ui.className("people-detail-" + (row[1] + 3), "v4l")}
        data-pfopen={"lead-followups"}
        data-native-key={"people-detail-" + (row[1] + 3)}
        onClick={(event) => ui.activate("people-detail-" + (row[1] + 3), event)}
      >
        {ui.text("people-detail-" + (row[1] + 4), "Follow-ups →")}
      </a>
    </div>
  ),
  (ui, row) => (
    <a
      key={row[1]}
      href={"#"}
      className={ui.className("people-detail-" + row[1], "v4wk")}
      data-pflead={row[2]}
      data-native-key={"people-detail-" + row[1]}
      onClick={(event) => ui.activate("people-detail-" + row[1], event)}
    >
      <span
        className={ui.className("people-detail-" + (row[1] + 1), "v4wd")}
        data-native-key={"people-detail-" + (row[1] + 1)}
      >
        <svg
          width={"14"}
          height={"14"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key={"people-detail-" + (row[1] + 2)}
        >
          <circle cx={"12"} cy={"12"} r={"9"} data-native-key={"people-detail-" + (row[1] + 3)}></circle>
          <circle cx={"12"} cy={"12"} r={"5"} data-native-key={"people-detail-" + (row[1] + 4)}></circle>
          <circle cx={"12"} cy={"12"} r={"1.5"} data-native-key={"people-detail-" + (row[1] + 5)}></circle>
        </svg>
      </span>
      <span data-native-key={"people-detail-" + (row[1] + 6)}>
        <b data-native-key={"people-detail-" + (row[1] + 7)}>{ui.text("people-detail-" + (row[1] + 8), row[3])}</b>
        {ui.text("people-detail-" + (row[1] + 9), row[4])}
      </span>
    </a>
  ),
  (ui, row) => (
    <a
      key={row[1]}
      href={"#"}
      className={ui.className("people-detail-" + row[1], "v4wk")}
      data-pflead={row[2]}
      data-native-key={"people-detail-" + row[1]}
      onClick={(event) => ui.activate("people-detail-" + row[1], event)}
    >
      <span
        className={ui.className("people-detail-" + (row[1] + 1), "v4wd")}
        data-native-key={"people-detail-" + (row[1] + 1)}
      >
        <svg
          width={"14"}
          height={"14"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key={"people-detail-" + (row[1] + 2)}
        >
          <circle cx={"12"} cy={"12"} r={"9"} data-native-key={"people-detail-" + (row[1] + 3)}></circle>
          <circle cx={"12"} cy={"12"} r={"5"} data-native-key={"people-detail-" + (row[1] + 4)}></circle>
          <circle cx={"12"} cy={"12"} r={"1.5"} data-native-key={"people-detail-" + (row[1] + 5)}></circle>
        </svg>
      </span>
      <span data-native-key={"people-detail-" + (row[1] + 6)}>
        <b data-native-key={"people-detail-" + (row[1] + 7)}>{ui.text("people-detail-" + (row[1] + 8), row[3])}</b>
        {ui.text("people-detail-" + (row[1] + 9), row[4])}
        <span
          className={ui.className("people-detail-" + (row[1] + 10), "v4att r")}
          data-native-key={"people-detail-" + (row[1] + 10)}
        >
          {ui.text("people-detail-" + (row[1] + 11), "overdue")}
        </span>
      </span>
    </a>
  ),
  (ui, row) => (
    <a
      key={row[1]}
      href={"#"}
      className={ui.className("people-detail-" + row[1], "v4wk")}
      data-pflead={row[2]}
      data-native-key={"people-detail-" + row[1]}
      onClick={(event) => ui.activate("people-detail-" + row[1], event)}
    >
      <span
        className={ui.className("people-detail-" + (row[1] + 1), "v4wd")}
        data-native-key={"people-detail-" + (row[1] + 1)}
      >
        <svg
          width={"14"}
          height={"14"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key={"people-detail-" + (row[1] + 2)}
        >
          <circle cx={"12"} cy={"12"} r={"9"} data-native-key={"people-detail-" + (row[1] + 3)}></circle>
          <circle cx={"12"} cy={"12"} r={"5"} data-native-key={"people-detail-" + (row[1] + 4)}></circle>
          <circle cx={"12"} cy={"12"} r={"1.5"} data-native-key={"people-detail-" + (row[1] + 5)}></circle>
        </svg>
      </span>
      <span data-native-key={"people-detail-" + (row[1] + 6)}>
        <b data-native-key={"people-detail-" + (row[1] + 7)}>{ui.text("people-detail-" + (row[1] + 8), row[3])}</b>
        {ui.text("people-detail-" + (row[1] + 9), row[4])}
      </span>
    </a>
  ),
]
