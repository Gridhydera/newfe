// Row renderers for this screen. Each entry in data.json is [variant, keyBase, ...values]:
// `variant` picks the layout below, `keyBase` is the ui key of the row's first element and
// the remaining values fill the cells. Keys are kept identical to the original design.
// These are plain render functions (not components) on purpose: ui.rows() reads the rows' children.

export const renderTableRow1 = [
  (ui, row) => (
    <tr
      key={row[1]}
      data-native-key={"settings-leave-" + row[1]}
      onClick={(event) => ui.activate("settings-leave-" + row[1], event)}
    >
      <th
        data-native-key={"settings-leave-" + (row[1] + 1)}
        onClick={(event) => ui.activate("settings-leave-" + (row[1] + 1), event)}
      >
        {ui.text("settings-leave-" + (row[1] + 2), "Leave type")}
      </th>
      <th
        data-native-key={"settings-leave-" + (row[1] + 3)}
        onClick={(event) => ui.activate("settings-leave-" + (row[1] + 3), event)}
      >
        {ui.text("settings-leave-" + (row[1] + 4), "Days a year")}
      </th>
      <th
        data-native-key={"settings-leave-" + (row[1] + 5)}
        onClick={(event) => ui.activate("settings-leave-" + (row[1] + 5), event)}
      >
        {ui.text("settings-leave-" + (row[1] + 6), "Credited")}
      </th>
      <th
        data-native-key={"settings-leave-" + (row[1] + 7)}
        onClick={(event) => ui.activate("settings-leave-" + (row[1] + 7), event)}
      >
        {ui.text("settings-leave-" + (row[1] + 8), "Carry forward (max)")}
      </th>
      <th
        data-native-key={"settings-leave-" + (row[1] + 9)}
        onClick={(event) => ui.activate("settings-leave-" + (row[1] + 9), event)}
      >
        {ui.text("settings-leave-" + (row[1] + 10), "Notice (days)")}
      </th>
      <th
        data-native-key={"settings-leave-" + (row[1] + 11)}
        onClick={(event) => ui.activate("settings-leave-" + (row[1] + 11), event)}
      >
        {ui.text("settings-leave-" + (row[1] + 12), "Most days at a time")}
      </th>
      <th
        data-native-key={"settings-leave-" + (row[1] + 13)}
        onClick={(event) => ui.activate("settings-leave-" + (row[1] + 13), event)}
      >
        {ui.text("settings-leave-" + (row[1] + 14), "Proof after (days · 0 = never)")}
      </th>
      <th
        data-native-key={"settings-leave-" + (row[1] + 15)}
        onClick={(event) => ui.activate("settings-leave-" + (row[1] + 15), event)}
      >
        {ui.text("settings-leave-" + (row[1] + 16), "Half day")}
      </th>
    </tr>
  ),
  (ui, row) =>
    ui.visible("settings-leave-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"settings-leave-" + row[1]}
        onClick={(event) => ui.activate("settings-leave-" + row[1], event)}
      >
        <td data-native-key={"settings-leave-" + (row[1] + 1)}>
          <b data-native-key={"settings-leave-" + (row[1] + 2)}>{ui.text("settings-leave-" + (row[1] + 3), row[2])}</b>
        </td>
        <td data-native-key={"settings-leave-" + (row[1] + 4)}>
          <input
            className={ui.className("settings-leave-" + (row[1] + 5), "inp v4sm")}
            type={"number"}
            min={"0"}
            max={"60"}
            data-num={"1"}
            data-k={row[3]}
            data-native-key={"settings-leave-" + (row[1] + 5)}
            value={ui.value("settings-leave-" + (row[1] + 5), row[4])}
            onChange={(event) => ui.change("settings-leave-" + (row[1] + 5), event.target.value, event)}
          />
        </td>
        <td data-native-key={"settings-leave-" + (row[1] + 6)}>
          <select
            className={ui.className("settings-leave-" + (row[1] + 7), "sel")}
            data-k={row[5]}
            data-native-key={"settings-leave-" + (row[1] + 7)}
            value={ui.value("settings-leave-" + (row[1] + 7), row[6])}
            onChange={(event) => ui.change("settings-leave-" + (row[1] + 7), event.target.value, event)}
          >
            <option data-native-key={"settings-leave-" + (row[1] + 8)}>
              {ui.text("settings-leave-" + (row[1] + 9), "Yearly, up front")}
            </option>
            <option data-native-key={"settings-leave-" + (row[1] + 10)}>
              {ui.text("settings-leave-" + (row[1] + 11), "Monthly")}
            </option>
            <option data-native-key={"settings-leave-" + (row[1] + 12)}>
              {ui.text("settings-leave-" + (row[1] + 13), "Quarterly")}
            </option>
          </select>
        </td>
        <td data-native-key={"settings-leave-" + (row[1] + 14)}>
          <input
            className={ui.className("settings-leave-" + (row[1] + 15), "inp v4sm")}
            type={"number"}
            min={"0"}
            max={"60"}
            data-num={"1"}
            data-k={row[7]}
            data-native-key={"settings-leave-" + (row[1] + 15)}
            value={ui.value("settings-leave-" + (row[1] + 15), row[8])}
            onChange={(event) => ui.change("settings-leave-" + (row[1] + 15), event.target.value, event)}
          />
        </td>
        <td data-native-key={"settings-leave-" + (row[1] + 16)}>
          <input
            className={ui.className("settings-leave-" + (row[1] + 17), "inp v4sm")}
            type={"number"}
            min={"0"}
            max={"30"}
            data-num={"1"}
            data-k={row[9]}
            data-native-key={"settings-leave-" + (row[1] + 17)}
            value={ui.value("settings-leave-" + (row[1] + 17), row[10])}
            onChange={(event) => ui.change("settings-leave-" + (row[1] + 17), event.target.value, event)}
          />
        </td>
        <td data-native-key={"settings-leave-" + (row[1] + 18)}>
          <input
            className={ui.className("settings-leave-" + (row[1] + 19), "inp v4sm")}
            type={"number"}
            min={"0"}
            max={"60"}
            data-num={"1"}
            data-k={row[11]}
            data-native-key={"settings-leave-" + (row[1] + 19)}
            value={ui.value("settings-leave-" + (row[1] + 19), row[12])}
            onChange={(event) => ui.change("settings-leave-" + (row[1] + 19), event.target.value, event)}
          />
        </td>
        <td data-native-key={"settings-leave-" + (row[1] + 20)}>
          <input
            className={ui.className("settings-leave-" + (row[1] + 21), "inp v4sm")}
            type={"number"}
            min={"0"}
            max={"30"}
            data-num={"1"}
            data-k={row[13]}
            data-native-key={"settings-leave-" + (row[1] + 21)}
            value={ui.value("settings-leave-" + (row[1] + 21), row[14])}
            onChange={(event) => ui.change("settings-leave-" + (row[1] + 21), event.target.value, event)}
          />
        </td>
        <td data-native-key={"settings-leave-" + (row[1] + 22)}>
          <button
            type={"button"}
            className={ui.className("settings-leave-" + (row[1] + 23), row[15])}
            data-k={row[16]}
            data-sw={"1"}
            role={"switch"}
            aria-label={row[17]}
            data-native-key={"settings-leave-" + (row[1] + 23)}
            onClick={(event) => ui.activate("settings-leave-" + (row[1] + 23), event)}
          ></button>
        </td>
      </tr>
    ),
]

