// Row renderers for this screen. Each entry in data.json is [variant, keyBase, ...values]:
// `variant` picks the layout below, `keyBase` is the ui key of the row's first element and
// the remaining values fill the cells. Keys are kept identical to the original design.
// These are plain render functions (not components) on purpose: ui.rows() reads the rows' children.

export const renderOption1 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"leave-appeals-" + row[1]}>
      {ui.text("leave-appeals-" + (row[1] + 1), row[2])}
    </option>
  ),
  (ui, row) => (
    <option key={row[1]} data-native-key={"leave-appeals-" + row[1]}>
      {ui.text("leave-appeals-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderDivItem2 = [
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("leave-appeals-" + row[1], "vt")}
      data-native-key={"leave-appeals-" + row[1]}
    >
      <button
        data-lvv={"req"}
        className={ui.className("leave-appeals-" + (row[1] + 1), "on")}
        type={"button"}
        data-native-key={"leave-appeals-" + (row[1] + 1)}
        onClick={(event) => ui.activate("leave-appeals-" + (row[1] + 1), event)}
      >
        {ui.text("leave-appeals-" + (row[1] + 2), "Leave Requests")}
      </button>
      <button
        data-lvv={"bal"}
        type={"button"}
        data-native-key={"leave-appeals-" + (row[1] + 3)}
        onClick={(event) => ui.activate("leave-appeals-" + (row[1] + 3), event)}
      >
        {ui.text("leave-appeals-" + (row[1] + 4), "Leave Balance")}
      </button>
      <button
        data-lvv={"month"}
        type={"button"}
        data-native-key={"leave-appeals-" + (row[1] + 5)}
        onClick={(event) => ui.activate("leave-appeals-" + (row[1] + 5), event)}
      >
        {ui.text("leave-appeals-" + (row[1] + 6), "Monthly Reports")}
      </button>
      <button
        data-lvv={"comp"}
        type={"button"}
        data-native-key={"leave-appeals-" + (row[1] + 7)}
        onClick={(event) => ui.activate("leave-appeals-" + (row[1] + 7), event)}
      >
        {ui.text("leave-appeals-" + (row[1] + 8), "Comp-off · 2")}
      </button>
      <div
        className={ui.className("leave-appeals-" + (row[1] + 9), "r")}
        style={{ paddingBottom: "6px" }}
        data-native-key={"leave-appeals-" + (row[1] + 9)}
      >
        <span
          className={ui.className("leave-appeals-" + (row[1] + 10), "ls Appealed")}
          style={{ alignSelf: "center" }}
          data-native-key={"leave-appeals-" + (row[1] + 10)}
        >
          {ui.text("leave-appeals-" + (row[1] + 11), "1 appeal waiting for review")}
        </span>
      </div>
    </div>
  ),
  (ui, row) => (
    <div
      key={row[1]}
      style={{
        display: "grid",
        gridTemplateColumns: "220px 1fr 1fr",
        gap: "10px",
        marginBottom: "14px",
      }}
      data-native-key={"leave-appeals-" + row[1]}
    >
      <label
        className={ui.className("leave-appeals-" + (row[1] + 1), "pill")}
        style={{ padding: "6px 12px" }}
        data-native-key={"leave-appeals-" + (row[1] + 1)}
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
          data-native-key={"leave-appeals-" + (row[1] + 2)}
        >
          <circle cx={"11"} cy={"11"} r={"7"} data-native-key={"leave-appeals-" + (row[1] + 3)}></circle>
          <path d={"m20 20-3.5-3.5"} data-native-key={"leave-appeals-" + (row[1] + 4)}></path>
        </svg>
        <input
          id={"lvq"}
          placeholder={"Search…"}
          data-native-key={"leave-appeals-" + (row[1] + 5)}
          value={ui.value("leave-appeals-" + (row[1] + 5), "")}
          onChange={(event) => ui.change("leave-appeals-" + (row[1] + 5), event.target.value, event)}
        />
      </label>
      <select
        className={ui.className("leave-appeals-" + (row[1] + 6), "sel")}
        id={"lvst"}
        data-native-key={"leave-appeals-" + (row[1] + 6)}
        value={ui.value("leave-appeals-" + (row[1] + 6), "All")}
        onChange={(event) => ui.change("leave-appeals-" + (row[1] + 6), event.target.value, event)}
      >
        <option data-native-key={"leave-appeals-" + (row[1] + 7)}>
          {ui.text("leave-appeals-" + (row[1] + 8), "All Status")}
        </option>
        <option data-native-key={"leave-appeals-" + (row[1] + 9)}>
          {ui.text("leave-appeals-" + (row[1] + 10), "Pending")}
        </option>
        <option data-native-key={"leave-appeals-" + (row[1] + 11)}>
          {ui.text("leave-appeals-" + (row[1] + 12), "Approved")}
        </option>
        <option data-native-key={"leave-appeals-" + (row[1] + 13)}>
          {ui.text("leave-appeals-" + (row[1] + 14), "Rejected")}
        </option>
        <option data-native-key={"leave-appeals-" + (row[1] + 15)}>
          {ui.text("leave-appeals-" + (row[1] + 16), "Appealed")}
        </option>
        <option data-native-key={"leave-appeals-" + (row[1] + 17)}>
          {ui.text("leave-appeals-" + (row[1] + 18), "Re-approved")}
        </option>
      </select>
      <select
        className={ui.className("leave-appeals-" + (row[1] + 19), "sel")}
        id={"lvty"}
        data-native-key={"leave-appeals-" + (row[1] + 19)}
        value={ui.value("leave-appeals-" + (row[1] + 19), "All")}
        onChange={(event) => ui.change("leave-appeals-" + (row[1] + 19), event.target.value, event)}
      >
        <option data-native-key={"leave-appeals-" + (row[1] + 20)}>
          {ui.text("leave-appeals-" + (row[1] + 21), "All Types")}
        </option>
        <option data-native-key={"leave-appeals-" + (row[1] + 22)}>
          {ui.text("leave-appeals-" + (row[1] + 23), "Casual Leave")}
        </option>
        <option data-native-key={"leave-appeals-" + (row[1] + 24)}>
          {ui.text("leave-appeals-" + (row[1] + 25), "Sick Leave")}
        </option>
        <option data-native-key={"leave-appeals-" + (row[1] + 26)}>
          {ui.text("leave-appeals-" + (row[1] + 27), "Earned Leave")}
        </option>
        <option data-native-key={"leave-appeals-" + (row[1] + 28)}>
          {ui.text("leave-appeals-" + (row[1] + 29), "Work From Home")}
        </option>
        <option data-native-key={"leave-appeals-" + (row[1] + 30)}>
          {ui.text("leave-appeals-" + (row[1] + 31), "Emergency")}
        </option>
        <option data-native-key={"leave-appeals-" + (row[1] + 32)}>
          {ui.text("leave-appeals-" + (row[1] + 33), "Comp-off")}
        </option>
      </select>
    </div>
  ),
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("leave-appeals-" + row[1], "lrow Pending")}
      data-lv={"LV-0397"}
      data-native-key={"leave-appeals-" + row[1]}
      onClick={(event) => ui.activate("leave-appeals-" + row[1], event)}
    >
      <div
        className={ui.className("leave-appeals-" + (row[1] + 1), "nm")}
        data-native-key={"leave-appeals-" + (row[1] + 1)}
      >
        <span
          className={ui.className("leave-appeals-" + (row[1] + 2), "avt")}
          title={"Akshay"}
          style={{ background: "#A855F7", width: "34px", height: "34px", fontSize: "13px" }}
          data-native-key={"leave-appeals-" + (row[1] + 2)}
        >
          {ui.text("leave-appeals-" + (row[1] + 3), "A")}
        </span>
        <div data-native-key={"leave-appeals-" + (row[1] + 4)}>
          <b data-native-key={"leave-appeals-" + (row[1] + 5)}>{ui.text("leave-appeals-" + (row[1] + 6), "Akshay")}</b>
          <small data-native-key={"leave-appeals-" + (row[1] + 7)}>
            <svg
              width={"11"}
              height={"11"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key={"leave-appeals-" + (row[1] + 8)}
            >
              <path d={"M4 11 12 4l8 7v9H4z"} data-native-key={"leave-appeals-" + (row[1] + 9)}></path>
              <path d={"M10 20v-5h4v5"} data-native-key={"leave-appeals-" + (row[1] + 10)}></path>
            </svg>
            {ui.text("leave-appeals-" + (row[1] + 11), " Work From Home")}
          </small>
        </div>
      </div>
      <div
        className={ui.className("leave-appeals-" + (row[1] + 12), "dt")}
        data-native-key={"leave-appeals-" + (row[1] + 12)}
      >
        {ui.text("leave-appeals-" + (row[1] + 13), "10 Dec 2026")}
        <small data-native-key={"leave-appeals-" + (row[1] + 14)}>
          {ui.text("leave-appeals-" + (row[1] + 15), "1 working day")}
        </small>
      </div>
      <div
        className={ui.className("leave-appeals-" + (row[1] + 16), "why")}
        data-native-key={"leave-appeals-" + (row[1] + 16)}
      >
        {ui.text("leave-appeals-" + (row[1] + 17), "Waiting at home for the gas connection inspection")}
      </div>
      <div
        className={ui.className("leave-appeals-" + (row[1] + 18), "rt")}
        data-native-key={"leave-appeals-" + (row[1] + 18)}
      >
        <button
          className={ui.className("leave-appeals-" + (row[1] + 19), "btn sm")}
          type={"button"}
          data-native-key={"leave-appeals-" + (row[1] + 19)}
          onClick={(event) => ui.activate("leave-appeals-" + (row[1] + 19), event)}
        >
          {ui.text("leave-appeals-" + (row[1] + 20), "Review")}
        </button>
        <span
          className={ui.className("leave-appeals-" + (row[1] + 21), "ls Pending")}
          data-native-key={"leave-appeals-" + (row[1] + 21)}
        >
          {ui.text("leave-appeals-" + (row[1] + 22), "Pending")}
        </span>
      </div>
    </div>
  ),
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("leave-appeals-" + row[1], row[2])}
      data-lv={row[3]}
      data-native-key={"leave-appeals-" + row[1]}
      onClick={(event) => ui.activate("leave-appeals-" + row[1], event)}
    >
      <div
        className={ui.className("leave-appeals-" + (row[1] + 1), "nm")}
        data-native-key={"leave-appeals-" + (row[1] + 1)}
      >
        <span
          className={ui.className("leave-appeals-" + (row[1] + 2), "avt")}
          title={row[4]}
          style={{ background: row[5], width: "34px", height: "34px", fontSize: "13px" }}
          data-native-key={"leave-appeals-" + (row[1] + 2)}
        >
          {ui.text("leave-appeals-" + (row[1] + 3), row[6])}
        </span>
        <div data-native-key={"leave-appeals-" + (row[1] + 4)}>
          <b data-native-key={"leave-appeals-" + (row[1] + 5)}>{ui.text("leave-appeals-" + (row[1] + 6), row[7])}</b>
          <small data-native-key={"leave-appeals-" + (row[1] + 7)}>
            <svg
              width={"11"}
              height={"11"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key={"leave-appeals-" + (row[1] + 8)}
            >
              <rect
                x={row[8]}
                y={row[9]}
                width={row[10]}
                height={row[11]}
                rx={"2"}
                data-native-key={"leave-appeals-" + (row[1] + 9)}
              ></rect>
              <path d={row[12]} data-native-key={"leave-appeals-" + (row[1] + 10)}></path>
            </svg>
            {ui.text("leave-appeals-" + (row[1] + 11), row[13])}
          </small>
        </div>
      </div>
      <div
        className={ui.className("leave-appeals-" + (row[1] + 12), "dt")}
        data-native-key={"leave-appeals-" + (row[1] + 12)}
      >
        {ui.text("leave-appeals-" + (row[1] + 13), row[14])}
        <small data-native-key={"leave-appeals-" + (row[1] + 14)}>
          {ui.text("leave-appeals-" + (row[1] + 15), row[15])}
        </small>
      </div>
      <div
        className={ui.className("leave-appeals-" + (row[1] + 16), "why")}
        data-native-key={"leave-appeals-" + (row[1] + 16)}
      >
        {ui.text("leave-appeals-" + (row[1] + 17), row[16])}
      </div>
      <div
        className={ui.className("leave-appeals-" + (row[1] + 18), "rt")}
        data-native-key={"leave-appeals-" + (row[1] + 18)}
      >
        <span
          className={ui.className("leave-appeals-" + (row[1] + 19), row[17])}
          data-native-key={"leave-appeals-" + (row[1] + 19)}
        >
          {ui.text("leave-appeals-" + (row[1] + 20), row[18])}
        </span>
      </div>
    </div>
  ),
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("leave-appeals-" + row[1], "lrow Appealed")}
      data-lv={"LV-0388"}
      data-native-key={"leave-appeals-" + row[1]}
      onClick={(event) => ui.activate("leave-appeals-" + row[1], event)}
    >
      <div
        className={ui.className("leave-appeals-" + (row[1] + 1), "nm")}
        data-native-key={"leave-appeals-" + (row[1] + 1)}
      >
        <span
          className={ui.className("leave-appeals-" + (row[1] + 2), "avt")}
          title={"Ravi Kumar"}
          style={{ background: "#0F766E", width: "34px", height: "34px", fontSize: "13px" }}
          data-native-key={"leave-appeals-" + (row[1] + 2)}
        >
          {ui.text("leave-appeals-" + (row[1] + 3), "RK")}
        </span>
        <div data-native-key={"leave-appeals-" + (row[1] + 4)}>
          <b data-native-key={"leave-appeals-" + (row[1] + 5)}>
            {ui.text("leave-appeals-" + (row[1] + 6), "Ravi Kumar")}
          </b>
          <small data-native-key={"leave-appeals-" + (row[1] + 7)}>
            <svg
              width={"11"}
              height={"11"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key={"leave-appeals-" + (row[1] + 8)}
            >
              <rect
                x={"4"}
                y={"5"}
                width={"16"}
                height={"16"}
                rx={"2"}
                data-native-key={"leave-appeals-" + (row[1] + 9)}
              ></rect>
              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key={"leave-appeals-" + (row[1] + 10)}></path>
            </svg>
            {ui.text("leave-appeals-" + (row[1] + 11), " Casual Leave")}
          </small>
        </div>
      </div>
      <div
        className={ui.className("leave-appeals-" + (row[1] + 12), "dt")}
        data-native-key={"leave-appeals-" + (row[1] + 12)}
      >
        {ui.text("leave-appeals-" + (row[1] + 13), "08 Dec 2026 — 09 Dec 2026")}
        <small data-native-key={"leave-appeals-" + (row[1] + 14)}>
          {ui.text("leave-appeals-" + (row[1] + 15), "2 working days")}
        </small>
      </div>
      <div
        className={ui.className("leave-appeals-" + (row[1] + 16), "why")}
        data-native-key={"leave-appeals-" + (row[1] + 16)}
      >
        {ui.text("leave-appeals-" + (row[1] + 17), "Sister's wedding")}
      </div>
      <div
        className={ui.className("leave-appeals-" + (row[1] + 18), "rt")}
        data-native-key={"leave-appeals-" + (row[1] + 18)}
      >
        <span
          className={ui.className("leave-appeals-" + (row[1] + 19), "icc note")}
          data-native-key={"leave-appeals-" + (row[1] + 19)}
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
            data-native-key={"leave-appeals-" + (row[1] + 20)}
          >
            <path
              d={"M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"}
              data-native-key={"leave-appeals-" + (row[1] + 21)}
            ></path>
          </svg>
          {ui.text("leave-appeals-" + (row[1] + 22), "2")}
        </span>
        <button
          className={ui.className("leave-appeals-" + (row[1] + 23), "btn sm")}
          style={{ borderColor: "#DCCDEE", color: "#6B4C9A" }}
          type={"button"}
          data-native-key={"leave-appeals-" + (row[1] + 23)}
          onClick={(event) => ui.activate("leave-appeals-" + (row[1] + 23), event)}
        >
          {ui.text("leave-appeals-" + (row[1] + 24), "Review appeal")}
        </button>
        <span
          className={ui.className("leave-appeals-" + (row[1] + 25), "ls Appealed")}
          data-native-key={"leave-appeals-" + (row[1] + 25)}
        >
          {ui.text("leave-appeals-" + (row[1] + 26), "Appealed")}
        </span>
      </div>
    </div>
  ),
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("leave-appeals-" + row[1], "lrow Approved")}
      data-lv={"LV-0370"}
      data-native-key={"leave-appeals-" + row[1]}
      onClick={(event) => ui.activate("leave-appeals-" + row[1], event)}
    >
      <div
        className={ui.className("leave-appeals-" + (row[1] + 1), "nm")}
        data-native-key={"leave-appeals-" + (row[1] + 1)}
      >
        <span
          className={ui.className("leave-appeals-" + (row[1] + 2), "avt")}
          title={"Swapnil Rawal"}
          style={{ background: "#2563EB", width: "34px", height: "34px", fontSize: "13px" }}
          data-native-key={"leave-appeals-" + (row[1] + 2)}
        >
          {ui.text("leave-appeals-" + (row[1] + 3), "SR")}
        </span>
        <div data-native-key={"leave-appeals-" + (row[1] + 4)}>
          <b data-native-key={"leave-appeals-" + (row[1] + 5)}>
            {ui.text("leave-appeals-" + (row[1] + 6), "Swapnil Rawal")}
          </b>
          <small data-native-key={"leave-appeals-" + (row[1] + 7)}>
            <svg
              width={"11"}
              height={"11"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key={"leave-appeals-" + (row[1] + 8)}
            >
              <path
                d={"M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"}
                data-native-key={"leave-appeals-" + (row[1] + 9)}
              ></path>
            </svg>
            {ui.text("leave-appeals-" + (row[1] + 10), " Sick Leave")}
          </small>
        </div>
      </div>
      <div
        className={ui.className("leave-appeals-" + (row[1] + 11), "dt")}
        data-native-key={"leave-appeals-" + (row[1] + 11)}
      >
        {ui.text("leave-appeals-" + (row[1] + 12), "13 Nov 2026")}
        <small data-native-key={"leave-appeals-" + (row[1] + 13)}>
          {ui.text("leave-appeals-" + (row[1] + 14), "1 working day")}
        </small>
      </div>
      <div
        className={ui.className("leave-appeals-" + (row[1] + 15), "why")}
        data-native-key={"leave-appeals-" + (row[1] + 15)}
      >
        {ui.text("leave-appeals-" + (row[1] + 16), "Not feeling well")}
      </div>
      <div
        className={ui.className("leave-appeals-" + (row[1] + 17), "rt")}
        data-native-key={"leave-appeals-" + (row[1] + 17)}
      >
        <span
          className={ui.className("leave-appeals-" + (row[1] + 18), "ls Approved")}
          data-native-key={"leave-appeals-" + (row[1] + 18)}
        >
          {ui.text("leave-appeals-" + (row[1] + 19), "Approved")}
        </span>
      </div>
    </div>
  ),
]

