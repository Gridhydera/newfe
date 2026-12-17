// Row renderers for this screen. Each entry in data.json is [variant, keyBase, ...values]:
// `variant` picks the layout below, `keyBase` is the ui key of the row's first element and
// the remaining values fill the cells. Keys are kept identical to the original design.
// These are plain render functions (not components) on purpose: ui.rows() reads the rows' children.

export const renderOption1 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"proposal-prices-" + row[1]}>
      {ui.text("proposal-prices-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderHeaderCell2 = [
  (ui, row) => (
    <th
      key={row[1]}
      data-native-key={"proposal-prices-" + row[1]}
      onClick={(event) => ui.activate("proposal-prices-" + row[1], event)}
    >
      {ui.text("proposal-prices-" + (row[1] + 1), "Equipment")}
    </th>
  ),
  (ui, row) => (
    <th
      key={row[1]}
      style={{ width: row[2] }}
      data-native-key={"proposal-prices-" + row[1]}
      onClick={(event) => ui.activate("proposal-prices-" + row[1], event)}
    >
      {ui.text("proposal-prices-" + (row[1] + 1), row[3])}
    </th>
  ),
  (ui, row) => (
    <th
      key={row[1]}
      style={{ width: "40px" }}
      data-native-key={"proposal-prices-" + row[1]}
      onClick={(event) => ui.activate("proposal-prices-" + row[1], event)}
    ></th>
  ),
]

export const renderOption3 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"proposal-prices-" + row[1]}>
      {ui.text("proposal-prices-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderOption4 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"proposal-prices-" + row[1]}>
      {ui.text("proposal-prices-" + (row[1] + 1), row[2])}
    </option>
  ),
  (ui, row) => (
    <option key={row[1]} data-native-key={"proposal-prices-" + row[1]}>
      {ui.text("proposal-prices-" + (row[1] + 1), "Heat-treatment furnace (hardening, annealing, tempering)")}
    </option>
  ),
]

