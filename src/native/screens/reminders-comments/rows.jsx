// Row renderers for this screen. Each entry in data.json is [variant, keyBase, ...values]:
// `variant` picks the layout below, `keyBase` is the ui key of the row's first element and
// the remaining values fill the cells. Keys are kept identical to the original design.
// These are plain render functions (not components) on purpose: ui.rows() reads the rows' children.

export const renderSpanItem1 = [
  (ui, row) => (
    <span
      key={row[1]}
      className={ui.className("reminders-comments-" + row[1], row[2])}
      data-native-key={"reminders-comments-" + row[1]}
    >
      {ui.text("reminders-comments-" + (row[1] + 1), row[3])}
    </span>
  ),
  (ui, row) => (
    <span
      key={row[1]}
      className={ui.className("reminders-comments-" + row[1], "due")}
      data-native-key={"reminders-comments-" + row[1]}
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
        data-native-key={"reminders-comments-" + (row[1] + 1)}
      >
        <rect
          x={"4"}
          y={"5"}
          width={"16"}
          height={"16"}
          rx={"2"}
          data-native-key={"reminders-comments-" + (row[1] + 2)}
        ></rect>
        <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key={"reminders-comments-" + (row[1] + 3)}></path>
      </svg>
      {ui.text("reminders-comments-" + (row[1] + 4), "Due 04 Dec 2026")}
    </span>
  ),
]

