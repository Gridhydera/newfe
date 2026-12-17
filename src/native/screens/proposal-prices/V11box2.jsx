import F from "./F"
import F2 from "./F2"
import { renderOption1, renderOption7 } from "./rows"
import data from "./data.json"

export default function V11box2({ ui }) {
  return (
    <fieldset className={ui.className("proposal-prices-156", "card v11box")} data-native-key="proposal-prices-156">
      {ui.text("proposal-prices-157", "\n              ")}
      <legend
        className={ui.className("proposal-prices-158", "v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="proposal-prices-158"
      >
        <b data-native-key="proposal-prices-159">{ui.text("proposal-prices-160", "Plant")}</b>
        <small data-native-key="proposal-prices-161">
          {ui.text("proposal-prices-162", "industry sets the wording · equipment optional")}
        </small>
        <button
          type={"button"}
          className={ui.className("proposal-prices-163", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="proposal-prices-163"
          onClick={(event) => ui.activate("proposal-prices-163", event)}
        ></button>
      </legend>
      {ui.text("proposal-prices-164", "\n              ")}
      <div className={ui.className("proposal-prices-165", "row")} data-native-key="proposal-prices-165">
        {ui.text("proposal-prices-166", "\n                ")}
        <label className={ui.className("proposal-prices-167", "f")} data-native-key="proposal-prices-167">
          <span data-native-key="proposal-prices-168">{ui.text("proposal-prices-169", "Industry (plant type)")}</span>
          <select
            id={"industry"}
            data-native-key="proposal-prices-170"
            value={ui.value("proposal-prices-170", "asphalt")}
            onChange={(event) => ui.change("proposal-prices-170", event.target.value, event)}
          >
            {data.option1.map((row) => renderOption1[row[0]](ui, row))}
          </select>
        </label>
        {ui.text("proposal-prices-217", "\n                ")}
        <label
          className={ui.className("proposal-prices-218", "f")}
          id={"industryOtherWrap"}
          hidden={true}
          data-native-key="proposal-prices-218"
        >
          <span data-native-key="proposal-prices-219">
            {ui.text("proposal-prices-220", "Industry name ")}
            <i data-native-key="proposal-prices-221">{ui.text("proposal-prices-222", "(optional)")}</i>
          </span>
          <input
            type={"text"}
            id={"industryOther"}
            placeholder={"e.g. Asbestos sheet manufacturing"}
            data-native-key="proposal-prices-223"
            value={ui.value("proposal-prices-223", "")}
            onChange={(event) => ui.change("proposal-prices-223", event.target.value, event)}
          />
        </label>
        {ui.text("proposal-prices-224", "\n                ")}
        <label
          className={ui.className("proposal-prices-225", "f")}
          id={"plantTypeWrap"}
          data-native-key="proposal-prices-225"
        >
          <span data-native-key="proposal-prices-226">
            {ui.text("proposal-prices-227", "Plant type ")}
            <i data-native-key="proposal-prices-228">{ui.text("proposal-prices-229", "(optional)")}</i>
          </span>
          <select
            id={"plantType"}
            data-native-key="proposal-prices-230"
            value={ui.value("proposal-prices-230", "")}
            onChange={(event) => ui.change("proposal-prices-230", event.target.value, event)}
          >
            <option data-native-key="proposal-prices-231">{ui.text("proposal-prices-232", "Not specified")}</option>
            <option data-native-key="proposal-prices-233">{ui.text("proposal-prices-234", "Batch Mix")}</option>
            <option data-native-key="proposal-prices-235">{ui.text("proposal-prices-236", "Drum Mix")}</option>
          </select>
        </label>
        {ui.text("proposal-prices-237", "\n              ")}
      </div>
      {ui.text("proposal-prices-238", "\n              ")}
      <F ui={ui} />
      {ui.text("proposal-prices-270", "\n              ")}
      <F2 ui={ui} />
      {ui.text("proposal-prices-405", "\n              ")}
      <datalist id={"unitList"} data-native-key="proposal-prices-406">
        {data.option7.map((row) => renderOption7[row[0]](ui, row))}
      </datalist>
      {ui.text("proposal-prices-415", "\n              ")}
      <div
        className={ui.className("proposal-prices-416", "row")}
        id={"mobileWrap"}
        style={{ marginTop: "10px" }}
        data-native-key="proposal-prices-416"
      >
        <label className={ui.className("proposal-prices-417", "check f span2")} data-native-key="proposal-prices-417">
          <input
            type={"checkbox"}
            id={"mobile"}
            data-native-key="proposal-prices-418"
            checked={ui.checked("proposal-prices-418", false)}
            onChange={(event) => ui.change("proposal-prices-418", event.target.checked, event)}
          />
          {ui.text("proposal-prices-419", " ")}
          <span data-native-key="proposal-prices-420">
            {ui.text("proposal-prices-421", "Plant moves between project sites ")}
            <span className={ui.className("proposal-prices-422", "muted")} data-native-key="proposal-prices-422">
              {ui.text("proposal-prices-423", "(adds the relocation clause; zero capex only)")}
            </span>
          </span>
        </label>
      </div>
      {ui.text("proposal-prices-424", "\n            ")}
    </fieldset>
  )
}