export const renderRectItem3 = [
  (ui, row) => (
    <rect
      key={row[1]}
      x={row[2]}
      y={row[3]}
      width={"7"}
      height={"7"}
      data-native-key={"leave-appeals-" + row[1]}
    ></rect>
  ),
]

export const renderPathItem4 = [
  (ui, row) => <path key={row[1]} d={"M3 3v18h18"} data-native-key={"leave-appeals-" + row[1]}></path>,
  (ui, row) => (
    <rect
      key={row[1]}
      x={row[2]}
      y={row[3]}
      width={"3"}
      height={row[4]}
      data-native-key={"leave-appeals-" + row[1]}
    ></rect>
  ),
]

export const renderOption5 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"leave-appeals-" + row[1]}>
      {ui.text("leave-appeals-" + (row[1] + 1), row[2])}
    </option>
  ),
  (ui, row) => (
    <option key={row[1]} data-native-key={"leave-appeals-" + row[1]}>
      {ui.text("leave-appeals-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderDivItem6 = [
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("leave-appeals-" + row[1], "vt")}
      data-native-key={"leave-appeals-" + row[1]}
    >
      <button
        data-lvv={"req"}
        className={ui.className("leave-appeals-" + (row[1] + 1), "on")}
        type={"button"}
        data-native-key={"leave-appeals-" + (row[1] + 1)}
        onClick={(event) => ui.activate("leave-appeals-" + (row[1] + 1), event)}
      >
        {ui.text("leave-appeals-" + (row[1] + 2), "Leave Requests")}
      </button>
      <button
        data-lvv={"bal"}
        type={"button"}
        data-native-key={"leave-appeals-" + (row[1] + 3)}
        onClick={(event) => ui.activate("leave-appeals-" + (row[1] + 3), event)}
      >
        {ui.text("leave-appeals-" + (row[1] + 4), "Leave Balance")}
      </button>
      <button
        data-lvv={"month"}
        type={"button"}
        data-native-key={"leave-appeals-" + (row[1] + 5)}
        onClick={(event) => ui.activate("leave-appeals-" + (row[1] + 5), event)}
      >
        {ui.text("leave-appeals-" + (row[1] + 6), "Monthly Reports")}
      </button>
      <button
        data-lvv={"comp"}
        type={"button"}
        data-native-key={"leave-appeals-" + (row[1] + 7)}
        onClick={(event) => ui.activate("leave-appeals-" + (row[1] + 7), event)}
      >
        {ui.text("leave-appeals-" + (row[1] + 8), "Comp-off · 2")}
      </button>
      <div
        className={ui.className("leave-appeals-" + (row[1] + 9), "r")}
        style={{ paddingBottom: "6px" }}
        data-native-key={"leave-appeals-" + (row[1] + 9)}
      >
        <span
          className={ui.className("leave-appeals-" + (row[1] + 10), "ls Appealed")}
          style={{ alignSelf: "center" }}
          data-native-key={"leave-appeals-" + (row[1] + 10)}
        >
          {ui.text("leave-appeals-" + (row[1] + 11), "1 appeal waiting for review")}
        </span>
      </div>
    </div>
  ),
  (ui, row) => (
    <div
      key={row[1]}
      style={{
        display: "grid",
        gridTemplateColumns: "220px 1fr 1fr",
        gap: "10px",
        marginBottom: "14px",
      }}
      data-native-key={"leave-appeals-" + row[1]}
    >
      <label
        className={ui.className("leave-appeals-" + (row[1] + 1), "pill")}
        style={{ padding: "6px 12px" }}
        data-native-key={"leave-appeals-" + (row[1] + 1)}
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
          data-native-key={"leave-appeals-" + (row[1] + 2)}
        >
          <circle cx={"11"} cy={"11"} r={"7"} data-native-key={"leave-appeals-" + (row[1] + 3)}></circle>
          <path d={"m20 20-3.5-3.5"} data-native-key={"leave-appeals-" + (row[1] + 4)}></path>
        </svg>
        <input
          id={"lvq"}
          placeholder={"Search…"}
          data-native-key={"leave-appeals-" + (row[1] + 5)}
          value={ui.value("leave-appeals-" + (row[1] + 5), "")}
          onChange={(event) => ui.change("leave-appeals-" + (row[1] + 5), event.target.value, event)}
        />
      </label>
      <select
        className={ui.className("leave-appeals-" + (row[1] + 6), "sel")}
        id={"lvst"}
        data-native-key={"leave-appeals-" + (row[1] + 6)}
        value={ui.value("leave-appeals-" + (row[1] + 6), "All")}
        onChange={(event) => ui.change("leave-appeals-" + (row[1] + 6), event.target.value, event)}
      >
        <option data-native-key={"leave-appeals-" + (row[1] + 7)}>
          {ui.text("leave-appeals-" + (row[1] + 8), "All Status")}
        </option>
        <option data-native-key={"leave-appeals-" + (row[1] + 9)}>
          {ui.text("leave-appeals-" + (row[1] + 10), "Pending")}
        </option>
        <option data-native-key={"leave-appeals-" + (row[1] + 11)}>
          {ui.text("leave-appeals-" + (row[1] + 12), "Approved")}
        </option>
        <option data-native-key={"leave-appeals-" + (row[1] + 13)}>
          {ui.text("leave-appeals-" + (row[1] + 14), "Rejected")}
        </option>
        <option data-native-key={"leave-appeals-" + (row[1] + 15)}>
          {ui.text("leave-appeals-" + (row[1] + 16), "Appealed")}
        </option>
        <option data-native-key={"leave-appeals-" + (row[1] + 17)}>
          {ui.text("leave-appeals-" + (row[1] + 18), "Re-approved")}
        </option>
      </select>
      <select
        className={ui.className("leave-appeals-" + (row[1] + 19), "sel")}
        id={"lvty"}
        data-native-key={"leave-appeals-" + (row[1] + 19)}
        value={ui.value("leave-appeals-" + (row[1] + 19), "All")}
        onChange={(event) => ui.change("leave-appeals-" + (row[1] + 19), event.target.value, event)}
      >
        <option data-native-key={"leave-appeals-" + (row[1] + 20)}>
          {ui.text("leave-appeals-" + (row[1] + 21), "All Types")}
        </option>
        <option data-native-key={"leave-appeals-" + (row[1] + 22)}>
          {ui.text("leave-appeals-" + (row[1] + 23), "Casual Leave")}
        </option>
        <option data-native-key={"leave-appeals-" + (row[1] + 24)}>
          {ui.text("leave-appeals-" + (row[1] + 25), "Sick Leave")}
        </option>
        <option data-native-key={"leave-appeals-" + (row[1] + 26)}>
          {ui.text("leave-appeals-" + (row[1] + 27), "Earned Leave")}
        </option>
        <option data-native-key={"leave-appeals-" + (row[1] + 28)}>
          {ui.text("leave-appeals-" + (row[1] + 29), "Work From Home")}
        </option>
        <option data-native-key={"leave-appeals-" + (row[1] + 30)}>
          {ui.text("leave-appeals-" + (row[1] + 31), "Emergency")}
        </option>
        <option data-native-key={"leave-appeals-" + (row[1] + 32)}>
          {ui.text("leave-appeals-" + (row[1] + 33), "Comp-off")}
        </option>
      </select>
    </div>
  ),
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("leave-appeals-" + row[1], "lrow Pending")}
      data-lv={"LV-0397"}
      data-native-key={"leave-appeals-" + row[1]}
      onClick={(event) => ui.activate("leave-appeals-" + row[1], event)}
    >
      <div
        className={ui.className("leave-appeals-" + (row[1] + 1), "nm")}
        data-native-key={"leave-appeals-" + (row[1] + 1)}
      >
        <span
          className={ui.className("leave-appeals-" + (row[1] + 2), "avt")}
          title={"Akshay"}
          style={{ background: "#A855F7", width: "34px", height: "34px", fontSize: "13px" }}
          data-native-key={"leave-appeals-" + (row[1] + 2)}
        >
          {ui.text("leave-appeals-" + (row[1] + 3), "A")}
        </span>
        <div data-native-key={"leave-appeals-" + (row[1] + 4)}>
          <b data-native-key={"leave-appeals-" + (row[1] + 5)}>{ui.text("leave-appeals-" + (row[1] + 6), "Akshay")}</b>
          <small data-native-key={"leave-appeals-" + (row[1] + 7)}>
            <svg
              width={"11"}
              height={"11"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key={"leave-appeals-" + (row[1] + 8)}
            >
              <path d={"M4 11 12 4l8 7v9H4z"} data-native-key={"leave-appeals-" + (row[1] + 9)}></path>
              <path d={"M10 20v-5h4v5"} data-native-key={"leave-appeals-" + (row[1] + 10)}></path>
            </svg>
            {ui.text("leave-appeals-" + (row[1] + 11), " Work From Home")}
          </small>
        </div>
      </div>
      <div
        className={ui.className("leave-appeals-" + (row[1] + 12), "dt")}
        data-native-key={"leave-appeals-" + (row[1] + 12)}
      >
        {ui.text("leave-appeals-" + (row[1] + 13), "10 Dec 2026")}
        <small data-native-key={"leave-appeals-" + (row[1] + 14)}>
          {ui.text("leave-appeals-" + (row[1] + 15), "1 working day")}
        </small>
      </div>
      <div
        className={ui.className("leave-appeals-" + (row[1] + 16), "why")}
        data-native-key={"leave-appeals-" + (row[1] + 16)}
      >
        {ui.text("leave-appeals-" + (row[1] + 17), "Waiting at home for the gas connection inspection")}
      </div>
      <div
        className={ui.className("leave-appeals-" + (row[1] + 18), "rt")}
        data-native-key={"leave-appeals-" + (row[1] + 18)}
      >
        <button
          className={ui.className("leave-appeals-" + (row[1] + 19), "btn sm")}
          type={"button"}
          data-native-key={"leave-appeals-" + (row[1] + 19)}
          onClick={(event) => ui.activate("leave-appeals-" + (row[1] + 19), event)}
        >
          {ui.text("leave-appeals-" + (row[1] + 20), "Review")}
        </button>
        <span
          className={ui.className("leave-appeals-" + (row[1] + 21), "ls Pending")}
          data-native-key={"leave-appeals-" + (row[1] + 21)}
        >
          {ui.text("leave-appeals-" + (row[1] + 22), "Pending")}
        </span>
      </div>
    </div>
  ),
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("leave-appeals-" + row[1], row[2])}
      data-lv={row[3]}
      data-native-key={"leave-appeals-" + row[1]}
      onClick={(event) => ui.activate("leave-appeals-" + row[1], event)}
    >
      <div
        className={ui.className("leave-appeals-" + (row[1] + 1), "nm")}
        data-native-key={"leave-appeals-" + (row[1] + 1)}
      >
        <span
          className={ui.className("leave-appeals-" + (row[1] + 2), "avt")}
          title={row[4]}
          style={{ background: row[5], width: "34px", height: "34px", fontSize: "13px" }}
          data-native-key={"leave-appeals-" + (row[1] + 2)}
        >
          {ui.text("leave-appeals-" + (row[1] + 3), row[6])}
        </span>
        <div data-native-key={"leave-appeals-" + (row[1] + 4)}>
          <b data-native-key={"leave-appeals-" + (row[1] + 5)}>{ui.text("leave-appeals-" + (row[1] + 6), row[7])}</b>
          <small data-native-key={"leave-appeals-" + (row[1] + 7)}>
            <svg
              width={"11"}
              height={"11"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key={"leave-appeals-" + (row[1] + 8)}
            >
              <rect
                x={row[8]}
                y={row[9]}
                width={row[10]}
                height={row[11]}
                rx={"2"}
                data-native-key={"leave-appeals-" + (row[1] + 9)}
              ></rect>
              <path d={row[12]} data-native-key={"leave-appeals-" + (row[1] + 10)}></path>
            </svg>
            {ui.text("leave-appeals-" + (row[1] + 11), row[13])}
          </small>
        </div>
      </div>
      <div
        className={ui.className("leave-appeals-" + (row[1] + 12), "dt")}
        data-native-key={"leave-appeals-" + (row[1] + 12)}
      >
        {ui.text("leave-appeals-" + (row[1] + 13), row[14])}
        <small data-native-key={"leave-appeals-" + (row[1] + 14)}>
          {ui.text("leave-appeals-" + (row[1] + 15), row[15])}
        </small>
      </div>
      <div
        className={ui.className("leave-appeals-" + (row[1] + 16), "why")}
        data-native-key={"leave-appeals-" + (row[1] + 16)}
      >
        {ui.text("leave-appeals-" + (row[1] + 17), row[16])}
      </div>
      <div
        className={ui.className("leave-appeals-" + (row[1] + 18), "rt")}
        data-native-key={"leave-appeals-" + (row[1] + 18)}
      >
        <span
          className={ui.className("leave-appeals-" + (row[1] + 19), row[17])}
          data-native-key={"leave-appeals-" + (row[1] + 19)}
        >
          {ui.text("leave-appeals-" + (row[1] + 20), row[18])}
        </span>
      </div>
    </div>
  ),
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("leave-appeals-" + row[1], "lrow Appealed")}
      data-lv={"LV-0388"}
      data-native-key={"leave-appeals-" + row[1]}
      onClick={(event) => ui.activate("leave-appeals-" + row[1], event)}
    >
      <div
        className={ui.className("leave-appeals-" + (row[1] + 1), "nm")}
        data-native-key={"leave-appeals-" + (row[1] + 1)}
      >
        <span
          className={ui.className("leave-appeals-" + (row[1] + 2), "avt")}
          title={"Ravi Kumar"}
          style={{ background: "#0F766E", width: "34px", height: "34px", fontSize: "13px" }}
          data-native-key={"leave-appeals-" + (row[1] + 2)}
        >
          {ui.text("leave-appeals-" + (row[1] + 3), "RK")}
        </span>
        <div data-native-key={"leave-appeals-" + (row[1] + 4)}>
          <b data-native-key={"leave-appeals-" + (row[1] + 5)}>
            {ui.text("leave-appeals-" + (row[1] + 6), "Ravi Kumar")}
          </b>
          <small data-native-key={"leave-appeals-" + (row[1] + 7)}>
            <svg
              width={"11"}
              height={"11"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key={"leave-appeals-" + (row[1] + 8)}
            >
              <rect
                x={"4"}
                y={"5"}
                width={"16"}
                height={"16"}
                rx={"2"}
                data-native-key={"leave-appeals-" + (row[1] + 9)}
              ></rect>
              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key={"leave-appeals-" + (row[1] + 10)}></path>
            </svg>
            {ui.text("leave-appeals-" + (row[1] + 11), " Casual Leave")}
          </small>
        </div>
      </div>
      <div
        className={ui.className("leave-appeals-" + (row[1] + 12), "dt")}
        data-native-key={"leave-appeals-" + (row[1] + 12)}
      >
        {ui.text("leave-appeals-" + (row[1] + 13), "08 Dec 2026 — 09 Dec 2026")}
        <small data-native-key={"leave-appeals-" + (row[1] + 14)}>
          {ui.text("leave-appeals-" + (row[1] + 15), "2 working days")}
        </small>
      </div>
      <div
        className={ui.className("leave-appeals-" + (row[1] + 16), "why")}
        data-native-key={"leave-appeals-" + (row[1] + 16)}
      >
        {ui.text("leave-appeals-" + (row[1] + 17), "Sister's wedding")}
      </div>
      <div
        className={ui.className("leave-appeals-" + (row[1] + 18), "rt")}
        data-native-key={"leave-appeals-" + (row[1] + 18)}
      >
        <span
          className={ui.className("leave-appeals-" + (row[1] + 19), "icc note")}
          data-native-key={"leave-appeals-" + (row[1] + 19)}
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
            data-native-key={"leave-appeals-" + (row[1] + 20)}
          >
            <path
              d={"M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"}
              data-native-key={"leave-appeals-" + (row[1] + 21)}
            ></path>
          </svg>
          {ui.text("leave-appeals-" + (row[1] + 22), "2")}
        </span>
        <button
          className={ui.className("leave-appeals-" + (row[1] + 23), "btn sm")}
          style={{ borderColor: "#DCCDEE", color: "#6B4C9A" }}
          type={"button"}
          data-native-key={"leave-appeals-" + (row[1] + 23)}
          onClick={(event) => ui.activate("leave-appeals-" + (row[1] + 23), event)}
        >
          {ui.text("leave-appeals-" + (row[1] + 24), "Review appeal")}
        </button>
        <span
          className={ui.className("leave-appeals-" + (row[1] + 25), "ls Appealed")}
          data-native-key={"leave-appeals-" + (row[1] + 25)}
        >
          {ui.text("leave-appeals-" + (row[1] + 26), "Appealed")}
        </span>
      </div>
    </div>
  ),
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("leave-appeals-" + row[1], "lrow Approved")}
      data-lv={"LV-0370"}
      data-native-key={"leave-appeals-" + row[1]}
      onClick={(event) => ui.activate("leave-appeals-" + row[1], event)}
    >
      <div
        className={ui.className("leave-appeals-" + (row[1] + 1), "nm")}
        data-native-key={"leave-appeals-" + (row[1] + 1)}
      >
        <span
          className={ui.className("leave-appeals-" + (row[1] + 2), "avt")}
          title={"Swapnil Rawal"}
          style={{ background: "#2563EB", width: "34px", height: "34px", fontSize: "13px" }}
          data-native-key={"leave-appeals-" + (row[1] + 2)}
        >
          {ui.text("leave-appeals-" + (row[1] + 3), "SR")}
        </span>
        <div data-native-key={"leave-appeals-" + (row[1] + 4)}>
          <b data-native-key={"leave-appeals-" + (row[1] + 5)}>
            {ui.text("leave-appeals-" + (row[1] + 6), "Swapnil Rawal")}
          </b>
          <small data-native-key={"leave-appeals-" + (row[1] + 7)}>
            <svg
              width={"11"}
              height={"11"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key={"leave-appeals-" + (row[1] + 8)}
            >
              <path
                d={"M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"}
                data-native-key={"leave-appeals-" + (row[1] + 9)}
              ></path>
            </svg>
            {ui.text("leave-appeals-" + (row[1] + 10), " Sick Leave")}
          </small>
        </div>
      </div>
      <div
        className={ui.className("leave-appeals-" + (row[1] + 11), "dt")}
        data-native-key={"leave-appeals-" + (row[1] + 11)}
      >
        {ui.text("leave-appeals-" + (row[1] + 12), "13 Nov 2026")}
        <small data-native-key={"leave-appeals-" + (row[1] + 13)}>
          {ui.text("leave-appeals-" + (row[1] + 14), "1 working day")}
        </small>
      </div>
      <div
        className={ui.className("leave-appeals-" + (row[1] + 15), "why")}
        data-native-key={"leave-appeals-" + (row[1] + 15)}
      >
        {ui.text("leave-appeals-" + (row[1] + 16), "Not feeling well")}
      </div>
      <div
        className={ui.className("leave-appeals-" + (row[1] + 17), "rt")}
        data-native-key={"leave-appeals-" + (row[1] + 17)}
      >
        <span
          className={ui.className("leave-appeals-" + (row[1] + 18), "ls Approved")}
          data-native-key={"leave-appeals-" + (row[1] + 18)}
        >
          {ui.text("leave-appeals-" + (row[1] + 19), "Approved")}
        </span>
      </div>
    </div>
  ),
]