export const renderTableRow2 = [
  (ui, row) => (
    <tr
      key={row[1]}
      data-native-key={"settings-leave-" + row[1]}
      onClick={(event) => ui.activate("settings-leave-" + row[1], event)}
    >
      <th
        data-native-key={"settings-leave-" + (row[1] + 1)}
        onClick={(event) => ui.activate("settings-leave-" + (row[1] + 1), event)}
      >
        {ui.text("settings-leave-" + (row[1] + 2), "Date")}
      </th>
      <th
        data-native-key={"settings-leave-" + (row[1] + 3)}
        onClick={(event) => ui.activate("settings-leave-" + (row[1] + 3), event)}
      >
        {ui.text("settings-leave-" + (row[1] + 4), "Holiday")}
      </th>
      <th
        data-native-key={"settings-leave-" + (row[1] + 5)}
        onClick={(event) => ui.activate("settings-leave-" + (row[1] + 5), event)}
      >
        {ui.text("settings-leave-" + (row[1] + 6), "Applies to")}
      </th>
      <th
        data-native-key={"settings-leave-" + (row[1] + 7)}
        onClick={(event) => ui.activate("settings-leave-" + (row[1] + 7), event)}
      ></th>
    </tr>
  ),
  (ui, row) =>
    ui.visible("settings-leave-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"settings-leave-" + row[1]}
        onClick={(event) => ui.activate("settings-leave-" + row[1], event)}
      >
        <td data-native-key={"settings-leave-" + (row[1] + 1)}>
          <b data-native-key={"settings-leave-" + (row[1] + 2)}>{ui.text("settings-leave-" + (row[1] + 3), row[2])}</b>
          <small data-native-key={"settings-leave-" + (row[1] + 4)}>
            {ui.text("settings-leave-" + (row[1] + 5), row[3])}
          </small>
        </td>
        <td data-native-key={"settings-leave-" + (row[1] + 6)}>{ui.text("settings-leave-" + (row[1] + 7), row[4])}</td>
        <td data-native-key={"settings-leave-" + (row[1] + 8)}>
          {ui.text("settings-leave-" + (row[1] + 9), "All offices")}
        </td>
        <td style={{ textAlign: "right" }} data-native-key={"settings-leave-" + (row[1] + 10)}>
          <button
            className={ui.className("settings-leave-" + (row[1] + 11), "btn sm")}
            data-holdel={row[5]}
            type={"button"}
            data-native-key={"settings-leave-" + (row[1] + 11)}
            onClick={(event) => ui.activate("settings-leave-" + (row[1] + 11), event)}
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
              data-native-key={"settings-leave-" + (row[1] + 12)}
            >
              <path d={"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"} data-native-key={"settings-leave-" + (row[1] + 13)}></path>
            </svg>
            {ui.text("settings-leave-" + (row[1] + 14), "Remove")}
          </button>
        </td>
      </tr>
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
      data-native-key={"settings-leave-" + row[1]}
    ></rect>
  ),
]

