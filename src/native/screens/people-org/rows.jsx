// Row renderers for this screen. Each entry in data.json is [variant, keyBase, ...values]:
// `variant` picks the layout below, `keyBase` is the ui key of the row's first element and
// the remaining values fill the cells. Keys are kept identical to the original design.
// These are plain render functions (not components) on purpose: ui.rows() reads the rows' children.

export const renderAItem1 = [
  (ui, row) => (
    <a
      key={row[1]}
      href={"#"}
      className={ui.className("people-org-" + row[1], "v4kp sm")}
      data-ppgo={row[2]}
      data-native-key={"people-org-" + row[1]}
      onClick={(event) => ui.activate("people-org-" + row[1], event)}
    >
      <small data-native-key={"people-org-" + (row[1] + 1)}>{ui.text("people-org-" + (row[1] + 2), row[3])}</small>
      <b className={ui.className("people-org-" + (row[1] + 3), row[4])} data-native-key={"people-org-" + (row[1] + 3)}>
        {ui.text("people-org-" + (row[1] + 4), row[5])}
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
      data-native-key={"people-org-" + row[1]}
    ></rect>
  ),
  (ui, row) => <path key={row[1]} d={"M12 7v4M5 16v-3h14v3"} data-native-key={"people-org-" + row[1]}></path>,
]

export const renderListItem3 = [
  (ui, row) => (
    <li key={row[1]} data-native-key={"people-org-" + row[1]}>
      <a
        href={"#"}
        className={ui.className("people-org-" + (row[1] + 1), "v4on")}
        data-ppp={"Akshay"}
        data-native-key={"people-org-" + (row[1] + 1)}
        onClick={(event) => ui.activate("people-org-" + (row[1] + 1), event)}
      >
        <span
          className={ui.className("people-org-" + (row[1] + 2), "avt")}
          title={"Akshay"}
          style={{
            background: "#A855F7",
            width: "30px",
            height: "30px",
            fontSize: "11px",
          }}
          data-native-key={"people-org-" + (row[1] + 2)}
        >
          {ui.text("people-org-" + (row[1] + 3), "A")}
        </span>
        <span data-native-key={"people-org-" + (row[1] + 4)}>
          <b data-native-key={"people-org-" + (row[1] + 5)}>{ui.text("people-org-" + (row[1] + 6), "Akshay")}</b>
          <small data-native-key={"people-org-" + (row[1] + 7)}>
            {ui.text("people-org-" + (row[1] + 8), "Field Sales Engineer")}
          </small>
          <span
            className={ui.className("people-org-" + (row[1] + 9), "v4att g")}
            data-native-key={"people-org-" + (row[1] + 9)}
          >
            {ui.text("people-org-" + (row[1] + 10), "Present")}
          </span>
        </span>
      </a>
    </li>
  ),
  (ui, row) => (
    <li key={row[1]} data-native-key={"people-org-" + row[1]}>
      <a
        href={"#"}
        className={ui.className("people-org-" + (row[1] + 1), "v4on")}
        data-ppp={row[2]}
        data-native-key={"people-org-" + (row[1] + 1)}
        onClick={(event) => ui.activate("people-org-" + (row[1] + 1), event)}
      >
        <span
          className={ui.className("people-org-" + (row[1] + 2), "avt")}
          title={row[3]}
          style={{
            background: row[4],
            width: "30px",
            height: "30px",
            fontSize: "11px",
          }}
          data-native-key={"people-org-" + (row[1] + 2)}
        >
          {ui.text("people-org-" + (row[1] + 3), row[5])}
        </span>
        <span data-native-key={"people-org-" + (row[1] + 4)}>
          <b data-native-key={"people-org-" + (row[1] + 5)}>{ui.text("people-org-" + (row[1] + 6), row[6])}</b>
          <small data-native-key={"people-org-" + (row[1] + 7)}>
            {ui.text("people-org-" + (row[1] + 8), "Field Sales Engineer")}
          </small>
          <span
            className={ui.className("people-org-" + (row[1] + 9), row[7])}
            data-native-key={"people-org-" + (row[1] + 9)}
          >
            {ui.text("people-org-" + (row[1] + 10), row[8])}
          </span>
        </span>
      </a>
    </li>
  ),
]

