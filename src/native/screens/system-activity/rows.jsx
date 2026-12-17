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
      data-native-key={"system-activity-" + row[1]}
    ></rect>
  ),
]

export const renderPathItem2 = [
  (ui, row) => <path key={row[1]} d={"M3 3v18h18"} data-native-key={"system-activity-" + row[1]}></path>,
  (ui, row) => (
    <rect
      key={row[1]}
      x={row[2]}
      y={row[3]}
      width={"3"}
      height={row[4]}
      data-native-key={"system-activity-" + row[1]}
    ></rect>
  ),
]

export const renderDivItem3 = [
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("system-activity-" + row[1], row[2])}
      data-k={row[3]}
      data-native-key={"system-activity-" + row[1]}
      onClick={(event) => ui.activate("system-activity-" + row[1], event)}
    >
      <div
        className={ui.className("system-activity-" + (row[1] + 1), "l")}
        data-native-key={"system-activity-" + (row[1] + 1)}
      >
        {ui.text("system-activity-" + (row[1] + 2), row[4])}
      </div>
      <div
        className={ui.className("system-activity-" + (row[1] + 3), "v")}
        data-native-key={"system-activity-" + (row[1] + 3)}
      >
        {ui.text("system-activity-" + (row[1] + 4), row[5])}
      </div>
      <div
        className={ui.className("system-activity-" + (row[1] + 5), "s")}
        data-native-key={"system-activity-" + (row[1] + 5)}
      >
        {ui.text("system-activity-" + (row[1] + 6), row[6])}
      </div>
    </div>
  ),
]

export const renderButtonItem4 = [
  (ui, row) => (
    <button
      key={row[1]}
      className={ui.className("system-activity-" + row[1], row[2])}
      data-r={row[3]}
      type={"button"}
      data-native-key={"system-activity-" + row[1]}
      onClick={(event) => ui.activate("system-activity-" + row[1], event)}
    >
      {ui.text("system-activity-" + (row[1] + 1), row[4])}
    </button>
  ),
]

