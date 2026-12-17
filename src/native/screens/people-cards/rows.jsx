// Row renderers for this screen. Each entry in data.json is [variant, keyBase, ...values]:
// `variant` picks the layout below, `keyBase` is the ui key of the row's first element and
// the remaining values fill the cells. Keys are kept identical to the original design.
// These are plain render functions (not components) on purpose: ui.rows() reads the rows' children.

export const renderAItem1 = [
  (ui, row) => (
    <a
      key={row[1]}
      href={"#"}
      className={ui.className("people-cards-" + row[1], "v4kp sm")}
      data-ppgo={row[2]}
      data-native-key={"people-cards-" + row[1]}
      onClick={(event) => ui.activate("people-cards-" + row[1], event)}
    >
      <small data-native-key={"people-cards-" + (row[1] + 1)}>{ui.text("people-cards-" + (row[1] + 2), row[3])}</small>
      <b
        className={ui.className("people-cards-" + (row[1] + 3), row[4])}
        data-native-key={"people-cards-" + (row[1] + 3)}
      >
        {ui.text("people-cards-" + (row[1] + 4), row[5])}
      </b>
    </a>
  ),
  (ui, row) => (
    <a
      key={row[1]}
      href={"#"}
      className={ui.className("people-cards-" + row[1], "v4kp sm")}
      data-ppgo={row[2]}
      data-native-key={"people-cards-" + row[1]}
      onClick={(event) => ui.activate("people-cards-" + row[1], event)}
    >
      <small data-native-key={"people-cards-" + (row[1] + 1)}>{ui.text("people-cards-" + (row[1] + 2), row[3])}</small>
      <b
        className={ui.className("people-cards-" + (row[1] + 3), row[4])}
        data-native-key={"people-cards-" + (row[1] + 3)}
      >
        {ui.text("people-cards-" + (row[1] + 4), row[5])}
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
      data-native-key={"people-cards-" + row[1]}
    ></rect>
  ),
  (ui, row) => <path key={row[1]} d={"M12 7v4M5 16v-3h14v3"} data-native-key={"people-cards-" + row[1]}></path>,
]

