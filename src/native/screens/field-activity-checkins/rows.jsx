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
      data-native-key={"field-activity-checkins-" + row[1]}
    ></rect>
  ),
]

export const renderPathItem2 = [
  (ui, row) => <path key={row[1]} d={"M3 3v18h18"} data-native-key={"field-activity-checkins-" + row[1]}></path>,
  (ui, row) => (
    <rect
      key={row[1]}
      x={row[2]}
      y={row[3]}
      width={"3"}
      height={row[4]}
      data-native-key={"field-activity-checkins-" + row[1]}
    ></rect>
  ),
]

export const renderSpanItem3 = [
  (ui, row) => (
    <span
      key={row[1]}
      className={ui.className("field-activity-checkins-" + row[1], "eyebrow")}
      style={{ marginRight: "4px" }}
      data-native-key={"field-activity-checkins-" + row[1]}
    >
      {ui.text("field-activity-checkins-" + (row[1] + 1), "Show")}
      <span
        className={ui.className("field-activity-checkins-" + (row[1] + 2), "mk")}
        data-native-key={"field-activity-checkins-" + (row[1] + 2)}
      >
        {ui.text("field-activity-checkins-" + (row[1] + 3), "4")}
      </span>
    </span>
  ),
  (ui, row) => (
    <button
      key={row[1]}
      className={ui.className("field-activity-checkins-" + row[1], row[2])}
      data-filter={row[3]}
      aria-pressed={row[4]}
      type={"button"}
      data-native-key={"field-activity-checkins-" + row[1]}
      onClick={(event) => ui.activate("field-activity-checkins-" + row[1], event)}
    >
      {ui.text("field-activity-checkins-" + (row[1] + 1), row[5])}
      <span
        className={ui.className("field-activity-checkins-" + (row[1] + 2), "cnt")}
        data-native-key={"field-activity-checkins-" + (row[1] + 2)}
      >
        {ui.text("field-activity-checkins-" + (row[1] + 3), row[6])}
      </span>
    </button>
  ),
]

export const renderButtonItem4 = [
  (ui, row) => (
    <button
      key={row[1]}
      className={ui.className("field-activity-checkins-" + row[1], row[2])}
      data-id={row[3]}
      aria-pressed={row[4]}
      type={"button"}
      data-native-key={"field-activity-checkins-" + row[1]}
      onClick={(event) => ui.activate("field-activity-checkins-" + row[1], event)}
    >
      {ui.text("field-activity-checkins-" + (row[1] + 1), "\n    ")}
      <span
        className={ui.className("field-activity-checkins-" + (row[1] + 2), "top")}
        data-native-key={"field-activity-checkins-" + (row[1] + 2)}
      >
        <span
          className={ui.className("field-activity-checkins-" + (row[1] + 3), row[5])}
          data-native-key={"field-activity-checkins-" + (row[1] + 3)}
        >
          {ui.text("field-activity-checkins-" + (row[1] + 4), row[6])}
        </span>
        <span style={{ minWidth: "0", flex: "1" }} data-native-key={"field-activity-checkins-" + (row[1] + 5)}>
          <span
            className={ui.className("field-activity-checkins-" + (row[1] + 6), "pname")}
            data-native-key={"field-activity-checkins-" + (row[1] + 6)}
          >
            {ui.text("field-activity-checkins-" + (row[1] + 7), row[7])}
          </span>
          <span
            className={ui.className("field-activity-checkins-" + (row[1] + 8), "prole")}
            data-native-key={"field-activity-checkins-" + (row[1] + 8)}
          >
            {ui.text("field-activity-checkins-" + (row[1] + 9), row[8])}
          </span>
        </span>
      </span>
      {ui.text("field-activity-checkins-" + (row[1] + 10), "\n    ")}
      <span
        className={ui.className("field-activity-checkins-" + (row[1] + 11), row[9])}
        data-native-key={"field-activity-checkins-" + (row[1] + 11)}
      >
        {ui.text("field-activity-checkins-" + (row[1] + 12), row[10])}
      </span>
      <span
        className={ui.className("field-activity-checkins-" + (row[1] + 13), "pwhere")}
        data-native-key={"field-activity-checkins-" + (row[1] + 13)}
      >
        {ui.text("field-activity-checkins-" + (row[1] + 14), row[11])}
      </span>
      <span
        className={ui.className("field-activity-checkins-" + (row[1] + 15), "psince")}
        data-native-key={"field-activity-checkins-" + (row[1] + 15)}
      >
        {ui.text("field-activity-checkins-" + (row[1] + 16), row[12])}
      </span>
      {ui.text("field-activity-checkins-" + (row[1] + 17), "\n    ")}
      <span
        className={ui.className("field-activity-checkins-" + (row[1] + 18), "pfoot")}
        data-native-key={"field-activity-checkins-" + (row[1] + 18)}
      >
        <span data-native-key={"field-activity-checkins-" + (row[1] + 19)}>
          {ui.text("field-activity-checkins-" + (row[1] + 20), row[13])}
        </span>
        <span data-native-key={"field-activity-checkins-" + (row[1] + 21)}>
          {ui.text("field-activity-checkins-" + (row[1] + 22), row[14])}
        </span>
      </span>
    </button>
  ),
]

export const renderPathItem5 = [
  (ui, row) => (
    <path
      key={row[1]}
      d={row[2]}
      stroke={row[3]}
      strokeWidth={row[4]}
      data-native-key={"field-activity-checkins-" + row[1]}
    ></path>
  ),
]

export const renderTextItem6 = [
  (ui, row) => (
    <text key={row[1]} x={row[2]} y={row[3]} data-native-key={"field-activity-checkins-" + row[1]}>
      {ui.text("field-activity-checkins-" + (row[1] + 1), row[4])}
    </text>
  ),
]