export const renderOption5 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"system-activity-" + row[1]}>
      {ui.text("system-activity-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderOption6 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"system-activity-" + row[1]}>
      {ui.text("system-activity-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderOption7 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"system-activity-" + row[1]}>
      {ui.text("system-activity-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderOption8 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"system-activity-" + row[1]}>
      {ui.text("system-activity-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderDivItem9 = [
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("system-activity-" + row[1], "day")}
      data-native-key={"system-activity-" + row[1]}
    >
      {ui.text("system-activity-" + (row[1] + 1), "Evening")}
    </div>
  ),
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("system-activity-" + row[1], "ev")}
      data-id={"EVT-48250"}
      data-native-key={"system-activity-" + row[1]}
      onClick={(event) => ui.activate("system-activity-" + row[1], event)}
    >
      <div
        className={ui.className("system-activity-" + (row[1] + 1), "ic")}
        style={{ background: "#EEE7F6", borderColor: "#EEE7F6" }}
        data-native-key={"system-activity-" + (row[1] + 1)}
      >
        <svg
          width={"15"}
          height={"15"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"#6B4C9A"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key={"system-activity-" + (row[1] + 2)}
        >
          <path d={"M12 3v12m0 0-4-4m4 4 4-4M4 21h16"} data-native-key={"system-activity-" + (row[1] + 3)}></path>
        </svg>
      </div>
      <div
        className={ui.className("system-activity-" + (row[1] + 4), "card v11box")}
        tabIndex={"0"}
        role={"button"}
        data-native-key={"system-activity-" + (row[1] + 4)}
        onClick={(event) => ui.activate("system-activity-" + (row[1] + 4), event)}
      >
        <div
          className={ui.className("system-activity-" + (row[1] + 5), "t v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key={"system-activity-" + (row[1] + 5)}
        >
          <b data-native-key={"system-activity-" + (row[1] + 6)}>
            {ui.text("system-activity-" + (row[1] + 7), "Rajender Reddy")}
          </b>
          <span
            className={ui.className("system-activity-" + (row[1] + 8), "role Admin")}
            data-native-key={"system-activity-" + (row[1] + 8)}
          >
            {ui.text("system-activity-" + (row[1] + 9), "Admin")}
          </span>
          <span
            className={ui.className("system-activity-" + (row[1] + 10), "tag")}
            style={{ background: "#EEE7F6", color: "#6B4C9A" }}
            data-native-key={"system-activity-" + (row[1] + 10)}
          >
            {ui.text("system-activity-" + (row[1] + 11), "Export")}
          </span>
          <button
            type={"button"}
            className={ui.className("system-activity-" + (row[1] + 12), "v11chev")}
            aria-label={"Fold or open this box"}
            tabIndex={"-1"}
            data-native-key={"system-activity-" + (row[1] + 12)}
            onClick={(event) => ui.activate("system-activity-" + (row[1] + 12), event)}
          ></button>
        </div>
        <div
          className={ui.className("system-activity-" + (row[1] + 13), "d")}
          data-native-key={"system-activity-" + (row[1] + 13)}
        >
          {ui.text("system-activity-" + (row[1] + 14), "Rajender Reddy downloaded today’s Field Activity report (PDF)")}
        </div>
        <div
          className={ui.className("system-activity-" + (row[1] + 15), "obj")}
          data-native-key={"system-activity-" + (row[1] + 15)}
        >
          <span data-native-key={"system-activity-" + (row[1] + 16)}>
            {ui.text("system-activity-" + (row[1] + 17), "Report")}
          </span>
          {ui.text("system-activity-" + (row[1] + 18), "Field Activity report")}
        </div>
        <div
          className={ui.className("system-activity-" + (row[1] + 19), "m")}
          data-native-key={"system-activity-" + (row[1] + 19)}
        >
          <span data-native-key={"system-activity-" + (row[1] + 20)}>
            {ui.text("system-activity-" + (row[1] + 21), "03 Dec 2026, 08:31 pm")}
          </span>
          <span
            className={ui.className("system-activity-" + (row[1] + 22), "sep")}
            data-native-key={"system-activity-" + (row[1] + 22)}
          ></span>
          <span data-native-key={"system-activity-" + (row[1] + 23)}>
            {ui.text("system-activity-" + (row[1] + 24), "Reports")}
          </span>
          <span
            className={ui.className("system-activity-" + (row[1] + 25), "sep")}
            data-native-key={"system-activity-" + (row[1] + 25)}
          ></span>
          <span
            className={ui.className("system-activity-" + (row[1] + 26), "rec")}
            data-native-key={"system-activity-" + (row[1] + 26)}
          >
            {ui.text("system-activity-" + (row[1] + 27), "RPT-FIELD")}
          </span>
        </div>
      </div>
    </div>
  ),
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("system-activity-" + row[1], "ev")}
      data-id={row[2]}
      data-native-key={"system-activity-" + row[1]}
      onClick={(event) => ui.activate("system-activity-" + row[1], event)}
    >
      <div
        className={ui.className("system-activity-" + (row[1] + 1), "ic")}
        style={{ background: "#EDEFF5", borderColor: "#EDEFF5" }}
        data-native-key={"system-activity-" + (row[1] + 1)}
      >
        <svg
          width={"15"}
          height={"15"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"#6B7A99"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key={"system-activity-" + (row[1] + 2)}
        >
          <path d={row[3]} data-native-key={"system-activity-" + (row[1] + 3)}></path>
        </svg>
      </div>
      <div
        className={ui.className("system-activity-" + (row[1] + 4), "card v11box")}
        tabIndex={"0"}
        role={"button"}
        data-native-key={"system-activity-" + (row[1] + 4)}
        onClick={(event) => ui.activate("system-activity-" + (row[1] + 4), event)}
      >
        <div
          className={ui.className("system-activity-" + (row[1] + 5), "t v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key={"system-activity-" + (row[1] + 5)}
        >
          <b data-native-key={"system-activity-" + (row[1] + 6)}>
            {ui.text("system-activity-" + (row[1] + 7), row[4])}
          </b>
          <span
            className={ui.className("system-activity-" + (row[1] + 8), row[5])}
            data-native-key={"system-activity-" + (row[1] + 8)}
          >
            {ui.text("system-activity-" + (row[1] + 9), row[6])}
          </span>
          <span
            className={ui.className("system-activity-" + (row[1] + 10), "tag")}
            style={{ background: "#EDEFF5", color: "#6B7A99" }}
            data-native-key={"system-activity-" + (row[1] + 10)}
          >
            {ui.text("system-activity-" + (row[1] + 11), row[7])}
          </span>
          <button
            type={"button"}
            className={ui.className("system-activity-" + (row[1] + 12), "v11chev")}
            aria-label={"Fold or open this box"}
            tabIndex={"-1"}
            data-native-key={"system-activity-" + (row[1] + 12)}
            onClick={(event) => ui.activate("system-activity-" + (row[1] + 12), event)}
          ></button>
        </div>
        <div
          className={ui.className("system-activity-" + (row[1] + 13), "d")}
          data-native-key={"system-activity-" + (row[1] + 13)}
        >
          {ui.text("system-activity-" + (row[1] + 14), row[8])}
        </div>
        <div
          className={ui.className("system-activity-" + (row[1] + 15), "m")}
          data-native-key={"system-activity-" + (row[1] + 15)}
        >
          <span data-native-key={"system-activity-" + (row[1] + 16)}>
            {ui.text("system-activity-" + (row[1] + 17), row[9])}
          </span>
          <span
            className={ui.className("system-activity-" + (row[1] + 18), "sep")}
            data-native-key={"system-activity-" + (row[1] + 18)}
          ></span>
          <span data-native-key={"system-activity-" + (row[1] + 19)}>
            {ui.text("system-activity-" + (row[1] + 20), "Auth")}
          </span>
        </div>
      </div>
    </div>
  ),
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("system-activity-" + row[1], "ev")}
      data-id={row[2]}
      data-native-key={"system-activity-" + row[1]}
      onClick={(event) => ui.activate("system-activity-" + row[1], event)}
    >
      <div
        className={ui.className("system-activity-" + (row[1] + 1), "ic")}
        style={{ background: row[3], borderColor: row[4] }}
        data-native-key={"system-activity-" + (row[1] + 1)}
      >
        <svg
          width={"15"}
          height={"15"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={row[5]}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key={"system-activity-" + (row[1] + 2)}
        >
          <path d={row[6]} data-native-key={"system-activity-" + (row[1] + 3)}></path>
        </svg>
      </div>
      <div
        className={ui.className("system-activity-" + (row[1] + 4), "card v11box")}
        tabIndex={"0"}
        role={"button"}
        data-native-key={"system-activity-" + (row[1] + 4)}
        onClick={(event) => ui.activate("system-activity-" + (row[1] + 4), event)}
      >
        <div
          className={ui.className("system-activity-" + (row[1] + 5), "t v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key={"system-activity-" + (row[1] + 5)}
        >
          <b data-native-key={"system-activity-" + (row[1] + 6)}>
            {ui.text("system-activity-" + (row[1] + 7), row[7])}
          </b>
          <span
            className={ui.className("system-activity-" + (row[1] + 8), row[8])}
            data-native-key={"system-activity-" + (row[1] + 8)}
          >
            {ui.text("system-activity-" + (row[1] + 9), row[9])}
          </span>
          <span
            className={ui.className("system-activity-" + (row[1] + 10), "tag")}
            style={{ background: row[10], color: row[11] }}
            data-native-key={"system-activity-" + (row[1] + 10)}
          >
            {ui.text("system-activity-" + (row[1] + 11), row[12])}
          </span>
          <button
            type={"button"}
            className={ui.className("system-activity-" + (row[1] + 12), "v11chev")}
            aria-label={"Fold or open this box"}
            tabIndex={"-1"}
            data-native-key={"system-activity-" + (row[1] + 12)}
            onClick={(event) => ui.activate("system-activity-" + (row[1] + 12), event)}
          ></button>
        </div>
        <div
          className={ui.className("system-activity-" + (row[1] + 13), "d")}
          data-native-key={"system-activity-" + (row[1] + 13)}
        >
          {ui.text("system-activity-" + (row[1] + 14), row[13])}
        </div>
        <div
          className={ui.className("system-activity-" + (row[1] + 15), "obj")}
          data-native-key={"system-activity-" + (row[1] + 15)}
        >
          <span data-native-key={"system-activity-" + (row[1] + 16)}>
            {ui.text("system-activity-" + (row[1] + 17), row[14])}
          </span>
          {ui.text("system-activity-" + (row[1] + 18), row[15])}
        </div>
        <div
          className={ui.className("system-activity-" + (row[1] + 19), "m")}
          data-native-key={"system-activity-" + (row[1] + 19)}
        >
          <span data-native-key={"system-activity-" + (row[1] + 20)}>
            {ui.text("system-activity-" + (row[1] + 21), row[16])}
          </span>
          <span
            className={ui.className("system-activity-" + (row[1] + 22), "sep")}
            data-native-key={"system-activity-" + (row[1] + 22)}
          ></span>
          <span data-native-key={"system-activity-" + (row[1] + 23)}>
            {ui.text("system-activity-" + (row[1] + 24), row[17])}
          </span>
          <span
            className={ui.className("system-activity-" + (row[1] + 25), "sep")}
            data-native-key={"system-activity-" + (row[1] + 25)}
          ></span>
          <span
            className={ui.className("system-activity-" + (row[1] + 26), "rec")}
            data-native-key={"system-activity-" + (row[1] + 26)}
          >
            {ui.text("system-activity-" + (row[1] + 27), row[18])}
          </span>
        </div>
      </div>
    </div>
  ),
]

export const renderIItem10 = [
  (ui, row) => (
    <i key={row[1]} title={row[2]} style={{ height: row[3] }} data-native-key={"system-activity-" + row[1]}></i>
  ),
  (ui, row) => (
    <i
      key={row[1]}
      title={"21:00 · 0 activities"}
      style={{ height: "3%" }}
      className={ui.className("system-activity-" + row[1], "now")}
      data-native-key={"system-activity-" + row[1]}
    ></i>
  ),
]

export const renderSpanItem11 = [
  (ui, row) => (
    <span key={row[1]} data-native-key={"system-activity-" + row[1]}>
      {ui.text("system-activity-" + (row[1] + 1), row[2])}
    </span>
  ),
]

export const renderDivItem12 = [
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("system-activity-" + row[1], "bar")}
      data-native-key={"system-activity-" + row[1]}
    >
      <span
        className={ui.className("system-activity-" + (row[1] + 1), "n lk")}
        data-u={row[2]}
        title={"View full day"}
        data-native-key={"system-activity-" + (row[1] + 1)}
        onClick={(event) => ui.activate("system-activity-" + (row[1] + 1), event)}
      >
        {ui.text("system-activity-" + (row[1] + 2), row[3])}
      </span>
      <span
        className={ui.className("system-activity-" + (row[1] + 3), "tr")}
        data-native-key={"system-activity-" + (row[1] + 3)}
      >
        <i style={{ width: row[4] }} data-native-key={"system-activity-" + (row[1] + 4)}></i>
      </span>
      <span
        className={ui.className("system-activity-" + (row[1] + 5), "c")}
        data-native-key={"system-activity-" + (row[1] + 5)}
      >
        {ui.text("system-activity-" + (row[1] + 6), row[5])}
      </span>
    </div>
  ),
]

export const renderDivItem13 = [
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("system-activity-" + row[1], "bar")}
      data-native-key={"system-activity-" + row[1]}
    >
      <span
        className={ui.className("system-activity-" + (row[1] + 1), "n")}
        data-native-key={"system-activity-" + (row[1] + 1)}
      >
        {ui.text("system-activity-" + (row[1] + 2), row[2])}
      </span>
      <span
        className={ui.className("system-activity-" + (row[1] + 3), "tr")}
        data-native-key={"system-activity-" + (row[1] + 3)}
      >
        <i style={{ width: row[3], background: "var(--gold)" }} data-native-key={"system-activity-" + (row[1] + 4)}></i>
      </span>
      <span
        className={ui.className("system-activity-" + (row[1] + 5), "c")}
        data-native-key={"system-activity-" + (row[1] + 5)}
      >
        {ui.text("system-activity-" + (row[1] + 6), row[4])}
      </span>
    </div>
  ),
]

export const renderListItem14 = [
  (ui, row) => (
    <li key={row[1]} data-native-key={"system-activity-" + row[1]}>
      {ui.text("system-activity-" + (row[1] + 1), row[2])}
    </li>
  ),
  (ui, row) => (
    <li key={row[1]} data-native-key={"system-activity-" + row[1]}>
      {ui.text("system-activity-" + (row[1] + 1), "Create, edit, delete and stage changes on leads, tasks and people")}
    </li>
  ),
]
