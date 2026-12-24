import F from "./F"
import { renderOption1, renderOption7 } from "./rows"
import data from "./data.json"

export default function V11box2({ ui }) {
  return (
    <fieldset className={ui.className("proposal-156", "card v11box")} data-native-key="proposal-156">
      {ui.text("proposal-157", "\n              ")}
      <legend
        className={ui.className("proposal-158", "v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="proposal-158"
      >
        <b data-native-key="proposal-159">{ui.text("proposal-160", "Plant")}</b>
        <small data-native-key="proposal-161">
          {ui.text("proposal-162", "industry sets the wording · equipment optional")}
        </small>
        <button
          type={"button"}
          className={ui.className("proposal-163", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="proposal-163"
          onClick={(event) => ui.activate("proposal-163", event)}
        ></button>
      </legend>
      {ui.text("proposal-164", "\n              ")}
      <div className={ui.className("proposal-165", "row")} data-native-key="proposal-165">
        {ui.text("proposal-166", "\n                ")}
        <label className={ui.className("proposal-167", "f")} data-native-key="proposal-167">
          <span data-native-key="proposal-168">{ui.text("proposal-169", "Industry (plant type)")}</span>
          <select
            id={"industry"}
            data-native-key="proposal-170"
            value={ui.value("proposal-170", "asphalt")}
            onChange={(event) => ui.change("proposal-170", event.target.value, event)}
          >
            {data.option1.map((row) => renderOption1[row[0]](ui, row))}
          </select>
        </label>
        {ui.text("proposal-217", "\n                ")}
        <label
          className={ui.className("proposal-218", "f")}
          id={"industryOtherWrap"}
          hidden={ui.value("proposal-170", "") !== "Other industry (type it)"}
          data-native-key="proposal-218"
        >
          <span data-native-key="proposal-219">
            {ui.text("proposal-220", "Industry name ")}
            <i data-native-key="proposal-221">{ui.text("proposal-222", "(optional)")}</i>
          </span>
          <input
            type={"text"}
            id={"industryOther"}
            placeholder={"e.g. Asbestos sheet manufacturing"}
            data-native-key="proposal-223"
            value={ui.value("proposal-223", "")}
            onChange={(event) => ui.change("proposal-223", event.target.value, event)}
          />
        </label>
        {ui.text("proposal-224", "\n                ")}
        <label className={ui.className("proposal-225", "f")} id={"plantTypeWrap"} data-native-key="proposal-225">
          <span data-native-key="proposal-226">
            {ui.text("proposal-227", "Plant type ")}
            <i data-native-key="proposal-228">{ui.text("proposal-229", "(optional)")}</i>
          </span>
          <select
            id={"plantType"}
            data-native-key="proposal-230"
            value={ui.value("proposal-230", "")}
            onChange={(event) => ui.change("proposal-230", event.target.value, event)}
          >
            <option data-native-key="proposal-231">{ui.text("proposal-232", "Not specified")}</option>
            <option data-native-key="proposal-233">{ui.text("proposal-234", "Batch Mix")}</option>
            <option data-native-key="proposal-235">{ui.text("proposal-236", "Drum Mix")}</option>
          </select>
        </label>
        {ui.text("proposal-237", "\n              ")}
      </div>
      {ui.text("proposal-238", "\n              ")}
      <div className={ui.className("proposal-239", "f")} style={{ marginTop: "12px" }} data-native-key="proposal-239">
        <span data-native-key="proposal-240">{ui.text("proposal-241", "Fuel the plant runs on today")}</span>
        {ui.text("proposal-242", "\n                ")}
        <div className={ui.className("proposal-243", "segs")} id={"fuelSegs"} data-native-key="proposal-243">
          {ui.text("proposal-244", "\n                  ")}
          <label className={ui.className("proposal-245", "seg")} data-native-key="proposal-245">
            <input
              type={"radio"}
              name={"fuel"}
              data-native-key="proposal-246"
              checked={ui.checked("proposal-246", false)}
              onChange={(event) => {
                ui.change("proposal-246", true, event)
                ui.change("proposal-252", false, event)
                ui.change("proposal-258", false, event)
                ui.change("proposal-264", false, event)
                ui.change("proposal-selected-fuel-code", "FO", event)
              }}
            />
            {ui.text("proposal-247", "Furnace oil ")}
            <small data-native-key="proposal-248">{ui.text("proposal-249", "FO")}</small>
          </label>
          {ui.text("proposal-250", "\n                  ")}
          <label className={ui.className("proposal-251", "seg")} data-native-key="proposal-251">
            <input
              type={"radio"}
              name={"fuel"}
              data-native-key="proposal-252"
              checked={ui.checked("proposal-252", false)}
              onChange={(event) => {
                ui.change("proposal-246", false, event)
                ui.change("proposal-252", true, event)
                ui.change("proposal-258", false, event)
                ui.change("proposal-264", false, event)
                ui.change("proposal-selected-fuel-code", "LDO", event)
              }}
            />
            {ui.text("proposal-253", "Light diesel oil ")}
            <small data-native-key="proposal-254">{ui.text("proposal-255", "LDO")}</small>
          </label>
          {ui.text("proposal-256", "\n                  ")}
          <label className={ui.className("proposal-257", "seg")} data-native-key="proposal-257">
            <input
              type={"radio"}
              name={"fuel"}
              data-native-key="proposal-258"
              checked={ui.checked("proposal-258", false)}
              onChange={(event) => {
                ui.change("proposal-246", false, event)
                ui.change("proposal-252", false, event)
                ui.change("proposal-258", true, event)
                ui.change("proposal-264", false, event)
                ui.change("proposal-selected-fuel-code", "HSD", event)
              }}
            />
            {ui.text("proposal-259", "High speed diesel ")}
            <small data-native-key="proposal-260">{ui.text("proposal-261", "HSD")}</small>
          </label>
          {ui.text("proposal-262", "\n                  ")}
          <label className={ui.className("proposal-263", "seg")} data-native-key="proposal-263">
            <input
              type={"radio"}
              name={"fuel"}
              data-native-key="proposal-264"
              checked={ui.checked("proposal-264", false)}
              onChange={(event) => {
                ui.change("proposal-246", false, event)
                ui.change("proposal-252", false, event)
                ui.change("proposal-258", false, event)
                ui.change("proposal-264", true, event)
                ui.change("proposal-selected-fuel-code", "TYRE", event)
              }}
            />
            {ui.text("proposal-265", "Tyre oil ")}
            <small data-native-key="proposal-266">{ui.text("proposal-267", "sold as LDO")}</small>
          </label>
          {ui.text("proposal-268", "\n                ")}
        </div>
        {ui.text("proposal-269", "\n              ")}
      </div>
      {ui.text("proposal-270", "\n              ")}
      <F ui={ui} />
      {ui.text("proposal-405", "\n              ")}
      <datalist id={"unitList"} data-native-key="proposal-406">
        {data.option7.map((row) => renderOption7[row[0]](ui, row))}
      </datalist>
      {ui.text("proposal-415", "\n              ")}
      <div
        className={ui.className("proposal-416", "row")}
        id={"mobileWrap"}
        style={{ marginTop: "10px" }}
        data-native-key="proposal-416"
      >
        <label className={ui.className("proposal-417", "check f span2")} data-native-key="proposal-417">
          <input
            type={"checkbox"}
            id={"mobile"}
            data-native-key="proposal-418"
            checked={ui.checked("proposal-418", false)}
            onChange={(event) => ui.change("proposal-418", event.target.checked, event)}
          />
          {ui.text("proposal-419", " ")}
          <span data-native-key="proposal-420">
            {ui.text("proposal-421", "Plant moves between project sites ")}
            <span className={ui.className("proposal-422", "muted")} data-native-key="proposal-422">
              {ui.text("proposal-423", "(adds the relocation clause; zero capex only)")}
            </span>
          </span>
        </label>
      </div>
      {ui.text("proposal-424", "\n            ")}
    </fieldset>
  )
}
