// Row renderers for this screen. Each entry in data.json is [variant, keyBase, ...values]:
// `variant` picks the layout below, `keyBase` is the ui key of the row's first element and
// the remaining values fill the cells. Keys are kept identical to the original design.
// These are plain render functions (not components) on purpose: ui.rows() reads the rows' children.

export const renderRectItem1 = [
  (ui, row) => (
    <rect key={row[1]} x={row[2]} y={row[3]} width={"7"} height={"7"} data-native-key={"task-filters-" + row[1]}></rect>
  ),
]

export const renderPathItem2 = [
  (ui, row) => <path key={row[1]} d={"M3 3v18h18"} data-native-key={"task-filters-" + row[1]}></path>,
  (ui, row) => (
    <rect
      key={row[1]}
      x={row[2]}
      y={row[3]}
      width={"3"}
      height={row[4]}
      data-native-key={"task-filters-" + row[1]}
    ></rect>
  ),
]

export const renderOption3 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"task-filters-" + row[1]}>
      {ui.text("task-filters-" + (row[1] + 1), row[2])}
    </option>
  ),
  (ui, row) => (
    <option key={row[1]} data-native-key={"task-filters-" + row[1]}>
      {ui.text("task-filters-" + (row[1] + 1), "Overdue")}
    </option>
  ),
]