export const renderButtonItem3 = [
  (ui, row) => (
    <button
      key={row[1]}
      className={ui.className("people-cards-" + row[1], row[2])}
      data-pprole={row[3]}
      type={"button"}
      data-native-key={"people-cards-" + row[1]}
      onClick={(event) => ui.activate("people-cards-" + row[1], event)}
    >
      {ui.text("people-cards-" + (row[1] + 1), row[4])}
    </button>
  ),
  (ui, row) => (
    <select
      key={row[1]}
      className={ui.className("people-cards-" + row[1], "sel")}
      id={"ppoff"}
      data-native-key={"people-cards-" + row[1]}
      value={ui.value("people-cards-" + row[1], "All")}
      onChange={(event) => ui.change("people-cards-" + row[1], event.target.value, event)}
    >
      <option data-native-key={"people-cards-" + (row[1] + 1)}>
        {ui.text("people-cards-" + (row[1] + 2), "All offices")}
      </option>
      <option data-native-key={"people-cards-" + (row[1] + 3)}>
        {ui.text("people-cards-" + (row[1] + 4), "Head office · LB Nagar")}
      </option>
      <option data-native-key={"people-cards-" + (row[1] + 5)}>
        {ui.text("people-cards-" + (row[1] + 6), "Jeedimetla branch")}
      </option>
      <option data-native-key={"people-cards-" + (row[1] + 7)}>
        {ui.text("people-cards-" + (row[1] + 8), "Pashamylaram Site Office")}
      </option>
    </select>
  ),
  (ui, row) => (
    <span
      key={row[1]}
      className={ui.className("people-cards-" + row[1], "seg")}
      style={{ marginLeft: "auto" }}
      data-native-key={"people-cards-" + row[1]}
    >
      <button
        data-ppview={"table"}
        type={"button"}
        data-native-key={"people-cards-" + (row[1] + 1)}
        onClick={(event) => ui.activate("people-cards-" + (row[1] + 1), event)}
      >
        <svg
          width={"13"}
          height={"13"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key={"people-cards-" + (row[1] + 2)}
        >
          <path d={"M4 6h16M4 12h16M4 18h16"} data-native-key={"people-cards-" + (row[1] + 3)}></path>
        </svg>
        {ui.text("people-cards-" + (row[1] + 4), " Table")}
      </button>
      <button
        data-ppview={"cards"}
        className={ui.className("people-cards-" + (row[1] + 5), "on")}
        type={"button"}
        data-native-key={"people-cards-" + (row[1] + 5)}
        onClick={(event) => ui.activate("people-cards-" + (row[1] + 5), event)}
      >
        <svg
          width={"13"}
          height={"13"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key={"people-cards-" + (row[1] + 6)}
        >
          <rect
            x={"4"}
            y={"4"}
            width={"7"}
            height={"7"}
            rx={"1"}
            data-native-key={"people-cards-" + (row[1] + 7)}
          ></rect>
          <rect
            x={"13"}
            y={"4"}
            width={"7"}
            height={"7"}
            rx={"1"}
            data-native-key={"people-cards-" + (row[1] + 8)}
          ></rect>
          <rect
            x={"4"}
            y={"13"}
            width={"7"}
            height={"7"}
            rx={"1"}
            data-native-key={"people-cards-" + (row[1] + 9)}
          ></rect>
          <rect
            x={"13"}
            y={"13"}
            width={"7"}
            height={"7"}
            rx={"1"}
            data-native-key={"people-cards-" + (row[1] + 10)}
          ></rect>
        </svg>
        {ui.text("people-cards-" + (row[1] + 11), " Cards")}
      </button>
    </span>
  ),
]

export const renderAItem4 = [
  (ui, row) => (
    <a
      key={row[1]}
      href={"#"}
      className={ui.className("people-cards-" + row[1], "v4pc")}
      data-ppp={row[2]}
      data-native-key={"people-cards-" + row[1]}
      onClick={(event) => ui.activate("people-cards-" + row[1], event)}
    >
      <span
        className={ui.className("people-cards-" + (row[1] + 1), "avt")}
        title={row[3]}
        style={{ background: row[4], width: "44px", height: "44px", fontSize: "17px" }}
        data-native-key={"people-cards-" + (row[1] + 1)}
      >
        {ui.text("people-cards-" + (row[1] + 2), row[5])}
      </span>
      <b data-native-key={"people-cards-" + (row[1] + 3)}>{ui.text("people-cards-" + (row[1] + 4), row[6])}</b>
      <small data-native-key={"people-cards-" + (row[1] + 5)}>{ui.text("people-cards-" + (row[1] + 6), row[7])}</small>
      <small data-native-key={"people-cards-" + (row[1] + 7)}>{ui.text("people-cards-" + (row[1] + 8), row[8])}</small>
      <span
        className={ui.className("people-cards-" + (row[1] + 9), row[9])}
        data-native-key={"people-cards-" + (row[1] + 9)}
      >
        {ui.text("people-cards-" + (row[1] + 10), row[10])}
      </span>
    </a>
  ),
]

export const renderRectItem5 = [
  (ui, row) => (
    <rect key={row[1]} x={row[2]} y={row[3]} width={"7"} height={"7"} data-native-key={"people-cards-" + row[1]}></rect>
  ),
]

export const renderPathItem6 = [
  (ui, row) => <path key={row[1]} d={"M3 3v18h18"} data-native-key={"people-cards-" + row[1]}></path>,
  (ui, row) => (
    <rect
      key={row[1]}
      x={row[2]}
      y={row[3]}
      width={"3"}
      height={row[4]}
      data-native-key={"people-cards-" + row[1]}
    ></rect>
  ),
]

export const renderAItem7 = [
  (ui, row) => (
    <a
      key={row[1]}
      href={"#"}
      className={ui.className("people-cards-" + row[1], "v4kp sm")}
      data-ppgo={row[2]}
      data-native-key={"people-cards-" + row[1]}
      onClick={(event) => ui.activate("people-cards-" + row[1], event)}
    >
      <small data-native-key={"people-cards-" + (row[1] + 1)}>{ui.text("people-cards-" + (row[1] + 2), row[3])}</small>
      <b
        className={ui.className("people-cards-" + (row[1] + 3), row[4])}
        data-native-key={"people-cards-" + (row[1] + 3)}
      >
        {ui.text("people-cards-" + (row[1] + 4), row[5])}
      </b>
    </a>
  ),
  (ui, row) => (
    <a
      key={row[1]}
      href={"#"}
      className={ui.className("people-cards-" + row[1], "v4kp sm")}
      data-ppgo={row[2]}
      data-native-key={"people-cards-" + row[1]}
      onClick={(event) => ui.activate("people-cards-" + row[1], event)}
    >
      <small data-native-key={"people-cards-" + (row[1] + 1)}>{ui.text("people-cards-" + (row[1] + 2), row[3])}</small>
      <b
        className={ui.className("people-cards-" + (row[1] + 3), row[4])}
        data-native-key={"people-cards-" + (row[1] + 3)}
      >
        {ui.text("people-cards-" + (row[1] + 4), row[5])}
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
      data-native-key={"people-cards-" + row[1]}
    ></rect>
  ),
  (ui, row) => <path key={row[1]} d={"M12 7v4M5 16v-3h14v3"} data-native-key={"people-cards-" + row[1]}></path>,
]

export const renderButtonItem9 = [
  (ui, row) => (
    <button
      key={row[1]}
      className={ui.className("people-cards-" + row[1], row[2])}
      data-pprole={row[3]}
      type={"button"}
      data-native-key={"people-cards-" + row[1]}
      onClick={(event) => ui.activate("people-cards-" + row[1], event)}
    >
      {ui.text("people-cards-" + (row[1] + 1), row[4])}
    </button>
  ),
  (ui, row) => (
    <select
      key={row[1]}
      className={ui.className("people-cards-" + row[1], "sel")}
      id={"ppoff"}
      data-native-key={"people-cards-" + row[1]}
      value={ui.value("people-cards-" + row[1], "All")}
      onChange={(event) => ui.change("people-cards-" + row[1], event.target.value, event)}
    >
      <option data-native-key={"people-cards-" + (row[1] + 1)}>
        {ui.text("people-cards-" + (row[1] + 2), "All offices")}
      </option>
      <option data-native-key={"people-cards-" + (row[1] + 3)}>
        {ui.text("people-cards-" + (row[1] + 4), "Head office · LB Nagar")}
      </option>
      <option data-native-key={"people-cards-" + (row[1] + 5)}>
        {ui.text("people-cards-" + (row[1] + 6), "Jeedimetla branch")}
      </option>
      <option data-native-key={"people-cards-" + (row[1] + 7)}>
        {ui.text("people-cards-" + (row[1] + 8), "Pashamylaram Site Office")}
      </option>
    </select>
  ),
  (ui, row) => (
    <span
      key={row[1]}
      className={ui.className("people-cards-" + row[1], "seg")}
      style={{ marginLeft: "auto" }}
      data-native-key={"people-cards-" + row[1]}
    >
      <button
        data-ppview={"table"}
        type={"button"}
        data-native-key={"people-cards-" + (row[1] + 1)}
        onClick={(event) => ui.activate("people-cards-" + (row[1] + 1), event)}
      >
        <svg
          width={"13"}
          height={"13"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key={"people-cards-" + (row[1] + 2)}
        >
          <path d={"M4 6h16M4 12h16M4 18h16"} data-native-key={"people-cards-" + (row[1] + 3)}></path>
        </svg>
        {ui.text("people-cards-" + (row[1] + 4), " Table")}
      </button>
      <button
        data-ppview={"cards"}
        className={ui.className("people-cards-" + (row[1] + 5), "on")}
        type={"button"}
        data-native-key={"people-cards-" + (row[1] + 5)}
        onClick={(event) => ui.activate("people-cards-" + (row[1] + 5), event)}
      >
        <svg
          width={"13"}
          height={"13"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key={"people-cards-" + (row[1] + 6)}
        >
          <rect
            x={"4"}
            y={"4"}
            width={"7"}
            height={"7"}
            rx={"1"}
            data-native-key={"people-cards-" + (row[1] + 7)}
          ></rect>
          <rect
            x={"13"}
            y={"4"}
            width={"7"}
            height={"7"}
            rx={"1"}
            data-native-key={"people-cards-" + (row[1] + 8)}
          ></rect>
          <rect
            x={"4"}
            y={"13"}
            width={"7"}
            height={"7"}
            rx={"1"}
            data-native-key={"people-cards-" + (row[1] + 9)}
          ></rect>
          <rect
            x={"13"}
            y={"13"}
            width={"7"}
            height={"7"}
            rx={"1"}
            data-native-key={"people-cards-" + (row[1] + 10)}
          ></rect>
        </svg>
        {ui.text("people-cards-" + (row[1] + 11), " Cards")}
      </button>
    </span>
  ),
]

export const renderAItem10 = [
  (ui, row) => (
    <a
      key={row[1]}
      href={"#"}
      className={ui.className("people-cards-" + row[1], "v4pc")}
      data-ppp={row[2]}
      data-native-key={"people-cards-" + row[1]}
      onClick={(event) => ui.activate("people-cards-" + row[1], event)}
    >
      <span
        className={ui.className("people-cards-" + (row[1] + 1), "avt")}
        title={row[3]}
        style={{ background: row[4], width: "44px", height: "44px", fontSize: "17px" }}
        data-native-key={"people-cards-" + (row[1] + 1)}
      >
        {ui.text("people-cards-" + (row[1] + 2), row[5])}
      </span>
      <b data-native-key={"people-cards-" + (row[1] + 3)}>{ui.text("people-cards-" + (row[1] + 4), row[6])}</b>
      <small data-native-key={"people-cards-" + (row[1] + 5)}>{ui.text("people-cards-" + (row[1] + 6), row[7])}</small>
      <small data-native-key={"people-cards-" + (row[1] + 7)}>{ui.text("people-cards-" + (row[1] + 8), row[8])}</small>
      <span
        className={ui.className("people-cards-" + (row[1] + 9), row[9])}
        data-native-key={"people-cards-" + (row[1] + 9)}
      >
        {ui.text("people-cards-" + (row[1] + 10), row[10])}
      </span>
    </a>
  ),
]
