import { renderOption3, renderOption4 } from "./rows"
import data from "./data.json"

export default function Grid2({ ui }) {
  return (
    <div className={ui.className("vendor-form-185", "grid2")} data-native-key="vendor-form-185">
      {ui.text("vendor-form-186", "\n      ")}
      <div className={ui.className("vendor-form-187", "field wide")} data-native-key="vendor-form-187">
        <label data-native-key="vendor-form-188">
          {ui.text("vendor-form-189", "Vendor name ")}
          <span className={ui.className("vendor-form-190", "req")} data-native-key="vendor-form-190">
            {ui.text("vendor-form-191", "*")}
          </span>
        </label>
        <input
          className={ui.className("vendor-form-192", "input")}
          placeholder={"Legal name as on GST certificate"}
          data-native-key="vendor-form-192"
          value={ui.value("vendor-form-192", "")}
          onChange={(event) => ui.change("vendor-form-192", event.target.value, event)}
        />
      </div>
      {ui.text("vendor-form-193", "\n      ")}
      <div className={ui.className("vendor-form-194", "field")} data-native-key="vendor-form-194">
        <label data-native-key="vendor-form-195">
          {ui.text("vendor-form-196", "Category (BOQ head) ")}
          <span className={ui.className("vendor-form-197", "req")} data-native-key="vendor-form-197">
            {ui.text("vendor-form-198", "*")}
          </span>
        </label>
        <select
          className={ui.className("vendor-form-199", "select")}
          data-native-key="vendor-form-199"
          value={ui.value("vendor-form-199", "Pipeline & fittings")}
          onChange={(event) => ui.change("vendor-form-199", event.target.value, event)}
        >
          {data.option3.map((row) => renderOption3[row[0]](ui, row))}
        </select>
        <input
          className={ui.className("vendor-form-240", "input v8other")}
          placeholder={"Type the new category (BOQ head)"}
          hidden={true}
          style={{ marginTop: "6px" }}
          data-native-key="vendor-form-240"
          value={ui.value("vendor-form-240", "")}
          onChange={(event) => ui.change("vendor-form-240", event.target.value, event)}
        />
      </div>
      {ui.text("vendor-form-241", "\n      ")}
      <div className={ui.className("vendor-form-242", "field")} data-native-key="vendor-form-242">
        <label data-native-key="vendor-form-243">{ui.text("vendor-form-244", "Vendor type")}</label>
        <select
          className={ui.className("vendor-form-245", "select")}
          data-native-key="vendor-form-245"
          value={ui.value("vendor-form-245", "Manufacturer / OEM")}
          onChange={(event) => ui.change("vendor-form-245", event.target.value, event)}
        >
          {data.option4.map((row) => renderOption4[row[0]](ui, row))}
        </select>
        <input
          className={ui.className("vendor-form-256", "input v8other")}
          placeholder={"Type the vendor type — e.g. Transporter, Consultant, Testing lab"}
          hidden={true}
          style={{ marginTop: "6px" }}
          data-native-key="vendor-form-256"
          value={ui.value("vendor-form-256", "")}
          onChange={(event) => ui.change("vendor-form-256", event.target.value, event)}
        />
      </div>
      {ui.text("vendor-form-257", "\n      ")}
      <div className={ui.className("vendor-form-258", "field")} data-native-key="vendor-form-258">
        <label data-native-key="vendor-form-259">{ui.text("vendor-form-260", "GSTIN")}</label>
        <input
          className={ui.className("vendor-form-261", "input mono")}
          placeholder={"36AAAAA0000A1Z5"}
          data-native-key="vendor-form-261"
          value={ui.value("vendor-form-261", "")}
          onChange={(event) => ui.change("vendor-form-261", event.target.value, event)}
        />
      </div>
      {ui.text("vendor-form-262", "\n      ")}
      <div className={ui.className("vendor-form-263", "field")} data-native-key="vendor-form-263">
        <label data-native-key="vendor-form-264">{ui.text("vendor-form-265", "PAN")}</label>
        <input
          className={ui.className("vendor-form-266", "input mono")}
          placeholder={"AAAAA0000A"}
          data-native-key="vendor-form-266"
          value={ui.value("vendor-form-266", "")}
          onChange={(event) => ui.change("vendor-form-266", event.target.value, event)}
        />
      </div>
      {ui.text("vendor-form-267", "\n      ")}
      <div className={ui.className("vendor-form-268", "field")} data-native-key="vendor-form-268">
        <label data-native-key="vendor-form-269">{ui.text("vendor-form-270", "MSME / Udyam no.")}</label>
        <input
          className={ui.className("vendor-form-271", "input mono")}
          placeholder={"UDYAM-TS-00-0000000"}
          data-native-key="vendor-form-271"
          value={ui.value("vendor-form-271", "")}
          onChange={(event) => ui.change("vendor-form-271", event.target.value, event)}
        />
      </div>
      {ui.text("vendor-form-272", "\n      ")}
      <div className={ui.className("vendor-form-273", "field")} data-native-key="vendor-form-273">
        <label data-native-key="vendor-form-274">{ui.text("vendor-form-275", "PESO / statutory approvals held")}</label>
        <input
          className={ui.className("vendor-form-276", "input")}
          placeholder={"e.g. PESO approved fabricator, IS 6044 installer"}
          data-native-key="vendor-form-276"
          value={ui.value("vendor-form-276", "")}
          onChange={(event) => ui.change("vendor-form-276", event.target.value, event)}
        />
      </div>
      {ui.text("vendor-form-277", "\n      ")}
      <div className={ui.className("vendor-form-278", "field")} data-native-key="vendor-form-278">
        <label data-native-key="vendor-form-279">{ui.text("vendor-form-280", "Year established")}</label>
        <input
          className={ui.className("vendor-form-281", "input mono")}
          placeholder={"e.g. 2009"}
          data-native-key="vendor-form-281"
          value={ui.value("vendor-form-281", "")}
          onChange={(event) => ui.change("vendor-form-281", event.target.value, event)}
        />
      </div>
      {ui.text("vendor-form-282", "\n      ")}
      <div className={ui.className("vendor-form-283", "field")} data-native-key="vendor-form-283">
        <label data-native-key="vendor-form-284">{ui.text("vendor-form-285", "Brands / OEM authorisation")}</label>
        <input
          className={ui.className("vendor-form-286", "input")}
          placeholder={"e.g. Madas, Dungs — attach authorisation letter"}
          data-native-key="vendor-form-286"
          value={ui.value("vendor-form-286", "")}
          onChange={(event) => ui.change("vendor-form-286", event.target.value, event)}
        />
      </div>
      {ui.text("vendor-form-287", "\n      ")}
      <div className={ui.className("vendor-form-288", "field")} data-native-key="vendor-form-288">
        <label data-native-key="vendor-form-289">{ui.text("vendor-form-290", "Delivery area")}</label>
        <input
          className={ui.className("vendor-form-291", "input")}
          placeholder={"e.g. Pan-India · Hyderabad ex-stock"}
          data-native-key="vendor-form-291"
          value={ui.value("vendor-form-291", "")}
          onChange={(event) => ui.change("vendor-form-291", event.target.value, event)}
        />
      </div>
      {ui.text("vendor-form-292", "\n      ")}
      <div className={ui.className("vendor-form-293", "field wide")} data-native-key="vendor-form-293">
        <label data-native-key="vendor-form-294">{ui.text("vendor-form-295", "Address")}</label>
        <input
          className={ui.className("vendor-form-296", "input")}
          placeholder={"Works / office address"}
          data-native-key="vendor-form-296"
          value={ui.value("vendor-form-296", "")}
          onChange={(event) => ui.change("vendor-form-296", event.target.value, event)}
        />
      </div>
      {ui.text("vendor-form-297", "\n      ")}
      <div className={ui.className("vendor-form-298", "field")} data-native-key="vendor-form-298">
        <label data-native-key="vendor-form-299">{ui.text("vendor-form-300", "City")}</label>
        <input
          className={ui.className("vendor-form-301", "input")}
          data-native-key="vendor-form-301"
          value={ui.value("vendor-form-301", "")}
          onChange={(event) => ui.change("vendor-form-301", event.target.value, event)}
        />
      </div>
      <div className={ui.className("vendor-form-302", "field")} data-native-key="vendor-form-302">
        <label data-native-key="vendor-form-303">{ui.text("vendor-form-304", "State")}</label>
        <input
          className={ui.className("vendor-form-305", "input")}
          data-native-key="vendor-form-305"
          value={ui.value("vendor-form-305", "Telangana")}
          onChange={(event) => ui.change("vendor-form-305", event.target.value, event)}
        />
      </div>
      {ui.text("vendor-form-306", "\n    ")}
    </div>
  )
}