export const renderOption5 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"proposal-prices-" + row[1]}>
      {ui.text("proposal-prices-" + (row[1] + 1), "Kiln (tunnel, roller or shuttle)")}
    </option>
  ),
  (ui, row) => (
    <option key={row[1]} data-native-key={"proposal-prices-" + row[1]}>
      {ui.text("proposal-prices-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderOption6 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"proposal-prices-" + row[1]}>
      {ui.text("proposal-prices-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderOption7 = [(ui, row) => <option key={row[1]} data-native-key={"proposal-prices-" + row[1]}></option>]

export const renderDivItem8 = [
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("proposal-prices-" + row[1], "sz-tile")}
      data-native-key={"proposal-prices-" + row[1]}
    >
      <b data-native-key={"proposal-prices-" + (row[1] + 1)}>{ui.text("proposal-prices-" + (row[1] + 2), row[2])}</b>
      <span data-native-key={"proposal-prices-" + (row[1] + 3)}>
        {ui.text("proposal-prices-" + (row[1] + 4), row[3])}
      </span>
    </div>
  ),
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("proposal-prices-" + row[1], "sz-tile")}
      data-native-key={"proposal-prices-" + row[1]}
    >
      <b data-native-key={"proposal-prices-" + (row[1] + 1)}>{ui.text("proposal-prices-" + (row[1] + 2), row[2])}</b>
      <span data-native-key={"proposal-prices-" + (row[1] + 3)}>
        {ui.text("proposal-prices-" + (row[1] + 4), row[3])}
      </span>
    </div>
  ),
]

export const renderTableRow9 = [
  (ui, row) =>
    ui.visible("proposal-prices-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("proposal-prices-" + row[1], "")}
        data-native-key={"proposal-prices-" + row[1]}
        onClick={(event) => ui.activate("proposal-prices-" + row[1], event)}
      >
        <td data-native-key={"proposal-prices-" + (row[1] + 1)}>
          <textarea
            data-k={"item"}
            rows={"1"}
            aria-label={row[2]}
            style={{ height: "34px" }}
            data-native-key={"proposal-prices-" + (row[1] + 2)}
            value={ui.value("proposal-prices-" + (row[1] + 2), "")}
            onChange={(event) => ui.change("proposal-prices-" + (row[1] + 2), event.target.value, event)}
          ></textarea>
        </td>
        <td data-native-key={"proposal-prices-" + (row[1] + 3)}>
          <input
            type={"text"}
            data-k={"qty"}
            aria-label={row[3]}
            data-native-key={"proposal-prices-" + (row[1] + 4)}
            value={ui.value("proposal-prices-" + (row[1] + 4), "")}
            onChange={(event) => ui.change("proposal-prices-" + (row[1] + 4), event.target.value, event)}
          />
        </td>
        <td data-native-key={"proposal-prices-" + (row[1] + 5)}>
          <input
            type={"number"}
            step={"0.01"}
            min={"0"}
            inputMode={"decimal"}
            placeholder={"0"}
            data-k={"amount"}
            aria-label={row[4]}
            data-native-key={"proposal-prices-" + (row[1] + 6)}
            value={ui.value("proposal-prices-" + (row[1] + 6), "")}
            onChange={(event) => ui.change("proposal-prices-" + (row[1] + 6), event.target.value, event)}
          />
        </td>
        <td data-native-key={"proposal-prices-" + (row[1] + 7)}>
          <select
            data-k={"gst"}
            aria-label={row[5]}
            data-native-key={"proposal-prices-" + (row[1] + 8)}
            value={ui.value("proposal-prices-" + (row[1] + 8), "18")}
            onChange={(event) => ui.change("proposal-prices-" + (row[1] + 8), event.target.value, event)}
          >
            <option data-native-key={"proposal-prices-" + (row[1] + 9)}>
              {ui.text("proposal-prices-" + (row[1] + 10), "18%")}
            </option>
            <option data-native-key={"proposal-prices-" + (row[1] + 11)}>
              {ui.text("proposal-prices-" + (row[1] + 12), "5%")}
            </option>
          </select>
        </td>
        <td data-native-key={"proposal-prices-" + (row[1] + 13)}>
          <button
            type={"button"}
            className={ui.className("proposal-prices-" + (row[1] + 14), "btn small ghost danger")}
            title={"Remove line"}
            aria-label={row[6]}
            data-rm={row[7]}
            data-native-key={"proposal-prices-" + (row[1] + 14)}
            onClick={(event) => ui.activate("proposal-prices-" + (row[1] + 14), event)}
          >
            {ui.text("proposal-prices-" + (row[1] + 15), "✕")}
          </button>
        </td>
      </tr>
    ),
]

export const renderDivItem10 = [
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("proposal-prices-" + row[1], "kpi")}
      data-native-key={"proposal-prices-" + row[1]}
    >
      <b data-native-key={"proposal-prices-" + (row[1] + 1)}>{ui.text("proposal-prices-" + (row[1] + 2), "—")}</b>
      <span data-native-key={"proposal-prices-" + (row[1] + 3)}>
        {ui.text("proposal-prices-" + (row[1] + 4), row[2])}
      </span>
    </div>
  ),
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("proposal-prices-" + row[1], "kpi")}
      data-native-key={"proposal-prices-" + row[1]}
    >
      <b data-native-key={"proposal-prices-" + (row[1] + 1)}>{ui.text("proposal-prices-" + (row[1] + 2), "—")}</b>
      <span data-native-key={"proposal-prices-" + (row[1] + 3)}>
        {ui.text("proposal-prices-" + (row[1] + 4), "manifolds · 18 cylinders of 425 kg · 3 vaporisers")}
      </span>
    </div>
  ),
]

export const renderHeaderCell11 = [
  (ui, row) => (
    <th
      key={row[1]}
      style={{ width: "170px" }}
      data-native-key={"proposal-prices-" + row[1]}
      onClick={(event) => ui.activate("proposal-prices-" + row[1], event)}
    >
      {ui.text("proposal-prices-" + (row[1] + 1), row[2])}
    </th>
  ),
  (ui, row) => (
    <th
      key={row[1]}
      data-native-key={"proposal-prices-" + row[1]}
      onClick={(event) => ui.activate("proposal-prices-" + row[1], event)}
    >
      {ui.text("proposal-prices-" + (row[1] + 1), row[2])}
    </th>
  ),
  (ui, row) => (
    <th
      key={row[1]}
      style={{ width: "70px" }}
      data-native-key={"proposal-prices-" + row[1]}
      onClick={(event) => ui.activate("proposal-prices-" + row[1], event)}
    ></th>
  ),
]

