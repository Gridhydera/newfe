// Row renderers for this screen. Each entry in data.json is [variant, keyBase, ...values]:
// `variant` picks the layout below, `keyBase` is the ui key of the row's first element and
// the remaining values fill the cells. Keys are kept identical to the original design.
// These are plain render functions (not components) on purpose: ui.rows() reads the rows' children.

export const renderRectItem1 = [
  (ui, row) => (
    <rect key={row[1]} x={row[2]} y={row[3]} width={"7"} height={"7"} data-native-key={"items-" + row[1]}></rect>
  ),
]

export const renderPathItem2 = [
  (ui, row) => <path key={row[1]} d={"M3 3v18h18"} data-native-key={"items-" + row[1]}></path>,
  (ui, row) => (
    <rect key={row[1]} x={row[2]} y={row[3]} width={"3"} height={row[4]} data-native-key={"items-" + row[1]}></rect>
  ),
]

export const renderSpanItem3 = [
  (ui, row) => (
    <span
      key={row[1]}
      className={ui.className("items-" + row[1], row[2])}
      role={"button"}
      tabIndex={"0"}
      data-native-key={"items-" + row[1]}
      onClick={(event) => ui.activate("items-" + row[1], event)}
    >
      {ui.text("items-" + (row[1] + 1), row[3])}
      <span
        className={ui.className("items-" + (row[1] + 2), "cnt")}
        style={{ background: "var(--soft)", color: "var(--muted)" }}
        data-native-key={"items-" + (row[1] + 2)}
      >
        {ui.text("items-" + (row[1] + 3), row[4])}
      </span>
    </span>
  ),
  (ui, row) => (
    <span key={row[1]} className={ui.className("items-" + row[1], "mk")} data-native-key={"items-" + row[1]}>
      {ui.text("items-" + (row[1] + 1), "2")}
    </span>
  ),
]