export const renderDivItem7 = [
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("field-activity-checkins-" + row[1], "office")}
      title={"Clear Energy offices · Mansoorabad, Bengaluru, Bhubaneswar"}
      data-native-key={"field-activity-checkins-" + row[1]}
    >
      <svg
        width={"15"}
        height={"15"}
        viewBox={"0 0 24 24"}
        fill={"none"}
        stroke={"#C9A14A"}
        strokeWidth={"2"}
        strokeLinecap={"round"}
        strokeLinejoin={"round"}
        data-native-key={"field-activity-checkins-" + (row[1] + 1)}
      >
        <path
          d={"M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6"}
          data-native-key={"field-activity-checkins-" + (row[1] + 2)}
        ></path>
      </svg>
    </div>
  ),
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("field-activity-checkins-" + row[1], "fence")}
      style={{ left: row[2], top: row[3] }}
      data-native-key={"field-activity-checkins-" + row[1]}
    ></div>
  ),
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("field-activity-checkins-" + row[1], "stopno ")}
      style={{ left: row[2], top: row[3] }}
      title={row[4]}
      data-native-key={"field-activity-checkins-" + row[1]}
    >
      {ui.text("field-activity-checkins-" + (row[1] + 1), row[5])}
    </div>
  ),
  (ui, row) => (
    <button
      key={row[1]}
      className={ui.className("field-activity-checkins-" + row[1], row[2])}
      data-id={row[3]}
      style={{ left: row[4], top: row[5] }}
      aria-label={row[6]}
      type={"button"}
      data-native-key={"field-activity-checkins-" + row[1]}
      onClick={(event) => ui.activate("field-activity-checkins-" + row[1], event)}
    >
      <span data-native-key={"field-activity-checkins-" + (row[1] + 1)}>
        {ui.text("field-activity-checkins-" + (row[1] + 2), row[7])}
      </span>
    </button>
  ),
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("field-activity-checkins-" + row[1], "plabel")}
      style={{
        left: "33%",
        top: "45.313%",
        transformOrigin: "50% 0",
        transform: "translate(-50%, 0) scale(var(--inv)) translate(0, 26px)",
      }}
      data-native-key={"field-activity-checkins-" + row[1]}
    >
      {ui.text("field-activity-checkins-" + (row[1] + 1), "Ravi Kumar ")}
      <small data-native-key={"field-activity-checkins-" + (row[1] + 2)}>
        {ui.text("field-activity-checkins-" + (row[1] + 3), "· 34 min on site")}
      </small>
    </div>
  ),
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("field-activity-checkins-" + row[1], row[2])}
      style={{ left: row[3], top: row[4] }}
      data-native-key={"field-activity-checkins-" + row[1]}
    >
      <b data-native-key={"field-activity-checkins-" + (row[1] + 1)}>
        {ui.text("field-activity-checkins-" + (row[1] + 2), row[5])}
      </b>
      <span data-native-key={"field-activity-checkins-" + (row[1] + 3)}>
        {ui.text("field-activity-checkins-" + (row[1] + 4), row[6])}
      </span>
    </div>
  ),
]

export const renderButtonItem8 = [
  (ui, row) => (
    <button
      key={row[1]}
      data-view={row[2]}
      aria-pressed={"false"}
      type={"button"}
      data-native-key={"field-activity-checkins-" + row[1]}
      onClick={(event) => ui.activate("field-activity-checkins-" + row[1], event)}
    >
      {ui.text("field-activity-checkins-" + (row[1] + 1), row[3])}
    </button>
  ),
  (ui, row) => (
    <button
      key={row[1]}
      className={ui.className("field-activity-checkins-" + row[1], "on")}
      data-view={"checkins"}
      aria-pressed={"true"}
      type={"button"}
      data-native-key={"field-activity-checkins-" + row[1]}
      onClick={(event) => ui.activate("field-activity-checkins-" + row[1], event)}
    >
      {ui.text("field-activity-checkins-" + (row[1] + 1), "Today's check-ins")}
    </button>
  ),
]

export const renderButtonItem9 = [
  (ui, row) => (
    <button
      key={row[1]}
      className={ui.className("field-activity-checkins-" + row[1], row[2])}
      data-cfilter={row[3]}
      type={"button"}
      data-native-key={"field-activity-checkins-" + row[1]}
      onClick={(event) => ui.activate("field-activity-checkins-" + row[1], event)}
    >
      <div
        className={ui.className("field-activity-checkins-" + (row[1] + 1), "v")}
        style={{ color: row[4] }}
        data-native-key={"field-activity-checkins-" + (row[1] + 1)}
      >
        {ui.text("field-activity-checkins-" + (row[1] + 2), row[5])}
      </div>
      <div
        className={ui.className("field-activity-checkins-" + (row[1] + 3), "l")}
        data-native-key={"field-activity-checkins-" + (row[1] + 3)}
      >
        <span
          className={ui.className("field-activity-checkins-" + (row[1] + 4), row[6])}
          data-native-key={"field-activity-checkins-" + (row[1] + 4)}
        ></span>
        {ui.text("field-activity-checkins-" + (row[1] + 5), row[7])}
      </div>
      <div
        className={ui.className("field-activity-checkins-" + (row[1] + 6), "s")}
        data-native-key={"field-activity-checkins-" + (row[1] + 6)}
      >
        {ui.text("field-activity-checkins-" + (row[1] + 7), row[8])}
      </div>
    </button>
  ),
  (ui, row) => (
    <button
      key={row[1]}
      className={ui.className("field-activity-checkins-" + row[1], "kpi on")}
      data-cfilter={"all"}
      type={"button"}
      data-native-key={"field-activity-checkins-" + row[1]}
      onClick={(event) => ui.activate("field-activity-checkins-" + row[1], event)}
    >
      <div
        className={ui.className("field-activity-checkins-" + (row[1] + 1), "v")}
        style={{ color: "var(--charcoal)" }}
        data-native-key={"field-activity-checkins-" + (row[1] + 1)}
      >
        {ui.text("field-activity-checkins-" + (row[1] + 2), "0")}
      </div>
      <div
        className={ui.className("field-activity-checkins-" + (row[1] + 3), "l")}
        data-native-key={"field-activity-checkins-" + (row[1] + 3)}
      >
        {ui.text("field-activity-checkins-" + (row[1] + 4), "Checked out")}
      </div>
      <div
        className={ui.className("field-activity-checkins-" + (row[1] + 5), "s")}
        data-native-key={"field-activity-checkins-" + (row[1] + 5)}
      >
        {ui.text("field-activity-checkins-" + (row[1] + 6), "day not over yet")}
      </div>
    </button>
  ),
]

