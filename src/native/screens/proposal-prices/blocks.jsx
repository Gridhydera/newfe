import { renderOption3, renderOption4, renderOption5, renderOption6 } from "./rows"
import data from "./data.json"

// Table bodies and other blocks that ui.rows() / ui.boardColumn() read element by element.
// They are plain render functions (not components) so those helpers still see the real <tr>/<div> elements.

export function renderTrBlock(ui) {
  return (
    <tr
      data-i={"0"}
      data-native-key="proposal-prices-298"
      onClick={(event) => ui.activate("proposal-prices-298", event)}
    >
      <td data-native-key="proposal-prices-299">
        <select
          data-k={"eq"}
          aria-label={"Equipment 1"}
          data-native-key="proposal-prices-300"
          value={ui.value("proposal-prices-300", "dryerdrum")}
          onChange={(event) => ui.change("proposal-prices-300", event.target.value, event)}
        >
          <optgroup label={"Typical for asphalt / hot mix plant"} data-native-key="proposal-prices-301">
            <option data-native-key="proposal-prices-302">
              {ui.text("proposal-prices-303", "Asphalt dryer drum burner")}
            </option>
            <option data-native-key="proposal-prices-304">
              {ui.text("proposal-prices-305", "Thermic fluid heater")}
            </option>
            <option data-native-key="proposal-prices-306">
              {ui.text("proposal-prices-307", "Bitumen heater / decanter")}
            </option>
          </optgroup>
          <optgroup label={"Steam and heat transfer"} data-native-key="proposal-prices-308">
            {data.option3.map((row) => renderOption3[row[0]](ui, row))}
          </optgroup>
          <optgroup label={"Furnaces and metal heating"} data-native-key="proposal-prices-319">
            {data.option4.map((row) => renderOption4[row[0]](ui, row))}
          </optgroup>
          <optgroup label={"Kilns, dryers and glass"} data-native-key="proposal-prices-342">
            {data.option5.map((row) => renderOption5[row[0]](ui, row))}
          </optgroup>
          <optgroup label={"Ovens and process heating"} data-native-key="proposal-prices-357">
            {data.option6.map((row) => renderOption6[row[0]](ui, row))}
          </optgroup>
          <optgroup label={"Not in the list"} data-native-key="proposal-prices-380">
            <option data-native-key="proposal-prices-381">
              {ui.text("proposal-prices-382", "Other equipment (type it)")}
            </option>
          </optgroup>
        </select>
        <input
          type={"text"}
          data-k={"other"}
          placeholder={"Name the equipment"}
          aria-label={"Equipment name 1"}
          hidden={true}
          data-native-key="proposal-prices-383"
          value={ui.value("proposal-prices-383", "")}
          onChange={(event) => ui.change("proposal-prices-383", event.target.value, event)}
        />
      </td>
      <td data-native-key="proposal-prices-384">
        <input
          type={"number"}
          data-k={"qty"}
          placeholder={"1"}
          min={"0"}
          step={"any"}
          inputMode={"decimal"}
          aria-label={"Quantity 1"}
          data-native-key="proposal-prices-385"
          value={ui.value("proposal-prices-385", "")}
          onChange={(event) => ui.change("proposal-prices-385", event.target.value, event)}
        />
      </td>
      <td data-native-key="proposal-prices-386">
        <input
          type={"number"}
          data-k={"cap"}
          placeholder={"optional"}
          min={"0"}
          step={"any"}
          inputMode={"decimal"}
          aria-label={"Capacity 1"}
          data-native-key="proposal-prices-387"
          value={ui.value("proposal-prices-387", "")}
          onChange={(event) => ui.change("proposal-prices-387", event.target.value, event)}
        />
      </td>
      <td data-native-key="proposal-prices-388">
        <input
          type={"text"}
          data-k={"unit"}
          placeholder={"TPH"}
          aria-label={"Unit 1"}
          list={"unitList"}
          data-native-key="proposal-prices-389"
          value={ui.value("proposal-prices-389", "")}
          onChange={(event) => ui.change("proposal-prices-389", event.target.value, event)}
        />
      </td>
      <td data-native-key="proposal-prices-390">
        <input
          type={"text"}
          data-k={"make"}
          placeholder={"optional"}
          aria-label={"Make 1"}
          data-native-key="proposal-prices-391"
          value={ui.value("proposal-prices-391", "")}
          onChange={(event) => ui.change("proposal-prices-391", event.target.value, event)}
        />
      </td>
      <td data-native-key="proposal-prices-392">
        <input
          type={"number"}
          data-k={"lpd"}
          placeholder={"optional"}
          min={"0"}
          step={"any"}
          inputMode={"decimal"}
          aria-label={"Fuel use litres per day 1"}
          data-native-key="proposal-prices-393"
          value={ui.value("proposal-prices-393", "")}
          onChange={(event) => ui.change("proposal-prices-393", event.target.value, event)}
        />
      </td>
      <td data-native-key="proposal-prices-394">
        <button
          type={"button"}
          className={ui.className("proposal-prices-395", "btn small ghost danger")}
          title={"Remove equipment"}
          data-rmeq={"0"}
          aria-label={"Remove equipment 1"}
          data-native-key="proposal-prices-395"
          onClick={(event) => ui.activate("proposal-prices-395", event)}
        >
          {ui.text("proposal-prices-396", "✕")}
        </button>
      </td>
    </tr>
  )
}
