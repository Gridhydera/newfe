// Row renderers for this screen. Each entry in data.json is [variant, keyBase, ...values]:
// `variant` picks the layout below, `keyBase` is the ui key of the row's first element and
// the remaining values fill the cells. Keys are kept identical to the original design.
// These are plain render functions (not components) on purpose: ui.rows() reads the rows' children.

export const renderRectItem1 = [
  (ui, row) => (
    <rect key={row[1]} x={row[2]} y={row[3]} width={"7"} height={"7"} data-native-key={"tasks-cal-" + row[1]}></rect>
  ),
]

export const renderPathItem2 = [
  (ui, row) => <path key={row[1]} d={"M3 3v18h18"} data-native-key={"tasks-cal-" + row[1]}></path>,
  (ui, row) => (
    <rect key={row[1]} x={row[2]} y={row[3]} width={"3"} height={row[4]} data-native-key={"tasks-cal-" + row[1]}></rect>
  ),
]

export const renderOption3 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"tasks-cal-" + row[1]}>
      {ui.text("tasks-cal-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderOption4 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"tasks-cal-" + row[1]}>
      {ui.text("tasks-cal-" + (row[1] + 1), row[2])}
    </option>
  ),
  (ui, row) => (
    <option key={row[1]} data-native-key={"tasks-cal-" + row[1]}>
      {ui.text("tasks-cal-" + (row[1] + 1), "More than 30 days")}
    </option>
  ),
]

export const renderButtonItem5 = [
  (ui, row) => (
    <button
      key={row[1]}
      className={ui.className("tasks-cal-" + row[1], "pc")}
      data-pri={row[2]}
      type={"button"}
      data-native-key={"tasks-cal-" + row[1]}
      onClick={(event) => ui.activate("tasks-cal-" + row[1], event)}
    >
      <i style={{ background: row[3] }} data-native-key={"tasks-cal-" + (row[1] + 1)}></i>
      {ui.text("tasks-cal-" + (row[1] + 2), row[4])}
    </button>
  ),
]