export const renderSpanItem10 = [
  (ui, row) => (
    <span
      key={row[1]}
      className={ui.className("field-activity-checkins-" + row[1], "ttl")}
      data-native-key={"field-activity-checkins-" + row[1]}
    >
      <svg
        width={"16"}
        height={"16"}
        viewBox={"0 0 24 24"}
        fill={"none"}
        stroke={"currentColor"}
        strokeWidth={"2"}
        strokeLinecap={"round"}
        strokeLinejoin={"round"}
        data-native-key={"field-activity-checkins-" + (row[1] + 1)}
      >
        <path
          d={
            "M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0zM12 9v4M12 17h.01"
          }
          data-native-key={"field-activity-checkins-" + (row[1] + 2)}
        ></path>
      </svg>
      {ui.text("field-activity-checkins-" + (row[1] + 3), "2 need attention")}
    </span>
  ),
  (ui, row) => (
    <span key={row[1]} style={{ fontSize: "12.5px" }} data-native-key={"field-activity-checkins-" + row[1]}>
      {ui.text("field-activity-checkins-" + (row[1] + 1), row[2])}
    </span>
  ),
  (ui, row) => (
    <button
      key={row[1]}
      className={ui.className("field-activity-checkins-" + row[1], "ab")}
      data-act={row[2]}
      type={"button"}
      data-native-key={"field-activity-checkins-" + row[1]}
      onClick={(event) => ui.activate("field-activity-checkins-" + row[1], event)}
    >
      {ui.text("field-activity-checkins-" + (row[1] + 1), row[3])}
    </button>
  ),
]

export const renderSpanItem11 = [
  (ui, row) => (
    <span
      key={row[1]}
      className={ui.className("field-activity-checkins-" + row[1], "eyebrow")}
      style={{ marginRight: "4px" }}
      data-native-key={"field-activity-checkins-" + row[1]}
    >
      {ui.text("field-activity-checkins-" + (row[1] + 1), "Show")}
    </span>
  ),
  (ui, row) => (
    <button
      key={row[1]}
      className={ui.className("field-activity-checkins-" + row[1], row[2])}
      data-cfilter={row[3]}
      aria-pressed={row[4]}
      type={"button"}
      data-native-key={"field-activity-checkins-" + row[1]}
      onClick={(event) => ui.activate("field-activity-checkins-" + row[1], event)}
    >
      {ui.text("field-activity-checkins-" + (row[1] + 1), row[5])}
      <span
        className={ui.className("field-activity-checkins-" + (row[1] + 2), "cnt")}
        data-native-key={"field-activity-checkins-" + (row[1] + 2)}
      >
        {ui.text("field-activity-checkins-" + (row[1] + 3), row[6])}
      </span>
    </button>
  ),
]

export const renderDivItem12 = [
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("field-activity-checkins-" + row[1], "crow ")}
      data-native-key={"field-activity-checkins-" + row[1]}
    >
      <span
        className={ui.className("field-activity-checkins-" + (row[1] + 1), "av s st-in")}
        data-native-key={"field-activity-checkins-" + (row[1] + 1)}
      >
        {ui.text("field-activity-checkins-" + (row[1] + 2), row[2])}
      </span>
      <div data-native-key={"field-activity-checkins-" + (row[1] + 3)}>
        <b data-native-key={"field-activity-checkins-" + (row[1] + 4)}>
          {ui.text("field-activity-checkins-" + (row[1] + 5), row[3])}
        </b>
        <small data-native-key={"field-activity-checkins-" + (row[1] + 6)}>
          {ui.text("field-activity-checkins-" + (row[1] + 7), row[4])}
        </small>
      </div>
      <span
        className={ui.className("field-activity-checkins-" + (row[1] + 8), "pill st-in")}
        data-native-key={"field-activity-checkins-" + (row[1] + 8)}
      >
        {ui.text("field-activity-checkins-" + (row[1] + 9), "In office")}
      </span>
      <span
        className={ui.className("field-activity-checkins-" + (row[1] + 10), "t")}
        data-native-key={"field-activity-checkins-" + (row[1] + 10)}
      >
        {ui.text("field-activity-checkins-" + (row[1] + 11), row[5])}
      </span>
    </div>
  ),
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("field-activity-checkins-" + row[1], row[2])}
      data-native-key={"field-activity-checkins-" + row[1]}
    >
      <span
        className={ui.className("field-activity-checkins-" + (row[1] + 1), row[3])}
        data-native-key={"field-activity-checkins-" + (row[1] + 1)}
      >
        {ui.text("field-activity-checkins-" + (row[1] + 2), row[4])}
      </span>
      <div data-native-key={"field-activity-checkins-" + (row[1] + 3)}>
        <b data-native-key={"field-activity-checkins-" + (row[1] + 4)}>
          {ui.text("field-activity-checkins-" + (row[1] + 5), row[5])}
        </b>
        <small data-native-key={"field-activity-checkins-" + (row[1] + 6)}>
          {ui.text("field-activity-checkins-" + (row[1] + 7), row[6])}
        </small>
      </div>
      <span
        className={ui.className("field-activity-checkins-" + (row[1] + 8), row[7])}
        data-native-key={"field-activity-checkins-" + (row[1] + 8)}
      >
        {ui.text("field-activity-checkins-" + (row[1] + 9), row[8])}
      </span>
      <span
        className={ui.className("field-activity-checkins-" + (row[1] + 10), "t")}
        data-native-key={"field-activity-checkins-" + (row[1] + 10)}
      >
        {ui.text("field-activity-checkins-" + (row[1] + 11), row[9])}
      </span>
    </div>
  ),
]

