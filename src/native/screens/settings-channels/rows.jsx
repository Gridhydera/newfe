// Row renderers for this screen. Each entry in data.json is [variant, keyBase, ...values]:
// `variant` picks the layout below, `keyBase` is the ui key of the row's first element and
// the remaining values fill the cells. Keys are kept identical to the original design.
// These are plain render functions (not components) on purpose: ui.rows() reads the rows' children.

export const renderDivItem1 = [
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("settings-channels-" + row[1], "fl")}
      data-native-key={"settings-channels-" + row[1]}
    >
      <label data-native-key={"settings-channels-" + (row[1] + 1)}>
        {ui.text("settings-channels-" + (row[1] + 2), row[2])}
      </label>
      <input
        className={ui.className("settings-channels-" + (row[1] + 3), "inp")}
        data-k={row[3]}
        data-native-key={"settings-channels-" + (row[1] + 3)}
        value={ui.value("settings-channels-" + (row[1] + 3), row[4])}
        onChange={(event) => ui.change("settings-channels-" + (row[1] + 3), event.target.value, event)}
      />
    </div>
  ),
]

export const renderDtItem2 = [
  (ui, row) => (
    <dt key={row[1]} data-native-key={"settings-channels-" + row[1]}>
      {ui.text("settings-channels-" + (row[1] + 1), row[2])}
    </dt>
  ),
  (ui, row) => (
    <dd key={row[1]} data-native-key={"settings-channels-" + row[1]}>
      {ui.text("settings-channels-" + (row[1] + 1), row[2])}
    </dd>
  ),
]

export const renderTableRow3 = [
  (ui, row) => (
    <tr
      key={row[1]}
      data-native-key={"settings-channels-" + row[1]}
      onClick={(event) => ui.activate("settings-channels-" + row[1], event)}
    >
      <th
        data-native-key={"settings-channels-" + (row[1] + 1)}
        onClick={(event) => ui.activate("settings-channels-" + (row[1] + 1), event)}
      >
        {ui.text("settings-channels-" + (row[1] + 2), "Template")}
      </th>
      <th
        data-native-key={"settings-channels-" + (row[1] + 3)}
        onClick={(event) => ui.activate("settings-channels-" + (row[1] + 3), event)}
      >
        {ui.text("settings-channels-" + (row[1] + 4), "Category")}
      </th>
      <th
        data-native-key={"settings-channels-" + (row[1] + 5)}
        onClick={(event) => ui.activate("settings-channels-" + (row[1] + 5), event)}
      >
        {ui.text("settings-channels-" + (row[1] + 6), "Languages")}
      </th>
      <th
        data-native-key={"settings-channels-" + (row[1] + 7)}
        onClick={(event) => ui.activate("settings-channels-" + (row[1] + 7), event)}
      >
        {ui.text("settings-channels-" + (row[1] + 8), "Used for")}
      </th>
      <th
        data-native-key={"settings-channels-" + (row[1] + 9)}
        onClick={(event) => ui.activate("settings-channels-" + (row[1] + 9), event)}
      >
        {ui.text("settings-channels-" + (row[1] + 10), "Status")}
      </th>
    </tr>
  ),
  (ui, row) =>
    ui.visible("settings-channels-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"settings-channels-" + row[1]}
        onClick={(event) => ui.activate("settings-channels-" + row[1], event)}
      >
        <td data-native-key={"settings-channels-" + (row[1] + 1)}>
          <b
            className={ui.className("settings-channels-" + (row[1] + 2), "mono")}
            data-native-key={"settings-channels-" + (row[1] + 2)}
          >
            {ui.text("settings-channels-" + (row[1] + 3), row[2])}
          </b>
        </td>
        <td data-native-key={"settings-channels-" + (row[1] + 4)}>
          {ui.text("settings-channels-" + (row[1] + 5), "Utility")}
        </td>
        <td data-native-key={"settings-channels-" + (row[1] + 6)}>
          {ui.text("settings-channels-" + (row[1] + 7), row[3])}
        </td>
        <td data-native-key={"settings-channels-" + (row[1] + 8)}>
          {ui.text("settings-channels-" + (row[1] + 9), row[4])}
        </td>
        <td data-native-key={"settings-channels-" + (row[1] + 10)}>
          <span
            className={ui.className("settings-channels-" + (row[1] + 11), row[5])}
            data-native-key={"settings-channels-" + (row[1] + 11)}
          >
            {ui.text("settings-channels-" + (row[1] + 12), row[6])}
          </span>
        </td>
      </tr>
    ),
]

export const renderRectItem4 = [
  (ui, row) => (
    <rect
      key={row[1]}
      x={row[2]}
      y={row[3]}
      width={"7"}
      height={"7"}
      data-native-key={"settings-channels-" + row[1]}
    ></rect>
  ),
]