export const renderPathItem4 = [
  (ui, row) => <path key={row[1]} d={"M3 3v18h18"} data-native-key={"settings-leave-" + row[1]}></path>,
  (ui, row) => (
    <rect
      key={row[1]}
      x={row[2]}
      y={row[3]}
      width={"3"}
      height={row[4]}
      data-native-key={"settings-leave-" + row[1]}
    ></rect>
  ),
]

export const renderTableRow5 = [
  (ui, row) => (
    <tr
      key={row[1]}
      data-native-key={"settings-leave-" + row[1]}
      onClick={(event) => ui.activate("settings-leave-" + row[1], event)}
    >
      <th
        data-native-key={"settings-leave-" + (row[1] + 1)}
        onClick={(event) => ui.activate("settings-leave-" + (row[1] + 1), event)}
      >
        {ui.text("settings-leave-" + (row[1] + 2), "Leave type")}
      </th>
      <th
        data-native-key={"settings-leave-" + (row[1] + 3)}
        onClick={(event) => ui.activate("settings-leave-" + (row[1] + 3), event)}
      >
        {ui.text("settings-leave-" + (row[1] + 4), "Days a year")}
      </th>
      <th
        data-native-key={"settings-leave-" + (row[1] + 5)}
        onClick={(event) => ui.activate("settings-leave-" + (row[1] + 5), event)}
      >
        {ui.text("settings-leave-" + (row[1] + 6), "Credited")}
      </th>
      <th
        data-native-key={"settings-leave-" + (row[1] + 7)}
        onClick={(event) => ui.activate("settings-leave-" + (row[1] + 7), event)}
      >
        {ui.text("settings-leave-" + (row[1] + 8), "Carry forward (max)")}
      </th>
      <th
        data-native-key={"settings-leave-" + (row[1] + 9)}
        onClick={(event) => ui.activate("settings-leave-" + (row[1] + 9), event)}
      >
        {ui.text("settings-leave-" + (row[1] + 10), "Notice (days)")}
      </th>
      <th
        data-native-key={"settings-leave-" + (row[1] + 11)}
        onClick={(event) => ui.activate("settings-leave-" + (row[1] + 11), event)}
      >
        {ui.text("settings-leave-" + (row[1] + 12), "Most days at a time")}
      </th>
      <th
        data-native-key={"settings-leave-" + (row[1] + 13)}
        onClick={(event) => ui.activate("settings-leave-" + (row[1] + 13), event)}
      >
        {ui.text("settings-leave-" + (row[1] + 14), "Proof after (days · 0 = never)")}
      </th>
      <th
        data-native-key={"settings-leave-" + (row[1] + 15)}
        onClick={(event) => ui.activate("settings-leave-" + (row[1] + 15), event)}
      >
        {ui.text("settings-leave-" + (row[1] + 16), "Half day")}
      </th>
    </tr>
  ),
  (ui, row) =>
    ui.visible("settings-leave-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"settings-leave-" + row[1]}
        onClick={(event) => ui.activate("settings-leave-" + row[1], event)}
      >
        <td data-native-key={"settings-leave-" + (row[1] + 1)}>
          <b data-native-key={"settings-leave-" + (row[1] + 2)}>{ui.text("settings-leave-" + (row[1] + 3), row[2])}</b>
        </td>
        <td data-native-key={"settings-leave-" + (row[1] + 4)}>
          <input
            className={ui.className("settings-leave-" + (row[1] + 5), "inp v4sm")}
            type={"number"}
            min={"0"}
            max={"60"}
            data-num={"1"}
            data-k={row[3]}
            data-native-key={"settings-leave-" + (row[1] + 5)}
            value={ui.value("settings-leave-" + (row[1] + 5), row[4])}
            onChange={(event) => ui.change("settings-leave-" + (row[1] + 5), event.target.value, event)}
          />
        </td>
        <td data-native-key={"settings-leave-" + (row[1] + 6)}>
          <select
            className={ui.className("settings-leave-" + (row[1] + 7), "sel")}
            data-k={row[5]}
            data-native-key={"settings-leave-" + (row[1] + 7)}
            value={ui.value("settings-leave-" + (row[1] + 7), row[6])}
            onChange={(event) => ui.change("settings-leave-" + (row[1] + 7), event.target.value, event)}
          >
            <option data-native-key={"settings-leave-" + (row[1] + 8)}>
              {ui.text("settings-leave-" + (row[1] + 9), "Yearly, up front")}
            </option>
            <option data-native-key={"settings-leave-" + (row[1] + 10)}>
              {ui.text("settings-leave-" + (row[1] + 11), "Monthly")}
            </option>
            <option data-native-key={"settings-leave-" + (row[1] + 12)}>
              {ui.text("settings-leave-" + (row[1] + 13), "Quarterly")}
            </option>
          </select>
        </td>
        <td data-native-key={"settings-leave-" + (row[1] + 14)}>
          <input
            className={ui.className("settings-leave-" + (row[1] + 15), "inp v4sm")}
            type={"number"}
            min={"0"}
            max={"60"}
            data-num={"1"}
            data-k={row[7]}
            data-native-key={"settings-leave-" + (row[1] + 15)}
            value={ui.value("settings-leave-" + (row[1] + 15), row[8])}
            onChange={(event) => ui.change("settings-leave-" + (row[1] + 15), event.target.value, event)}
          />
        </td>
        <td data-native-key={"settings-leave-" + (row[1] + 16)}>
          <input
            className={ui.className("settings-leave-" + (row[1] + 17), "inp v4sm")}
            type={"number"}
            min={"0"}
            max={"30"}
            data-num={"1"}
            data-k={row[9]}
            data-native-key={"settings-leave-" + (row[1] + 17)}
            value={ui.value("settings-leave-" + (row[1] + 17), row[10])}
            onChange={(event) => ui.change("settings-leave-" + (row[1] + 17), event.target.value, event)}
          />
        </td>
        <td data-native-key={"settings-leave-" + (row[1] + 18)}>
          <input
            className={ui.className("settings-leave-" + (row[1] + 19), "inp v4sm")}
            type={"number"}
            min={"0"}
            max={"60"}
            data-num={"1"}
            data-k={row[11]}
            data-native-key={"settings-leave-" + (row[1] + 19)}
            value={ui.value("settings-leave-" + (row[1] + 19), row[12])}
            onChange={(event) => ui.change("settings-leave-" + (row[1] + 19), event.target.value, event)}
          />
        </td>
        <td data-native-key={"settings-leave-" + (row[1] + 20)}>
          <input
            className={ui.className("settings-leave-" + (row[1] + 21), "inp v4sm")}
            type={"number"}
            min={"0"}
            max={"30"}
            data-num={"1"}
            data-k={row[13]}
            data-native-key={"settings-leave-" + (row[1] + 21)}
            value={ui.value("settings-leave-" + (row[1] + 21), row[14])}
            onChange={(event) => ui.change("settings-leave-" + (row[1] + 21), event.target.value, event)}
          />
        </td>
        <td data-native-key={"settings-leave-" + (row[1] + 22)}>
          <button
            type={"button"}
            className={ui.className("settings-leave-" + (row[1] + 23), row[15])}
            data-k={row[16]}
            data-sw={"1"}
            role={"switch"}
            aria-label={row[17]}
            data-native-key={"settings-leave-" + (row[1] + 23)}
            onClick={(event) => ui.activate("settings-leave-" + (row[1] + 23), event)}
          ></button>
        </td>
      </tr>
    ),
]