export const renderDivItem13 = [
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("field-activity-checkins-" + row[1], "crow f ")}
      data-native-key={"field-activity-checkins-" + row[1]}
    >
      <span
        className={ui.className("field-activity-checkins-" + (row[1] + 1), row[2])}
        data-native-key={"field-activity-checkins-" + (row[1] + 1)}
      >
        {ui.text("field-activity-checkins-" + (row[1] + 2), row[3])}
      </span>
      <div data-native-key={"field-activity-checkins-" + (row[1] + 3)}>
        <b data-native-key={"field-activity-checkins-" + (row[1] + 4)}>
          {ui.text("field-activity-checkins-" + (row[1] + 5), row[4])}
        </b>
        <small data-native-key={"field-activity-checkins-" + (row[1] + 6)}>
          {ui.text("field-activity-checkins-" + (row[1] + 7), row[5])}
        </small>
      </div>
      <span
        className={ui.className("field-activity-checkins-" + (row[1] + 8), row[6])}
        data-native-key={"field-activity-checkins-" + (row[1] + 8)}
      >
        {ui.text("field-activity-checkins-" + (row[1] + 9), row[7])}
      </span>
      <span
        className={ui.className("field-activity-checkins-" + (row[1] + 10), "t")}
        data-native-key={"field-activity-checkins-" + (row[1] + 10)}
      >
        {ui.text("field-activity-checkins-" + (row[1] + 11), row[8])}
      </span>
      <span
        className={ui.className("field-activity-checkins-" + (row[1] + 12), "acts")}
        data-native-key={"field-activity-checkins-" + (row[1] + 12)}
      >
        <button
          className={ui.className("field-activity-checkins-" + (row[1] + 13), "btn sm")}
          data-id={row[9]}
          data-view={"live"}
          type={"button"}
          data-native-key={"field-activity-checkins-" + (row[1] + 13)}
          onClick={(event) => ui.activate("field-activity-checkins-" + (row[1] + 13), event)}
        >
          {ui.text("field-activity-checkins-" + (row[1] + 14), "Map")}
        </button>
      </span>
    </div>
  ),
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("field-activity-checkins-" + row[1], "crow f hl")}
      data-native-key={"field-activity-checkins-" + row[1]}
    >
      <span
        className={ui.className("field-activity-checkins-" + (row[1] + 1), "av s st-miss")}
        data-native-key={"field-activity-checkins-" + (row[1] + 1)}
      >
        {ui.text("field-activity-checkins-" + (row[1] + 2), "AP")}
      </span>
      <div data-native-key={"field-activity-checkins-" + (row[1] + 3)}>
        <b data-native-key={"field-activity-checkins-" + (row[1] + 4)}>
          {ui.text("field-activity-checkins-" + (row[1] + 5), "Amit Patil")}
        </b>
        <small data-native-key={"field-activity-checkins-" + (row[1] + 6)}>
          {ui.text("field-activity-checkins-" + (row[1] + 7), "Not checked in · due 09:30 · No Start my day yet")}
        </small>
      </div>
      <span
        className={ui.className("field-activity-checkins-" + (row[1] + 8), "pill st-miss")}
        data-native-key={"field-activity-checkins-" + (row[1] + 8)}
      >
        {ui.text("field-activity-checkins-" + (row[1] + 9), "Not checked in")}
      </span>
      <span
        className={ui.className("field-activity-checkins-" + (row[1] + 10), "t")}
        data-native-key={"field-activity-checkins-" + (row[1] + 10)}
      >
        {ui.text("field-activity-checkins-" + (row[1] + 11), "—")}
      </span>
      <span
        className={ui.className("field-activity-checkins-" + (row[1] + 12), "acts")}
        data-native-key={"field-activity-checkins-" + (row[1] + 12)}
      >
        <button
          className={ui.className("field-activity-checkins-" + (row[1] + 13), "btn sm")}
          data-act={"remind"}
          type={"button"}
          data-native-key={"field-activity-checkins-" + (row[1] + 13)}
          onClick={(event) => ui.activate("field-activity-checkins-" + (row[1] + 13), event)}
        >
          {ui.text("field-activity-checkins-" + (row[1] + 14), "Remind")}
        </button>
        <button
          className={ui.className("field-activity-checkins-" + (row[1] + 15), "btn sm warn")}
          data-act={"absent"}
          type={"button"}
          data-native-key={"field-activity-checkins-" + (row[1] + 15)}
          onClick={(event) => ui.activate("field-activity-checkins-" + (row[1] + 15), event)}
        >
          {ui.text("field-activity-checkins-" + (row[1] + 16), "Absent")}
        </button>
      </span>
    </div>
  ),
]

export const renderHeaderCell14 = [
  (ui, row) => (
    <th
      key={row[1]}
      data-native-key={"field-activity-checkins-" + row[1]}
      onClick={(event) => ui.activate("field-activity-checkins-" + row[1], event)}
    >
      {ui.text("field-activity-checkins-" + (row[1] + 1), row[2])}
    </th>
  ),
  (ui, row) => (
    <th
      key={row[1]}
      className={ui.className("field-activity-checkins-" + row[1], "r")}
      data-native-key={"field-activity-checkins-" + row[1]}
      onClick={(event) => ui.activate("field-activity-checkins-" + row[1], event)}
    >
      {ui.text("field-activity-checkins-" + (row[1] + 1), row[2])}
    </th>
  ),
]