export const renderOption4 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"task-filters-" + row[1]}>
      {ui.text("task-filters-" + (row[1] + 1), "Any age")}
    </option>
  ),
  (ui, row) => (
    <option key={row[1]} data-native-key={"task-filters-" + row[1]}>
      {ui.text("task-filters-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderButtonItem5 = [
  (ui, row) => (
    <button
      key={row[1]}
      className={ui.className("task-filters-" + row[1], "pc")}
      data-pri={row[2]}
      type={"button"}
      data-native-key={"task-filters-" + row[1]}
      onClick={(event) => ui.activate("task-filters-" + row[1], event)}
    >
      <i style={{ background: row[3] }} data-native-key={"task-filters-" + (row[1] + 1)}></i>
      {ui.text("task-filters-" + (row[1] + 2), row[4])}
    </button>
  ),
]

export const renderH4Item6 = [
  (ui, row) => (
    <h4
      key={row[1]}
      data-native-key={"task-filters-" + row[1]}
      onClick={(event) => ui.fold("task-filters-" + row[1], event)}
    >
      <i style={{ background: "#6E7470" }} data-native-key={"task-filters-" + (row[1] + 1)}></i>
      {ui.text("task-filters-" + (row[1] + 2), "To-Do")}
      <small data-native-key={"task-filters-" + (row[1] + 3)}>{ui.text("task-filters-" + (row[1] + 4), "23")}</small>
    </h4>
  ),
  (ui, row) =>
    ui.visible("task-filters-" + row[1]) && (
      <div
        key={row[1]}
        className={ui.className("task-filters-" + row[1], "tc")}
        data-t={row[2]}
        data-native-key={"task-filters-" + row[1]}
        onClick={(event) => ui.activate("task-filters-" + row[1], event)}
      >
        <button
          className={ui.className("task-filters-" + (row[1] + 1), "qb")}
          data-rem={row[3]}
          title={"Send reminder"}
          type={"button"}
          data-native-key={"task-filters-" + (row[1] + 1)}
          onClick={(event) => ui.activate("task-filters-" + (row[1] + 1), event)}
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
            data-native-key={"task-filters-" + (row[1] + 2)}
          >
            <path
              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
              data-native-key={"task-filters-" + (row[1] + 3)}
            ></path>
          </svg>
        </button>
        <div
          className={ui.className("task-filters-" + (row[1] + 4), "tt")}
          data-native-key={"task-filters-" + (row[1] + 4)}
        >
          {ui.text("task-filters-" + (row[1] + 5), row[4])}
        </div>
        <div
          className={ui.className("task-filters-" + (row[1] + 6), "mod")}
          data-native-key={"task-filters-" + (row[1] + 6)}
        >
          {ui.text("task-filters-" + (row[1] + 7), row[5])}
        </div>
        <div
          className={ui.className("task-filters-" + (row[1] + 8), "mt")}
          data-native-key={"task-filters-" + (row[1] + 8)}
        >
          <span
            className={ui.className("task-filters-" + (row[1] + 9), row[6])}
            data-native-key={"task-filters-" + (row[1] + 9)}
          >
            {ui.text("task-filters-" + (row[1] + 10), row[7])}
          </span>
          <span
            className={ui.className("task-filters-" + (row[1] + 11), row[8])}
            title={row[9]}
            data-native-key={"task-filters-" + (row[1] + 11)}
          >
            {ui.text("task-filters-" + (row[1] + 12), row[10])}
          </span>
        </div>
        <div
          className={ui.className("task-filters-" + (row[1] + 13), "ft")}
          data-native-key={"task-filters-" + (row[1] + 13)}
        >
          <span
            className={ui.className("task-filters-" + (row[1] + 14), row[11])}
            data-native-key={"task-filters-" + (row[1] + 14)}
          >
            <svg
              width={"12"}
              height={"12"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key={"task-filters-" + (row[1] + 15)}
            >
              <rect
                x={"4"}
                y={"5"}
                width={"16"}
                height={"16"}
                rx={"2"}
                data-native-key={"task-filters-" + (row[1] + 16)}
              ></rect>
              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key={"task-filters-" + (row[1] + 17)}></path>
            </svg>
            {ui.text("task-filters-" + (row[1] + 18), row[12])}
          </span>
          <span
            className={ui.className("task-filters-" + (row[1] + 19), "sp")}
            data-native-key={"task-filters-" + (row[1] + 19)}
          ></span>
          <span
            className={ui.className("task-filters-" + (row[1] + 20), "icc")}
            title={"Comments"}
            data-native-key={"task-filters-" + (row[1] + 20)}
          >
            <svg
              width={"12"}
              height={"12"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key={"task-filters-" + (row[1] + 21)}
            >
              <path
                d={"M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"}
                data-native-key={"task-filters-" + (row[1] + 22)}
              ></path>
            </svg>
            {ui.text("task-filters-" + (row[1] + 23), row[13])}
          </span>
          <span
            className={ui.className("task-filters-" + (row[1] + 24), "icc bl")}
            title={"Reminders sent"}
            data-native-key={"task-filters-" + (row[1] + 24)}
          >
            <svg
              width={"12"}
              height={"12"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key={"task-filters-" + (row[1] + 25)}
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key={"task-filters-" + (row[1] + 26)}
              ></path>
            </svg>
            {ui.text("task-filters-" + (row[1] + 27), "1")}
          </span>
          <span
            className={ui.className("task-filters-" + (row[1] + 28), "avs")}
            title={"Sneha Verma"}
            data-native-key={"task-filters-" + (row[1] + 28)}
          >
            <span
              style={{
                display: "inline-flex",
                marginLeft: "0px",
                borderRadius: "50%",
                boxShadow: "0 0 0 2px #fff",
              }}
              data-native-key={"task-filters-" + (row[1] + 29)}
            >
              <span
                className={ui.className("task-filters-" + (row[1] + 30), "avt")}
                title={"Sneha Verma"}
                style={{
                  background: "#3B82F6",
                  width: "22px",
                  height: "22px",
                  fontSize: "8px",
                }}
                data-native-key={"task-filters-" + (row[1] + 30)}
              >
                {ui.text("task-filters-" + (row[1] + 31), "SV")}
              </span>
            </span>
          </span>
        </div>
      </div>
    ),
  (ui, row) =>
    ui.visible("task-filters-" + row[1]) && (
      <div
        key={row[1]}
        className={ui.className("task-filters-" + row[1], "tc")}
        data-t={row[2]}
        data-native-key={"task-filters-" + row[1]}
        onClick={(event) => ui.activate("task-filters-" + row[1], event)}
      >
        <button
          className={ui.className("task-filters-" + (row[1] + 1), "qb")}
          data-rem={row[3]}
          title={"Send reminder"}
          type={"button"}
          data-native-key={"task-filters-" + (row[1] + 1)}
          onClick={(event) => ui.activate("task-filters-" + (row[1] + 1), event)}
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
            data-native-key={"task-filters-" + (row[1] + 2)}
          >
            <path
              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
              data-native-key={"task-filters-" + (row[1] + 3)}
            ></path>
          </svg>
        </button>
        <div
          className={ui.className("task-filters-" + (row[1] + 4), "tt")}
          data-native-key={"task-filters-" + (row[1] + 4)}
        >
          {ui.text("task-filters-" + (row[1] + 5), row[4])}
        </div>
        <div
          className={ui.className("task-filters-" + (row[1] + 6), "mod")}
          data-native-key={"task-filters-" + (row[1] + 6)}
        >
          {ui.text("task-filters-" + (row[1] + 7), row[5])}
        </div>
        <div
          className={ui.className("task-filters-" + (row[1] + 8), "mt")}
          data-native-key={"task-filters-" + (row[1] + 8)}
        >
          <span
            className={ui.className("task-filters-" + (row[1] + 9), row[6])}
            data-native-key={"task-filters-" + (row[1] + 9)}
          >
            {ui.text("task-filters-" + (row[1] + 10), row[7])}
          </span>
          <span
            className={ui.className("task-filters-" + (row[1] + 11), row[8])}
            title={row[9]}
            data-native-key={"task-filters-" + (row[1] + 11)}
          >
            {ui.text("task-filters-" + (row[1] + 12), row[10])}
          </span>
        </div>
        <div
          className={ui.className("task-filters-" + (row[1] + 13), "ft")}
          data-native-key={"task-filters-" + (row[1] + 13)}
        >
          <span
            className={ui.className("task-filters-" + (row[1] + 14), row[11])}
            data-native-key={"task-filters-" + (row[1] + 14)}
          >
            <svg
              width={"12"}
              height={"12"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key={"task-filters-" + (row[1] + 15)}
            >
              <rect
                x={"4"}
                y={"5"}
                width={"16"}
                height={"16"}
                rx={"2"}
                data-native-key={"task-filters-" + (row[1] + 16)}
              ></rect>
              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key={"task-filters-" + (row[1] + 17)}></path>
            </svg>
            {ui.text("task-filters-" + (row[1] + 18), row[12])}
          </span>
          <span
            className={ui.className("task-filters-" + (row[1] + 19), "sp")}
            data-native-key={"task-filters-" + (row[1] + 19)}
          ></span>
          <span
            className={ui.className("task-filters-" + (row[1] + 20), "avs")}
            title={row[13]}
            data-native-key={"task-filters-" + (row[1] + 20)}
          >
            <span
              style={{
                display: "inline-flex",
                marginLeft: "0px",
                borderRadius: "50%",
                boxShadow: "0 0 0 2px #fff",
              }}
              data-native-key={"task-filters-" + (row[1] + 21)}
            >
              <span
                className={ui.className("task-filters-" + (row[1] + 22), "avt")}
                title={row[14]}
                style={{
                  background: row[15],
                  width: "22px",
                  height: "22px",
                  fontSize: "8px",
                }}
                data-native-key={"task-filters-" + (row[1] + 22)}
              >
                {ui.text("task-filters-" + (row[1] + 23), row[16])}
              </span>
            </span>
          </span>
        </div>
      </div>
    ),
  (ui, row) =>
    ui.visible("task-filters-" + row[1]) && (
      <div
        key={row[1]}
        className={ui.className("task-filters-" + row[1], "tc")}
        data-t={"TSK-1866"}
        data-native-key={"task-filters-" + row[1]}
        onClick={(event) => ui.activate("task-filters-" + row[1], event)}
      >
        <button
          className={ui.className("task-filters-" + (row[1] + 1), "qb")}
          data-rem={"TSK-1866"}
          title={"Send reminder"}
          type={"button"}
          data-native-key={"task-filters-" + (row[1] + 1)}
          onClick={(event) => ui.activate("task-filters-" + (row[1] + 1), event)}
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
            data-native-key={"task-filters-" + (row[1] + 2)}
          >
            <path
              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
              data-native-key={"task-filters-" + (row[1] + 3)}
            ></path>
          </svg>
        </button>
        <div
          className={ui.className("task-filters-" + (row[1] + 4), "tt")}
          data-native-key={"task-filters-" + (row[1] + 4)}
        >
          {ui.text("task-filters-" + (row[1] + 5), "Site survey – Bharat Polymers, Jeedimetla")}
        </div>
        <div
          className={ui.className("task-filters-" + (row[1] + 6), "mod")}
          data-native-key={"task-filters-" + (row[1] + 6)}
        >
          {ui.text("task-filters-" + (row[1] + 7), "Modified: 02 Dec 2026")}
        </div>
        <div
          className={ui.className("task-filters-" + (row[1] + 8), "mt")}
          data-native-key={"task-filters-" + (row[1] + 8)}
        >
          <span
            className={ui.className("task-filters-" + (row[1] + 9), "pr High")}
            data-native-key={"task-filters-" + (row[1] + 9)}
          >
            {ui.text("task-filters-" + (row[1] + 10), "High")}
          </span>
          <span
            className={ui.className("task-filters-" + (row[1] + 11), "age")}
            title={"Created 20 Nov 2026"}
            data-native-key={"task-filters-" + (row[1] + 11)}
          >
            {ui.text("task-filters-" + (row[1] + 12), "13 d old")}
          </span>
        </div>
        <div
          className={ui.className("task-filters-" + (row[1] + 13), "ft")}
          data-native-key={"task-filters-" + (row[1] + 13)}
        >
          <span
            className={ui.className("task-filters-" + (row[1] + 14), "due")}
            data-native-key={"task-filters-" + (row[1] + 14)}
          >
            <svg
              width={"12"}
              height={"12"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key={"task-filters-" + (row[1] + 15)}
            >
              <rect
                x={"4"}
                y={"5"}
                width={"16"}
                height={"16"}
                rx={"2"}
                data-native-key={"task-filters-" + (row[1] + 16)}
              ></rect>
              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key={"task-filters-" + (row[1] + 17)}></path>
            </svg>
            {ui.text("task-filters-" + (row[1] + 18), "03 Dec 2026")}
          </span>
          <span
            className={ui.className("task-filters-" + (row[1] + 19), "sp")}
            data-native-key={"task-filters-" + (row[1] + 19)}
          ></span>
          <span
            className={ui.className("task-filters-" + (row[1] + 20), "icc")}
            title={"Comments"}
            data-native-key={"task-filters-" + (row[1] + 20)}
          >
            <svg
              width={"12"}
              height={"12"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key={"task-filters-" + (row[1] + 21)}
            >
              <path
                d={"M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"}
                data-native-key={"task-filters-" + (row[1] + 22)}
              ></path>
            </svg>
            {ui.text("task-filters-" + (row[1] + 23), "1")}
          </span>
          <span
            className={ui.className("task-filters-" + (row[1] + 24), "avs")}
            title={"Ravi Kumar"}
            data-native-key={"task-filters-" + (row[1] + 24)}
          >
            <span
              style={{
                display: "inline-flex",
                marginLeft: "0px",
                borderRadius: "50%",
                boxShadow: "0 0 0 2px #fff",
              }}
              data-native-key={"task-filters-" + (row[1] + 25)}
            >
              <span
                className={ui.className("task-filters-" + (row[1] + 26), "avt")}
                title={"Ravi Kumar"}
                style={{
                  background: "#0F766E",
                  width: "22px",
                  height: "22px",
                  fontSize: "8px",
                }}
                data-native-key={"task-filters-" + (row[1] + 26)}
              >
                {ui.text("task-filters-" + (row[1] + 27), "RK")}
              </span>
            </span>
          </span>
        </div>
      </div>
    ),
  (ui, row) =>
    ui.visible("task-filters-" + row[1]) && (
      <div
        key={row[1]}
        className={ui.className("task-filters-" + row[1], "tc")}
        data-t={"TSK-1937"}
        data-native-key={"task-filters-" + row[1]}
        onClick={(event) => ui.activate("task-filters-" + row[1], event)}
      >
        <button
          className={ui.className("task-filters-" + (row[1] + 1), "qb")}
          data-rem={"TSK-1937"}
          title={"Send reminder"}
          type={"button"}
          data-native-key={"task-filters-" + (row[1] + 1)}
          onClick={(event) => ui.activate("task-filters-" + (row[1] + 1), event)}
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
            data-native-key={"task-filters-" + (row[1] + 2)}
          >
            <path
              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
              data-native-key={"task-filters-" + (row[1] + 3)}
            ></path>
          </svg>
        </button>
        <div
          className={ui.className("task-filters-" + (row[1] + 4), "tt")}
          data-native-key={"task-filters-" + (row[1] + 4)}
        >
          {ui.text("task-filters-" + (row[1] + 5), "Godavari Rice Industries – call back after the harvest week")}
        </div>
        <div
          className={ui.className("task-filters-" + (row[1] + 6), "mod")}
          data-native-key={"task-filters-" + (row[1] + 6)}
        >
          {ui.text("task-filters-" + (row[1] + 7), "Modified: 29 Nov 2026")}
        </div>
        <div
          className={ui.className("task-filters-" + (row[1] + 8), "mt")}
          data-native-key={"task-filters-" + (row[1] + 8)}
        >
          <span
            className={ui.className("task-filters-" + (row[1] + 9), "pr Medium")}
            data-native-key={"task-filters-" + (row[1] + 9)}
          >
            {ui.text("task-filters-" + (row[1] + 10), "Medium")}
          </span>
          <span
            className={ui.className("task-filters-" + (row[1] + 11), "age")}
            title={"Created 29 Nov 2026"}
            data-native-key={"task-filters-" + (row[1] + 11)}
          >
            {ui.text("task-filters-" + (row[1] + 12), "4 d old")}
          </span>
        </div>
        <div
          className={ui.className("task-filters-" + (row[1] + 13), "ft")}
          data-native-key={"task-filters-" + (row[1] + 13)}
        >
          <span
            className={ui.className("task-filters-" + (row[1] + 14), "due")}
            data-native-key={"task-filters-" + (row[1] + 14)}
          >
            <svg
              width={"12"}
              height={"12"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key={"task-filters-" + (row[1] + 15)}
            >
              <rect
                x={"4"}
                y={"5"}
                width={"16"}
                height={"16"}
                rx={"2"}
                data-native-key={"task-filters-" + (row[1] + 16)}
              ></rect>
              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key={"task-filters-" + (row[1] + 17)}></path>
            </svg>
            {ui.text("task-filters-" + (row[1] + 18), "03 Dec 2026")}
          </span>
          <span
            className={ui.className("task-filters-" + (row[1] + 19), "sp")}
            data-native-key={"task-filters-" + (row[1] + 19)}
          ></span>
          <span
            className={ui.className("task-filters-" + (row[1] + 20), "avs")}
            title={"Naveen Kumar S"}
            data-native-key={"task-filters-" + (row[1] + 20)}
          >
            <span
              style={{
                display: "inline-flex",
                marginLeft: "0px",
                borderRadius: "50%",
                boxShadow: "0 0 0 2px #fff",
              }}
              data-native-key={"task-filters-" + (row[1] + 21)}
            >
              <span
                className={ui.className("task-filters-" + (row[1] + 22), "avt")}
                title={"Naveen Kumar S"}
                style={{
                  background: "#6B5BD6",
                  width: "22px",
                  height: "22px",
                  fontSize: "8px",
                }}
                data-native-key={"task-filters-" + (row[1] + 22)}
              >
                {ui.text("task-filters-" + (row[1] + 23), "NK")}
              </span>
            </span>
          </span>
        </div>
      </div>
    ),
]

export const renderH4Item7 = [
  (ui, row) => (
    <h4
      key={row[1]}
      data-native-key={"task-filters-" + row[1]}
      onClick={(event) => ui.fold("task-filters-" + row[1], event)}
    >
      <i style={{ background: "#C9A14A" }} data-native-key={"task-filters-" + (row[1] + 1)}></i>
      {ui.text("task-filters-" + (row[1] + 2), "This Week")}
      <small data-native-key={"task-filters-" + (row[1] + 3)}>{ui.text("task-filters-" + (row[1] + 4), "24")}</small>
    </h4>
  ),
  (ui, row) =>
    ui.visible("task-filters-" + row[1]) && (
      <div
        key={row[1]}
        className={ui.className("task-filters-" + row[1], "tc")}
        data-t={row[2]}
        data-native-key={"task-filters-" + row[1]}
        onClick={(event) => ui.activate("task-filters-" + row[1], event)}
      >
        <button
          className={ui.className("task-filters-" + (row[1] + 1), "qb")}
          data-rem={row[3]}
          title={"Send reminder"}
          type={"button"}
          data-native-key={"task-filters-" + (row[1] + 1)}
          onClick={(event) => ui.activate("task-filters-" + (row[1] + 1), event)}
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
            data-native-key={"task-filters-" + (row[1] + 2)}
          >
            <path
              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
              data-native-key={"task-filters-" + (row[1] + 3)}
            ></path>
          </svg>
        </button>
        <div
          className={ui.className("task-filters-" + (row[1] + 4), "tt")}
          data-native-key={"task-filters-" + (row[1] + 4)}
        >
          {ui.text("task-filters-" + (row[1] + 5), row[4])}
        </div>
        <div
          className={ui.className("task-filters-" + (row[1] + 6), "mod")}
          data-native-key={"task-filters-" + (row[1] + 6)}
        >
          {ui.text("task-filters-" + (row[1] + 7), row[5])}
        </div>
        <div
          className={ui.className("task-filters-" + (row[1] + 8), "mt")}
          data-native-key={"task-filters-" + (row[1] + 8)}
        >
          <span
            className={ui.className("task-filters-" + (row[1] + 9), row[6])}
            data-native-key={"task-filters-" + (row[1] + 9)}
          >
            {ui.text("task-filters-" + (row[1] + 10), row[7])}
          </span>
          <span
            className={ui.className("task-filters-" + (row[1] + 11), row[8])}
            title={row[9]}
            data-native-key={"task-filters-" + (row[1] + 11)}
          >
            {ui.text("task-filters-" + (row[1] + 12), row[10])}
          </span>
        </div>
        <div
          className={ui.className("task-filters-" + (row[1] + 13), "ft")}
          data-native-key={"task-filters-" + (row[1] + 13)}
        >
          <span
            className={ui.className("task-filters-" + (row[1] + 14), "due")}
            data-native-key={"task-filters-" + (row[1] + 14)}
          >
            <svg
              width={"12"}
              height={"12"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key={"task-filters-" + (row[1] + 15)}
            >
              <rect
                x={"4"}
                y={"5"}
                width={"16"}
                height={"16"}
                rx={"2"}
                data-native-key={"task-filters-" + (row[1] + 16)}
              ></rect>
              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key={"task-filters-" + (row[1] + 17)}></path>
            </svg>
            {ui.text("task-filters-" + (row[1] + 18), row[11])}
          </span>
          <span
            className={ui.className("task-filters-" + (row[1] + 19), "sp")}
            data-native-key={"task-filters-" + (row[1] + 19)}
          ></span>
          <span
            className={ui.className("task-filters-" + (row[1] + 20), "avs")}
            title={row[12]}
            data-native-key={"task-filters-" + (row[1] + 20)}
          >
            <span
              style={{
                display: "inline-flex",
                marginLeft: "0px",
                borderRadius: "50%",
                boxShadow: "0 0 0 2px #fff",
              }}
              data-native-key={"task-filters-" + (row[1] + 21)}
            >
              <span
                className={ui.className("task-filters-" + (row[1] + 22), "avt")}
                title={row[13]}
                style={{
                  background: row[14],
                  width: "22px",
                  height: "22px",
                  fontSize: "8px",
                }}
                data-native-key={"task-filters-" + (row[1] + 22)}
              >
                {ui.text("task-filters-" + (row[1] + 23), row[15])}
              </span>
            </span>
          </span>
        </div>
      </div>
    ),
  (ui, row) =>
    ui.visible("task-filters-" + row[1]) && (
      <div
        key={row[1]}
        className={ui.className("task-filters-" + row[1], "tc")}
        data-t={row[2]}
        data-native-key={"task-filters-" + row[1]}
        onClick={(event) => ui.activate("task-filters-" + row[1], event)}
      >
        <button
          className={ui.className("task-filters-" + (row[1] + 1), "qb")}
          data-rem={row[3]}
          title={"Send reminder"}
          type={"button"}
          data-native-key={"task-filters-" + (row[1] + 1)}
          onClick={(event) => ui.activate("task-filters-" + (row[1] + 1), event)}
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
            data-native-key={"task-filters-" + (row[1] + 2)}
          >
            <path
              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
              data-native-key={"task-filters-" + (row[1] + 3)}
            ></path>
          </svg>
        </button>
        <div
          className={ui.className("task-filters-" + (row[1] + 4), "tt")}
          data-native-key={"task-filters-" + (row[1] + 4)}
        >
          {ui.text("task-filters-" + (row[1] + 5), row[4])}
        </div>
        <div
          className={ui.className("task-filters-" + (row[1] + 6), "mod")}
          data-native-key={"task-filters-" + (row[1] + 6)}
        >
          {ui.text("task-filters-" + (row[1] + 7), row[5])}
        </div>
        <div
          className={ui.className("task-filters-" + (row[1] + 8), "mt")}
          data-native-key={"task-filters-" + (row[1] + 8)}
        >
          <span
            className={ui.className("task-filters-" + (row[1] + 9), row[6])}
            data-native-key={"task-filters-" + (row[1] + 9)}
          >
            {ui.text("task-filters-" + (row[1] + 10), row[7])}
          </span>
          <span
            className={ui.className("task-filters-" + (row[1] + 11), "age")}
            title={row[8]}
            data-native-key={"task-filters-" + (row[1] + 11)}
          >
            {ui.text("task-filters-" + (row[1] + 12), row[9])}
          </span>
        </div>
        <div
          className={ui.className("task-filters-" + (row[1] + 13), "ft")}
          data-native-key={"task-filters-" + (row[1] + 13)}
        >
          <span
            className={ui.className("task-filters-" + (row[1] + 14), "due")}
            data-native-key={"task-filters-" + (row[1] + 14)}
          >
            <svg
              width={"12"}
              height={"12"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key={"task-filters-" + (row[1] + 15)}
            >
              <rect
                x={"4"}
                y={"5"}
                width={"16"}
                height={"16"}
                rx={"2"}
                data-native-key={"task-filters-" + (row[1] + 16)}
              ></rect>
              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key={"task-filters-" + (row[1] + 17)}></path>
            </svg>
            {ui.text("task-filters-" + (row[1] + 18), row[10])}
          </span>
          <span
            className={ui.className("task-filters-" + (row[1] + 19), "sp")}
            data-native-key={"task-filters-" + (row[1] + 19)}
          ></span>
          <span
            className={ui.className("task-filters-" + (row[1] + 20), "avs")}
            title={row[11]}
            data-native-key={"task-filters-" + (row[1] + 20)}
          >
            <span
              style={{
                display: "inline-flex",
                marginLeft: "0px",
                borderRadius: "50%",
                boxShadow: "0 0 0 2px #fff",
              }}
              data-native-key={"task-filters-" + (row[1] + 21)}
            >
              <span
                className={ui.className("task-filters-" + (row[1] + 22), "avt")}
                title={row[12]}
                style={{
                  background: row[13],
                  width: "22px",
                  height: "22px",
                  fontSize: "8px",
                }}
                data-native-key={"task-filters-" + (row[1] + 22)}
              >
                {ui.text("task-filters-" + (row[1] + 23), row[14])}
              </span>
            </span>
          </span>
        </div>
      </div>
    ),
]

export const renderH4Item8 = [
  (ui, row) => (
    <h4
      key={row[1]}
      data-native-key={"task-filters-" + row[1]}
      onClick={(event) => ui.fold("task-filters-" + row[1], event)}
    >
      <i style={{ background: "#2E7D4F" }} data-native-key={"task-filters-" + (row[1] + 1)}></i>
      {ui.text("task-filters-" + (row[1] + 2), "Done")}
      <small data-native-key={"task-filters-" + (row[1] + 3)}>{ui.text("task-filters-" + (row[1] + 4), "5")}</small>
    </h4>
  ),
  (ui, row) =>
    ui.visible("task-filters-" + row[1]) && (
      <div
        key={row[1]}
        className={ui.className("task-filters-" + row[1], "tc")}
        data-t={row[2]}
        data-native-key={"task-filters-" + row[1]}
        onClick={(event) => ui.activate("task-filters-" + row[1], event)}
      >
        <div
          className={ui.className("task-filters-" + (row[1] + 1), "tt strike")}
          data-native-key={"task-filters-" + (row[1] + 1)}
        >
          {ui.text("task-filters-" + (row[1] + 2), row[3])}
        </div>
        <div
          className={ui.className("task-filters-" + (row[1] + 3), "mod")}
          data-native-key={"task-filters-" + (row[1] + 3)}
        >
          {ui.text("task-filters-" + (row[1] + 4), row[4])}
        </div>
        <div
          className={ui.className("task-filters-" + (row[1] + 5), "mt")}
          data-native-key={"task-filters-" + (row[1] + 5)}
        >
          <span
            className={ui.className("task-filters-" + (row[1] + 6), row[5])}
            data-native-key={"task-filters-" + (row[1] + 6)}
          >
            {ui.text("task-filters-" + (row[1] + 7), row[6])}
          </span>
        </div>
        <div
          className={ui.className("task-filters-" + (row[1] + 8), "ft")}
          data-native-key={"task-filters-" + (row[1] + 8)}
        >
          <span
            className={ui.className("task-filters-" + (row[1] + 9), "due")}
            data-native-key={"task-filters-" + (row[1] + 9)}
          >
            <svg
              width={"12"}
              height={"12"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key={"task-filters-" + (row[1] + 10)}
            >
              <rect
                x={"4"}
                y={"5"}
                width={"16"}
                height={"16"}
                rx={"2"}
                data-native-key={"task-filters-" + (row[1] + 11)}
              ></rect>
              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key={"task-filters-" + (row[1] + 12)}></path>
            </svg>
            {ui.text("task-filters-" + (row[1] + 13), row[7])}
          </span>
          <span
            className={ui.className("task-filters-" + (row[1] + 14), "sp")}
            data-native-key={"task-filters-" + (row[1] + 14)}
          ></span>
          <span
            className={ui.className("task-filters-" + (row[1] + 15), "avs")}
            title={row[8]}
            data-native-key={"task-filters-" + (row[1] + 15)}
          >
            <span
              style={{
                display: "inline-flex",
                marginLeft: "0px",
                borderRadius: "50%",
                boxShadow: "0 0 0 2px #fff",
              }}
              data-native-key={"task-filters-" + (row[1] + 16)}
            >
              <span
                className={ui.className("task-filters-" + (row[1] + 17), "avt")}
                title={row[9]}
                style={{
                  background: row[10],
                  width: "22px",
                  height: "22px",
                  fontSize: "8px",
                }}
                data-native-key={"task-filters-" + (row[1] + 17)}
              >
                {ui.text("task-filters-" + (row[1] + 18), row[11])}
              </span>
            </span>
          </span>
        </div>
      </div>
    ),
]
