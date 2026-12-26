import { validateGstin } from "../../lib/leadCalculationPayload"

export default function Grid2({ ui }) {
  const gstinCheck = validateGstin(ui.value("lead-form-377", ""))
  return (
    <div className={ui.className("lead-form-230", "grid2")} data-native-key="lead-form-230">
      {ui.text("lead-form-231", "\n      ")}
      <div className={ui.className("lead-form-232", "field wide")} data-native-key="lead-form-232">
        <label data-native-key="lead-form-233">
          {ui.text("lead-form-234", "Company ")}
          <span className={ui.className("lead-form-235", "req")} data-native-key="lead-form-235">
            {ui.text("lead-form-236", "*")}
          </span>
        </label>
        <input
          className={ui.className("lead-form-237", "input")}
          placeholder="Enter company or plant name"
          data-native-key="lead-form-237"
          value={ui.value("lead-form-237", "")}
          onChange={(event) => ui.change("lead-form-237", event.target.value, event)}
          onBlur={ui.checkLeadDuplicate}
        />
      </div>
      {ui.text("lead-form-238", "\n      ")}
      <div className={ui.className("lead-form-239", "field")} data-native-key="lead-form-239">
        <label data-native-key="lead-form-240">
          {ui.text("lead-form-241", "Plant type (industry)")}
          <span className={ui.className("lead-form-242", "mk")} data-native-key="lead-form-242">
            {ui.text("lead-form-243", "9")}
          </span>
        </label>
        <select
          className={ui.className("lead-form-244", "select")}
          id={"plantSel"}
          data-other={"1"}
          data-native-key="lead-form-244"
          value={ui.leadOptionValue("plant-types", ui.value("lead-form-244", ""))}
          onChange={(event) => ui.change("lead-form-244", event.target.value, event)}
        >
          {ui.leadOptions("plant-types", "Select plant type", true)}
        </select>
      </div>
      {ui.text("lead-form-368", "\n      ")}
      <div className={ui.className("lead-form-369", "field")} data-native-key="lead-form-369">
        <label data-native-key="lead-form-370">{ui.text("lead-form-371", "If Other — name of the plant type")}</label>
        <input
          className={ui.className("lead-form-372", "input other-input")}
          data-for={"plantSel"}
          placeholder={"Write the plant type / industry"}
          disabled={ui.disabled("lead-form-372", true)}
          data-native-key="lead-form-372"
          value={ui.value("lead-form-372", "")}
          onChange={(event) => ui.change("lead-form-372", event.target.value, event)}
        />
      </div>
      {ui.text("lead-form-373", "\n      ")}
      <div className={ui.className("lead-form-374", "field")} data-native-key="lead-form-374">
        <label data-native-key="lead-form-375">{ui.text("lead-form-376", "GSTIN")}</label>
        <input
          className={ui.className("lead-form-377", "input mono")}
          placeholder="15-character GSTIN (optional)"
          maxLength={15}
          data-native-key="lead-form-377"
          value={ui.value("lead-form-377", "")}
          onChange={(event) => ui.change("lead-form-377", event.target.value.toUpperCase(), event)}
        />
        {!gstinCheck.empty && (
          <span className={gstinCheck.valid ? "ok" : "err"} data-native-key="lead-form-378">
            {gstinCheck.message}
          </span>
        )}
      </div>
      {ui.text("lead-form-382", "\n      ")}
      <div className={ui.className("lead-form-383", "field")} data-native-key="lead-form-383">
        <label data-native-key="lead-form-384">{ui.text("lead-form-385", "City / Location")}</label>
        <input
          className={ui.className("lead-form-386", "input")}
          placeholder="City, town, or industrial area"
          data-native-key="lead-form-386"
          value={ui.value("lead-form-386", "")}
          onChange={(event) => ui.change("lead-form-386", event.target.value, event)}
        />
      </div>
      {ui.text("lead-form-387", "\n      ")}
      <div className={ui.className("lead-form-388", "field wide")} data-native-key="lead-form-388">
        <label data-native-key="lead-form-389">
          {ui.text("lead-form-390", "Site location — used for check-in ")}
          <span className={ui.className("lead-form-391", "muted")} data-native-key="lead-form-391">
            {ui.text("lead-form-392", "· pin on Google Maps")}
          </span>
          <span className={ui.className("lead-form-393", "mk")} data-native-key="lead-form-393">
            {ui.text("lead-form-394", "12")}
          </span>
        </label>
        <div className={ui.className("lead-form-395", "eqadd")} data-native-key="lead-form-395">
          <input
            className={ui.className("lead-form-396", "input mono")}
            id={"siteLL"}
            readOnly={true}
            placeholder="Latitude, Longitude"
            data-native-key="lead-form-396"
            value={ui.value("lead-form-396", "")}
            onChange={(event) => ui.change("lead-form-396", event.target.value, event)}
          />
          <button
            type={"button"}
            className={ui.className("lead-form-397", "btn sm")}
            id={"siteUse"}
            disabled={ui.leadFormLocationBusy}
            data-native-key="lead-form-397"
            onClick={(event) => ui.activate("lead-form-397", event)}
          >
            {ui.leadFormLocationBusy ? "📍 Finding your location…" : ui.text("lead-form-398", "📍 Use my current location")}
          </button>
          <button
            type={"button"}
            className={ui.className("lead-form-399", "btn sm")}
            id={"sitePin"}
            data-native-key="lead-form-399"
            onClick={(event) => ui.activate("lead-form-399", event)}
          >
            {ui.leadFormMapOpen ? "Close map" : ui.text("lead-form-400", "Pin on map")}
          </button>
        </div>
        {ui.leadFormSiteMap()}
        <span className={ui.className("lead-form-401", "hint")} id={"siteHint"} data-native-key="lead-form-401">
          {ui.value("lead-form-396", "") ? ui.text("lead-form-402", "Pin set · visits are checked against this point (200 m radius)") : "Choose Use my current location or Pin on map to set a check-in location."}
        </span>
      </div>
      {ui.text("lead-form-403", "\n      ")}
      <div className={ui.className("lead-form-404", "field")} data-native-key="lead-form-404">
        <label data-native-key="lead-form-405">{ui.text("lead-form-406", "State")}</label>
        <select
          className={ui.className("lead-form-407", "select")}
          data-native-key="lead-form-407"
          value={ui.leadOptionValue("states", ui.value("lead-form-407", ""))}
          onChange={(event) => ui.change("lead-form-407", event.target.value, event)}
        >
          {ui.leadOptions("states", "Select state")}
        </select>
      </div>
      {ui.text("lead-form-408", "\n      ")}
      <div className={ui.className("lead-form-409", "field")} data-native-key="lead-form-409">
        <label data-native-key="lead-form-410">{ui.text("lead-form-411", "Contact person")}</label>
        <input
          className={ui.className("lead-form-412", "input")}
          placeholder="Name of primary contact"
          data-native-key="lead-form-412"
          value={ui.value("lead-form-412", "")}
          onChange={(event) => ui.change("lead-form-412", event.target.value, event)}
        />
      </div>
      {ui.text("lead-form-413", "\n      ")}
      <div className={ui.className("lead-form-414", "field")} data-native-key="lead-form-414">
        <label data-native-key="lead-form-415">{ui.text("lead-form-416", "Designation")}</label>
        <input
          className={ui.className("lead-form-417", "input")}
          placeholder="e.g. Plant Head, Director, Manager"
          data-native-key="lead-form-417"
          value={ui.value("lead-form-417", "")}
          onChange={(event) => ui.change("lead-form-417", event.target.value, event)}
        />
        <span className={ui.className("lead-form-418", "hint")} data-native-key="lead-form-418">
          {ui.text("lead-form-419", "Decision-maker titles (MD, Director, Owner, GM, Plant Head…) add 8 score points")}
        </span>
      </div>
      {ui.text("lead-form-420", "\n      ")}
      <div className={ui.className("lead-form-421", "field")} data-native-key="lead-form-421">
        <label data-native-key="lead-form-422">{ui.text("lead-form-423", "Phone / Mobile")}</label>
        <input
          className={ui.className("lead-form-424", "input mono")}
          placeholder="+91 98XXXXXXXX"
          data-native-key="lead-form-424"
          value={ui.value("lead-form-424", "")}
          onChange={(event) => ui.change("lead-form-424", event.target.value, event)}
        />
      </div>
      {ui.text("lead-form-425", "\n      ")}
      <div className={ui.className("lead-form-426", "field")} data-native-key="lead-form-426">
        <label data-native-key="lead-form-427">{ui.text("lead-form-428", "Email")}</label>
        <input
          className={ui.className("lead-form-429", "input")}
          placeholder="contact@company.com"
          data-native-key="lead-form-429"
          value={ui.value("lead-form-429", "")}
          onChange={(event) => ui.change("lead-form-429", event.target.value, event)}
        />
      </div>
      {ui.text("lead-form-430", "\n      ")}
      <div className={ui.className("lead-form-431", "field")} data-native-key="lead-form-431">
        <label data-native-key="lead-form-432">{ui.text("lead-form-433", "Owner (sales engineer)")}</label>
        <select
          className={ui.className("lead-form-434", "select")}
          data-native-key="lead-form-434"
          value={ui.leadOptionValue("employees", ui.value("lead-form-434", ""))}
          onChange={(event) => ui.change("lead-form-434", event.target.value, event)}
        >
          {ui.leadOptions("employees", "Unassigned")}
        </select>
        <span className={ui.className("lead-form-437", "mk")} data-native-key="lead-form-437">
          {ui.text("lead-form-438", "7")}
        </span>
      </div>
      {ui.text("lead-form-439", "\n    ")}
    </div>
  )
}