export const renderTableRow15 = [
  (ui, row) =>
    ui.visible("field-activity-checkins-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"field-activity-checkins-" + row[1]}
        onClick={(event) => ui.activate("field-activity-checkins-" + row[1], event)}
      >
        <th
          scope={"row"}
          style={{ fontWeight: "600" }}
          data-native-key={"field-activity-checkins-" + (row[1] + 1)}
          onClick={(event) => ui.activate("field-activity-checkins-" + (row[1] + 1), event)}
        >
          <a
            href={"#"}
            data-id={row[2]}
            data-view={"live"}
            style={{ color: "inherit" }}
            data-native-key={"field-activity-checkins-" + (row[1] + 2)}
            onClick={(event) => ui.activate("field-activity-checkins-" + (row[1] + 2), event)}
          >
            {ui.text("field-activity-checkins-" + (row[1] + 3), row[3])}
          </a>
          {ui.text("field-activity-checkins-" + (row[1] + 4), " ")}
          <span
            style={{ fontWeight: "400", color: "var(--muted)" }}
            data-native-key={"field-activity-checkins-" + (row[1] + 5)}
          >
            {ui.text("field-activity-checkins-" + (row[1] + 6), row[4])}
          </span>
        </th>
        <td data-native-key={"field-activity-checkins-" + (row[1] + 7)}>
          {ui.text("field-activity-checkins-" + (row[1] + 8), row[5])}
        </td>
        <td data-native-key={"field-activity-checkins-" + (row[1] + 9)}>
          {ui.text("field-activity-checkins-" + (row[1] + 10), "—")}
        </td>
        <td
          className={ui.className("field-activity-checkins-" + (row[1] + 11), "r")}
          data-native-key={"field-activity-checkins-" + (row[1] + 11)}
        >
          {ui.text("field-activity-checkins-" + (row[1] + 12), row[6])}
        </td>
        <td
          className={ui.className("field-activity-checkins-" + (row[1] + 13), "r")}
          data-native-key={"field-activity-checkins-" + (row[1] + 13)}
        >
          {ui.text("field-activity-checkins-" + (row[1] + 14), row[7])}
        </td>
        <td
          className={ui.className("field-activity-checkins-" + (row[1] + 15), "r")}
          data-native-key={"field-activity-checkins-" + (row[1] + 15)}
        >
          {ui.text("field-activity-checkins-" + (row[1] + 16), row[8])}
        </td>
        <td
          className={ui.className("field-activity-checkins-" + (row[1] + 17), "r")}
          style={{ color: row[9] }}
          data-native-key={"field-activity-checkins-" + (row[1] + 17)}
        >
          {ui.text("field-activity-checkins-" + (row[1] + 18), row[10])}
        </td>
        <td
          className={ui.className("field-activity-checkins-" + (row[1] + 19), "r")}
          data-native-key={"field-activity-checkins-" + (row[1] + 19)}
        >
          {ui.text("field-activity-checkins-" + (row[1] + 20), row[11])}
        </td>
        <td data-native-key={"field-activity-checkins-" + (row[1] + 21)}>
          <span
            className={ui.className("field-activity-checkins-" + (row[1] + 22), row[12])}
            data-native-key={"field-activity-checkins-" + (row[1] + 22)}
          >
            {ui.text("field-activity-checkins-" + (row[1] + 23), row[13])}
          </span>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("field-activity-checkins-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"field-activity-checkins-" + row[1]}
        onClick={(event) => ui.activate("field-activity-checkins-" + row[1], event)}
      >
        <th
          scope={"row"}
          style={{ fontWeight: "600" }}
          data-native-key={"field-activity-checkins-" + (row[1] + 1)}
          onClick={(event) => ui.activate("field-activity-checkins-" + (row[1] + 1), event)}
        >
          <a
            href={"#"}
            data-view={"checkins"}
            style={{ color: "inherit" }}
            data-native-key={"field-activity-checkins-" + (row[1] + 2)}
            onClick={(event) => ui.activate("field-activity-checkins-" + (row[1] + 2), event)}
          >
            {ui.text("field-activity-checkins-" + (row[1] + 3), "Amit Patil")}
          </a>
          {ui.text("field-activity-checkins-" + (row[1] + 4), " ")}
          <span
            style={{ fontWeight: "400", color: "var(--muted)" }}
            data-native-key={"field-activity-checkins-" + (row[1] + 5)}
          >
            {ui.text("field-activity-checkins-" + (row[1] + 6), "· Field Sales Engineer · Maharashtra")}
          </span>
        </th>
        <td data-native-key={"field-activity-checkins-" + (row[1] + 7)}>
          {ui.text("field-activity-checkins-" + (row[1] + 8), "—")}
        </td>
        <td data-native-key={"field-activity-checkins-" + (row[1] + 9)}>
          {ui.text("field-activity-checkins-" + (row[1] + 10), "—")}
        </td>
        <td
          className={ui.className("field-activity-checkins-" + (row[1] + 11), "r")}
          data-native-key={"field-activity-checkins-" + (row[1] + 11)}
        >
          {ui.text("field-activity-checkins-" + (row[1] + 12), "—")}
        </td>
        <td
          className={ui.className("field-activity-checkins-" + (row[1] + 13), "r")}
          data-native-key={"field-activity-checkins-" + (row[1] + 13)}
        >
          {ui.text("field-activity-checkins-" + (row[1] + 14), "—")}
        </td>
        <td
          className={ui.className("field-activity-checkins-" + (row[1] + 15), "r")}
          data-native-key={"field-activity-checkins-" + (row[1] + 15)}
        >
          {ui.text("field-activity-checkins-" + (row[1] + 16), "—")}
        </td>
        <td
          className={ui.className("field-activity-checkins-" + (row[1] + 17), "r")}
          style={{ color: "var(--amber)" }}
          data-native-key={"field-activity-checkins-" + (row[1] + 17)}
        >
          {ui.text("field-activity-checkins-" + (row[1] + 18), "not checked in")}
        </td>
        <td
          className={ui.className("field-activity-checkins-" + (row[1] + 19), "r")}
          data-native-key={"field-activity-checkins-" + (row[1] + 19)}
        >
          {ui.text("field-activity-checkins-" + (row[1] + 20), "—")}
        </td>
        <td data-native-key={"field-activity-checkins-" + (row[1] + 21)}>
          <span
            className={ui.className("field-activity-checkins-" + (row[1] + 22), "pill st-miss")}
            data-native-key={"field-activity-checkins-" + (row[1] + 22)}
          >
            {ui.text("field-activity-checkins-" + (row[1] + 23), "Not checked in")}
          </span>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("field-activity-checkins-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("field-activity-checkins-" + row[1], "total")}
        data-native-key={"field-activity-checkins-" + row[1]}
        onClick={(event) => ui.activate("field-activity-checkins-" + row[1], event)}
      >
        <th
          scope={"row"}
          data-native-key={"field-activity-checkins-" + (row[1] + 1)}
          onClick={(event) => ui.activate("field-activity-checkins-" + (row[1] + 1), event)}
        >
          {ui.text("field-activity-checkins-" + (row[1] + 2), "Team total")}
        </th>
        <td
          style={{ color: "var(--muted)", fontWeight: "500" }}
          data-native-key={"field-activity-checkins-" + (row[1] + 3)}
        >
          {ui.text("field-activity-checkins-" + (row[1] + 4), "5 of 6 on duty")}
        </td>
        <td data-native-key={"field-activity-checkins-" + (row[1] + 5)}></td>
        <td
          className={ui.className("field-activity-checkins-" + (row[1] + 6), "r")}
          data-native-key={"field-activity-checkins-" + (row[1] + 6)}
        >
          {ui.text("field-activity-checkins-" + (row[1] + 7), "94.6 km")}
        </td>
        <td
          className={ui.className("field-activity-checkins-" + (row[1] + 8), "r")}
          data-native-key={"field-activity-checkins-" + (row[1] + 8)}
        >
          {ui.text("field-activity-checkins-" + (row[1] + 9), "6 h 28 m")}
        </td>
        <td
          className={ui.className("field-activity-checkins-" + (row[1] + 10), "r")}
          data-native-key={"field-activity-checkins-" + (row[1] + 10)}
        >
          {ui.text("field-activity-checkins-" + (row[1] + 11), "11 h 32 m")}
        </td>
        <td
          className={ui.className("field-activity-checkins-" + (row[1] + 12), "r")}
          data-native-key={"field-activity-checkins-" + (row[1] + 12)}
        >
          {ui.text("field-activity-checkins-" + (row[1] + 13), "4 flags")}
        </td>
        <td
          className={ui.className("field-activity-checkins-" + (row[1] + 14), "r")}
          data-native-key={"field-activity-checkins-" + (row[1] + 14)}
        >
          {ui.text("field-activity-checkins-" + (row[1] + 15), "10 of 19")}
        </td>
        <td data-native-key={"field-activity-checkins-" + (row[1] + 16)}></td>
      </tr>
    ),
]

export const renderHeaderCell16 = [
  (ui, row) => (
    <th
      key={row[1]}
      data-native-key={"field-activity-checkins-" + row[1]}
      onClick={(event) => ui.activate("field-activity-checkins-" + row[1], event)}
    >
      {ui.text("field-activity-checkins-" + (row[1] + 1), row[2])}
    </th>
  ),
  (ui, row) => (
    <th
      key={row[1]}
      className={ui.className("field-activity-checkins-" + row[1], "r")}
      data-native-key={"field-activity-checkins-" + row[1]}
      onClick={(event) => ui.activate("field-activity-checkins-" + row[1], event)}
    >
      {ui.text("field-activity-checkins-" + (row[1] + 1), row[2])}
    </th>
  ),
]

export const renderTableRow17 = [
  (ui, row) =>
    ui.visible("field-activity-checkins-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("field-activity-checkins-" + row[1], "")}
        data-native-key={"field-activity-checkins-" + row[1]}
        onClick={(event) => ui.activate("field-activity-checkins-" + row[1], event)}
      >
        <td style={{ fontWeight: "600" }} data-native-key={"field-activity-checkins-" + (row[1] + 1)}>
          {ui.text("field-activity-checkins-" + (row[1] + 2), row[2])}
        </td>
        <td data-native-key={"field-activity-checkins-" + (row[1] + 3)}>
          {ui.text("field-activity-checkins-" + (row[1] + 4), row[3])}
        </td>
        <td data-native-key={"field-activity-checkins-" + (row[1] + 5)}>
          {ui.text("field-activity-checkins-" + (row[1] + 6), row[4])}
        </td>
        <td style={{}} data-native-key={"field-activity-checkins-" + (row[1] + 7)}>
          {ui.text("field-activity-checkins-" + (row[1] + 8), row[5])}
        </td>
        <td
          className={ui.className("field-activity-checkins-" + (row[1] + 9), "r")}
          style={{ fontWeight: "600", color: "var(--primary)" }}
          data-native-key={"field-activity-checkins-" + (row[1] + 9)}
        >
          {ui.text("field-activity-checkins-" + (row[1] + 10), row[6])}
        </td>
        <td
          className={ui.className("field-activity-checkins-" + (row[1] + 11), "r")}
          style={{ color: "var(--blue)" }}
          data-native-key={"field-activity-checkins-" + (row[1] + 11)}
        >
          {ui.text("field-activity-checkins-" + (row[1] + 12), row[7])}
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("field-activity-checkins-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("field-activity-checkins-" + row[1], "")}
        data-native-key={"field-activity-checkins-" + row[1]}
        onClick={(event) => ui.activate("field-activity-checkins-" + row[1], event)}
      >
        <td style={{ fontWeight: "600" }} data-native-key={"field-activity-checkins-" + (row[1] + 1)}>
          {ui.text("field-activity-checkins-" + (row[1] + 2), row[2])}
        </td>
        <td data-native-key={"field-activity-checkins-" + (row[1] + 3)}>
          {ui.text("field-activity-checkins-" + (row[1] + 4), row[3])}
        </td>
        <td data-native-key={"field-activity-checkins-" + (row[1] + 5)}>
          {ui.text("field-activity-checkins-" + (row[1] + 6), row[4])}
        </td>
        <td style={{}} data-native-key={"field-activity-checkins-" + (row[1] + 7)}>
          {ui.text("field-activity-checkins-" + (row[1] + 8), row[5])}
        </td>
        <td
          className={ui.className("field-activity-checkins-" + (row[1] + 9), "r")}
          style={{ fontWeight: "600", color: "var(--primary)" }}
          data-native-key={"field-activity-checkins-" + (row[1] + 9)}
        >
          {ui.text("field-activity-checkins-" + (row[1] + 10), row[6])}
        </td>
        <td
          className={ui.className("field-activity-checkins-" + (row[1] + 11), "r")}
          style={{ color: "var(--blue)" }}
          data-native-key={"field-activity-checkins-" + (row[1] + 11)}
        >
          {ui.text("field-activity-checkins-" + (row[1] + 12), row[7])}
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("field-activity-checkins-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("field-activity-checkins-" + row[1], "live")}
        data-native-key={"field-activity-checkins-" + row[1]}
        onClick={(event) => ui.activate("field-activity-checkins-" + row[1], event)}
      >
        <td style={{ fontWeight: "600" }} data-native-key={"field-activity-checkins-" + (row[1] + 1)}>
          {ui.text("field-activity-checkins-" + (row[1] + 2), row[2])}
        </td>
        <td data-native-key={"field-activity-checkins-" + (row[1] + 3)}>
          {ui.text("field-activity-checkins-" + (row[1] + 4), row[3])}
        </td>
        <td data-native-key={"field-activity-checkins-" + (row[1] + 5)}>
          {ui.text("field-activity-checkins-" + (row[1] + 6), row[4])}
        </td>
        <td
          style={{ color: "var(--primary)", fontWeight: "600" }}
          data-native-key={"field-activity-checkins-" + (row[1] + 7)}
        >
          {ui.text("field-activity-checkins-" + (row[1] + 8), "on site")}
        </td>
        <td
          className={ui.className("field-activity-checkins-" + (row[1] + 9), "r")}
          style={{ fontWeight: "600", color: "var(--primary)" }}
          data-native-key={"field-activity-checkins-" + (row[1] + 9)}
        >
          {ui.text("field-activity-checkins-" + (row[1] + 10), row[5])}
        </td>
        <td
          className={ui.className("field-activity-checkins-" + (row[1] + 11), "r")}
          style={{ color: "var(--blue)" }}
          data-native-key={"field-activity-checkins-" + (row[1] + 11)}
        >
          {ui.text("field-activity-checkins-" + (row[1] + 12), row[6])}
        </td>
      </tr>
    ),
]

export const renderDivItem18 = [
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("field-activity-checkins-" + row[1], "flag")}
      data-native-key={"field-activity-checkins-" + row[1]}
    >
      <b data-native-key={"field-activity-checkins-" + (row[1] + 1)}>
        {ui.text("field-activity-checkins-" + (row[1] + 2), row[2])}
      </b>
      {ui.text("field-activity-checkins-" + (row[1] + 3), row[3])}
      <span style={{ color: "var(--muted)" }} data-native-key={"field-activity-checkins-" + (row[1] + 4)}>
        {ui.text("field-activity-checkins-" + (row[1] + 5), row[4])}
      </span>
      <div
        className={ui.className("field-activity-checkins-" + (row[1] + 6), "s")}
        data-native-key={"field-activity-checkins-" + (row[1] + 6)}
      >
        {ui.text("field-activity-checkins-" + (row[1] + 7), row[5])}
      </div>
      <a
        href={"#"}
        data-id={row[6]}
        data-view={"live"}
        style={{ fontSize: "12px", fontWeight: "600" }}
        data-native-key={"field-activity-checkins-" + (row[1] + 8)}
        onClick={(event) => ui.activate("field-activity-checkins-" + (row[1] + 8), event)}
      >
        {ui.text("field-activity-checkins-" + (row[1] + 9), "See on map →")}
      </a>
    </div>
  ),
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("field-activity-checkins-" + row[1], "flag")}
      data-native-key={"field-activity-checkins-" + row[1]}
    >
      <b data-native-key={"field-activity-checkins-" + (row[1] + 1)}>
        {ui.text("field-activity-checkins-" + (row[1] + 2), "Amit Patil")}
      </b>
      {ui.text("field-activity-checkins-" + (row[1] + 3), " · not checked in ")}
      <span style={{ color: "var(--muted)" }} data-native-key={"field-activity-checkins-" + (row[1] + 4)}>
        {ui.text("field-activity-checkins-" + (row[1] + 5), "from 09:30 · 3 h 45 m")}
      </span>
      <div
        className={ui.className("field-activity-checkins-" + (row[1] + 6), "s")}
        data-native-key={"field-activity-checkins-" + (row[1] + 6)}
      >
        {ui.text("field-activity-checkins-" + (row[1] + 7), "Not checked in · was due at 09:30")}
      </div>
      <a
        href={"#"}
        data-view={"checkins"}
        style={{ fontSize: "12px", fontWeight: "600" }}
        data-native-key={"field-activity-checkins-" + (row[1] + 8)}
        onClick={(event) => ui.activate("field-activity-checkins-" + (row[1] + 8), event)}
      >
        {ui.text("field-activity-checkins-" + (row[1] + 9), "Open check-ins →")}
      </a>
    </div>
  ),
]