export const renderTableRow6 = [
  (ui, row) => (
    <tr
      key={row[1]}
      data-native-key={"settings-leave-" + row[1]}
      onClick={(event) => ui.activate("settings-leave-" + row[1], event)}
    >
      <th
        data-native-key={"settings-leave-" + (row[1] + 1)}
        onClick={(event) => ui.activate("settings-leave-" + (row[1] + 1), event)}
      >
        {ui.text("settings-leave-" + (row[1] + 2), "Date")}
      </th>
      <th
        data-native-key={"settings-leave-" + (row[1] + 3)}
        onClick={(event) => ui.activate("settings-leave-" + (row[1] + 3), event)}
      >
        {ui.text("settings-leave-" + (row[1] + 4), "Holiday")}
      </th>
      <th
        data-native-key={"settings-leave-" + (row[1] + 5)}
        onClick={(event) => ui.activate("settings-leave-" + (row[1] + 5), event)}
      >
        {ui.text("settings-leave-" + (row[1] + 6), "Applies to")}
      </th>
      <th
        data-native-key={"settings-leave-" + (row[1] + 7)}
        onClick={(event) => ui.activate("settings-leave-" + (row[1] + 7), event)}
      ></th>
    </tr>
  ),
  (ui, row) =>
    ui.visible("settings-leave-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"settings-leave-" + row[1]}
        onClick={(event) => ui.activate("settings-leave-" + row[1], event)}
      >
        <td data-native-key={"settings-leave-" + (row[1] + 1)}>
          <b data-native-key={"settings-leave-" + (row[1] + 2)}>{ui.text("settings-leave-" + (row[1] + 3), row[2])}</b>
          <small data-native-key={"settings-leave-" + (row[1] + 4)}>
            {ui.text("settings-leave-" + (row[1] + 5), row[3])}
          </small>
        </td>
        <td data-native-key={"settings-leave-" + (row[1] + 6)}>{ui.text("settings-leave-" + (row[1] + 7), row[4])}</td>
        <td data-native-key={"settings-leave-" + (row[1] + 8)}>
          {ui.text("settings-leave-" + (row[1] + 9), "All offices")}
        </td>
        <td style={{ textAlign: "right" }} data-native-key={"settings-leave-" + (row[1] + 10)}>
          <button
            className={ui.className("settings-leave-" + (row[1] + 11), "btn sm")}
            data-holdel={row[5]}
            type={"button"}
            data-native-key={"settings-leave-" + (row[1] + 11)}
            onClick={(event) => ui.activate("settings-leave-" + (row[1] + 11), event)}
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
              data-native-key={"settings-leave-" + (row[1] + 12)}
            >
              <path d={"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"} data-native-key={"settings-leave-" + (row[1] + 13)}></path>
            </svg>
            {ui.text("settings-leave-" + (row[1] + 14), "Remove")}
          </button>
        </td>
      </tr>
    ),
]