export const renderListItem4 = [
  (ui, row) => (
    <li key={row[1]} data-native-key={"people-org-" + row[1]}>
      <a
        href={"#"}
        className={ui.className("people-org-" + (row[1] + 1), "v4on")}
        data-ppp={row[2]}
        data-native-key={"people-org-" + (row[1] + 1)}
        onClick={(event) => ui.activate("people-org-" + (row[1] + 1), event)}
      >
        <span
          className={ui.className("people-org-" + (row[1] + 2), "avt")}
          title={row[3]}
          style={{
            background: row[4],
            width: "30px",
            height: "30px",
            fontSize: "11px",
          }}
          data-native-key={"people-org-" + (row[1] + 2)}
        >
          {ui.text("people-org-" + (row[1] + 3), row[5])}
        </span>
        <span data-native-key={"people-org-" + (row[1] + 4)}>
          <b data-native-key={"people-org-" + (row[1] + 5)}>{ui.text("people-org-" + (row[1] + 6), row[6])}</b>
          <small data-native-key={"people-org-" + (row[1] + 7)}>{ui.text("people-org-" + (row[1] + 8), row[7])}</small>
          <span
            className={ui.className("people-org-" + (row[1] + 9), "v4att g")}
            data-native-key={"people-org-" + (row[1] + 9)}
          >
            {ui.text("people-org-" + (row[1] + 10), "Present")}
          </span>
        </span>
      </a>
    </li>
  ),
  (ui, row) => (
    <li key={row[1]} data-native-key={"people-org-" + row[1]}>
      <a
        href={"#"}
        className={ui.className("people-org-" + (row[1] + 1), "v4on")}
        data-ppp={"Anil"}
        data-native-key={"people-org-" + (row[1] + 1)}
        onClick={(event) => ui.activate("people-org-" + (row[1] + 1), event)}
      >
        <span
          className={ui.className("people-org-" + (row[1] + 2), "avt")}
          title={"Anil"}
          style={{
            background: "#C2410C",
            width: "30px",
            height: "30px",
            fontSize: "11px",
          }}
          data-native-key={"people-org-" + (row[1] + 2)}
        >
          {ui.text("people-org-" + (row[1] + 3), "A")}
        </span>
        <span data-native-key={"people-org-" + (row[1] + 4)}>
          <b data-native-key={"people-org-" + (row[1] + 5)}>{ui.text("people-org-" + (row[1] + 6), "Anil")}</b>
          <small data-native-key={"people-org-" + (row[1] + 7)}>
            {ui.text("people-org-" + (row[1] + 8), "Site Engineer")}
          </small>
          <span
            className={ui.className("people-org-" + (row[1] + 9), "v4att g")}
            data-native-key={"people-org-" + (row[1] + 9)}
          >
            {ui.text("people-org-" + (row[1] + 10), "Present")}
          </span>
        </span>
      </a>
    </li>
  ),
]

export const renderRectItem5 = [
  (ui, row) => (
    <rect key={row[1]} x={row[2]} y={row[3]} width={"7"} height={"7"} data-native-key={"people-org-" + row[1]}></rect>
  ),
]

export const renderPathItem6 = [
  (ui, row) => <path key={row[1]} d={"M3 3v18h18"} data-native-key={"people-org-" + row[1]}></path>,
  (ui, row) => (
    <rect
      key={row[1]}
      x={row[2]}
      y={row[3]}
      width={"3"}
      height={row[4]}
      data-native-key={"people-org-" + row[1]}
    ></rect>
  ),
]

export const renderAItem7 = [
  (ui, row) => (
    <a
      key={row[1]}
      href={"#"}
      className={ui.className("people-org-" + row[1], "v4kp sm")}
      data-ppgo={row[2]}
      data-native-key={"people-org-" + row[1]}
      onClick={(event) => ui.activate("people-org-" + row[1], event)}
    >
      <small data-native-key={"people-org-" + (row[1] + 1)}>{ui.text("people-org-" + (row[1] + 2), row[3])}</small>
      <b className={ui.className("people-org-" + (row[1] + 3), row[4])} data-native-key={"people-org-" + (row[1] + 3)}>
        {ui.text("people-org-" + (row[1] + 4), row[5])}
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
      data-native-key={"people-org-" + row[1]}
    ></rect>
  ),
  (ui, row) => <path key={row[1]} d={"M12 7v4M5 16v-3h14v3"} data-native-key={"people-org-" + row[1]}></path>,
]

