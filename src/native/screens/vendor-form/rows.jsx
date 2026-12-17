// Row renderers for this screen. Each entry in data.json is [variant, keyBase, ...values]:
// `variant` picks the layout below, `keyBase` is the ui key of the row's first element and
// the remaining values fill the cells. Keys are kept identical to the original design.
// These are plain render functions (not components) on purpose: ui.rows() reads the rows' children.

export const renderRectItem1 = [
  (ui, row) => (
    <rect key={row[1]} x={row[2]} y={row[3]} width={"7"} height={"7"} data-native-key={"vendor-form-" + row[1]}></rect>
  ),
]

export const renderPathItem2 = [
  (ui, row) => <path key={row[1]} d={"M3 3v18h18"} data-native-key={"vendor-form-" + row[1]}></path>,
  (ui, row) => (
    <rect
      key={row[1]}
      x={row[2]}
      y={row[3]}
      width={"3"}
      height={row[4]}
      data-native-key={"vendor-form-" + row[1]}
    ></rect>
  ),
]

export const renderOption3 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"vendor-form-" + row[1]}>
      {ui.text("vendor-form-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderOption4 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"vendor-form-" + row[1]}>
      {ui.text("vendor-form-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderOption5 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"vendor-form-" + row[1]}>
      {ui.text("vendor-form-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderOption6 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"vendor-form-" + row[1]}>
      {ui.text("vendor-form-" + (row[1] + 1), "LPG cylinders (filled & empty, 2–47.5 kg, 425 kg) (19)")}
    </option>
  ),
  (ui, row) => (
    <option key={row[1]} data-native-key={"vendor-form-" + row[1]}>
      {ui.text("vendor-form-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderListItem7 = [
  (ui, row) => (
    <li
      key={row[1]}
      className={ui.className("vendor-form-" + row[1], "all it ")}
      data-k={"Cylinders & LPG|LPG cylinders (filled & empty, 2–47.5 kg, 425 kg)|*"}
      data-native-key={"vendor-form-" + row[1]}
      onClick={(event) => ui.activate("vendor-form-" + row[1], event)}
    >
      <i data-native-key={"vendor-form-" + (row[1] + 1)}></i>
      <span data-native-key={"vendor-form-" + (row[1] + 2)}>
        {ui.text("vendor-form-" + (row[1] + 3), "All 19 items in this sub-category")}
      </span>
    </li>
  ),
  (ui, row) => (
    <li
      key={row[1]}
      className={ui.className("vendor-form-" + row[1], "it ")}
      data-k={row[2]}
      data-native-key={"vendor-form-" + row[1]}
      onClick={(event) => ui.activate("vendor-form-" + row[1], event)}
    >
      <i data-native-key={"vendor-form-" + (row[1] + 1)}></i>
      <span data-native-key={"vendor-form-" + (row[1] + 2)}>{ui.text("vendor-form-" + (row[1] + 3), row[3])}</span>
    </li>
  ),
  (ui, row) => (
    <li
      key={row[1]}
      className={ui.className("vendor-form-" + row[1], "it on")}
      data-k={"Cylinders & LPG|LPG cylinders (filled & empty, 2–47.5 kg, 425 kg)|19Kg LPG"}
      data-native-key={"vendor-form-" + row[1]}
      onClick={(event) => ui.activate("vendor-form-" + row[1], event)}
    >
      <i data-native-key={"vendor-form-" + (row[1] + 1)}>{ui.text("vendor-form-" + (row[1] + 2), "✓")}</i>
      <span data-native-key={"vendor-form-" + (row[1] + 3)}>{ui.text("vendor-form-" + (row[1] + 4), "19Kg LPG")}</span>
    </li>
  ),
]

export const renderOption8 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"vendor-form-" + row[1]}>
      {ui.text("vendor-form-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderDivItem9 = [
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("vendor-form-" + row[1], "v8doc")}
      data-native-key={"vendor-form-" + row[1]}
    >
      <span
        className={ui.className("vendor-form-" + (row[1] + 1), "cb")}
        data-native-key={"vendor-form-" + (row[1] + 1)}
      >
        {ui.text("vendor-form-" + (row[1] + 2), " ")}
      </span>
      {ui.text("vendor-form-" + (row[1] + 3), row[2])}
      <span
        className={ui.className("vendor-form-" + (row[1] + 4), "v8fn muted")}
        data-native-key={"vendor-form-" + (row[1] + 4)}
      ></span>
      <button
        type={"button"}
        className={ui.className("vendor-form-" + (row[1] + 5), "btn sm v8att")}
        data-native-key={"vendor-form-" + (row[1] + 5)}
        onClick={(event) => ui.activate("vendor-form-" + (row[1] + 5), event)}
      >
        {ui.text("vendor-form-" + (row[1] + 6), "Attach")}
      </button>
      <input
        type={"file"}
        accept={".pdf,.jpg,.jpeg,.png,.doc,.docx"}
        hidden={true}
        data-native-key={"vendor-form-" + (row[1] + 7)}
        onChange={(event) => ui.file("vendor-form-" + (row[1] + 7), event.target.files)}
      />
    </div>
  ),
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("vendor-form-" + row[1], "v8doc")}
      data-native-key={"vendor-form-" + row[1]}
    >
      <span
        className={ui.className("vendor-form-" + (row[1] + 1), "cb")}
        data-native-key={"vendor-form-" + (row[1] + 1)}
      >
        {ui.text("vendor-form-" + (row[1] + 2), " ")}
      </span>
      {ui.text("vendor-form-" + (row[1] + 3), row[2])}
      <span
        className={ui.className("vendor-form-" + (row[1] + 4), "muted")}
        data-native-key={"vendor-form-" + (row[1] + 4)}
      >
        {ui.text("vendor-form-" + (row[1] + 5), "· expiry")}
      </span>
      <span
        className={ui.className("vendor-form-" + (row[1] + 6), "v8fn muted")}
        data-native-key={"vendor-form-" + (row[1] + 6)}
      ></span>
      <button
        type={"button"}
        className={ui.className("vendor-form-" + (row[1] + 7), "btn sm v8att")}
        data-native-key={"vendor-form-" + (row[1] + 7)}
        onClick={(event) => ui.activate("vendor-form-" + (row[1] + 7), event)}
      >
        {ui.text("vendor-form-" + (row[1] + 8), "Attach")}
      </button>
      <input
        type={"file"}
        accept={".pdf,.jpg,.jpeg,.png,.doc,.docx"}
        hidden={true}
        data-native-key={"vendor-form-" + (row[1] + 9)}
        onChange={(event) => ui.file("vendor-form-" + (row[1] + 9), event.target.files)}
      />
    </div>
  ),
]

export const renderDtItem10 = [
  (ui, row) => (
    <dt key={row[1]} data-native-key={"vendor-form-" + row[1]}>
      {ui.text("vendor-form-" + (row[1] + 1), row[2])}
    </dt>
  ),
  (ui, row) => (
    <dd key={row[1]} data-native-key={"vendor-form-" + row[1]}>
      {ui.text("vendor-form-" + (row[1] + 1), row[2])}
    </dd>
  ),
  (ui, row) => (
    <dd key={row[1]} data-native-key={"vendor-form-" + row[1]}>
      {ui.text("vendor-form-" + (row[1] + 1), row[2])}
    </dd>
  ),
  (ui, row) => (
    <dt key={row[1]} data-native-key={"vendor-form-" + row[1]}>
      {ui.text("vendor-form-" + (row[1] + 1), "Rating & status")}
    </dt>
  ),
]

export const renderListItem11 = [
  (ui, row) => (
    <li key={row[1]} data-native-key={"vendor-form-" + row[1]}>
      {ui.text("vendor-form-" + (row[1] + 1), row[2])}
      <span data-native-key={"vendor-form-" + (row[1] + 2)}>{ui.text("vendor-form-" + (row[1] + 3), row[3])}</span>
    </li>
  ),
]

export const renderListItem12 = [
  (ui, row) => (
    <li key={row[1]} data-native-key={"vendor-form-" + row[1]}>
      {ui.text("vendor-form-" + (row[1] + 1), row[2])}
      <span data-native-key={"vendor-form-" + (row[1] + 2)}>{ui.text("vendor-form-" + (row[1] + 3), row[3])}</span>
    </li>
  ),
]

export const renderListItem13 = [
  (ui, row) => (
    <li key={row[1]} data-native-key={"vendor-form-" + row[1]}>
      {ui.text("vendor-form-" + (row[1] + 1), row[2])}
      <span data-native-key={"vendor-form-" + (row[1] + 2)}>{ui.text("vendor-form-" + (row[1] + 3), row[3])}</span>
    </li>
  ),
]

export const renderListItem14 = [
  (ui, row) => (
    <li key={row[1]} data-native-key={"vendor-form-" + row[1]}>
      {ui.text("vendor-form-" + (row[1] + 1), row[2])}
      <span data-native-key={"vendor-form-" + (row[1] + 2)}>{ui.text("vendor-form-" + (row[1] + 3), row[3])}</span>
    </li>
  ),
]

export const renderListItem15 = [
  (ui, row) => (
    <li key={row[1]} data-native-key={"vendor-form-" + row[1]}>
      {ui.text("vendor-form-" + (row[1] + 1), row[2])}
      <span data-native-key={"vendor-form-" + (row[1] + 2)}>{ui.text("vendor-form-" + (row[1] + 3), row[3])}</span>
    </li>
  ),
]

export const renderListItem16 = [
  (ui, row) => (
    <li key={row[1]} data-native-key={"vendor-form-" + row[1]}>
      {ui.text("vendor-form-" + (row[1] + 1), row[2])}
      <span data-native-key={"vendor-form-" + (row[1] + 2)}>{ui.text("vendor-form-" + (row[1] + 3), row[3])}</span>
    </li>
  ),
]

export const renderListItem17 = [
  (ui, row) => (
    <li key={row[1]} data-native-key={"vendor-form-" + row[1]}>
      {ui.text("vendor-form-" + (row[1] + 1), row[2])}
      <span data-native-key={"vendor-form-" + (row[1] + 2)}>{ui.text("vendor-form-" + (row[1] + 3), row[3])}</span>
    </li>
  ),
]

export const renderListItem18 = [
  (ui, row) => (
    <li key={row[1]} data-native-key={"vendor-form-" + row[1]}>
      {ui.text("vendor-form-" + (row[1] + 1), row[2])}
      <span data-native-key={"vendor-form-" + (row[1] + 2)}>{ui.text("vendor-form-" + (row[1] + 3), row[3])}</span>
    </li>
  ),
  (ui, row) => (
    <li key={row[1]} data-native-key={"vendor-form-" + row[1]}>
      {ui.text("vendor-form-" + (row[1] + 1), "Ball valves – carbon steel (flanged, socket-weld, threaded)")}
      <span data-native-key={"vendor-form-" + (row[1] + 2)}>{ui.text("vendor-form-" + (row[1] + 3), "18")}</span>
    </li>
  ),
]

export const renderListItem19 = [
  (ui, row) => (
    <li key={row[1]} data-native-key={"vendor-form-" + row[1]}>
      {ui.text("vendor-form-" + (row[1] + 1), row[2])}
      <span data-native-key={"vendor-form-" + (row[1] + 2)}>{ui.text("vendor-form-" + (row[1] + 3), row[3])}</span>
    </li>
  ),
]

export const renderListItem20 = [
  (ui, row) => (
    <li key={row[1]} data-native-key={"vendor-form-" + row[1]}>
      {ui.text("vendor-form-" + (row[1] + 1), row[2])}
      <span data-native-key={"vendor-form-" + (row[1] + 2)}>{ui.text("vendor-form-" + (row[1] + 3), row[3])}</span>
    </li>
  ),
]

export const renderListItem21 = [
  (ui, row) => (
    <li key={row[1]} data-native-key={"vendor-form-" + row[1]}>
      {ui.text("vendor-form-" + (row[1] + 1), row[2])}
      <span data-native-key={"vendor-form-" + (row[1] + 2)}>{ui.text("vendor-form-" + (row[1] + 3), row[3])}</span>
    </li>
  ),
]

export const renderListItem22 = [
  (ui, row) => (
    <li key={row[1]} data-native-key={"vendor-form-" + row[1]}>
      {ui.text("vendor-form-" + (row[1] + 1), row[2])}
      <span data-native-key={"vendor-form-" + (row[1] + 2)}>{ui.text("vendor-form-" + (row[1] + 3), row[3])}</span>
    </li>
  ),
]

export const renderListItem23 = [
  (ui, row) => (
    <li key={row[1]} data-native-key={"vendor-form-" + row[1]}>
      {ui.text("vendor-form-" + (row[1] + 1), row[2])}
      <span data-native-key={"vendor-form-" + (row[1] + 2)}>{ui.text("vendor-form-" + (row[1] + 3), row[3])}</span>
    </li>
  ),
]

export const renderListItem24 = [
  (ui, row) => (
    <li key={row[1]} data-native-key={"vendor-form-" + row[1]}>
      {ui.text("vendor-form-" + (row[1] + 1), row[2])}
      <span data-native-key={"vendor-form-" + (row[1] + 2)}>{ui.text("vendor-form-" + (row[1] + 3), row[3])}</span>
    </li>
  ),
]

export const renderListItem25 = [
  (ui, row) => (
    <li key={row[1]} data-native-key={"vendor-form-" + row[1]}>
      {ui.text("vendor-form-" + (row[1] + 1), row[2])}
      <span data-native-key={"vendor-form-" + (row[1] + 2)}>{ui.text("vendor-form-" + (row[1] + 3), row[3])}</span>
    </li>
  ),
]
