// Row renderers for this screen. Each entry in data.json is [variant, keyBase, ...values]:
// `variant` picks the layout below, `keyBase` is the ui key of the row's first element and
// the remaining values fill the cells. Keys are kept identical to the original design.
// These are plain render functions (not components) on purpose: ui.rows() reads the rows' children.

export const renderHeaderCell1 = [
  (ui, row) => (
    <th
      key={row[1]}
      className={ui.className("overview-" + row[1], "gs-h")}
      tabIndex={"0"}
      title={row[2]}
      aria-sort={"none"}
      data-native-key={"overview-" + row[1]}
      onClick={(event) => ui.activate("overview-" + row[1], event)}
    >
      {ui.text("overview-" + (row[1] + 1), row[3])}
    </th>
  ),
]

export const renderTableRow2 = [
  (ui, row) =>
    ui.visible("overview-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"overview-" + row[1]}
        onClick={(event) => ui.activate("overview-" + row[1], event)}
      >
        <td data-native-key={"overview-" + (row[1] + 1)}>
          <b data-native-key={"overview-" + (row[1] + 2)}>{ui.text("overview-" + (row[1] + 3), row[2])}</b>
        </td>
        <td
          className={ui.className("overview-" + (row[1] + 4), "mono nowrap")}
          data-native-key={"overview-" + (row[1] + 4)}
        >
          {ui.text("overview-" + (row[1] + 5), row[3])}
        </td>
        <td data-native-key={"overview-" + (row[1] + 6)}>{ui.text("overview-" + (row[1] + 7), row[4])}</td>
        <td data-native-key={"overview-" + (row[1] + 8)}>{ui.text("overview-" + (row[1] + 9), row[5])}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("overview-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"overview-" + row[1]}
        onClick={(event) => ui.activate("overview-" + row[1], event)}
      >
        <td data-native-key={"overview-" + (row[1] + 1)}>
          <b data-native-key={"overview-" + (row[1] + 2)}>{ui.text("overview-" + (row[1] + 3), row[2])}</b>
        </td>
        <td
          className={ui.className("overview-" + (row[1] + 4), "mono nowrap")}
          data-native-key={"overview-" + (row[1] + 4)}
        >
          {ui.text("overview-" + (row[1] + 5), row[3])}
        </td>
        <td data-native-key={"overview-" + (row[1] + 6)}>{ui.text("overview-" + (row[1] + 7), row[4])}</td>
        <td data-native-key={"overview-" + (row[1] + 8)}>{ui.text("overview-" + (row[1] + 9), row[5])}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("overview-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"overview-" + row[1]}
        onClick={(event) => ui.activate("overview-" + row[1], event)}
      >
        <td data-native-key={"overview-" + (row[1] + 1)}>
          <b data-native-key={"overview-" + (row[1] + 2)}>{ui.text("overview-" + (row[1] + 3), row[2])}</b>
        </td>
        <td
          className={ui.className("overview-" + (row[1] + 4), "mono nowrap")}
          data-native-key={"overview-" + (row[1] + 4)}
        >
          {ui.text("overview-" + (row[1] + 5), row[3])}
        </td>
        <td data-native-key={"overview-" + (row[1] + 6)}>{ui.text("overview-" + (row[1] + 7), "no")}</td>
        <td data-native-key={"overview-" + (row[1] + 8)}>{ui.text("overview-" + (row[1] + 9), row[4])}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("overview-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"overview-" + row[1]}
        onClick={(event) => ui.activate("overview-" + row[1], event)}
      >
        <td data-native-key={"overview-" + (row[1] + 1)}>
          <b data-native-key={"overview-" + (row[1] + 2)}>{ui.text("overview-" + (row[1] + 3), row[2])}</b>
        </td>
        <td
          className={ui.className("overview-" + (row[1] + 4), "mono nowrap")}
          data-native-key={"overview-" + (row[1] + 4)}
        >
          {ui.text("overview-" + (row[1] + 5), row[3])}
        </td>
        <td data-native-key={"overview-" + (row[1] + 6)}>{ui.text("overview-" + (row[1] + 7), "no")}</td>
        <td data-native-key={"overview-" + (row[1] + 8)}>{ui.text("overview-" + (row[1] + 9), row[4])}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("overview-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"overview-" + row[1]}
        onClick={(event) => ui.activate("overview-" + row[1], event)}
      >
        <td data-native-key={"overview-" + (row[1] + 1)}>
          <b data-native-key={"overview-" + (row[1] + 2)}>{ui.text("overview-" + (row[1] + 3), row[2])}</b>
        </td>
        <td
          className={ui.className("overview-" + (row[1] + 4), "mono nowrap")}
          data-native-key={"overview-" + (row[1] + 4)}
        >
          {ui.text("overview-" + (row[1] + 5), row[3])}
        </td>
        <td data-native-key={"overview-" + (row[1] + 6)}>{ui.text("overview-" + (row[1] + 7), "yes, to check out")}</td>
        <td data-native-key={"overview-" + (row[1] + 8)}>{ui.text("overview-" + (row[1] + 9), row[4])}</td>
      </tr>
    ),
]

export const renderHeaderCell3 = [
  (ui, row) => (
    <th
      key={row[1]}
      className={ui.className("overview-" + row[1], "gs-h")}
      tabIndex={"0"}
      title={row[2]}
      aria-sort={"none"}
      data-native-key={"overview-" + row[1]}
      onClick={(event) => ui.activate("overview-" + row[1], event)}
    >
      {ui.text("overview-" + (row[1] + 1), row[3])}
    </th>
  ),
]

export const renderTableRow4 = [
  (ui, row) =>
    ui.visible("overview-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"overview-" + row[1]}
        onClick={(event) => ui.activate("overview-" + row[1], event)}
      >
        <td data-native-key={"overview-" + (row[1] + 1)}>
          <b data-native-key={"overview-" + (row[1] + 2)}>{ui.text("overview-" + (row[1] + 3), row[2])}</b>
        </td>
        <td
          className={ui.className("overview-" + (row[1] + 4), "mono nowrap")}
          data-native-key={"overview-" + (row[1] + 4)}
        >
          {ui.text("overview-" + (row[1] + 5), row[3])}
        </td>
        <td data-native-key={"overview-" + (row[1] + 6)}>{ui.text("overview-" + (row[1] + 7), row[4])}</td>
        <td data-native-key={"overview-" + (row[1] + 8)}>{ui.text("overview-" + (row[1] + 9), row[5])}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("overview-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"overview-" + row[1]}
        onClick={(event) => ui.activate("overview-" + row[1], event)}
      >
        <td data-native-key={"overview-" + (row[1] + 1)}>
          <b data-native-key={"overview-" + (row[1] + 2)}>{ui.text("overview-" + (row[1] + 3), row[2])}</b>
        </td>
        <td
          className={ui.className("overview-" + (row[1] + 4), "mono nowrap")}
          data-native-key={"overview-" + (row[1] + 4)}
        >
          {ui.text("overview-" + (row[1] + 5), row[3])}
        </td>
        <td data-native-key={"overview-" + (row[1] + 6)}>{ui.text("overview-" + (row[1] + 7), row[4])}</td>
        <td data-native-key={"overview-" + (row[1] + 8)}>{ui.text("overview-" + (row[1] + 9), row[5])}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("overview-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"overview-" + row[1]}
        onClick={(event) => ui.activate("overview-" + row[1], event)}
      >
        <td data-native-key={"overview-" + (row[1] + 1)}>
          <b data-native-key={"overview-" + (row[1] + 2)}>{ui.text("overview-" + (row[1] + 3), row[2])}</b>
        </td>
        <td
          className={ui.className("overview-" + (row[1] + 4), "mono nowrap")}
          data-native-key={"overview-" + (row[1] + 4)}
        >
          {ui.text("overview-" + (row[1] + 5), row[3])}
        </td>
        <td data-native-key={"overview-" + (row[1] + 6)}>{ui.text("overview-" + (row[1] + 7), "no")}</td>
        <td data-native-key={"overview-" + (row[1] + 8)}></td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("overview-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"overview-" + row[1]}
        onClick={(event) => ui.activate("overview-" + row[1], event)}
      >
        <td data-native-key={"overview-" + (row[1] + 1)}>
          <b data-native-key={"overview-" + (row[1] + 2)}>{ui.text("overview-" + (row[1] + 3), row[2])}</b>
        </td>
        <td
          className={ui.className("overview-" + (row[1] + 4), "mono nowrap")}
          data-native-key={"overview-" + (row[1] + 4)}
        >
          {ui.text("overview-" + (row[1] + 5), row[3])}
        </td>
        <td data-native-key={"overview-" + (row[1] + 6)}>{ui.text("overview-" + (row[1] + 7), "no")}</td>
        <td data-native-key={"overview-" + (row[1] + 8)}>{ui.text("overview-" + (row[1] + 9), row[4])}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("overview-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"overview-" + row[1]}
        onClick={(event) => ui.activate("overview-" + row[1], event)}
      >
        <td data-native-key={"overview-" + (row[1] + 1)}>
          <b data-native-key={"overview-" + (row[1] + 2)}>{ui.text("overview-" + (row[1] + 3), "Bank details")}</b>
        </td>
        <td
          className={ui.className("overview-" + (row[1] + 4), "mono nowrap")}
          data-native-key={"overview-" + (row[1] + 4)}
        >
          {ui.text("overview-" + (row[1] + 5), "text")}
        </td>
        <td data-native-key={"overview-" + (row[1] + 6)}>{ui.text("overview-" + (row[1] + 7), "no")}</td>
        <td data-native-key={"overview-" + (row[1] + 8)}>
          {ui.text("overview-" + (row[1] + 9), "Admin-only visibility")}
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("overview-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"overview-" + row[1]}
        onClick={(event) => ui.activate("overview-" + row[1], event)}
      >
        <td data-native-key={"overview-" + (row[1] + 1)}>
          <b data-native-key={"overview-" + (row[1] + 2)}>{ui.text("overview-" + (row[1] + 3), row[2])}</b>
        </td>
        <td
          className={ui.className("overview-" + (row[1] + 4), "mono nowrap")}
          data-native-key={"overview-" + (row[1] + 4)}
        >
          {ui.text("overview-" + (row[1] + 5), row[3])}
        </td>
        <td data-native-key={"overview-" + (row[1] + 6)}>{ui.text("overview-" + (row[1] + 7), row[4])}</td>
        <td data-native-key={"overview-" + (row[1] + 8)}>{ui.text("overview-" + (row[1] + 9), row[5])}</td>
      </tr>
    ),
]
