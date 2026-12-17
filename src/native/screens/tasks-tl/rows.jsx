// Row renderers for this screen. Each entry in data.json is [variant, keyBase, ...values]:
// `variant` picks the layout below, `keyBase` is the ui key of the row's first element and
// the remaining values fill the cells. Keys are kept identical to the original design.
// These are plain render functions (not components) on purpose: ui.rows() reads the rows' children.

export const renderRectItem1 = [
  (ui, row) => (
    <rect key={row[1]} x={row[2]} y={row[3]} width={"7"} height={"7"} data-native-key={"tasks-tl-" + row[1]}></rect>
  ),
]

export const renderPathItem2 = [
  (ui, row) => <path key={row[1]} d={"M3 3v18h18"} data-native-key={"tasks-tl-" + row[1]}></path>,
  (ui, row) => (
    <rect key={row[1]} x={row[2]} y={row[3]} width={"3"} height={row[4]} data-native-key={"tasks-tl-" + row[1]}></rect>
  ),
]

export const renderOption3 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"tasks-tl-" + row[1]}>
      {ui.text("tasks-tl-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderOption4 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"tasks-tl-" + row[1]}>
      {ui.text("tasks-tl-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderButtonItem5 = [
  (ui, row) => (
    <button
      key={row[1]}
      className={ui.className("tasks-tl-" + row[1], "pc")}
      data-pri={row[2]}
      type={"button"}
      data-native-key={"tasks-tl-" + row[1]}
      onClick={(event) => ui.activate("tasks-tl-" + row[1], event)}
    >
      <i style={{ background: row[3] }} data-native-key={"tasks-tl-" + (row[1] + 1)}></i>
      {ui.text("tasks-tl-" + (row[1] + 2), row[4])}
    </button>
  ),
]

export const renderDivItem6 = [
  (ui, row) => (
    <div key={row[1]} className={ui.className("tasks-tl-" + row[1], "v4tlh")} data-native-key={"tasks-tl-" + row[1]}>
      <span data-native-key={"tasks-tl-" + (row[1] + 1)}></span>
      <div data-native-key={"tasks-tl-" + (row[1] + 2)}>
        <span style={{ left: "0" }} data-native-key={"tasks-tl-" + (row[1] + 3)}>
          {ui.text("tasks-tl-" + (row[1] + 4), "1 Nov")}
        </span>
        <span style={{ left: "22.950819672131146%" }} data-native-key={"tasks-tl-" + (row[1] + 5)}>
          {ui.text("tasks-tl-" + (row[1] + 6), "15 Nov")}
        </span>
        <span style={{ left: "49.18032786885246%" }} data-native-key={"tasks-tl-" + (row[1] + 7)}>
          {ui.text("tasks-tl-" + (row[1] + 8), "1 Dec")}
        </span>
        <span style={{ left: "72.1311475409836%" }} data-native-key={"tasks-tl-" + (row[1] + 9)}>
          {ui.text("tasks-tl-" + (row[1] + 10), "15 Dec")}
        </span>
        <i
          className={ui.className("tasks-tl-" + (row[1] + 11), "v4now")}
          style={{ left: "52.459016393442624%" }}
          data-native-key={"tasks-tl-" + (row[1] + 11)}
        ></i>
      </div>
    </div>
  ),
  (ui, row) => (
    <a
      key={row[1]}
      href={"#"}
      className={ui.className("tasks-tl-" + row[1], "v4tlr")}
      data-topen={row[2]}
      data-native-key={"tasks-tl-" + row[1]}
      onClick={(event) => ui.activate("tasks-tl-" + row[1], event)}
    >
      <span data-native-key={"tasks-tl-" + (row[1] + 1)}>
        <b data-native-key={"tasks-tl-" + (row[1] + 2)}>{ui.text("tasks-tl-" + (row[1] + 3), row[3])}</b>
        <small data-native-key={"tasks-tl-" + (row[1] + 4)}>{ui.text("tasks-tl-" + (row[1] + 5), row[4])}</small>
      </span>
      <div data-native-key={"tasks-tl-" + (row[1] + 6)}>
        <i
          className={ui.className("tasks-tl-" + (row[1] + 7), row[5])}
          style={{ left: row[6], width: row[7] }}
          data-native-key={"tasks-tl-" + (row[1] + 7)}
        ></i>
        <em
          className={ui.className("tasks-tl-" + (row[1] + 8), "v4now")}
          style={{ left: "52.459016393442624%" }}
          data-native-key={"tasks-tl-" + (row[1] + 8)}
        ></em>
      </div>
    </a>
  ),
  (ui, row) => (
    <a
      key={row[1]}
      href={"#"}
      className={ui.className("tasks-tl-" + row[1], "v4tlr")}
      data-topen={row[2]}
      data-native-key={"tasks-tl-" + row[1]}
      onClick={(event) => ui.activate("tasks-tl-" + row[1], event)}
    >
      <span data-native-key={"tasks-tl-" + (row[1] + 1)}>
        <b data-native-key={"tasks-tl-" + (row[1] + 2)}>{ui.text("tasks-tl-" + (row[1] + 3), row[3])}</b>
        <small data-native-key={"tasks-tl-" + (row[1] + 4)}>{ui.text("tasks-tl-" + (row[1] + 5), row[4])}</small>
      </span>
      <div data-native-key={"tasks-tl-" + (row[1] + 6)}>
        <i
          className={ui.className("tasks-tl-" + (row[1] + 7), row[5])}
          style={{ left: row[6], width: row[7] }}
          data-native-key={"tasks-tl-" + (row[1] + 7)}
        ></i>
        <em
          className={ui.className("tasks-tl-" + (row[1] + 8), "v4now")}
          style={{ left: "52.459016393442624%" }}
          data-native-key={"tasks-tl-" + (row[1] + 8)}
        ></em>
      </div>
    </a>
  ),
  (ui, row) => (
    <a
      key={row[1]}
      href={"#"}
      className={ui.className("tasks-tl-" + row[1], "v4tlr")}
      data-topen={row[2]}
      data-native-key={"tasks-tl-" + row[1]}
      onClick={(event) => ui.activate("tasks-tl-" + row[1], event)}
    >
      <span data-native-key={"tasks-tl-" + (row[1] + 1)}>
        <b data-native-key={"tasks-tl-" + (row[1] + 2)}>{ui.text("tasks-tl-" + (row[1] + 3), row[3])}</b>
        <small data-native-key={"tasks-tl-" + (row[1] + 4)}>{ui.text("tasks-tl-" + (row[1] + 5), row[4])}</small>
      </span>
      <div data-native-key={"tasks-tl-" + (row[1] + 6)}>
        <i
          className={ui.className("tasks-tl-" + (row[1] + 7), "")}
          style={{ left: row[5], width: row[6] }}
          data-native-key={"tasks-tl-" + (row[1] + 7)}
        ></i>
        <em
          className={ui.className("tasks-tl-" + (row[1] + 8), "v4now")}
          style={{ left: "52.459016393442624%" }}
          data-native-key={"tasks-tl-" + (row[1] + 8)}
        ></em>
      </div>
    </a>
  ),
]
