// Row renderers for this screen. Each entry in data.json is [variant, keyBase, ...values]:
// `variant` picks the layout below, `keyBase` is the ui key of the row's first element and
// the remaining values fill the cells. Keys are kept identical to the original design.
// These are plain render functions (not components) on purpose: ui.rows() reads the rows' children.

export const renderAItem1 = [
  (ui, row) => (
    <a
      key={row[1]}
      href={"#"}
      className={ui.className("people-leave-" + row[1], "v4kp sm")}
      data-ppgo={row[2]}
      data-native-key={"people-leave-" + row[1]}
      onClick={(event) => ui.activate("people-leave-" + row[1], event)}
    >
      <small data-native-key={"people-leave-" + (row[1] + 1)}>{ui.text("people-leave-" + (row[1] + 2), row[3])}</small>
      <b
        className={ui.className("people-leave-" + (row[1] + 3), row[4])}
        data-native-key={"people-leave-" + (row[1] + 3)}
      >
        {ui.text("people-leave-" + (row[1] + 4), row[5])}
      </b>
    </a>
  ),
  (ui, row) => (
    <a
      key={row[1]}
      href={"#"}
      className={ui.className("people-leave-" + row[1], "v4kp sm")}
      data-ppgo={row[2]}
      data-native-key={"people-leave-" + row[1]}
      onClick={(event) => ui.activate("people-leave-" + row[1], event)}
    >
      <small data-native-key={"people-leave-" + (row[1] + 1)}>{ui.text("people-leave-" + (row[1] + 2), row[3])}</small>
      <b
        className={ui.className("people-leave-" + (row[1] + 3), row[4])}
        data-native-key={"people-leave-" + (row[1] + 3)}
      >
        {ui.text("people-leave-" + (row[1] + 4), row[5])}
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
      data-native-key={"people-leave-" + row[1]}
    ></rect>
  ),
  (ui, row) => <path key={row[1]} d={"M12 7v4M5 16v-3h14v3"} data-native-key={"people-leave-" + row[1]}></path>,
]

export const renderAItem3 = [
  (ui, row) => (
    <a
      key={row[1]}
      href={"#"}
      className={ui.className("people-leave-" + row[1], "v4wk")}
      data-pplv={"LV-0396"}
      data-native-key={"people-leave-" + row[1]}
      onClick={(event) => ui.activate("people-leave-" + row[1], event)}
    >
      <span
        className={ui.className("people-leave-" + (row[1] + 1), "v4wd")}
        data-native-key={"people-leave-" + (row[1] + 1)}
      >
        <b data-native-key={"people-leave-" + (row[1] + 2)}>{ui.text("people-leave-" + (row[1] + 3), "3")}</b>
        {ui.text("people-leave-" + (row[1] + 4), "Dec")}
      </span>
      <span data-native-key={"people-leave-" + (row[1] + 5)}>
        <span
          className={ui.className("people-leave-" + (row[1] + 6), "avt")}
          title={"Naveen Kumar S"}
          style={{ background: "#6B5BD6", width: "20px", height: "20px", fontSize: "8px" }}
          data-native-key={"people-leave-" + (row[1] + 6)}
        >
          {ui.text("people-leave-" + (row[1] + 7), "NK")}
        </span>
        {ui.text("people-leave-" + (row[1] + 8), " ")}
        <b data-native-key={"people-leave-" + (row[1] + 9)}>
          {ui.text("people-leave-" + (row[1] + 10), "Naveen Kumar S")}
        </b>
        {ui.text("people-leave-" + (row[1] + 11), " · Casual Leave · 2 days ")}
        <span
          className={ui.className("people-leave-" + (row[1] + 12), "ls Approved")}
          data-native-key={"people-leave-" + (row[1] + 12)}
        >
          {ui.text("people-leave-" + (row[1] + 13), "Approved")}
        </span>
      </span>
    </a>
  ),
  (ui, row) => (
    <a
      key={row[1]}
      href={"#"}
      className={ui.className("people-leave-" + row[1], "v4wk")}
      data-pplv={row[2]}
      data-native-key={"people-leave-" + row[1]}
      onClick={(event) => ui.activate("people-leave-" + row[1], event)}
    >
      <span
        className={ui.className("people-leave-" + (row[1] + 1), "v4wd")}
        data-native-key={"people-leave-" + (row[1] + 1)}
      >
        <b data-native-key={"people-leave-" + (row[1] + 2)}>{ui.text("people-leave-" + (row[1] + 3), row[3])}</b>
        {ui.text("people-leave-" + (row[1] + 4), "Dec")}
      </span>
      <span data-native-key={"people-leave-" + (row[1] + 5)}>
        <span
          className={ui.className("people-leave-" + (row[1] + 6), "avt")}
          title={row[4]}
          style={{ background: row[5], width: "20px", height: "20px", fontSize: "8px" }}
          data-native-key={"people-leave-" + (row[1] + 6)}
        >
          {ui.text("people-leave-" + (row[1] + 7), row[6])}
        </span>
        {ui.text("people-leave-" + (row[1] + 8), " ")}
        <b data-native-key={"people-leave-" + (row[1] + 9)}>{ui.text("people-leave-" + (row[1] + 10), row[7])}</b>
        {ui.text("people-leave-" + (row[1] + 11), row[8])}
        <span
          className={ui.className("people-leave-" + (row[1] + 12), row[9])}
          data-native-key={"people-leave-" + (row[1] + 12)}
        >
          {ui.text("people-leave-" + (row[1] + 13), row[10])}
        </span>
      </span>
    </a>
  ),
]