export const renderListItem9 = [
  (ui, row) => (
    <li key={row[1]} data-native-key={"people-org-" + row[1]}>
      <a
        href={"#"}
        className={ui.className("people-org-" + (row[1] + 1), "v4on")}
        data-ppp={"Akshay"}
        data-native-key={"people-org-" + (row[1] + 1)}
        onClick={(event) => ui.activate("people-org-" + (row[1] + 1), event)}
      >
        <span
          className={ui.className("people-org-" + (row[1] + 2), "avt")}
          title={"Akshay"}
          style={{
            background: "#A855F7",
            width: "30px",
            height: "30px",
            fontSize: "11px",
          }}
          data-native-key={"people-org-" + (row[1] + 2)}
        >
          {ui.text("people-org-" + (row[1] + 3), "A")}
        </span>
        <span data-native-key={"people-org-" + (row[1] + 4)}>
          <b data-native-key={"people-org-" + (row[1] + 5)}>{ui.text("people-org-" + (row[1] + 6), "Akshay")}</b>
          <small data-native-key={"people-org-" + (row[1] + 7)}>
            {ui.text("people-org-" + (row[1] + 8), "Field Sales Engineer")}
          </small>
          <span
            className={ui.className("people-org-" + (row[1] + 9), "v4att g")}
            data-native-key={"people-org-" + (row[1] + 9)}
          >
            {ui.text("people-org-" + (row[1] + 10), "Present")}
          </span>
        </span>
      </a>
    </li>
  ),
  (ui, row) => (
    <li key={row[1]} data-native-key={"people-org-" + row[1]}>
      <a
        href={"#"}
        className={ui.className("people-org-" + (row[1] + 1), "v4on")}
        data-ppp={row[2]}
        data-native-key={"people-org-" + (row[1] + 1)}
        onClick={(event) => ui.activate("people-org-" + (row[1] + 1), event)}
      >
        <span
          className={ui.className("people-org-" + (row[1] + 2), "avt")}
          title={row[3]}
          style={{
            background: row[4],
            width: "30px",
            height: "30px",
            fontSize: "11px",
          }}
          data-native-key={"people-org-" + (row[1] + 2)}
        >
          {ui.text("people-org-" + (row[1] + 3), row[5])}
        </span>
        <span data-native-key={"people-org-" + (row[1] + 4)}>
          <b data-native-key={"people-org-" + (row[1] + 5)}>{ui.text("people-org-" + (row[1] + 6), row[6])}</b>
          <small data-native-key={"people-org-" + (row[1] + 7)}>
            {ui.text("people-org-" + (row[1] + 8), "Field Sales Engineer")}
          </small>
          <span
            className={ui.className("people-org-" + (row[1] + 9), row[7])}
            data-native-key={"people-org-" + (row[1] + 9)}
          >
            {ui.text("people-org-" + (row[1] + 10), row[8])}
          </span>
        </span>
      </a>
    </li>
  ),
]

export const renderListItem10 = [
  (ui, row) => (
    <li key={row[1]} data-native-key={"people-org-" + row[1]}>
      <a
        href={"#"}
        className={ui.className("people-org-" + (row[1] + 1), "v4on")}
        data-ppp={row[2]}
        data-native-key={"people-org-" + (row[1] + 1)}
        onClick={(event) => ui.activate("people-org-" + (row[1] + 1), event)}
      >
        <span
          className={ui.className("people-org-" + (row[1] + 2), "avt")}
          title={row[3]}
          style={{
            background: row[4],
            width: "30px",
            height: "30px",
            fontSize: "11px",
          }}
          data-native-key={"people-org-" + (row[1] + 2)}
        >
          {ui.text("people-org-" + (row[1] + 3), row[5])}
        </span>
        <span data-native-key={"people-org-" + (row[1] + 4)}>
          <b data-native-key={"people-org-" + (row[1] + 5)}>{ui.text("people-org-" + (row[1] + 6), row[6])}</b>
          <small data-native-key={"people-org-" + (row[1] + 7)}>{ui.text("people-org-" + (row[1] + 8), row[7])}</small>
          <span
            className={ui.className("people-org-" + (row[1] + 9), "v4att g")}
            data-native-key={"people-org-" + (row[1] + 9)}
          >
            {ui.text("people-org-" + (row[1] + 10), "Present")}
          </span>
        </span>
      </a>
    </li>
  ),
  (ui, row) => (
    <li key={row[1]} data-native-key={"people-org-" + row[1]}>
      <a
        href={"#"}
        className={ui.className("people-org-" + (row[1] + 1), "v4on")}
        data-ppp={"Anil"}
        data-native-key={"people-org-" + (row[1] + 1)}
        onClick={(event) => ui.activate("people-org-" + (row[1] + 1), event)}
      >
        <span
          className={ui.className("people-org-" + (row[1] + 2), "avt")}
          title={"Anil"}
          style={{
            background: "#C2410C",
            width: "30px",
            height: "30px",
            fontSize: "11px",
          }}
          data-native-key={"people-org-" + (row[1] + 2)}
        >
          {ui.text("people-org-" + (row[1] + 3), "A")}
        </span>
        <span data-native-key={"people-org-" + (row[1] + 4)}>
          <b data-native-key={"people-org-" + (row[1] + 5)}>{ui.text("people-org-" + (row[1] + 6), "Anil")}</b>
          <small data-native-key={"people-org-" + (row[1] + 7)}>
            {ui.text("people-org-" + (row[1] + 8), "Site Engineer")}
          </small>
          <span
            className={ui.className("people-org-" + (row[1] + 9), "v4att g")}
            data-native-key={"people-org-" + (row[1] + 9)}
          >
            {ui.text("people-org-" + (row[1] + 10), "Present")}
          </span>
        </span>
      </a>
    </li>
  ),
]
