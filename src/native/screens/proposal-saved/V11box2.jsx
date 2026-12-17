import F from "./F"
import { renderOption1, renderOption7 } from "./rows"
import data from "./data.json"

export default function V11box2({ ui }) {
  return (
    <fieldset className={ui.className("proposal-saved-156", "card v11box")} data-native-key="proposal-saved-156">
      {ui.text("proposal-saved-157", "\n              ")}
      <legend
        className={ui.className("proposal-saved-158", "v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="proposal-saved-158"
      >
        <b data-native-key="proposal-saved-159">{ui.text("proposal-saved-160", "Plant")}</b>
        <small data-native-key="proposal-saved-161">
          {ui.text("proposal-saved-162", "industry sets the wording · equipment optional")}
        </small>
        <button
          type={"button"}
          className={ui.className("proposal-saved-163", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="proposal-saved-163"
          onClick={(event) => ui.activate("proposal-saved-163", event)}
        ></button>
      </legend>
      {ui.text("proposal-saved-164", "\n              ")}
      <div className={ui.className("proposal-saved-165", "row")} data-native-key="proposal-saved-165">
        {ui.text("proposal-saved-166", "\n                ")}
        <label className={ui.className("proposal-saved-167", "f")} data-native-key="proposal-saved-167">
          <span data-native-key="proposal-saved-168">{ui.text("proposal-saved-169", "Industry (plant type)")}</span>
          <select
            id={"industry"}
            data-native-key="proposal-saved-170"
            value={ui.value("proposal-saved-170", "asphalt")}
            onChange={(event) => ui.change("proposal-saved-170", event.target.value, event)}
          >
            {data.option1.map((row) => renderOption1[row[0]](ui, row))}
          </select>
        </label>
        {ui.text("proposal-saved-217", "\n                ")}
        <label
          className={ui.className("proposal-saved-218", "f")}
          id={"industryOtherWrap"}
          hidden={true}
          data-native-key="proposal-saved-218"
        >
          <span data-native-key="proposal-saved-219">
            {ui.text("proposal-saved-220", "Industry name ")}
            <i data-native-key="proposal-saved-221">{ui.text("proposal-saved-222", "(optional)")}</i>
          </span>
          <input
            type={"text"}
            id={"industryOther"}
            placeholder={"e.g. Asbestos sheet manufacturing"}
            data-native-key="proposal-saved-223"
            value={ui.value("proposal-saved-223", "")}
            onChange={(event) => ui.change("proposal-saved-223", event.target.value, event)}
          />
        </label>
        {ui.text("proposal-saved-224", "\n                ")}
        <label
          className={ui.className("proposal-saved-225", "f")}
          id={"plantTypeWrap"}
          data-native-key="proposal-saved-225"
        >
          <span data-native-key="proposal-saved-226">
            {ui.text("proposal-saved-227", "Plant type ")}
            <i data-native-key="proposal-saved-228">{ui.text("proposal-saved-229", "(optional)")}</i>
          </span>
          <select
            id={"plantType"}
            data-native-key="proposal-saved-230"
            value={ui.value("proposal-saved-230", "")}
            onChange={(event) => ui.change("proposal-saved-230", event.target.value, event)}
          >
            <option data-native-key="proposal-saved-231">{ui.text("proposal-saved-232", "Not specified")}</option>
            <option data-native-key="proposal-saved-233">{ui.text("proposal-saved-234", "Batch Mix")}</option>
            <option data-native-key="proposal-saved-235">{ui.text("proposal-saved-236", "Drum Mix")}</option>
          </select>
        </label>
        {ui.text("proposal-saved-237", "\n              ")}
      </div>
      {ui.text("proposal-saved-238", "\n              ")}
      <div
        className={ui.className("proposal-saved-239", "f")}
        style={{ marginTop: "12px" }}
        data-native-key="proposal-saved-239"
      >
        <span data-native-key="proposal-saved-240">
          {ui.text("proposal-saved-241", "Fuel the plant runs on today")}
        </span>
        {ui.text("proposal-saved-242", "\n                ")}
        <div
          className={ui.className("proposal-saved-243", "segs")}
          id={"fuelSegs"}
          data-native-key="proposal-saved-243"
        >
          {ui.text("proposal-saved-244", "\n                  ")}
          <label className={ui.className("proposal-saved-245", "seg")} data-native-key="proposal-saved-245">
            <input
              type={"radio"}
              name={"fuel"}
              data-native-key="proposal-saved-246"
              checked={ui.checked("proposal-saved-246", false)}
              onChange={(event) => ui.change("proposal-saved-246", event.target.checked, event)}
            />
            {ui.text("proposal-saved-247", "Furnace oil ")}
            <small data-native-key="proposal-saved-248">{ui.text("proposal-saved-249", "FO")}</small>
          </label>
          {ui.text("proposal-saved-250", "\n                  ")}
          <label className={ui.className("proposal-saved-251", "seg")} data-native-key="proposal-saved-251">
            <input
              type={"radio"}
              name={"fuel"}
              data-native-key="proposal-saved-252"
              checked={ui.checked("proposal-saved-252", false)}
              onChange={(event) => ui.change("proposal-saved-252", event.target.checked, event)}
            />
            {ui.text("proposal-saved-253", "Light diesel oil ")}
            <small data-native-key="proposal-saved-254">{ui.text("proposal-saved-255", "LDO")}</small>
          </label>
          {ui.text("proposal-saved-256", "\n                  ")}
          <label className={ui.className("proposal-saved-257", "seg")} data-native-key="proposal-saved-257">
            <input
              type={"radio"}
              name={"fuel"}
              data-native-key="proposal-saved-258"
              checked={ui.checked("proposal-saved-258", false)}
              onChange={(event) => ui.change("proposal-saved-258", event.target.checked, event)}
            />
            {ui.text("proposal-saved-259", "High speed diesel ")}
            <small data-native-key="proposal-saved-260">{ui.text("proposal-saved-261", "HSD")}</small>
          </label>
          {ui.text("proposal-saved-262", "\n                  ")}
          <label className={ui.className("proposal-saved-263", "seg")} data-native-key="proposal-saved-263">
            <input
              type={"radio"}
              name={"fuel"}
              data-native-key="proposal-saved-264"
              checked={ui.checked("proposal-saved-264", false)}
              onChange={(event) => ui.change("proposal-saved-264", event.target.checked, event)}
            />
            {ui.text("proposal-saved-265", "Tyre oil ")}
            <small data-native-key="proposal-saved-266">{ui.text("proposal-saved-267", "sold as LDO")}</small>
          </label>
          {ui.text("proposal-saved-268", "\n                ")}
        </div>
        {ui.text("proposal-saved-269", "\n              ")}
      </div>
      {ui.text("proposal-saved-270", "\n              ")}
      <F ui={ui} />
      {ui.text("proposal-saved-405", "\n              ")}
      <datalist id={"unitList"} data-native-key="proposal-saved-406">
        {data.option7.map((row) => renderOption7[row[0]](ui, row))}
      </datalist>
      {ui.text("proposal-saved-415", "\n              ")}
      <div
        className={ui.className("proposal-saved-416", "row")}
        id={"mobileWrap"}
        style={{ marginTop: "10px" }}
        data-native-key="proposal-saved-416"
      >
        <label className={ui.className("proposal-saved-417", "check f span2")} data-native-key="proposal-saved-417">
          <input
            type={"checkbox"}
            id={"mobile"}
            data-native-key="proposal-saved-418"
            checked={ui.checked("proposal-saved-418", false)}
            onChange={(event) => ui.change("proposal-saved-418", event.target.checked, event)}
          />
          {ui.text("proposal-saved-419", " ")}
          <span data-native-key="proposal-saved-420">
            {ui.text("proposal-saved-421", "Plant moves between project sites ")}
            <span className={ui.className("proposal-saved-422", "muted")} data-native-key="proposal-saved-422">
              {ui.text("proposal-saved-423", "(adds the relocation clause; zero capex only)")}
            </span>
          </span>
        </label>
      </div>
      {ui.text("proposal-saved-424", "\n            ")}
    </fieldset>
  )
}