export const renderTableRow4 = [
  (ui, row) => (
    <tr
      key={row[1]}
      data-native-key={"people-leave-" + row[1]}
      onClick={(event) => ui.activate("people-leave-" + row[1], event)}
    >
      <th
        data-native-key={"people-leave-" + (row[1] + 1)}
        onClick={(event) => ui.activate("people-leave-" + (row[1] + 1), event)}
      >
        {ui.text("people-leave-" + (row[1] + 2), "Person")}
      </th>
      <th
        className={ui.className("people-leave-" + (row[1] + 3), "r")}
        data-native-key={"people-leave-" + (row[1] + 3)}
        onClick={(event) => ui.activate("people-leave-" + (row[1] + 3), event)}
      >
        {ui.text("people-leave-" + (row[1] + 4), "Casual")}
      </th>
      <th
        className={ui.className("people-leave-" + (row[1] + 5), "r")}
        data-native-key={"people-leave-" + (row[1] + 5)}
        onClick={(event) => ui.activate("people-leave-" + (row[1] + 5), event)}
      >
        {ui.text("people-leave-" + (row[1] + 6), "Sick")}
      </th>
      <th
        className={ui.className("people-leave-" + (row[1] + 7), "r")}
        data-native-key={"people-leave-" + (row[1] + 7)}
        onClick={(event) => ui.activate("people-leave-" + (row[1] + 7), event)}
      >
        {ui.text("people-leave-" + (row[1] + 8), "Earned")}
      </th>
      <th
        className={ui.className("people-leave-" + (row[1] + 9), "r")}
        data-native-key={"people-leave-" + (row[1] + 9)}
        onClick={(event) => ui.activate("people-leave-" + (row[1] + 9), event)}
      >
        {ui.text("people-leave-" + (row[1] + 10), "Work From Home")}
      </th>
      <th
        className={ui.className("people-leave-" + (row[1] + 11), "r")}
        data-native-key={"people-leave-" + (row[1] + 11)}
        onClick={(event) => ui.activate("people-leave-" + (row[1] + 11), event)}
      >
        {ui.text("people-leave-" + (row[1] + 12), "Emergency")}
      </th>
      <th
        className={ui.className("people-leave-" + (row[1] + 13), "r")}
        data-native-key={"people-leave-" + (row[1] + 13)}
        onClick={(event) => ui.activate("people-leave-" + (row[1] + 13), event)}
      >
        {ui.text("people-leave-" + (row[1] + 14), "Comp-off")}
      </th>
    </tr>
  ),
  (ui, row) =>
    ui.visible("people-leave-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("people-leave-" + row[1], "v4row")}
        data-ppp={row[2]}
        data-native-key={"people-leave-" + row[1]}
        onClick={(event) => ui.activate("people-leave-" + row[1], event)}
      >
        <td data-native-key={"people-leave-" + (row[1] + 1)}>
          <b data-native-key={"people-leave-" + (row[1] + 2)}>{ui.text("people-leave-" + (row[1] + 3), row[3])}</b>
        </td>
        <td
          className={ui.className("people-leave-" + (row[1] + 4), "r")}
          data-native-key={"people-leave-" + (row[1] + 4)}
        >
          {ui.text("people-leave-" + (row[1] + 5), row[4])}
          <small data-native-key={"people-leave-" + (row[1] + 6)}>
            {ui.text("people-leave-" + (row[1] + 7), "of 6")}
          </small>
        </td>
        <td
          className={ui.className("people-leave-" + (row[1] + 8), "r")}
          data-native-key={"people-leave-" + (row[1] + 8)}
        >
          {ui.text("people-leave-" + (row[1] + 9), row[5])}
          <small data-native-key={"people-leave-" + (row[1] + 10)}>
            {ui.text("people-leave-" + (row[1] + 11), "of 6")}
          </small>
        </td>
        <td
          className={ui.className("people-leave-" + (row[1] + 12), "r")}
          data-native-key={"people-leave-" + (row[1] + 12)}
        >
          {ui.text("people-leave-" + (row[1] + 13), row[6])}
          <small data-native-key={"people-leave-" + (row[1] + 14)}>
            {ui.text("people-leave-" + (row[1] + 15), "of 12")}
          </small>
        </td>
        <td
          className={ui.className("people-leave-" + (row[1] + 16), "r")}
          data-native-key={"people-leave-" + (row[1] + 16)}
        >
          {ui.text("people-leave-" + (row[1] + 17), "1")}
          <small data-native-key={"people-leave-" + (row[1] + 18)}>
            {ui.text("people-leave-" + (row[1] + 19), "of 1")}
          </small>
        </td>
        <td
          className={ui.className("people-leave-" + (row[1] + 20), "r")}
          data-native-key={"people-leave-" + (row[1] + 20)}
        >
          {ui.text("people-leave-" + (row[1] + 21), "0")}
          <small data-native-key={"people-leave-" + (row[1] + 22)}>
            {ui.text("people-leave-" + (row[1] + 23), "of 0")}
          </small>
        </td>
        <td
          className={ui.className("people-leave-" + (row[1] + 24), "r")}
          data-native-key={"people-leave-" + (row[1] + 24)}
        >
          {ui.text("people-leave-" + (row[1] + 25), row[7])}
          <small data-native-key={"people-leave-" + (row[1] + 26)}>
            {ui.text("people-leave-" + (row[1] + 27), row[8])}
          </small>
        </td>
      </tr>
    ),
]