export const renderButtonItem19 = [
  (ui, row) => (
    <button
      key={row[1]}
      data-view={row[2]}
      aria-pressed={"false"}
      type={"button"}
      data-native-key={"field-activity-checkins-" + row[1]}
      onClick={(event) => ui.activate("field-activity-checkins-" + row[1], event)}
    >
      {ui.text("field-activity-checkins-" + (row[1] + 1), row[3])}
    </button>
  ),
  (ui, row) => (
    <button
      key={row[1]}
      data-view={row[2]}
      aria-pressed={row[3]}
      className={ui.className("field-activity-checkins-" + row[1], row[4])}
      type={"button"}
      data-native-key={"field-activity-checkins-" + row[1]}
      onClick={(event) => ui.activate("field-activity-checkins-" + row[1], event)}
    >
      {ui.text("field-activity-checkins-" + (row[1] + 1), row[5])}
    </button>
  ),
]

export const renderButtonItem20 = [
  (ui, row) => (
    <button
      key={row[1]}
      data-pre={"today"}
      className={ui.className("field-activity-checkins-" + row[1], "on")}
      type={"button"}
      data-native-key={"field-activity-checkins-" + row[1]}
      onClick={(event) => ui.activate("field-activity-checkins-" + row[1], event)}
    >
      {ui.text("field-activity-checkins-" + (row[1] + 1), "Today")}
    </button>
  ),
  (ui, row) => (
    <button
      key={row[1]}
      data-pre={row[2]}
      type={"button"}
      data-native-key={"field-activity-checkins-" + row[1]}
      onClick={(event) => ui.activate("field-activity-checkins-" + row[1], event)}
    >
      {ui.text("field-activity-checkins-" + (row[1] + 1), row[3])}
    </button>
  ),
]