export const renderTableRow12 = [
  (ui, row) =>
    ui.visible("proposal-prices-" + row[1]) && (
      <tr
        key={row[1]}
        data-month={row[2]}
        data-native-key={"proposal-prices-" + row[1]}
        onClick={(event) => ui.activate("proposal-prices-" + row[1], event)}
      >
        <td data-native-key={"proposal-prices-" + (row[1] + 1)}>
          <input
            type={"month"}
            data-k={"month"}
            aria-label={"Month"}
            data-native-key={"proposal-prices-" + (row[1] + 2)}
            value={ui.value("proposal-prices-" + (row[1] + 2), "")}
            onChange={(event) => ui.change("proposal-prices-" + (row[1] + 2), event.target.value, event)}
          />
        </td>
        <td data-native-key={"proposal-prices-" + (row[1] + 3)}>
          <input
            type={"date"}
            data-k={"date"}
            aria-label={row[3]}
            data-native-key={"proposal-prices-" + (row[1] + 4)}
            value={ui.value("proposal-prices-" + (row[1] + 4), "")}
            onChange={(event) => ui.change("proposal-prices-" + (row[1] + 4), event.target.value, event)}
          />
        </td>
        <td data-native-key={"proposal-prices-" + (row[1] + 5)}>
          <input
            type={"number"}
            step={"0.01"}
            inputMode={"decimal"}
            data-k={"FO"}
            aria-label={row[4]}
            data-native-key={"proposal-prices-" + (row[1] + 6)}
            value={ui.value("proposal-prices-" + (row[1] + 6), "")}
            onChange={(event) => ui.change("proposal-prices-" + (row[1] + 6), event.target.value, event)}
          />
        </td>
        <td data-native-key={"proposal-prices-" + (row[1] + 7)}>
          <input
            type={"number"}
            step={"0.01"}
            inputMode={"decimal"}
            data-k={"LDO"}
            aria-label={row[5]}
            data-native-key={"proposal-prices-" + (row[1] + 8)}
            value={ui.value("proposal-prices-" + (row[1] + 8), "")}
            onChange={(event) => ui.change("proposal-prices-" + (row[1] + 8), event.target.value, event)}
          />
        </td>
        <td data-native-key={"proposal-prices-" + (row[1] + 9)}>
          <input
            type={"number"}
            step={"0.01"}
            inputMode={"decimal"}
            data-k={"HSD"}
            aria-label={row[6]}
            className={ui.className("proposal-prices-" + (row[1] + 10), "missing")}
            data-native-key={"proposal-prices-" + (row[1] + 10)}
            value={ui.value("proposal-prices-" + (row[1] + 10), "")}
            onChange={(event) => ui.change("proposal-prices-" + (row[1] + 10), event.target.value, event)}
          />
        </td>
        <td data-native-key={"proposal-prices-" + (row[1] + 11)}>
          <input
            type={"number"}
            step={"0.01"}
            inputMode={"decimal"}
            data-k={"LPG"}
            aria-label={row[7]}
            data-native-key={"proposal-prices-" + (row[1] + 12)}
            value={ui.value("proposal-prices-" + (row[1] + 12), "")}
            onChange={(event) => ui.change("proposal-prices-" + (row[1] + 12), event.target.value, event)}
          />
        </td>
        <td data-native-key={"proposal-prices-" + (row[1] + 13)}>
          <button
            type={"button"}
            className={ui.className("proposal-prices-" + (row[1] + 14), "btn small ghost danger")}
            data-del={row[8]}
            data-native-key={"proposal-prices-" + (row[1] + 14)}
            onClick={(event) => ui.activate("proposal-prices-" + (row[1] + 14), event)}
          >
            {ui.text("proposal-prices-" + (row[1] + 15), "Remove")}
          </button>
        </td>
      </tr>
    ),
]

export const renderLabelItem13 = [
  (ui, row) => (
    <label
      key={row[1]}
      className={ui.className("proposal-prices-" + row[1], "f")}
      data-native-key={"proposal-prices-" + row[1]}
    >
      <span data-native-key={"proposal-prices-" + (row[1] + 1)}>
        {ui.text("proposal-prices-" + (row[1] + 2), row[2])}
      </span>
      <input
        type={"number"}
        step={"any"}
        data-key={row[3]}
        id={row[4]}
        data-native-key={"proposal-prices-" + (row[1] + 3)}
        value={ui.value("proposal-prices-" + (row[1] + 3), "")}
        onChange={(event) => ui.change("proposal-prices-" + (row[1] + 3), event.target.value, event)}
      />
    </label>
  ),
]