export const renderRectItem5 = [
  (ui, row) => (
    <rect key={row[1]} x={row[2]} y={row[3]} width={"7"} height={"7"} data-native-key={"people-leave-" + row[1]}></rect>
  ),
]

export const renderPathItem6 = [
  (ui, row) => <path key={row[1]} d={"M3 3v18h18"} data-native-key={"people-leave-" + row[1]}></path>,
  (ui, row) => (
    <rect
      key={row[1]}
      x={row[2]}
      y={row[3]}
      width={"3"}
      height={row[4]}
      data-native-key={"people-leave-" + row[1]}
    ></rect>
  ),
]

export const renderAItem7 = [
  (ui, row) => (
    <a
      key={row[1]}
      href={"#"}
      className={ui.className("people-leave-" + row[1], "v4kp sm")}
      data-ppgo={row[2]}
      data-native-key={"people-leave-" + row[1]}
      onClick={(event) => ui.activate("people-leave-" + row[1], event)}
    >
      <small data-native-key={"people-leave-" + (row[1] + 1)}>{ui.text("people-leave-" + (row[1] + 2), row[3])}</small>
      <b
        className={ui.className("people-leave-" + (row[1] + 3), row[4])}
        data-native-key={"people-leave-" + (row[1] + 3)}
      >
        {ui.text("people-leave-" + (row[1] + 4), row[5])}
      </b>
    </a>
  ),
  (ui, row) => (
    <a
      key={row[1]}
      href={"#"}
      className={ui.className("people-leave-" + row[1], "v4kp sm")}
      data-ppgo={row[2]}
      data-native-key={"people-leave-" + row[1]}
      onClick={(event) => ui.activate("people-leave-" + row[1], event)}
    >
      <small data-native-key={"people-leave-" + (row[1] + 1)}>{ui.text("people-leave-" + (row[1] + 2), row[3])}</small>
      <b
        className={ui.className("people-leave-" + (row[1] + 3), row[4])}
        data-native-key={"people-leave-" + (row[1] + 3)}
      >
        {ui.text("people-leave-" + (row[1] + 4), row[5])}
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
      data-native-key={"people-leave-" + row[1]}
    ></rect>
  ),
  (ui, row) => <path key={row[1]} d={"M12 7v4M5 16v-3h14v3"} data-native-key={"people-leave-" + row[1]}></path>,
]