export const renderOption21 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"field-activity-checkins-" + row[1]}>
      {ui.text("field-activity-checkins-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderOption22 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"field-activity-checkins-" + row[1]}>
      {ui.text("field-activity-checkins-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderButtonItem23 = [
  (ui, row) => (
    <button
      key={row[1]}
      className={ui.className("field-activity-checkins-" + row[1], "pfk")}
      data-pfs={"present"}
      type={"button"}
      data-native-key={"field-activity-checkins-" + row[1]}
      onClick={(event) => ui.activate("field-activity-checkins-" + row[1], event)}
    >
      <b data-native-key={"field-activity-checkins-" + (row[1] + 1)}>
        {ui.text("field-activity-checkins-" + (row[1] + 2), "5")}
        <small data-native-key={"field-activity-checkins-" + (row[1] + 3)}>
          {ui.text("field-activity-checkins-" + (row[1] + 4), " of 6")}
        </small>
      </b>
      <span data-native-key={"field-activity-checkins-" + (row[1] + 5)}>
        {ui.text("field-activity-checkins-" + (row[1] + 6), "Present")}
      </span>
      <small data-native-key={"field-activity-checkins-" + (row[1] + 7)}>
        {ui.text("field-activity-checkins-" + (row[1] + 8), "checked in today")}
      </small>
    </button>
  ),
  (ui, row) => (
    <button
      key={row[1]}
      className={ui.className("field-activity-checkins-" + row[1], row[2])}
      data-pfs={row[3]}
      type={"button"}
      data-native-key={"field-activity-checkins-" + row[1]}
      onClick={(event) => ui.activate("field-activity-checkins-" + row[1], event)}
    >
      <b data-native-key={"field-activity-checkins-" + (row[1] + 1)}>
        {ui.text("field-activity-checkins-" + (row[1] + 2), row[4])}
      </b>
      <span data-native-key={"field-activity-checkins-" + (row[1] + 3)}>
        {ui.text("field-activity-checkins-" + (row[1] + 4), row[5])}
      </span>
      <small data-native-key={"field-activity-checkins-" + (row[1] + 5)}>
        {ui.text("field-activity-checkins-" + (row[1] + 6), row[6])}
      </small>
    </button>
  ),
  (ui, row) => (
    <button
      key={row[1]}
      className={ui.className("field-activity-checkins-" + row[1], "pfk")}
      type={"button"}
      data-native-key={"field-activity-checkins-" + row[1]}
      onClick={(event) => ui.activate("field-activity-checkins-" + row[1], event)}
    >
      <b data-native-key={"field-activity-checkins-" + (row[1] + 1)}>
        {ui.text("field-activity-checkins-" + (row[1] + 2), "10")}
        <small data-native-key={"field-activity-checkins-" + (row[1] + 3)}>
          {ui.text("field-activity-checkins-" + (row[1] + 4), " of 19")}
        </small>
      </b>
      <span data-native-key={"field-activity-checkins-" + (row[1] + 5)}>
        {ui.text("field-activity-checkins-" + (row[1] + 6), "Visits done")}
      </span>
      <small data-native-key={"field-activity-checkins-" + (row[1] + 7)}>
        {ui.text("field-activity-checkins-" + (row[1] + 8), "planned for the day")}
      </small>
    </button>
  ),
  (ui, row) => (
    <button
      key={row[1]}
      className={ui.className("field-activity-checkins-" + row[1], "pfk")}
      type={"button"}
      data-native-key={"field-activity-checkins-" + row[1]}
      onClick={(event) => ui.activate("field-activity-checkins-" + row[1], event)}
    >
      <b data-native-key={"field-activity-checkins-" + (row[1] + 1)}>
        {ui.text("field-activity-checkins-" + (row[1] + 2), "94.6")}
        <small data-native-key={"field-activity-checkins-" + (row[1] + 3)}>
          {ui.text("field-activity-checkins-" + (row[1] + 4), " km")}
        </small>
      </b>
      <span data-native-key={"field-activity-checkins-" + (row[1] + 5)}>
        {ui.text("field-activity-checkins-" + (row[1] + 6), "Team distance")}
      </span>
    </button>
  ),
]

export const renderHeaderCell24 = [
  (ui, row) => (
    <th
      key={row[1]}
      data-native-key={"field-activity-checkins-" + row[1]}
      onClick={(event) => ui.activate("field-activity-checkins-" + row[1], event)}
    >
      {ui.text("field-activity-checkins-" + (row[1] + 1), row[2])}
    </th>
  ),
]