export const renderDivItem6 = [
  (ui, row) => (
    <div key={row[1]} className={ui.className("tasks-cal-" + row[1], "v4cw")} data-native-key={"tasks-cal-" + row[1]}>
      {ui.text("tasks-cal-" + (row[1] + 1), row[2])}
    </div>
  ),
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("tasks-cal-" + row[1], "v4cd x")}
      data-native-key={"tasks-cal-" + row[1]}
    ></div>
  ),
  (ui, row) => (
    <div key={row[1]} className={ui.className("tasks-cal-" + row[1], "v4cd")} data-native-key={"tasks-cal-" + row[1]}>
      <b data-native-key={"tasks-cal-" + (row[1] + 1)}>{ui.text("tasks-cal-" + (row[1] + 2), row[2])}</b>
      <a
        href={"#"}
        className={ui.className("tasks-cal-" + (row[1] + 3), row[3])}
        data-topen={row[4]}
        title={row[5]}
        data-native-key={"tasks-cal-" + (row[1] + 3)}
        onClick={(event) => ui.activate("tasks-cal-" + (row[1] + 3), event)}
      >
        {ui.text("tasks-cal-" + (row[1] + 4), row[6])}
      </a>
      <a
        href={"#"}
        className={ui.className("tasks-cal-" + (row[1] + 5), row[7])}
        data-topen={row[8]}
        title={row[9]}
        data-native-key={"tasks-cal-" + (row[1] + 5)}
        onClick={(event) => ui.activate("tasks-cal-" + (row[1] + 5), event)}
      >
        {ui.text("tasks-cal-" + (row[1] + 6), row[10])}
      </a>
      <a
        href={"#"}
        className={ui.className("tasks-cal-" + (row[1] + 7), row[11])}
        data-topen={row[12]}
        title={row[13]}
        data-native-key={"tasks-cal-" + (row[1] + 7)}
        onClick={(event) => ui.activate("tasks-cal-" + (row[1] + 7), event)}
      >
        {ui.text("tasks-cal-" + (row[1] + 8), row[14])}
      </a>
    </div>
  ),
  (ui, row) => (
    <div key={row[1]} className={ui.className("tasks-cal-" + row[1], row[2])} data-native-key={"tasks-cal-" + row[1]}>
      <b data-native-key={"tasks-cal-" + (row[1] + 1)}>{ui.text("tasks-cal-" + (row[1] + 2), row[3])}</b>
      <a
        href={"#"}
        className={ui.className("tasks-cal-" + (row[1] + 3), "v4ce ")}
        data-topen={row[4]}
        title={row[5]}
        data-native-key={"tasks-cal-" + (row[1] + 3)}
        onClick={(event) => ui.activate("tasks-cal-" + (row[1] + 3), event)}
      >
        {ui.text("tasks-cal-" + (row[1] + 4), row[6])}
      </a>
      <a
        href={"#"}
        className={ui.className("tasks-cal-" + (row[1] + 5), "v4ce ")}
        data-topen={row[7]}
        title={row[8]}
        data-native-key={"tasks-cal-" + (row[1] + 5)}
        onClick={(event) => ui.activate("tasks-cal-" + (row[1] + 5), event)}
      >
        {ui.text("tasks-cal-" + (row[1] + 6), row[9])}
      </a>
      <a
        href={"#"}
        className={ui.className("tasks-cal-" + (row[1] + 7), "v4ce ")}
        data-topen={row[10]}
        title={row[11]}
        data-native-key={"tasks-cal-" + (row[1] + 7)}
        onClick={(event) => ui.activate("tasks-cal-" + (row[1] + 7), event)}
      >
        {ui.text("tasks-cal-" + (row[1] + 8), row[12])}
      </a>
      <a
        href={"#"}
        className={ui.className("tasks-cal-" + (row[1] + 9), "v4more")}
        data-tlist={row[13]}
        data-native-key={"tasks-cal-" + (row[1] + 9)}
        onClick={(event) => ui.activate("tasks-cal-" + (row[1] + 9), event)}
      >
        {ui.text("tasks-cal-" + (row[1] + 10), row[14])}
      </a>
    </div>
  ),
  (ui, row) => (
    <div key={row[1]} className={ui.className("tasks-cal-" + row[1], "v4cd")} data-native-key={"tasks-cal-" + row[1]}>
      <b data-native-key={"tasks-cal-" + (row[1] + 1)}>{ui.text("tasks-cal-" + (row[1] + 2), "9")}</b>
      <a
        href={"#"}
        className={ui.className("tasks-cal-" + (row[1] + 3), "v4ce ")}
        data-topen={"TSK-1928"}
        title={"Follow up · Hubli Textile Processors · Ravi Teja"}
        data-native-key={"tasks-cal-" + (row[1] + 3)}
        onClick={(event) => ui.activate("tasks-cal-" + (row[1] + 3), event)}
      >
        {ui.text("tasks-cal-" + (row[1] + 4), "Follow up · Hubli Textile Processors")}
      </a>
      <a
        href={"#"}
        className={ui.className("tasks-cal-" + (row[1] + 5), "v4ce ")}
        data-topen={"TSK-1933"}
        title={"Hyderabad Food Court Co. – site visit at the Hitec City food court · Naveen Kumar S"}
        data-native-key={"tasks-cal-" + (row[1] + 5)}
        onClick={(event) => ui.activate("tasks-cal-" + (row[1] + 5), event)}
      >
        {ui.text("tasks-cal-" + (row[1] + 6), "Hyderabad Food Court Co. – site visit at the Hitec City food court")}
      </a>
    </div>
  ),
  (ui, row) => (
    <div key={row[1]} className={ui.className("tasks-cal-" + row[1], "v4cd")} data-native-key={"tasks-cal-" + row[1]}>
      <b data-native-key={"tasks-cal-" + (row[1] + 1)}>{ui.text("tasks-cal-" + (row[1] + 2), row[2])}</b>
      <a
        href={"#"}
        className={ui.className("tasks-cal-" + (row[1] + 3), "v4ce ")}
        data-topen={row[3]}
        title={row[4]}
        data-native-key={"tasks-cal-" + (row[1] + 3)}
        onClick={(event) => ui.activate("tasks-cal-" + (row[1] + 3), event)}
      >
        {ui.text("tasks-cal-" + (row[1] + 4), row[5])}
      </a>
      <a
        href={"#"}
        className={ui.className("tasks-cal-" + (row[1] + 5), "v4ce ")}
        data-topen={row[6]}
        title={row[7]}
        data-native-key={"tasks-cal-" + (row[1] + 5)}
        onClick={(event) => ui.activate("tasks-cal-" + (row[1] + 5), event)}
      >
        {ui.text("tasks-cal-" + (row[1] + 6), row[8])}
      </a>
    </div>
  ),
  (ui, row) => (
    <div key={row[1]} className={ui.className("tasks-cal-" + row[1], "v4cd")} data-native-key={"tasks-cal-" + row[1]}>
      <b data-native-key={"tasks-cal-" + (row[1] + 1)}>{ui.text("tasks-cal-" + (row[1] + 2), row[2])}</b>
    </div>
  ),
  (ui, row) => (
    <div key={row[1]} className={ui.className("tasks-cal-" + row[1], "v4cd")} data-native-key={"tasks-cal-" + row[1]}>
      <b data-native-key={"tasks-cal-" + (row[1] + 1)}>{ui.text("tasks-cal-" + (row[1] + 2), "12")}</b>
      <a
        href={"#"}
        className={ui.className("tasks-cal-" + (row[1] + 3), "v4ce ")}
        data-topen={"TSK-1879"}
        title={"Vendor KYC – Shree Gas Equipments · Swapnil Rawal"}
        data-native-key={"tasks-cal-" + (row[1] + 3)}
        onClick={(event) => ui.activate("tasks-cal-" + (row[1] + 3), event)}
      >
        {ui.text("tasks-cal-" + (row[1] + 4), "Vendor KYC – Shree Gas Equipments")}
      </a>
    </div>
  ),
]