export const renderAItem9 = [
  (ui, row) => (
    <a
      key={row[1]}
      href={"#"}
      className={ui.className("people-leave-" + row[1], "v4wk")}
      data-pplv={"LV-0396"}
      data-native-key={"people-leave-" + row[1]}
      onClick={(event) => ui.activate("people-leave-" + row[1], event)}
    >
      <span
        className={ui.className("people-leave-" + (row[1] + 1), "v4wd")}
        data-native-key={"people-leave-" + (row[1] + 1)}
      >
        <b data-native-key={"people-leave-" + (row[1] + 2)}>{ui.text("people-leave-" + (row[1] + 3), "3")}</b>
        {ui.text("people-leave-" + (row[1] + 4), "Dec")}
      </span>
      <span data-native-key={"people-leave-" + (row[1] + 5)}>
        <span
          className={ui.className("people-leave-" + (row[1] + 6), "avt")}
          title={"Naveen Kumar S"}
          style={{ background: "#6B5BD6", width: "20px", height: "20px", fontSize: "8px" }}
          data-native-key={"people-leave-" + (row[1] + 6)}
        >
          {ui.text("people-leave-" + (row[1] + 7), "NK")}
        </span>
        {ui.text("people-leave-" + (row[1] + 8), " ")}
        <b data-native-key={"people-leave-" + (row[1] + 9)}>
          {ui.text("people-leave-" + (row[1] + 10), "Naveen Kumar S")}
        </b>
        {ui.text("people-leave-" + (row[1] + 11), " · Casual Leave · 2 days ")}
        <span
          className={ui.className("people-leave-" + (row[1] + 12), "ls Approved")}
          data-native-key={"people-leave-" + (row[1] + 12)}
        >
          {ui.text("people-leave-" + (row[1] + 13), "Approved")}
        </span>
      </span>
    </a>
  ),
  (ui, row) => (
    <a
      key={row[1]}
      href={"#"}
      className={ui.className("people-leave-" + row[1], "v4wk")}
      data-pplv={row[2]}
      data-native-key={"people-leave-" + row[1]}
      onClick={(event) => ui.activate("people-leave-" + row[1], event)}
    >
      <span
        className={ui.className("people-leave-" + (row[1] + 1), "v4wd")}
        data-native-key={"people-leave-" + (row[1] + 1)}
      >
        <b data-native-key={"people-leave-" + (row[1] + 2)}>{ui.text("people-leave-" + (row[1] + 3), row[3])}</b>
        {ui.text("people-leave-" + (row[1] + 4), "Dec")}
      </span>
      <span data-native-key={"people-leave-" + (row[1] + 5)}>
        <span
          className={ui.className("people-leave-" + (row[1] + 6), "avt")}
          title={row[4]}
          style={{ background: row[5], width: "20px", height: "20px", fontSize: "8px" }}
          data-native-key={"people-leave-" + (row[1] + 6)}
        >
          {ui.text("people-leave-" + (row[1] + 7), row[6])}
        </span>
        {ui.text("people-leave-" + (row[1] + 8), " ")}
        <b data-native-key={"people-leave-" + (row[1] + 9)}>{ui.text("people-leave-" + (row[1] + 10), row[7])}</b>
        {ui.text("people-leave-" + (row[1] + 11), row[8])}
        <span
          className={ui.className("people-leave-" + (row[1] + 12), row[9])}
          data-native-key={"people-leave-" + (row[1] + 12)}
        >
          {ui.text("people-leave-" + (row[1] + 13), row[10])}
        </span>
      </span>
    </a>
  ),
]

