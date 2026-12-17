import { renderOption3, renderOption4, renderOption5, renderOption6 } from "./rows"
import data from "./data.json"

// Table bodies and other blocks that ui.rows() / ui.boardColumn() read element by element.
// They are plain render functions (not components) so those helpers still see the real <tr>/<div> elements.

export function renderTrBlock(ui) {
  return (
    <tr data-i={"0"} data-native-key="proposal-saved-298" onClick={(event) => ui.activate("proposal-saved-298", event)}>
      <td data-native-key="proposal-saved-299">
        <select
          data-k={"eq"}
          aria-label={"Equipment 1"}
          data-native-key="proposal-saved-300"
          value={ui.value("proposal-saved-300", "dryerdrum")}
          onChange={(event) => ui.change("proposal-saved-300", event.target.value, event)}
        >
          <optgroup label={"Typical for asphalt / hot mix plant"} data-native-key="proposal-saved-301">
            <option data-native-key="proposal-saved-302">
              {ui.text("proposal-saved-303", "Asphalt dryer drum burner")}
            </option>
            <option data-native-key="proposal-saved-304">
              {ui.text("proposal-saved-305", "Thermic fluid heater")}
            </option>
            <option data-native-key="proposal-saved-306">
              {ui.text("proposal-saved-307", "Bitumen heater / decanter")}
            </option>
          </optgroup>
          <optgroup label={"Steam and heat transfer"} data-native-key="proposal-saved-308">
            {data.option3.map((row) => renderOption3[row[0]](ui, row))}
          </optgroup>
          <optgroup label={"Furnaces and metal heating"} data-native-key="proposal-saved-319">
            {data.option4.map((row) => renderOption4[row[0]](ui, row))}
          </optgroup>
          <optgroup label={"Kilns, dryers and glass"} data-native-key="proposal-saved-342">
            {data.option5.map((row) => renderOption5[row[0]](ui, row))}
          </optgroup>
          <optgroup label={"Ovens and process heating"} data-native-key="proposal-saved-357">
            {data.option6.map((row) => renderOption6[row[0]](ui, row))}
          </optgroup>
          <optgroup label={"Not in the list"} data-native-key="proposal-saved-380">
            <option data-native-key="proposal-saved-381">
              {ui.text("proposal-saved-382", "Other equipment (type it)")}
            </option>
          </optgroup>
        </select>
        <input
          type={"text"}
          data-k={"other"}
          placeholder={"Name the equipment"}
          aria-label={"Equipment name 1"}
          hidden={true}
          data-native-key="proposal-saved-383"
          value={ui.value("proposal-saved-383", "")}
          onChange={(event) => ui.change("proposal-saved-383", event.target.value, event)}
        />
      </td>
      <td data-native-key="proposal-saved-384">
        <input
          type={"number"}
          data-k={"qty"}
          placeholder={"1"}
          min={"0"}
          step={"any"}
          inputMode={"decimal"}
          aria-label={"Quantity 1"}
          data-native-key="proposal-saved-385"
          value={ui.value("proposal-saved-385", "")}
          onChange={(event) => ui.change("proposal-saved-385", event.target.value, event)}
        />
      </td>
      <td data-native-key="proposal-saved-386">
        <input
          type={"number"}
          data-k={"cap"}
          placeholder={"optional"}
          min={"0"}
          step={"any"}
          inputMode={"decimal"}
          aria-label={"Capacity 1"}
          data-native-key="proposal-saved-387"
          value={ui.value("proposal-saved-387", "")}
          onChange={(event) => ui.change("proposal-saved-387", event.target.value, event)}
        />
      </td>
      <td data-native-key="proposal-saved-388">
        <input
          type={"text"}
          data-k={"unit"}
          placeholder={"TPH"}
          aria-label={"Unit 1"}
          list={"unitList"}
          data-native-key="proposal-saved-389"
          value={ui.value("proposal-saved-389", "")}
          onChange={(event) => ui.change("proposal-saved-389", event.target.value, event)}
        />
      </td>
      <td data-native-key="proposal-saved-390">
        <input
          type={"text"}
          data-k={"make"}
          placeholder={"optional"}
          aria-label={"Make 1"}
          data-native-key="proposal-saved-391"
          value={ui.value("proposal-saved-391", "")}
          onChange={(event) => ui.change("proposal-saved-391", event.target.value, event)}
        />
      </td>
      <td data-native-key="proposal-saved-392">
        <input
          type={"number"}
          data-k={"lpd"}
          placeholder={"optional"}
          min={"0"}
          step={"any"}
          inputMode={"decimal"}
          aria-label={"Fuel use litres per day 1"}
          data-native-key="proposal-saved-393"
          value={ui.value("proposal-saved-393", "")}
          onChange={(event) => ui.change("proposal-saved-393", event.target.value, event)}
        />
      </td>
      <td data-native-key="proposal-saved-394">
        <button
          type={"button"}
          className={ui.className("proposal-saved-395", "btn small ghost danger")}
          title={"Remove equipment"}
          data-rmeq={"0"}
          aria-label={"Remove equipment 1"}
          data-native-key="proposal-saved-395"
          onClick={(event) => ui.activate("proposal-saved-395", event)}
        >
          {ui.text("proposal-saved-396", "✕")}
        </button>
      </td>
    </tr>
  )
}