export const renderOption2 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"reminders-comments-" + row[1]}>
      {ui.text("reminders-comments-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderOption3 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"reminders-comments-" + row[1]}>
      {ui.text("reminders-comments-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderDtItem4 = [
  (ui, row) => (
    <dt key={row[1]} data-native-key={"reminders-comments-" + row[1]}>
      {ui.text("reminders-comments-" + (row[1] + 1), row[2])}
    </dt>
  ),
  (ui, row) => (
    <dd key={row[1]} data-native-key={"reminders-comments-" + row[1]}>
      <span
        style={{ display: "inline-flex", gap: "7px", alignItems: "center", flexWrap: "wrap" }}
        data-native-key={"reminders-comments-" + (row[1] + 1)}
      >
        <span
          className={ui.className("reminders-comments-" + (row[1] + 2), "avs")}
          title={"Sneha Verma"}
          data-native-key={"reminders-comments-" + (row[1] + 2)}
        >
          <span
            style={{
              display: "inline-flex",
              marginLeft: "0px",
              borderRadius: "50%",
              boxShadow: "0 0 0 2px #fff",
            }}
            data-native-key={"reminders-comments-" + (row[1] + 3)}
          >
            <span
              className={ui.className("reminders-comments-" + (row[1] + 4), "avt")}
              title={"Sneha Verma"}
              style={{ background: "#3B82F6", width: "22px", height: "22px", fontSize: "8px" }}
              data-native-key={"reminders-comments-" + (row[1] + 4)}
            >
              {ui.text("reminders-comments-" + (row[1] + 5), "SV")}
            </span>
          </span>
        </span>
        <span style={{ marginLeft: "7px" }} data-native-key={"reminders-comments-" + (row[1] + 6)}>
          {ui.text("reminders-comments-" + (row[1] + 7), "Sneha Verma")}
        </span>
      </span>
    </dd>
  ),
  (ui, row) => (
    <dd key={row[1]} data-native-key={"reminders-comments-" + row[1]}>
      {ui.text("reminders-comments-" + (row[1] + 1), row[2])}
    </dd>
  ),
  (ui, row) => (
    <dd key={row[1]} data-native-key={"reminders-comments-" + row[1]}>
      <a
        className={ui.className("reminders-comments-" + (row[1] + 1), "lk")}
        id={"tlead"}
        style={{ color: "var(--primary)", fontWeight: "600" }}
        data-native-key={"reminders-comments-" + (row[1] + 1)}
        onClick={(event) => ui.activate("reminders-comments-" + (row[1] + 1), event)}
      >
        {ui.text("reminders-comments-" + (row[1] + 2), "MRK Castings")}
      </a>
    </dd>
  ),
  (ui, row) => (
    <dd key={row[1]} style={{ fontWeight: "400", lineHeight: "1.55" }} data-native-key={"reminders-comments-" + row[1]}>
      {ui.text(
        "reminders-comments-" + (row[1] + 1),
        "Revised quote for the LDO-to-LPG burner package with the agreed discount.",
      )}
    </dd>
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
      data-native-key={"reminders-comments-" + row[1]}
    ></rect>
  ),
]

export const renderPathItem6 = [
  (ui, row) => <path key={row[1]} d={"M3 3v18h18"} data-native-key={"reminders-comments-" + row[1]}></path>,
  (ui, row) => (
    <rect
      key={row[1]}
      x={row[2]}
      y={row[3]}
      width={"3"}
      height={row[4]}
      data-native-key={"reminders-comments-" + row[1]}
    ></rect>
  ),
]

export const renderSpanItem7 = [
  (ui, row) => (
    <span
      key={row[1]}
      className={ui.className("reminders-comments-" + row[1], row[2])}
      data-native-key={"reminders-comments-" + row[1]}
    >
      {ui.text("reminders-comments-" + (row[1] + 1), row[3])}
    </span>
  ),
  (ui, row) => (
    <span
      key={row[1]}
      className={ui.className("reminders-comments-" + row[1], "due")}
      data-native-key={"reminders-comments-" + row[1]}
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
        data-native-key={"reminders-comments-" + (row[1] + 1)}
      >
        <rect
          x={"4"}
          y={"5"}
          width={"16"}
          height={"16"}
          rx={"2"}
          data-native-key={"reminders-comments-" + (row[1] + 2)}
        ></rect>
        <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key={"reminders-comments-" + (row[1] + 3)}></path>
      </svg>
      {ui.text("reminders-comments-" + (row[1] + 4), "Due 04 Dec 2026")}
    </span>
  ),
]

export const renderOption8 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"reminders-comments-" + row[1]}>
      {ui.text("reminders-comments-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderOption9 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"reminders-comments-" + row[1]}>
      {ui.text("reminders-comments-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderDtItem10 = [
  (ui, row) => (
    <dt key={row[1]} data-native-key={"reminders-comments-" + row[1]}>
      {ui.text("reminders-comments-" + (row[1] + 1), row[2])}
    </dt>
  ),
  (ui, row) => (
    <dd key={row[1]} data-native-key={"reminders-comments-" + row[1]}>
      <span
        style={{ display: "inline-flex", gap: "7px", alignItems: "center", flexWrap: "wrap" }}
        data-native-key={"reminders-comments-" + (row[1] + 1)}
      >
        <span
          className={ui.className("reminders-comments-" + (row[1] + 2), "avs")}
          title={"Sneha Verma"}
          data-native-key={"reminders-comments-" + (row[1] + 2)}
        >
          <span
            style={{
              display: "inline-flex",
              marginLeft: "0px",
              borderRadius: "50%",
              boxShadow: "0 0 0 2px #fff",
            }}
            data-native-key={"reminders-comments-" + (row[1] + 3)}
          >
            <span
              className={ui.className("reminders-comments-" + (row[1] + 4), "avt")}
              title={"Sneha Verma"}
              style={{ background: "#3B82F6", width: "22px", height: "22px", fontSize: "8px" }}
              data-native-key={"reminders-comments-" + (row[1] + 4)}
            >
              {ui.text("reminders-comments-" + (row[1] + 5), "SV")}
            </span>
          </span>
        </span>
        <span style={{ marginLeft: "7px" }} data-native-key={"reminders-comments-" + (row[1] + 6)}>
          {ui.text("reminders-comments-" + (row[1] + 7), "Sneha Verma")}
        </span>
      </span>
    </dd>
  ),
  (ui, row) => (
    <dd key={row[1]} data-native-key={"reminders-comments-" + row[1]}>
      {ui.text("reminders-comments-" + (row[1] + 1), row[2])}
    </dd>
  ),
  (ui, row) => (
    <dd key={row[1]} data-native-key={"reminders-comments-" + row[1]}>
      <a
        className={ui.className("reminders-comments-" + (row[1] + 1), "lk")}
        id={"tlead"}
        style={{ color: "var(--primary)", fontWeight: "600" }}
        data-native-key={"reminders-comments-" + (row[1] + 1)}
        onClick={(event) => ui.activate("reminders-comments-" + (row[1] + 1), event)}
      >
        {ui.text("reminders-comments-" + (row[1] + 2), "MRK Castings")}
      </a>
    </dd>
  ),
  (ui, row) => (
    <dd key={row[1]} style={{ fontWeight: "400", lineHeight: "1.55" }} data-native-key={"reminders-comments-" + row[1]}>
      {ui.text(
        "reminders-comments-" + (row[1] + 1),
        "Revised quote for the LDO-to-LPG burner package with the agreed discount.",
      )}
    </dd>
  ),
]