export const renderTableRow10 = [
  (ui, row) => (
    <tr
      key={row[1]}
      data-native-key={"people-leave-" + row[1]}
      onClick={(event) => ui.activate("people-leave-" + row[1], event)}
    >
      <th
        data-native-key={"people-leave-" + (row[1] + 1)}
        onClick={(event) => ui.activate("people-leave-" + (row[1] + 1), event)}
      >
        {ui.text("people-leave-" + (row[1] + 2), "Person")}
      </th>
      <th
        className={ui.className("people-leave-" + (row[1] + 3), "r")}
        data-native-key={"people-leave-" + (row[1] + 3)}
        onClick={(event) => ui.activate("people-leave-" + (row[1] + 3), event)}
      >
        {ui.text("people-leave-" + (row[1] + 4), "Casual")}
      </th>
      <th
        className={ui.className("people-leave-" + (row[1] + 5), "r")}
        data-native-key={"people-leave-" + (row[1] + 5)}
        onClick={(event) => ui.activate("people-leave-" + (row[1] + 5), event)}
      >
        {ui.text("people-leave-" + (row[1] + 6), "Sick")}
      </th>
      <th
        className={ui.className("people-leave-" + (row[1] + 7), "r")}
        data-native-key={"people-leave-" + (row[1] + 7)}
        onClick={(event) => ui.activate("people-leave-" + (row[1] + 7), event)}
      >
        {ui.text("people-leave-" + (row[1] + 8), "Earned")}
      </th>
      <th
        className={ui.className("people-leave-" + (row[1] + 9), "r")}
        data-native-key={"people-leave-" + (row[1] + 9)}
        onClick={(event) => ui.activate("people-leave-" + (row[1] + 9), event)}
      >
        {ui.text("people-leave-" + (row[1] + 10), "Work From Home")}
      </th>
      <th
        className={ui.className("people-leave-" + (row[1] + 11), "r")}
        data-native-key={"people-leave-" + (row[1] + 11)}
        onClick={(event) => ui.activate("people-leave-" + (row[1] + 11), event)}
      >
        {ui.text("people-leave-" + (row[1] + 12), "Emergency")}
      </th>
      <th
        className={ui.className("people-leave-" + (row[1] + 13), "r")}
        data-native-key={"people-leave-" + (row[1] + 13)}
        onClick={(event) => ui.activate("people-leave-" + (row[1] + 13), event)}
      >
        {ui.text("people-leave-" + (row[1] + 14), "Comp-off")}
      </th>
    </tr>
  ),
  (ui, row) =>
    ui.visible("people-leave-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("people-leave-" + row[1], "v4row")}
        data-ppp={row[2]}
        data-native-key={"people-leave-" + row[1]}
        onClick={(event) => ui.activate("people-leave-" + row[1], event)}
      >
        <td data-native-key={"people-leave-" + (row[1] + 1)}>
          <b data-native-key={"people-leave-" + (row[1] + 2)}>{ui.text("people-leave-" + (row[1] + 3), row[3])}</b>
        </td>
        <td
          className={ui.className("people-leave-" + (row[1] + 4), "r")}
          data-native-key={"people-leave-" + (row[1] + 4)}
        >
          {ui.text("people-leave-" + (row[1] + 5), row[4])}
          <small data-native-key={"people-leave-" + (row[1] + 6)}>
            {ui.text("people-leave-" + (row[1] + 7), "of 6")}
          </small>
        </td>
        <td
          className={ui.className("people-leave-" + (row[1] + 8), "r")}
          data-native-key={"people-leave-" + (row[1] + 8)}
        >
          {ui.text("people-leave-" + (row[1] + 9), row[5])}
          <small data-native-key={"people-leave-" + (row[1] + 10)}>
            {ui.text("people-leave-" + (row[1] + 11), "of 6")}
          </small>
        </td>
        <td
          className={ui.className("people-leave-" + (row[1] + 12), "r")}
          data-native-key={"people-leave-" + (row[1] + 12)}
        >
          {ui.text("people-leave-" + (row[1] + 13), row[6])}
          <small data-native-key={"people-leave-" + (row[1] + 14)}>
            {ui.text("people-leave-" + (row[1] + 15), "of 12")}
          </small>
        </td>
        <td
          className={ui.className("people-leave-" + (row[1] + 16), "r")}
          data-native-key={"people-leave-" + (row[1] + 16)}
        >
          {ui.text("people-leave-" + (row[1] + 17), "1")}
          <small data-native-key={"people-leave-" + (row[1] + 18)}>
            {ui.text("people-leave-" + (row[1] + 19), "of 1")}
          </small>
        </td>
        <td
          className={ui.className("people-leave-" + (row[1] + 20), "r")}
          data-native-key={"people-leave-" + (row[1] + 20)}
        >
          {ui.text("people-leave-" + (row[1] + 21), "0")}
          <small data-native-key={"people-leave-" + (row[1] + 22)}>
            {ui.text("people-leave-" + (row[1] + 23), "of 0")}
          </small>
        </td>
        <td
          className={ui.className("people-leave-" + (row[1] + 24), "r")}
          data-native-key={"people-leave-" + (row[1] + 24)}
        >
          {ui.text("people-leave-" + (row[1] + 25), row[7])}
          <small data-native-key={"people-leave-" + (row[1] + 26)}>
            {ui.text("people-leave-" + (row[1] + 27), row[8])}
          </small>
        </td>
      </tr>
    ),
]