export const renderPathItem5 = [
  (ui, row) => <path key={row[1]} d={"M3 3v18h18"} data-native-key={"settings-channels-" + row[1]}></path>,
  (ui, row) => (
    <rect
      key={row[1]}
      x={row[2]}
      y={row[3]}
      width={"3"}
      height={row[4]}
      data-native-key={"settings-channels-" + row[1]}
    ></rect>
  ),
]

export const renderDivItem6 = [
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("settings-channels-" + row[1], "fl")}
      data-native-key={"settings-channels-" + row[1]}
    >
      <label data-native-key={"settings-channels-" + (row[1] + 1)}>
        {ui.text("settings-channels-" + (row[1] + 2), row[2])}
      </label>
      <input
        className={ui.className("settings-channels-" + (row[1] + 3), "inp")}
        data-k={row[3]}
        data-native-key={"settings-channels-" + (row[1] + 3)}
        value={ui.value("settings-channels-" + (row[1] + 3), row[4])}
        onChange={(event) => ui.change("settings-channels-" + (row[1] + 3), event.target.value, event)}
      />
    </div>
  ),
]

export const renderDtItem7 = [
  (ui, row) => (
    <dt key={row[1]} data-native-key={"settings-channels-" + row[1]}>
      {ui.text("settings-channels-" + (row[1] + 1), row[2])}
    </dt>
  ),
  (ui, row) => (
    <dd key={row[1]} data-native-key={"settings-channels-" + row[1]}>
      {ui.text("settings-channels-" + (row[1] + 1), row[2])}
    </dd>
  ),
]

export const renderTableRow8 = [
  (ui, row) => (
    <tr
      key={row[1]}
      data-native-key={"settings-channels-" + row[1]}
      onClick={(event) => ui.activate("settings-channels-" + row[1], event)}
    >
      <th
        data-native-key={"settings-channels-" + (row[1] + 1)}
        onClick={(event) => ui.activate("settings-channels-" + (row[1] + 1), event)}
      >
        {ui.text("settings-channels-" + (row[1] + 2), "Template")}
      </th>
      <th
        data-native-key={"settings-channels-" + (row[1] + 3)}
        onClick={(event) => ui.activate("settings-channels-" + (row[1] + 3), event)}
      >
        {ui.text("settings-channels-" + (row[1] + 4), "Category")}
      </th>
      <th
        data-native-key={"settings-channels-" + (row[1] + 5)}
        onClick={(event) => ui.activate("settings-channels-" + (row[1] + 5), event)}
      >
        {ui.text("settings-channels-" + (row[1] + 6), "Languages")}
      </th>
      <th
        data-native-key={"settings-channels-" + (row[1] + 7)}
        onClick={(event) => ui.activate("settings-channels-" + (row[1] + 7), event)}
      >
        {ui.text("settings-channels-" + (row[1] + 8), "Used for")}
      </th>
      <th
        data-native-key={"settings-channels-" + (row[1] + 9)}
        onClick={(event) => ui.activate("settings-channels-" + (row[1] + 9), event)}
      >
        {ui.text("settings-channels-" + (row[1] + 10), "Status")}
      </th>
    </tr>
  ),
  (ui, row) =>
    ui.visible("settings-channels-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"settings-channels-" + row[1]}
        onClick={(event) => ui.activate("settings-channels-" + row[1], event)}
      >
        <td data-native-key={"settings-channels-" + (row[1] + 1)}>
          <b
            className={ui.className("settings-channels-" + (row[1] + 2), "mono")}
            data-native-key={"settings-channels-" + (row[1] + 2)}
          >
            {ui.text("settings-channels-" + (row[1] + 3), row[2])}
          </b>
        </td>
        <td data-native-key={"settings-channels-" + (row[1] + 4)}>
          {ui.text("settings-channels-" + (row[1] + 5), "Utility")}
        </td>
        <td data-native-key={"settings-channels-" + (row[1] + 6)}>
          {ui.text("settings-channels-" + (row[1] + 7), row[3])}
        </td>
        <td data-native-key={"settings-channels-" + (row[1] + 8)}>
          {ui.text("settings-channels-" + (row[1] + 9), row[4])}
        </td>
        <td data-native-key={"settings-channels-" + (row[1] + 10)}>
          <span
            className={ui.className("settings-channels-" + (row[1] + 11), row[5])}
            data-native-key={"settings-channels-" + (row[1] + 11)}
          >
            {ui.text("settings-channels-" + (row[1] + 12), row[6])}
          </span>
        </td>
      </tr>
    ),
]