export const renderOption4 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"items-" + row[1]}>
      {ui.text("items-" + (row[1] + 1), row[2])}
    </option>
  ),
  (ui, row) => (
    <option key={row[1]} data-native-key={"items-" + row[1]}>
      {ui.text("items-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderOption5 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"items-" + row[1]}>
      {ui.text("items-" + (row[1] + 1), "All sub-categories")}
    </option>
  ),
  (ui, row) => (
    <option key={row[1]} data-native-key={"items-" + row[1]}>
      {ui.text("items-" + (row[1] + 1), "Cylinders & LPG › LPG cylinders (filled & empty, 2–47.5 kg, 425 kg) (19)")}
    </option>
  ),
  (ui, row) => (
    <option key={row[1]} data-native-key={"items-" + row[1]}>
      {ui.text("items-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderButtonItem6 = [
  (ui, row) => (
    <button
      key={row[1]}
      className={ui.className("items-" + row[1], row[2])}
      type={"button"}
      data-native-key={"items-" + row[1]}
      onClick={(event) => ui.activate("items-" + row[1], event)}
    >
      <svg
        width={"16"}
        height={"16"}
        viewBox={"0 0 24 24"}
        fill={"none"}
        stroke={"currentColor"}
        strokeWidth={"1.8"}
        strokeLinecap={"round"}
        strokeLinejoin={"round"}
        data-native-key={"items-" + (row[1] + 1)}
      >
        <path d={row[3]} data-native-key={"items-" + (row[1] + 2)}></path>
      </svg>
      {ui.text("items-" + (row[1] + 3), row[4])}
    </button>
  ),
  (ui, row) => (
    <span key={row[1]} className={ui.className("items-" + row[1], "v7addw")} data-native-key={"items-" + row[1]}>
      <button
        className={ui.className("items-" + (row[1] + 1), "btn v4menu-b")}
        type={"button"}
        role={"button"}
        tabIndex={"0"}
        aria-haspopup={"menu"}
        title={"Add a category, sub-category or item"}
        data-native-key={"items-" + (row[1] + 1)}
        onClick={(event) => ui.activate("items-" + (row[1] + 1), event)}
      >
        {ui.text("items-" + (row[1] + 2), "+ Category / sub-category")}
      </button>
    </span>
  ),
]

export const renderHeaderCell7 = [
  (ui, row) => (
    <th
      key={row[1]}
      className={ui.className("items-" + row[1], row[2])}
      tabIndex={"0"}
      title={row[3]}
      aria-sort={"none"}
      data-native-key={"items-" + row[1]}
      onClick={(event) => ui.activate("items-" + row[1], event)}
    >
      {ui.text("items-" + (row[1] + 1), row[4])}
    </th>
  ),
  (ui, row) => (
    <th
      key={row[1]}
      data-native-key={"items-" + row[1]}
      onClick={(event) => ui.activate("items-" + row[1], event)}
    ></th>
  ),
]

export const renderTableRow8 = [
  (ui, row) =>
    ui.visible("items-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("items-" + row[1], row[2])}
        data-native-key={"items-" + row[1]}
        onClick={(event) => ui.activate("items-" + row[1], event)}
      >
        <td colSpan={"9"} data-native-key={"items-" + (row[1] + 1)}>
          <b data-native-key={"items-" + (row[1] + 2)}>{ui.text("items-" + (row[1] + 3), row[3])}</b>
          {ui.text("items-" + (row[1] + 4), row[4])}
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("items-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("items-" + row[1], row[2])}
        data-native-key={"items-" + row[1]}
        onClick={(event) => ui.activate("items-" + row[1], event)}
      >
        <td
          colSpan={"9"}
          style={{
            paddingLeft: "28px",
            fontSize: "11px",
            background: "var(--row-sub)",
            color: "var(--primary)",
          }}
          data-native-key={"items-" + (row[1] + 1)}
        >
          {ui.text("items-" + (row[1] + 2), row[3])}
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("items-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("items-" + row[1], "")}
        data-native-key={"items-" + row[1]}
        onClick={(event) => ui.activate("items-" + row[1], event)}
      >
        <td data-native-key={"items-" + (row[1] + 1)}>
          <span className={ui.className("items-" + (row[1] + 2), "co")} data-native-key={"items-" + (row[1] + 2)}>
            {ui.text("items-" + (row[1] + 3), row[2])}
          </span>
          <span className={ui.className("items-" + (row[1] + 4), "sub mono")} data-native-key={"items-" + (row[1] + 4)}>
            {ui.text("items-" + (row[1] + 5), row[3])}
          </span>
        </td>
        <td data-native-key={"items-" + (row[1] + 6)}>
          {ui.text("items-" + (row[1] + 7), "Cylinders & LPG")}
          <span className={ui.className("items-" + (row[1] + 8), "sub")} data-native-key={"items-" + (row[1] + 8)}>
            {ui.text("items-" + (row[1] + 9), "LPG cylinders (filled & empty, 2–47.5 kg, 425 kg)")}
          </span>
        </td>
        <td className={ui.className("items-" + (row[1] + 10), "mono")} data-native-key={"items-" + (row[1] + 10)}>
          {ui.text("items-" + (row[1] + 11), "No.")}
        </td>
        <td className={ui.className("items-" + (row[1] + 12), "r mono")} data-native-key={"items-" + (row[1] + 12)}>
          {ui.text("items-" + (row[1] + 13), row[4])}
        </td>
        <td className={ui.className("items-" + (row[1] + 14), "r mono")} data-native-key={"items-" + (row[1] + 14)}>
          {ui.text("items-" + (row[1] + 15), row[5])}
        </td>
        <td className={ui.className("items-" + (row[1] + 16), "r")} data-native-key={"items-" + (row[1] + 16)}>
          <span className={ui.className("items-" + (row[1] + 17), "muted")} data-native-key={"items-" + (row[1] + 17)}>
            {ui.text("items-" + (row[1] + 18), "—")}
          </span>
        </td>
        <td className={ui.className("items-" + (row[1] + 19), "r mono")} data-native-key={"items-" + (row[1] + 19)}>
          <span className={ui.className("items-" + (row[1] + 20), "muted")} data-native-key={"items-" + (row[1] + 20)}>
            {ui.text("items-" + (row[1] + 21), "—")}
          </span>
        </td>
        <td data-native-key={"items-" + (row[1] + 22)}>
          <span
            className={ui.className("items-" + (row[1] + 23), "pill active")}
            data-native-key={"items-" + (row[1] + 23)}
          >
            {ui.text("items-" + (row[1] + 24), "Active")}
          </span>
        </td>
        <td style={{ position: "relative" }} data-native-key={"items-" + (row[1] + 25)}>
          <span
            className={ui.className("items-" + (row[1] + 26), "ico v4menu-b")}
            role={"button"}
            tabIndex={"0"}
            aria-haspopup={"menu"}
            title={"More actions"}
            data-native-key={"items-" + (row[1] + 26)}
            onClick={(event) => ui.activate("items-" + (row[1] + 26), event)}
          >
            <svg
              width={"16"}
              height={"16"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key={"items-" + (row[1] + 27)}
            >
              <circle
                cx={"5"}
                cy={"12"}
                r={"1.6"}
                fill={"currentColor"}
                data-native-key={"items-" + (row[1] + 28)}
              ></circle>
              <circle
                cx={"12"}
                cy={"12"}
                r={"1.6"}
                fill={"currentColor"}
                data-native-key={"items-" + (row[1] + 29)}
              ></circle>
              <circle
                cx={"19"}
                cy={"12"}
                r={"1.6"}
                fill={"currentColor"}
                data-native-key={"items-" + (row[1] + 30)}
              ></circle>
            </svg>
          </span>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("items-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("items-" + row[1], row[2])}
        data-native-key={"items-" + row[1]}
        onClick={(event) => ui.activate("items-" + row[1], event)}
      >
        <td
          colSpan={"9"}
          style={{
            paddingLeft: "28px",
            fontSize: "11px",
            background: "var(--row-sub)",
            color: "var(--primary)",
          }}
          data-native-key={"items-" + (row[1] + 1)}
        >
          {ui.text("items-" + (row[1] + 2), row[3])}
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("items-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("items-" + row[1], row[2])}
        data-native-key={"items-" + row[1]}
        onClick={(event) => ui.activate("items-" + row[1], event)}
      >
        <td data-native-key={"items-" + (row[1] + 1)}>
          <span className={ui.className("items-" + (row[1] + 2), "co")} data-native-key={"items-" + (row[1] + 2)}>
            {ui.text("items-" + (row[1] + 3), row[3])}
          </span>
          <span className={ui.className("items-" + (row[1] + 4), "sub mono")} data-native-key={"items-" + (row[1] + 4)}>
            {ui.text("items-" + (row[1] + 5), row[4])}
          </span>
        </td>
        <td data-native-key={"items-" + (row[1] + 6)}>
          {ui.text("items-" + (row[1] + 7), row[5])}
          <span className={ui.className("items-" + (row[1] + 8), "sub")} data-native-key={"items-" + (row[1] + 8)}>
            {ui.text("items-" + (row[1] + 9), row[6])}
          </span>
        </td>
        <td className={ui.className("items-" + (row[1] + 10), "mono")} data-native-key={"items-" + (row[1] + 10)}>
          {ui.text("items-" + (row[1] + 11), row[7])}
        </td>
        <td className={ui.className("items-" + (row[1] + 12), "r mono")} data-native-key={"items-" + (row[1] + 12)}>
          {ui.text("items-" + (row[1] + 13), row[8])}
        </td>
        <td className={ui.className("items-" + (row[1] + 14), "r mono")} data-native-key={"items-" + (row[1] + 14)}>
          {ui.text("items-" + (row[1] + 15), row[9])}
        </td>
        <td className={ui.className("items-" + (row[1] + 16), "r")} data-native-key={"items-" + (row[1] + 16)}>
          <span className={ui.className("items-" + (row[1] + 17), "muted")} data-native-key={"items-" + (row[1] + 17)}>
            {ui.text("items-" + (row[1] + 18), "—")}
          </span>
        </td>
        <td className={ui.className("items-" + (row[1] + 19), "r mono")} data-native-key={"items-" + (row[1] + 19)}>
          <span className={ui.className("items-" + (row[1] + 20), "muted")} data-native-key={"items-" + (row[1] + 20)}>
            {ui.text("items-" + (row[1] + 21), "—")}
          </span>
        </td>
        <td data-native-key={"items-" + (row[1] + 22)}>
          <span
            className={ui.className("items-" + (row[1] + 23), "pill active")}
            data-native-key={"items-" + (row[1] + 23)}
          >
            {ui.text("items-" + (row[1] + 24), "Active")}
          </span>
        </td>
        <td style={{ position: "relative" }} data-native-key={"items-" + (row[1] + 25)}>
          <span
            className={ui.className("items-" + (row[1] + 26), "ico v4menu-b")}
            role={"button"}
            tabIndex={"0"}
            aria-haspopup={"menu"}
            title={"More actions"}
            data-native-key={"items-" + (row[1] + 26)}
            onClick={(event) => ui.activate("items-" + (row[1] + 26), event)}
          >
            <svg
              width={"16"}
              height={"16"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key={"items-" + (row[1] + 27)}
            >
              <circle
                cx={"5"}
                cy={"12"}
                r={"1.6"}
                fill={"currentColor"}
                data-native-key={"items-" + (row[1] + 28)}
              ></circle>
              <circle
                cx={"12"}
                cy={"12"}
                r={"1.6"}
                fill={"currentColor"}
                data-native-key={"items-" + (row[1] + 29)}
              ></circle>
              <circle
                cx={"19"}
                cy={"12"}
                r={"1.6"}
                fill={"currentColor"}
                data-native-key={"items-" + (row[1] + 30)}
              ></circle>
            </svg>
          </span>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("items-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("items-" + row[1], row[2])}
        data-native-key={"items-" + row[1]}
        onClick={(event) => ui.activate("items-" + row[1], event)}
      >
        <td data-native-key={"items-" + (row[1] + 1)}>
          <span className={ui.className("items-" + (row[1] + 2), "co")} data-native-key={"items-" + (row[1] + 2)}>
            {ui.text("items-" + (row[1] + 3), row[3])}
          </span>
          <span className={ui.className("items-" + (row[1] + 4), "sub mono")} data-native-key={"items-" + (row[1] + 4)}>
            {ui.text("items-" + (row[1] + 5), row[4])}
          </span>
        </td>
        <td data-native-key={"items-" + (row[1] + 6)}>
          {ui.text("items-" + (row[1] + 7), row[5])}
          <span className={ui.className("items-" + (row[1] + 8), "sub")} data-native-key={"items-" + (row[1] + 8)}>
            {ui.text("items-" + (row[1] + 9), row[6])}
          </span>
        </td>
        <td className={ui.className("items-" + (row[1] + 10), "mono")} data-native-key={"items-" + (row[1] + 10)}>
          {ui.text("items-" + (row[1] + 11), "No.")}
        </td>
        <td className={ui.className("items-" + (row[1] + 12), "r mono")} data-native-key={"items-" + (row[1] + 12)}>
          {ui.text("items-" + (row[1] + 13), row[7])}
        </td>
        <td className={ui.className("items-" + (row[1] + 14), "r mono")} data-native-key={"items-" + (row[1] + 14)}>
          {ui.text("items-" + (row[1] + 15), row[8])}
        </td>
        <td className={ui.className("items-" + (row[1] + 16), "r")} data-native-key={"items-" + (row[1] + 16)}>
          <span className={ui.className("items-" + (row[1] + 17), "muted")} data-native-key={"items-" + (row[1] + 17)}>
            {ui.text("items-" + (row[1] + 18), "—")}
          </span>
        </td>
        <td className={ui.className("items-" + (row[1] + 19), "r mono")} data-native-key={"items-" + (row[1] + 19)}>
          <span className={ui.className("items-" + (row[1] + 20), "muted")} data-native-key={"items-" + (row[1] + 20)}>
            {ui.text("items-" + (row[1] + 21), "—")}
          </span>
        </td>
        <td data-native-key={"items-" + (row[1] + 22)}>
          <span
            className={ui.className("items-" + (row[1] + 23), "pill active")}
            data-native-key={"items-" + (row[1] + 23)}
          >
            {ui.text("items-" + (row[1] + 24), "Active")}
          </span>
        </td>
        <td style={{ position: "relative" }} data-native-key={"items-" + (row[1] + 25)}>
          <span
            className={ui.className("items-" + (row[1] + 26), "ico v4menu-b")}
            role={"button"}
            tabIndex={"0"}
            aria-haspopup={"menu"}
            title={"More actions"}
            data-native-key={"items-" + (row[1] + 26)}
            onClick={(event) => ui.activate("items-" + (row[1] + 26), event)}
          >
            <svg
              width={"16"}
              height={"16"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key={"items-" + (row[1] + 27)}
            >
              <circle
                cx={"5"}
                cy={"12"}
                r={"1.6"}
                fill={"currentColor"}
                data-native-key={"items-" + (row[1] + 28)}
              ></circle>
              <circle
                cx={"12"}
                cy={"12"}
                r={"1.6"}
                fill={"currentColor"}
                data-native-key={"items-" + (row[1] + 29)}
              ></circle>
              <circle
                cx={"19"}
                cy={"12"}
                r={"1.6"}
                fill={"currentColor"}
                data-native-key={"items-" + (row[1] + 30)}
              ></circle>
            </svg>
          </span>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("items-" + row[1]) && (
      <tr
        key={row[1]}
        data-v7tid={"Item:IT-0928"}
        className={ui.className("items-" + row[1], "v4gone v7pgh")}
        data-native-key={"items-" + row[1]}
        onClick={(event) => ui.activate("items-" + row[1], event)}
      >
        <td data-native-key={"items-" + (row[1] + 1)}>
          <span className={ui.className("items-" + (row[1] + 2), "co")} data-native-key={"items-" + (row[1] + 2)}>
            {ui.text("items-" + (row[1] + 3), "Gas hose 8 mm, 1 m (old SKU)")}
          </span>
          <span className={ui.className("items-" + (row[1] + 4), "sub mono")} data-native-key={"items-" + (row[1] + 4)}>
            {ui.text("items-" + (row[1] + 5), "HOSE-8-OLD · HSN 40091100")}
          </span>
        </td>
        <td data-native-key={"items-" + (row[1] + 6)}>
          {ui.text("items-" + (row[1] + 7), "Cylinders & LPG")}
          <span className={ui.className("items-" + (row[1] + 8), "sub")} data-native-key={"items-" + (row[1] + 8)}>
            {ui.text("items-" + (row[1] + 9), "Hoses, adaptors & pipes")}
          </span>
        </td>
        <td className={ui.className("items-" + (row[1] + 10), "mono")} data-native-key={"items-" + (row[1] + 10)}>
          {ui.text("items-" + (row[1] + 11), "No.")}
        </td>
        <td className={ui.className("items-" + (row[1] + 12), "r mono")} data-native-key={"items-" + (row[1] + 12)}>
          {ui.text("items-" + (row[1] + 13), "₹210.00")}
        </td>
        <td className={ui.className("items-" + (row[1] + 14), "r mono")} data-native-key={"items-" + (row[1] + 14)}>
          {ui.text("items-" + (row[1] + 15), "₹260.00")}
        </td>
        <td className={ui.className("items-" + (row[1] + 16), "r")} data-native-key={"items-" + (row[1] + 16)}>
          <span className={ui.className("items-" + (row[1] + 17), "muted")} data-native-key={"items-" + (row[1] + 17)}>
            {ui.text("items-" + (row[1] + 18), "—")}
          </span>
        </td>
        <td className={ui.className("items-" + (row[1] + 19), "r mono")} data-native-key={"items-" + (row[1] + 19)}>
          <span className={ui.className("items-" + (row[1] + 20), "muted")} data-native-key={"items-" + (row[1] + 20)}>
            {ui.text("items-" + (row[1] + 21), "—")}
          </span>
        </td>
        <td data-native-key={"items-" + (row[1] + 22)}>
          <span
            className={ui.className("items-" + (row[1] + 23), "pill active")}
            data-native-key={"items-" + (row[1] + 23)}
          >
            {ui.text("items-" + (row[1] + 24), "Active")}
          </span>
        </td>
        <td style={{ position: "relative" }} data-native-key={"items-" + (row[1] + 25)}>
          <span
            className={ui.className("items-" + (row[1] + 26), "ico v4menu-b")}
            role={"button"}
            tabIndex={"0"}
            aria-haspopup={"menu"}
            title={"More actions"}
            data-native-key={"items-" + (row[1] + 26)}
            onClick={(event) => ui.activate("items-" + (row[1] + 26), event)}
          >
            <svg
              width={"14"}
              height={"14"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              data-native-key={"items-" + (row[1] + 27)}
            >
              <circle
                cx={"5"}
                cy={"12"}
                r={"1.6"}
                fill={"currentColor"}
                data-native-key={"items-" + (row[1] + 28)}
              ></circle>
              <circle
                cx={"12"}
                cy={"12"}
                r={"1.6"}
                fill={"currentColor"}
                data-native-key={"items-" + (row[1] + 29)}
              ></circle>
              <circle
                cx={"19"}
                cy={"12"}
                r={"1.6"}
                fill={"currentColor"}
                data-native-key={"items-" + (row[1] + 30)}
              ></circle>
            </svg>
          </span>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("items-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("items-" + row[1], "v7pgh")}
        data-native-key={"items-" + row[1]}
        onClick={(event) => ui.activate("items-" + row[1], event)}
      >
        <td data-native-key={"items-" + (row[1] + 1)}>
          <span className={ui.className("items-" + (row[1] + 2), "co")} data-native-key={"items-" + (row[1] + 2)}>
            {ui.text("items-" + (row[1] + 3), row[2])}
          </span>
          <span className={ui.className("items-" + (row[1] + 4), "sub mono")} data-native-key={"items-" + (row[1] + 4)}>
            {ui.text("items-" + (row[1] + 5), row[3])}
          </span>
        </td>
        <td data-native-key={"items-" + (row[1] + 6)}>
          {ui.text("items-" + (row[1] + 7), row[4])}
          <span className={ui.className("items-" + (row[1] + 8), "sub")} data-native-key={"items-" + (row[1] + 8)}>
            {ui.text("items-" + (row[1] + 9), row[5])}
          </span>
        </td>
        <td className={ui.className("items-" + (row[1] + 10), "mono")} data-native-key={"items-" + (row[1] + 10)}>
          {ui.text("items-" + (row[1] + 11), "No.")}
        </td>
        <td className={ui.className("items-" + (row[1] + 12), "r mono")} data-native-key={"items-" + (row[1] + 12)}>
          {ui.text("items-" + (row[1] + 13), row[6])}
        </td>
        <td className={ui.className("items-" + (row[1] + 14), "r mono")} data-native-key={"items-" + (row[1] + 14)}>
          {ui.text("items-" + (row[1] + 15), row[7])}
        </td>
        <td className={ui.className("items-" + (row[1] + 16), "r")} data-native-key={"items-" + (row[1] + 16)}>
          <span className={ui.className("items-" + (row[1] + 17), "muted")} data-native-key={"items-" + (row[1] + 17)}>
            {ui.text("items-" + (row[1] + 18), "—")}
          </span>
        </td>
        <td className={ui.className("items-" + (row[1] + 19), "r mono")} data-native-key={"items-" + (row[1] + 19)}>
          <span className={ui.className("items-" + (row[1] + 20), "muted")} data-native-key={"items-" + (row[1] + 20)}>
            {ui.text("items-" + (row[1] + 21), "—")}
          </span>
        </td>
        <td data-native-key={"items-" + (row[1] + 22)}>
          <span
            className={ui.className("items-" + (row[1] + 23), "pill active")}
            data-native-key={"items-" + (row[1] + 23)}
          >
            {ui.text("items-" + (row[1] + 24), "Active")}
          </span>
        </td>
        <td style={{ position: "relative" }} data-native-key={"items-" + (row[1] + 25)}>
          <span
            className={ui.className("items-" + (row[1] + 26), "ico v4menu-b")}
            role={"button"}
            tabIndex={"0"}
            aria-haspopup={"menu"}
            title={"More actions"}
            data-native-key={"items-" + (row[1] + 26)}
            onClick={(event) => ui.activate("items-" + (row[1] + 26), event)}
          >
            <svg
              width={"16"}
              height={"16"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key={"items-" + (row[1] + 27)}
            >
              <circle
                cx={"5"}
                cy={"12"}
                r={"1.6"}
                fill={"currentColor"}
                data-native-key={"items-" + (row[1] + 28)}
              ></circle>
              <circle
                cx={"12"}
                cy={"12"}
                r={"1.6"}
                fill={"currentColor"}
                data-native-key={"items-" + (row[1] + 29)}
              ></circle>
              <circle
                cx={"19"}
                cy={"12"}
                r={"1.6"}
                fill={"currentColor"}
                data-native-key={"items-" + (row[1] + 30)}
              ></circle>
            </svg>
          </span>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("items-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("items-" + row[1], "v7pgh")}
        data-native-key={"items-" + row[1]}
        onClick={(event) => ui.activate("items-" + row[1], event)}
      >
        <td data-native-key={"items-" + (row[1] + 1)}>
          <span className={ui.className("items-" + (row[1] + 2), "co")} data-native-key={"items-" + (row[1] + 2)}>
            {ui.text("items-" + (row[1] + 3), row[2])}
          </span>
          <span className={ui.className("items-" + (row[1] + 4), "sub mono")} data-native-key={"items-" + (row[1] + 4)}>
            {ui.text("items-" + (row[1] + 5), row[3])}
          </span>
        </td>
        <td data-native-key={"items-" + (row[1] + 6)}>
          {ui.text("items-" + (row[1] + 7), row[4])}
          <span className={ui.className("items-" + (row[1] + 8), "sub")} data-native-key={"items-" + (row[1] + 8)}>
            {ui.text("items-" + (row[1] + 9), row[5])}
          </span>
        </td>
        <td className={ui.className("items-" + (row[1] + 10), "mono")} data-native-key={"items-" + (row[1] + 10)}>
          {ui.text("items-" + (row[1] + 11), row[6])}
        </td>
        <td className={ui.className("items-" + (row[1] + 12), "r mono")} data-native-key={"items-" + (row[1] + 12)}>
          {ui.text("items-" + (row[1] + 13), row[7])}
        </td>
        <td className={ui.className("items-" + (row[1] + 14), "r mono")} data-native-key={"items-" + (row[1] + 14)}>
          {ui.text("items-" + (row[1] + 15), row[8])}
        </td>
        <td className={ui.className("items-" + (row[1] + 16), "r")} data-native-key={"items-" + (row[1] + 16)}>
          <span className={ui.className("items-" + (row[1] + 17), "muted")} data-native-key={"items-" + (row[1] + 17)}>
            {ui.text("items-" + (row[1] + 18), "—")}
          </span>
        </td>
        <td className={ui.className("items-" + (row[1] + 19), "r mono")} data-native-key={"items-" + (row[1] + 19)}>
          <span className={ui.className("items-" + (row[1] + 20), "muted")} data-native-key={"items-" + (row[1] + 20)}>
            {ui.text("items-" + (row[1] + 21), "—")}
          </span>
        </td>
        <td data-native-key={"items-" + (row[1] + 22)}>
          <span
            className={ui.className("items-" + (row[1] + 23), "pill active")}
            data-native-key={"items-" + (row[1] + 23)}
          >
            {ui.text("items-" + (row[1] + 24), "Active")}
          </span>
        </td>
        <td style={{ position: "relative" }} data-native-key={"items-" + (row[1] + 25)}>
          <span
            className={ui.className("items-" + (row[1] + 26), "ico v4menu-b")}
            role={"button"}
            tabIndex={"0"}
            aria-haspopup={"menu"}
            title={"More actions"}
            data-native-key={"items-" + (row[1] + 26)}
            onClick={(event) => ui.activate("items-" + (row[1] + 26), event)}
          >
            <svg
              width={"16"}
              height={"16"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key={"items-" + (row[1] + 27)}
            >
              <circle
                cx={"5"}
                cy={"12"}
                r={"1.6"}
                fill={"currentColor"}
                data-native-key={"items-" + (row[1] + 28)}
              ></circle>
              <circle
                cx={"12"}
                cy={"12"}
                r={"1.6"}
                fill={"currentColor"}
                data-native-key={"items-" + (row[1] + 29)}
              ></circle>
              <circle
                cx={"19"}
                cy={"12"}
                r={"1.6"}
                fill={"currentColor"}
                data-native-key={"items-" + (row[1] + 30)}
              ></circle>
            </svg>
          </span>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("items-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("items-" + row[1], "grouphead v7pgh")}
        data-native-key={"items-" + row[1]}
        onClick={(event) => ui.activate("items-" + row[1], event)}
      >
        <td colSpan={"9"} data-native-key={"items-" + (row[1] + 1)}>
          <b data-native-key={"items-" + (row[1] + 2)}>{ui.text("items-" + (row[1] + 3), row[2])}</b>
          {ui.text("items-" + (row[1] + 4), row[3])}
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("items-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("items-" + row[1], "v7pgh")}
        data-native-key={"items-" + row[1]}
        onClick={(event) => ui.activate("items-" + row[1], event)}
      >
        <td data-native-key={"items-" + (row[1] + 1)}>
          <span className={ui.className("items-" + (row[1] + 2), "co")} data-native-key={"items-" + (row[1] + 2)}>
            {ui.text(
              "items-" + (row[1] + 3),
              "LOT Cylinder Manifold for 2 Nos of 425/450 Kg  Cylinders with 25MM outlet",
            )}
          </span>
          <span className={ui.className("items-" + (row[1] + 4), "sub mono")} data-native-key={"items-" + (row[1] + 4)}>
            {ui.text("items-" + (row[1] + 5), "LOTMF-2C25OU-2210 · HSN 730411.0")}
          </span>
        </td>
        <td data-native-key={"items-" + (row[1] + 6)}>
          {ui.text("items-" + (row[1] + 7), "Manifolds & LOT")}
          <span className={ui.className("items-" + (row[1] + 8), "sub")} data-native-key={"items-" + (row[1] + 8)}>
            {ui.text("items-" + (row[1] + 9), "LOT cylinder manifolds (SCH80)")}
          </span>
        </td>
        <td className={ui.className("items-" + (row[1] + 10), "mono")} data-native-key={"items-" + (row[1] + 10)}>
          {ui.text("items-" + (row[1] + 11), "No.")}
        </td>
        <td className={ui.className("items-" + (row[1] + 12), "r mono")} data-native-key={"items-" + (row[1] + 12)}>
          {ui.text("items-" + (row[1] + 13), "₹28,746.00")}
        </td>
        <td className={ui.className("items-" + (row[1] + 14), "r mono")} data-native-key={"items-" + (row[1] + 14)}>
          {ui.text("items-" + (row[1] + 15), "₹28,746.00")}
        </td>
        <td className={ui.className("items-" + (row[1] + 16), "r")} data-native-key={"items-" + (row[1] + 16)}>
          <b data-native-key={"items-" + (row[1] + 17)}>{ui.text("items-" + (row[1] + 18), "1")}</b>
          {ui.text("items-" + (row[1] + 19), " vendor")}
        </td>
        <td className={ui.className("items-" + (row[1] + 20), "r mono")} data-native-key={"items-" + (row[1] + 20)}>
          <b style={{ color: "var(--primary)" }} data-native-key={"items-" + (row[1] + 21)}>
            {ui.text("items-" + (row[1] + 22), "₹28,746.00")}
          </b>
          <span className={ui.className("items-" + (row[1] + 23), "sub")} data-native-key={"items-" + (row[1] + 23)}>
            {ui.text("items-" + (row[1] + 24), "Manifold fabricator")}
          </span>
        </td>
        <td data-native-key={"items-" + (row[1] + 25)}>
          <span
            className={ui.className("items-" + (row[1] + 26), "pill active")}
            data-native-key={"items-" + (row[1] + 26)}
          >
            {ui.text("items-" + (row[1] + 27), "Active")}
          </span>
        </td>
        <td style={{ position: "relative" }} data-native-key={"items-" + (row[1] + 28)}>
          <span
            className={ui.className("items-" + (row[1] + 29), "ico v4menu-b")}
            role={"button"}
            tabIndex={"0"}
            aria-haspopup={"menu"}
            title={"More actions"}
            data-native-key={"items-" + (row[1] + 29)}
            onClick={(event) => ui.activate("items-" + (row[1] + 29), event)}
          >
            <svg
              width={"16"}
              height={"16"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key={"items-" + (row[1] + 30)}
            >
              <circle
                cx={"5"}
                cy={"12"}
                r={"1.6"}
                fill={"currentColor"}
                data-native-key={"items-" + (row[1] + 31)}
              ></circle>
              <circle
                cx={"12"}
                cy={"12"}
                r={"1.6"}
                fill={"currentColor"}
                data-native-key={"items-" + (row[1] + 32)}
              ></circle>
              <circle
                cx={"19"}
                cy={"12"}
                r={"1.6"}
                fill={"currentColor"}
                data-native-key={"items-" + (row[1] + 33)}
              ></circle>
            </svg>
          </span>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("items-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("items-" + row[1], "sel v7pgh")}
        data-native-key={"items-" + row[1]}
        onClick={(event) => ui.activate("items-" + row[1], event)}
      >
        <td data-native-key={"items-" + (row[1] + 1)}>
          <span className={ui.className("items-" + (row[1] + 2), "co")} data-native-key={"items-" + (row[1] + 2)}>
            {ui.text("items-" + (row[1] + 3), "FM060000-D20 Madas Make, Gas Filter")}
          </span>
          <span className={ui.className("items-" + (row[1] + 4), "sub mono")} data-native-key={"items-" + (row[1] + 4)}>
            {ui.text("items-" + (row[1] + 5), "no SKU · HSN 84169000.0")}
          </span>
        </td>
        <td data-native-key={"items-" + (row[1] + 6)}>
          {ui.text("items-" + (row[1] + 7), "Filters & strainers")}
          <span className={ui.className("items-" + (row[1] + 8), "sub")} data-native-key={"items-" + (row[1] + 8)}>
            {ui.text("items-" + (row[1] + 9), "Gas filters & filter elements")}
          </span>
        </td>
        <td className={ui.className("items-" + (row[1] + 10), "mono")} data-native-key={"items-" + (row[1] + 10)}>
          {ui.text("items-" + (row[1] + 11), "No.")}
        </td>
        <td className={ui.className("items-" + (row[1] + 12), "r mono")} data-native-key={"items-" + (row[1] + 12)}>
          {ui.text("items-" + (row[1] + 13), "₹3,049.65")}
        </td>
        <td className={ui.className("items-" + (row[1] + 14), "r mono")} data-native-key={"items-" + (row[1] + 14)}>
          {ui.text("items-" + (row[1] + 15), "₹3,049.65")}
        </td>
        <td className={ui.className("items-" + (row[1] + 16), "r")} data-native-key={"items-" + (row[1] + 16)}>
          <b data-native-key={"items-" + (row[1] + 17)}>{ui.text("items-" + (row[1] + 18), "3")}</b>
          {ui.text("items-" + (row[1] + 19), " vendors")}
          <span className={ui.className("items-" + (row[1] + 20), "mk")} data-native-key={"items-" + (row[1] + 20)}>
            {ui.text("items-" + (row[1] + 21), "3")}
          </span>
        </td>
        <td className={ui.className("items-" + (row[1] + 22), "r mono")} data-native-key={"items-" + (row[1] + 22)}>
          <b style={{ color: "var(--primary)" }} data-native-key={"items-" + (row[1] + 23)}>
            {ui.text("items-" + (row[1] + 24), "₹3,049.65")}
          </b>
          <span className={ui.className("items-" + (row[1] + 25), "sub")} data-native-key={"items-" + (row[1] + 25)}>
            {ui.text("items-" + (row[1] + 26), "merged → one item")}
          </span>
        </td>
        <td data-native-key={"items-" + (row[1] + 27)}>
          <span
            className={ui.className("items-" + (row[1] + 28), "pill active")}
            data-native-key={"items-" + (row[1] + 28)}
          >
            {ui.text("items-" + (row[1] + 29), "Active")}
          </span>
        </td>
        <td style={{ position: "relative" }} data-native-key={"items-" + (row[1] + 30)}>
          <span
            className={ui.className("items-" + (row[1] + 31), "ico v4menu-b")}
            role={"button"}
            tabIndex={"0"}
            aria-haspopup={"menu"}
            title={"More actions"}
            data-native-key={"items-" + (row[1] + 31)}
            onClick={(event) => ui.activate("items-" + (row[1] + 31), event)}
          >
            <svg
              width={"16"}
              height={"16"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key={"items-" + (row[1] + 32)}
            >
              <circle
                cx={"5"}
                cy={"12"}
                r={"1.6"}
                fill={"currentColor"}
                data-native-key={"items-" + (row[1] + 33)}
              ></circle>
              <circle
                cx={"12"}
                cy={"12"}
                r={"1.6"}
                fill={"currentColor"}
                data-native-key={"items-" + (row[1] + 34)}
              ></circle>
              <circle
                cx={"19"}
                cy={"12"}
                r={"1.6"}
                fill={"currentColor"}
                data-native-key={"items-" + (row[1] + 35)}
              ></circle>
            </svg>
          </span>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("items-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("items-" + row[1], "sel v7pgh")}
        data-native-key={"items-" + row[1]}
        onClick={(event) => ui.activate("items-" + row[1], event)}
      >
        <td data-native-key={"items-" + (row[1] + 1)}>
          <span className={ui.className("items-" + (row[1] + 2), "co")} data-native-key={"items-" + (row[1] + 2)}>
            {ui.text("items-" + (row[1] + 3), "Gas Filter - FM060000-D20")}
          </span>
          <span className={ui.className("items-" + (row[1] + 4), "sub mono")} data-native-key={"items-" + (row[1] + 4)}>
            {ui.text("items-" + (row[1] + 5), "no SKU · HSN 84213990.0")}
          </span>
        </td>
        <td data-native-key={"items-" + (row[1] + 6)}>
          {ui.text("items-" + (row[1] + 7), "Filters & strainers")}
          <span className={ui.className("items-" + (row[1] + 8), "sub")} data-native-key={"items-" + (row[1] + 8)}>
            {ui.text("items-" + (row[1] + 9), "Gas filters & filter elements")}
          </span>
        </td>
        <td className={ui.className("items-" + (row[1] + 10), "mono")} data-native-key={"items-" + (row[1] + 10)}>
          {ui.text("items-" + (row[1] + 11), "No.")}
        </td>
        <td className={ui.className("items-" + (row[1] + 12), "r mono")} data-native-key={"items-" + (row[1] + 12)}>
          {ui.text("items-" + (row[1] + 13), "₹3,400.00")}
        </td>
        <td className={ui.className("items-" + (row[1] + 14), "r mono")} data-native-key={"items-" + (row[1] + 14)}>
          {ui.text("items-" + (row[1] + 15), "₹3,400.00")}
        </td>
        <td className={ui.className("items-" + (row[1] + 16), "r")} data-native-key={"items-" + (row[1] + 16)}>
          <b data-native-key={"items-" + (row[1] + 17)}>{ui.text("items-" + (row[1] + 18), "3")}</b>
          {ui.text("items-" + (row[1] + 19), " vendors")}
          <span className={ui.className("items-" + (row[1] + 20), "mk")} data-native-key={"items-" + (row[1] + 20)}>
            {ui.text("items-" + (row[1] + 21), "3")}
          </span>
        </td>
        <td className={ui.className("items-" + (row[1] + 22), "r mono")} data-native-key={"items-" + (row[1] + 22)}>
          <b style={{ color: "var(--primary)" }} data-native-key={"items-" + (row[1] + 23)}>
            {ui.text("items-" + (row[1] + 24), "₹3,049.65")}
          </b>
          <span className={ui.className("items-" + (row[1] + 25), "sub")} data-native-key={"items-" + (row[1] + 25)}>
            {ui.text("items-" + (row[1] + 26), "Madas dealer · L1")}
          </span>
        </td>
        <td data-native-key={"items-" + (row[1] + 27)}>
          <span
            className={ui.className("items-" + (row[1] + 28), "pill active")}
            data-native-key={"items-" + (row[1] + 28)}
          >
            {ui.text("items-" + (row[1] + 29), "Active")}
          </span>
        </td>
        <td style={{ position: "relative" }} data-native-key={"items-" + (row[1] + 30)}>
          <span
            className={ui.className("items-" + (row[1] + 31), "ico v4menu-b")}
            role={"button"}
            tabIndex={"0"}
            aria-haspopup={"menu"}
            title={"More actions"}
            data-native-key={"items-" + (row[1] + 31)}
            onClick={(event) => ui.activate("items-" + (row[1] + 31), event)}
          >
            <svg
              width={"16"}
              height={"16"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key={"items-" + (row[1] + 32)}
            >
              <circle
                cx={"5"}
                cy={"12"}
                r={"1.6"}
                fill={"currentColor"}
                data-native-key={"items-" + (row[1] + 33)}
              ></circle>
              <circle
                cx={"12"}
                cy={"12"}
                r={"1.6"}
                fill={"currentColor"}
                data-native-key={"items-" + (row[1] + 34)}
              ></circle>
              <circle
                cx={"19"}
                cy={"12"}
                r={"1.6"}
                fill={"currentColor"}
                data-native-key={"items-" + (row[1] + 35)}
              ></circle>
            </svg>
          </span>
          <div
            className={ui.className("items-" + (row[1] + 36), "dropdown")}
            style={{ top: "26px" }}
            hidden={true}
            data-native-key={"items-" + (row[1] + 36)}
          >
            <div data-native-key={"items-" + (row[1] + 37)}>
              <svg
                width={"16"}
                height={"16"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key={"items-" + (row[1] + 38)}
              >
                <path d={"M12 5v14M5 12h14"} data-native-key={"items-" + (row[1] + 39)}></path>
              </svg>
              {ui.text("items-" + (row[1] + 40), " Add vendor quote")}
            </div>
            <div data-native-key={"items-" + (row[1] + 41)}>
              <svg
                width={"16"}
                height={"16"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key={"items-" + (row[1] + 42)}
              >
                <path d={"M3 3v18h18"} data-native-key={"items-" + (row[1] + 43)}></path>
                <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key={"items-" + (row[1] + 44)}></rect>
                <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key={"items-" + (row[1] + 45)}></rect>
                <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key={"items-" + (row[1] + 46)}></rect>
              </svg>
              {ui.text("items-" + (row[1] + 47), " Compare vendors")}
            </div>
            <div data-native-key={"items-" + (row[1] + 48)}>
              <svg
                width={"16"}
                height={"16"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key={"items-" + (row[1] + 49)}
              >
                <path d={"M6 2h8l6 6v14H6z"} data-native-key={"items-" + (row[1] + 50)}></path>
                <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key={"items-" + (row[1] + 51)}></path>
              </svg>
              {ui.text("items-" + (row[1] + 52), " Raise PO to L1")}
            </div>
            <hr data-native-key={"items-" + (row[1] + 53)} />
            <div data-native-key={"items-" + (row[1] + 54)}>
              <svg
                width={"16"}
                height={"16"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key={"items-" + (row[1] + 55)}
              >
                <path d={"M4 20h4l10-10-4-4L4 16z"} data-native-key={"items-" + (row[1] + 56)}></path>
              </svg>
              {ui.text("items-" + (row[1] + 57), " Merge duplicate item")}
            </div>
          </div>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("items-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("items-" + row[1], "v7pgh")}
        data-native-key={"items-" + row[1]}
        onClick={(event) => ui.activate("items-" + row[1], event)}
      >
        <td data-native-key={"items-" + (row[1] + 1)}>
          <span className={ui.className("items-" + (row[1] + 2), "co")} data-native-key={"items-" + (row[1] + 2)}>
            {ui.text("items-" + (row[1] + 3), row[2])}
          </span>
          <span className={ui.className("items-" + (row[1] + 4), "sub mono")} data-native-key={"items-" + (row[1] + 4)}>
            {ui.text("items-" + (row[1] + 5), row[3])}
          </span>
        </td>
        <td data-native-key={"items-" + (row[1] + 6)}>
          {ui.text("items-" + (row[1] + 7), row[4])}
          <span className={ui.className("items-" + (row[1] + 8), "sub")} data-native-key={"items-" + (row[1] + 8)}>
            {ui.text("items-" + (row[1] + 9), row[5])}
          </span>
        </td>
        <td className={ui.className("items-" + (row[1] + 10), "mono")} data-native-key={"items-" + (row[1] + 10)}>
          {ui.text("items-" + (row[1] + 11), row[6])}
        </td>
        <td className={ui.className("items-" + (row[1] + 12), "r mono")} data-native-key={"items-" + (row[1] + 12)}>
          {ui.text("items-" + (row[1] + 13), row[7])}
        </td>
        <td className={ui.className("items-" + (row[1] + 14), "r mono")} data-native-key={"items-" + (row[1] + 14)}>
          {ui.text("items-" + (row[1] + 15), row[8])}
        </td>
        <td className={ui.className("items-" + (row[1] + 16), "r")} data-native-key={"items-" + (row[1] + 16)}>
          <span className={ui.className("items-" + (row[1] + 17), "muted")} data-native-key={"items-" + (row[1] + 17)}>
            {ui.text("items-" + (row[1] + 18), "—")}
          </span>
        </td>
        <td className={ui.className("items-" + (row[1] + 19), "r mono")} data-native-key={"items-" + (row[1] + 19)}>
          <span className={ui.className("items-" + (row[1] + 20), "muted")} data-native-key={"items-" + (row[1] + 20)}>
            {ui.text("items-" + (row[1] + 21), "—")}
          </span>
        </td>
        <td data-native-key={"items-" + (row[1] + 22)}>
          <span
            className={ui.className("items-" + (row[1] + 23), "pill active")}
            data-native-key={"items-" + (row[1] + 23)}
          >
            {ui.text("items-" + (row[1] + 24), "Active")}
          </span>
        </td>
        <td style={{ position: "relative" }} data-native-key={"items-" + (row[1] + 25)}>
          <span
            className={ui.className("items-" + (row[1] + 26), "ico v4menu-b")}
            role={"button"}
            tabIndex={"0"}
            aria-haspopup={"menu"}
            title={"More actions"}
            data-native-key={"items-" + (row[1] + 26)}
            onClick={(event) => ui.activate("items-" + (row[1] + 26), event)}
          >
            <svg
              width={"16"}
              height={"16"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key={"items-" + (row[1] + 27)}
            >
              <circle
                cx={"5"}
                cy={"12"}
                r={"1.6"}
                fill={"currentColor"}
                data-native-key={"items-" + (row[1] + 28)}
              ></circle>
              <circle
                cx={"12"}
                cy={"12"}
                r={"1.6"}
                fill={"currentColor"}
                data-native-key={"items-" + (row[1] + 29)}
              ></circle>
              <circle
                cx={"19"}
                cy={"12"}
                r={"1.6"}
                fill={"currentColor"}
                data-native-key={"items-" + (row[1] + 30)}
              ></circle>
            </svg>
          </span>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("items-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("items-" + row[1], "v7pgh")}
        data-native-key={"items-" + row[1]}
        onClick={(event) => ui.activate("items-" + row[1], event)}
      >
        <td data-native-key={"items-" + (row[1] + 1)}>
          <span className={ui.className("items-" + (row[1] + 2), "co")} data-native-key={"items-" + (row[1] + 2)}>
            {ui.text("items-" + (row[1] + 3), row[2])}
          </span>
          <span className={ui.className("items-" + (row[1] + 4), "sub mono")} data-native-key={"items-" + (row[1] + 4)}>
            {ui.text("items-" + (row[1] + 5), row[3])}
          </span>
        </td>
        <td data-native-key={"items-" + (row[1] + 6)}>
          {ui.text("items-" + (row[1] + 7), row[4])}
          <span className={ui.className("items-" + (row[1] + 8), "sub")} data-native-key={"items-" + (row[1] + 8)}>
            {ui.text("items-" + (row[1] + 9), row[5])}
          </span>
        </td>
        <td className={ui.className("items-" + (row[1] + 10), "mono")} data-native-key={"items-" + (row[1] + 10)}>
          {ui.text("items-" + (row[1] + 11), row[6])}
        </td>
        <td className={ui.className("items-" + (row[1] + 12), "r mono")} data-native-key={"items-" + (row[1] + 12)}>
          {ui.text("items-" + (row[1] + 13), row[7])}
        </td>
        <td className={ui.className("items-" + (row[1] + 14), "r mono")} data-native-key={"items-" + (row[1] + 14)}>
          {ui.text("items-" + (row[1] + 15), row[8])}
        </td>
        <td className={ui.className("items-" + (row[1] + 16), "r")} data-native-key={"items-" + (row[1] + 16)}>
          <span className={ui.className("items-" + (row[1] + 17), "muted")} data-native-key={"items-" + (row[1] + 17)}>
            {ui.text("items-" + (row[1] + 18), "—")}
          </span>
        </td>
        <td className={ui.className("items-" + (row[1] + 19), "r mono")} data-native-key={"items-" + (row[1] + 19)}>
          <span className={ui.className("items-" + (row[1] + 20), "muted")} data-native-key={"items-" + (row[1] + 20)}>
            {ui.text("items-" + (row[1] + 21), "—")}
          </span>
        </td>
        <td data-native-key={"items-" + (row[1] + 22)}>
          <span
            className={ui.className("items-" + (row[1] + 23), "pill active")}
            data-native-key={"items-" + (row[1] + 23)}
          >
            {ui.text("items-" + (row[1] + 24), "Active")}
          </span>
        </td>
        <td style={{ position: "relative" }} data-native-key={"items-" + (row[1] + 25)}>
          <span
            className={ui.className("items-" + (row[1] + 26), "ico v4menu-b")}
            role={"button"}
            tabIndex={"0"}
            aria-haspopup={"menu"}
            title={"More actions"}
            data-native-key={"items-" + (row[1] + 26)}
            onClick={(event) => ui.activate("items-" + (row[1] + 26), event)}
          >
            <svg
              width={"16"}
              height={"16"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key={"items-" + (row[1] + 27)}
            >
              <circle
                cx={"5"}
                cy={"12"}
                r={"1.6"}
                fill={"currentColor"}
                data-native-key={"items-" + (row[1] + 28)}
              ></circle>
              <circle
                cx={"12"}
                cy={"12"}
                r={"1.6"}
                fill={"currentColor"}
                data-native-key={"items-" + (row[1] + 29)}
              ></circle>
              <circle
                cx={"19"}
                cy={"12"}
                r={"1.6"}
                fill={"currentColor"}
                data-native-key={"items-" + (row[1] + 30)}
              ></circle>
            </svg>
          </span>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("items-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("items-" + row[1], "v7pgh")}
        data-native-key={"items-" + row[1]}
        onClick={(event) => ui.activate("items-" + row[1], event)}
      >
        <td data-native-key={"items-" + (row[1] + 1)}>
          <span className={ui.className("items-" + (row[1] + 2), "co")} data-native-key={"items-" + (row[1] + 2)}>
            {ui.text("items-" + (row[1] + 3), row[2])}
          </span>
          <span className={ui.className("items-" + (row[1] + 4), "sub mono")} data-native-key={"items-" + (row[1] + 4)}>
            {ui.text("items-" + (row[1] + 5), row[3])}
          </span>
        </td>
        <td data-native-key={"items-" + (row[1] + 6)}>
          {ui.text("items-" + (row[1] + 7), "Valves")}
          <span className={ui.className("items-" + (row[1] + 8), "sub")} data-native-key={"items-" + (row[1] + 8)}>
            {ui.text("items-" + (row[1] + 9), "Ball valves – carbon steel (flanged, socket-weld, threaded)")}
          </span>
        </td>
        <td className={ui.className("items-" + (row[1] + 10), "mono")} data-native-key={"items-" + (row[1] + 10)}>
          {ui.text("items-" + (row[1] + 11), row[4])}
        </td>
        <td className={ui.className("items-" + (row[1] + 12), "r mono")} data-native-key={"items-" + (row[1] + 12)}>
          {ui.text("items-" + (row[1] + 13), row[5])}
        </td>
        <td className={ui.className("items-" + (row[1] + 14), "r mono")} data-native-key={"items-" + (row[1] + 14)}>
          {ui.text("items-" + (row[1] + 15), row[6])}
        </td>
        <td className={ui.className("items-" + (row[1] + 16), "r")} data-native-key={"items-" + (row[1] + 16)}>
          <span className={ui.className("items-" + (row[1] + 17), "muted")} data-native-key={"items-" + (row[1] + 17)}>
            {ui.text("items-" + (row[1] + 18), "—")}
          </span>
        </td>
        <td className={ui.className("items-" + (row[1] + 19), "r mono")} data-native-key={"items-" + (row[1] + 19)}>
          <span className={ui.className("items-" + (row[1] + 20), "muted")} data-native-key={"items-" + (row[1] + 20)}>
            {ui.text("items-" + (row[1] + 21), "—")}
          </span>
        </td>
        <td data-native-key={"items-" + (row[1] + 22)}>
          <span
            className={ui.className("items-" + (row[1] + 23), "pill active")}
            data-native-key={"items-" + (row[1] + 23)}
          >
            {ui.text("items-" + (row[1] + 24), "Active")}
          </span>
        </td>
        <td style={{ position: "relative" }} data-native-key={"items-" + (row[1] + 25)}>
          <span
            className={ui.className("items-" + (row[1] + 26), "ico v4menu-b")}
            role={"button"}
            tabIndex={"0"}
            aria-haspopup={"menu"}
            title={"More actions"}
            data-native-key={"items-" + (row[1] + 26)}
            onClick={(event) => ui.activate("items-" + (row[1] + 26), event)}
          >
            <svg
              width={"16"}
              height={"16"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key={"items-" + (row[1] + 27)}
            >
              <circle
                cx={"5"}
                cy={"12"}
                r={"1.6"}
                fill={"currentColor"}
                data-native-key={"items-" + (row[1] + 28)}
              ></circle>
              <circle
                cx={"12"}
                cy={"12"}
                r={"1.6"}
                fill={"currentColor"}
                data-native-key={"items-" + (row[1] + 29)}
              ></circle>
              <circle
                cx={"19"}
                cy={"12"}
                r={"1.6"}
                fill={"currentColor"}
                data-native-key={"items-" + (row[1] + 30)}
              ></circle>
            </svg>
          </span>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("items-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("items-" + row[1], "v7pgh")}
        data-native-key={"items-" + row[1]}
        onClick={(event) => ui.activate("items-" + row[1], event)}
      >
        <td data-native-key={"items-" + (row[1] + 1)}>
          <span className={ui.className("items-" + (row[1] + 2), "co")} data-native-key={"items-" + (row[1] + 2)}>
            {ui.text("items-" + (row[1] + 3), row[2])}
          </span>
          <span className={ui.className("items-" + (row[1] + 4), "sub mono")} data-native-key={"items-" + (row[1] + 4)}>
            {ui.text("items-" + (row[1] + 5), row[3])}
          </span>
        </td>
        <td data-native-key={"items-" + (row[1] + 6)}>
          {ui.text("items-" + (row[1] + 7), "Valves")}
          <span className={ui.className("items-" + (row[1] + 8), "sub")} data-native-key={"items-" + (row[1] + 8)}>
            {ui.text("items-" + (row[1] + 9), "Ball valves – carbon steel (flanged, socket-weld, threaded)")}
          </span>
        </td>
        <td className={ui.className("items-" + (row[1] + 10), "mono")} data-native-key={"items-" + (row[1] + 10)}>
          {ui.text("items-" + (row[1] + 11), "No.")}
        </td>
        <td className={ui.className("items-" + (row[1] + 12), "r mono")} data-native-key={"items-" + (row[1] + 12)}>
          {ui.text("items-" + (row[1] + 13), row[4])}
        </td>
        <td className={ui.className("items-" + (row[1] + 14), "r mono")} data-native-key={"items-" + (row[1] + 14)}>
          {ui.text("items-" + (row[1] + 15), row[5])}
        </td>
        <td className={ui.className("items-" + (row[1] + 16), "r")} data-native-key={"items-" + (row[1] + 16)}>
          <span className={ui.className("items-" + (row[1] + 17), "muted")} data-native-key={"items-" + (row[1] + 17)}>
            {ui.text("items-" + (row[1] + 18), "—")}
          </span>
        </td>
        <td className={ui.className("items-" + (row[1] + 19), "r mono")} data-native-key={"items-" + (row[1] + 19)}>
          <span className={ui.className("items-" + (row[1] + 20), "muted")} data-native-key={"items-" + (row[1] + 20)}>
            {ui.text("items-" + (row[1] + 21), "—")}
          </span>
        </td>
        <td data-native-key={"items-" + (row[1] + 22)}>
          <span
            className={ui.className("items-" + (row[1] + 23), "pill active")}
            data-native-key={"items-" + (row[1] + 23)}
          >
            {ui.text("items-" + (row[1] + 24), "Active")}
          </span>
        </td>
        <td style={{ position: "relative" }} data-native-key={"items-" + (row[1] + 25)}>
          <span
            className={ui.className("items-" + (row[1] + 26), "ico v4menu-b")}
            role={"button"}
            tabIndex={"0"}
            aria-haspopup={"menu"}
            title={"More actions"}
            data-native-key={"items-" + (row[1] + 26)}
            onClick={(event) => ui.activate("items-" + (row[1] + 26), event)}
          >
            <svg
              width={"16"}
              height={"16"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key={"items-" + (row[1] + 27)}
            >
              <circle
                cx={"5"}
                cy={"12"}
                r={"1.6"}
                fill={"currentColor"}
                data-native-key={"items-" + (row[1] + 28)}
              ></circle>
              <circle
                cx={"12"}
                cy={"12"}
                r={"1.6"}
                fill={"currentColor"}
                data-native-key={"items-" + (row[1] + 29)}
              ></circle>
              <circle
                cx={"19"}
                cy={"12"}
                r={"1.6"}
                fill={"currentColor"}
                data-native-key={"items-" + (row[1] + 30)}
              ></circle>
            </svg>
          </span>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("items-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("items-" + row[1], "v4new v7pgh")}
        data-ni={"NI-0006"}
        data-native-key={"items-" + row[1]}
        onClick={(event) => ui.activate("items-" + row[1], event)}
      >
        <td data-native-key={"items-" + (row[1] + 1)}>
          <span className={ui.className("items-" + (row[1] + 2), "co")} data-native-key={"items-" + (row[1] + 2)}>
            {ui.text("items-" + (row[1] + 3), "Pressure gauge 0–4 bar, 100 mm dial, glycerine filled")}
          </span>
          <span className={ui.className("items-" + (row[1] + 4), "sub mono")} data-native-key={"items-" + (row[1] + 4)}>
            {ui.text("items-" + (row[1] + 5), "no SKU · HSN 90262000 · GST 18 %")}
          </span>
        </td>
        <td data-native-key={"items-" + (row[1] + 6)}>
          {ui.text("items-" + (row[1] + 7), "Gauges & instruments")}
          <span className={ui.className("items-" + (row[1] + 8), "sub")} data-native-key={"items-" + (row[1] + 8)}>
            {ui.text("items-" + (row[1] + 9), "Pressure gauges")}
          </span>
        </td>
        <td className={ui.className("items-" + (row[1] + 10), "mono")} data-native-key={"items-" + (row[1] + 10)}>
          {ui.text("items-" + (row[1] + 11), "No.")}
        </td>
        <td className={ui.className("items-" + (row[1] + 12), "r mono")} data-native-key={"items-" + (row[1] + 12)}>
          {ui.text("items-" + (row[1] + 13), "₹690.00")}
        </td>
        <td className={ui.className("items-" + (row[1] + 14), "r mono")} data-native-key={"items-" + (row[1] + 14)}>
          {ui.text("items-" + (row[1] + 15), "₹850.00")}
        </td>
        <td className={ui.className("items-" + (row[1] + 16), "r")} data-native-key={"items-" + (row[1] + 16)}>
          <span className={ui.className("items-" + (row[1] + 17), "muted")} data-native-key={"items-" + (row[1] + 17)}>
            {ui.text("items-" + (row[1] + 18), "—")}
          </span>
        </td>
        <td className={ui.className("items-" + (row[1] + 19), "r mono")} data-native-key={"items-" + (row[1] + 19)}>
          <span className={ui.className("items-" + (row[1] + 20), "muted")} data-native-key={"items-" + (row[1] + 20)}>
            {ui.text("items-" + (row[1] + 21), "—")}
          </span>
        </td>
        <td data-native-key={"items-" + (row[1] + 22)}>
          <span
            className={ui.className("items-" + (row[1] + 23), "pill active")}
            data-native-key={"items-" + (row[1] + 23)}
          >
            {ui.text("items-" + (row[1] + 24), "Active")}
          </span>
          {ui.text("items-" + (row[1] + 25), " ")}
          <span
            className={ui.className("items-" + (row[1] + 26), "pill v10new")}
            title={"NI-0006 · approved 29 Nov, 10:20"}
            data-native-key={"items-" + (row[1] + 26)}
          >
            {ui.text("items-" + (row[1] + 27), "New · NI-0006")}
          </span>
        </td>
        <td style={{ position: "relative" }} data-native-key={"items-" + (row[1] + 28)}>
          <span
            className={ui.className("items-" + (row[1] + 29), "ico v4menu-b")}
            role={"button"}
            tabIndex={"0"}
            aria-haspopup={"menu"}
            title={"More actions"}
            data-native-key={"items-" + (row[1] + 29)}
            onClick={(event) => ui.activate("items-" + (row[1] + 29), event)}
          >
            <svg
              width={"14"}
              height={"14"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              data-native-key={"items-" + (row[1] + 30)}
            >
              <circle
                cx={"5"}
                cy={"12"}
                r={"1.6"}
                fill={"currentColor"}
                data-native-key={"items-" + (row[1] + 31)}
              ></circle>
              <circle
                cx={"12"}
                cy={"12"}
                r={"1.6"}
                fill={"currentColor"}
                data-native-key={"items-" + (row[1] + 32)}
              ></circle>
              <circle
                cx={"19"}
                cy={"12"}
                r={"1.6"}
                fill={"currentColor"}
                data-native-key={"items-" + (row[1] + 33)}
              ></circle>
            </svg>
          </span>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("items-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("items-" + row[1], "v7pgh")}
        data-native-key={"items-" + row[1]}
        onClick={(event) => ui.activate("items-" + row[1], event)}
      >
        <td data-native-key={"items-" + (row[1] + 1)}>
          <span className={ui.className("items-" + (row[1] + 2), "co")} data-native-key={"items-" + (row[1] + 2)}>
            {ui.text("items-" + (row[1] + 3), "Detect Right Fixed Type Gas Detector for LPG /NG (Catalytic sensing)")}
          </span>
          <span className={ui.className("items-" + (row[1] + 4), "sub mono")} data-native-key={"items-" + (row[1] + 4)}>
            {ui.text("items-" + (row[1] + 5), "GLDS-LD01-2402 · HSN 902710.0")}
          </span>
        </td>
        <td data-native-key={"items-" + (row[1] + 6)}>
          {ui.text("items-" + (row[1] + 7), "Detection & safety")}
          <span className={ui.className("items-" + (row[1] + 8), "sub")} data-native-key={"items-" + (row[1] + 8)}>
            {ui.text("items-" + (row[1] + 9), "Gas leak detectors & alarms")}
          </span>
        </td>
        <td className={ui.className("items-" + (row[1] + 10), "mono")} data-native-key={"items-" + (row[1] + 10)}>
          {ui.text("items-" + (row[1] + 11), "No.")}
        </td>
        <td className={ui.className("items-" + (row[1] + 12), "r mono")} data-native-key={"items-" + (row[1] + 12)}>
          {ui.text("items-" + (row[1] + 13), "₹16,675.00")}
        </td>
        <td className={ui.className("items-" + (row[1] + 14), "r mono")} data-native-key={"items-" + (row[1] + 14)}>
          {ui.text("items-" + (row[1] + 15), "₹16,675.00")}
        </td>
        <td className={ui.className("items-" + (row[1] + 16), "r")} data-native-key={"items-" + (row[1] + 16)}>
          <b data-native-key={"items-" + (row[1] + 17)}>{ui.text("items-" + (row[1] + 18), "1")}</b>
          {ui.text("items-" + (row[1] + 19), " vendor")}
        </td>
        <td className={ui.className("items-" + (row[1] + 20), "r mono")} data-native-key={"items-" + (row[1] + 20)}>
          <b style={{ color: "var(--primary)" }} data-native-key={"items-" + (row[1] + 21)}>
            {ui.text("items-" + (row[1] + 22), "₹16,675.00")}
          </b>
          <span className={ui.className("items-" + (row[1] + 23), "sub")} data-native-key={"items-" + (row[1] + 23)}>
            {ui.text("items-" + (row[1] + 24), "Detect Right dealer")}
          </span>
        </td>
        <td data-native-key={"items-" + (row[1] + 25)}>
          <span
            className={ui.className("items-" + (row[1] + 26), "pill active")}
            data-native-key={"items-" + (row[1] + 26)}
          >
            {ui.text("items-" + (row[1] + 27), "Active")}
          </span>
        </td>
        <td style={{ position: "relative" }} data-native-key={"items-" + (row[1] + 28)}>
          <span
            className={ui.className("items-" + (row[1] + 29), "ico v4menu-b")}
            role={"button"}
            tabIndex={"0"}
            aria-haspopup={"menu"}
            title={"More actions"}
            data-native-key={"items-" + (row[1] + 29)}
            onClick={(event) => ui.activate("items-" + (row[1] + 29), event)}
          >
            <svg
              width={"16"}
              height={"16"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key={"items-" + (row[1] + 30)}
            >
              <circle
                cx={"5"}
                cy={"12"}
                r={"1.6"}
                fill={"currentColor"}
                data-native-key={"items-" + (row[1] + 31)}
              ></circle>
              <circle
                cx={"12"}
                cy={"12"}
                r={"1.6"}
                fill={"currentColor"}
                data-native-key={"items-" + (row[1] + 32)}
              ></circle>
              <circle
                cx={"19"}
                cy={"12"}
                r={"1.6"}
                fill={"currentColor"}
                data-native-key={"items-" + (row[1] + 33)}
              ></circle>
            </svg>
          </span>
        </td>
      </tr>
    ),
]

export const renderButtonItem9 = [
  (ui, row) => (
    <button
      key={row[1]}
      type={"button"}
      data-v7pg={row[2]}
      data-native-key={"items-" + row[1]}
      onClick={(event) => ui.activate("items-" + row[1], event)}
    >
      {ui.text("items-" + (row[1] + 1), row[3])}
    </button>
  ),
  (ui, row) => (
    <i key={row[1]} data-native-key={"items-" + row[1]}>
      {ui.text("items-" + (row[1] + 1), "…")}
    </i>
  ),
]
