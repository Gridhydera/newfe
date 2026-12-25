export default function DivBlock3({ ui }) {
  return (
    <div data-native-key="people-new-184">
      <section className={ui.className("people-new-185", "v4card")} id={"ne1"} data-native-key="people-new-185">
        <div className={ui.className("people-new-186", "v4ch")} data-native-key="people-new-186">
          <h3 data-native-key="people-new-187">{ui.text("people-new-188", "1 · Personal details")}</h3>
        </div>
        <div className={ui.className("people-new-189", "v4fg")} data-native-key="people-new-189">
          <div className={ui.className("people-new-190", "fl")} data-native-key="people-new-190">
            <label data-native-key="people-new-191">{ui.text("people-new-192", "Full name")}</label>
            <input disabled={ui.peopleInputsLocked()}
              className={ui.className("people-new-193", "inp")}
              data-ne={"n"}
              placeholder={"e.g. Kiran Rao"}
              data-native-key="people-new-193"
              value={ui.value("people-new-193", "")}
              onChange={(event) => ui.change("people-new-193", event.target.value, event)}
            />
            {ui.peopleFieldError("people-new-193")}
          </div>
          <div className={ui.className("people-new-194", "fl")} data-native-key="people-new-194">
            <label data-native-key="people-new-195">{ui.text("people-new-196", "Mobile (WhatsApp)")}</label>
            <input disabled={ui.peopleInputsLocked()}
              className={ui.className("people-new-197", "inp")}
              data-ne={"ph"}
              placeholder={"+91 90000 00000"}
              data-native-key="people-new-197"
              value={ui.value("people-new-197", "")}
              onChange={(event) => ui.change("people-new-197", event.target.value, event)}
            />
            {ui.peopleFieldError("people-new-197")}
          </div>
          <div className={ui.className("people-new-198", "fl")} data-native-key="people-new-198">
            <label data-native-key="people-new-199">{ui.text("people-new-200", "Work email")}</label>
            <input disabled={ui.peopleInputsLocked()}
              className={ui.className("people-new-201", "inp")}
              data-ne={"em"}
              placeholder={"name@clearenergy.ai"}
              data-native-key="people-new-201"
              value={ui.value("people-new-201", "")}
              onChange={(event) => ui.change("people-new-201", event.target.value, event)}
            />
            {ui.peopleFieldError("people-new-201")}
          </div>
          <div className={ui.className("people-new-202", "fl")} data-native-key="people-new-202">
            <label data-native-key="people-new-203">{ui.text("people-new-204", "Joining date")}</label>
            <input disabled={ui.peopleInputsLocked()}
              className={ui.className("people-new-205", "inp")}
              type={"date"}
              data-ne={"join"}
              data-native-key="people-new-205"
              value={ui.value("people-new-205", "")}
              onChange={(event) => ui.change("people-new-205", event.target.value, event)}
            />
            {ui.peopleFieldError("people-new-205")}
          </div>
          {ui.peoplePasswordLoginEnabled?.() && (
            <div className="fl" data-native-key="people-new-password-wrap">
              <label htmlFor="people-new-password-input">Password (optional)</label>
              <input
                id="people-new-password-input"
                disabled={ui.peopleInputsLocked()}
                className="inp"
                type="password"
                autoComplete="new-password"
                placeholder="Min 8 characters (for email sign-in)"
                data-native-key="people-new-password"
                value={ui.value("people-new-password", "")}
                onChange={(event) => ui.change("people-new-password", event.target.value, event)}
              />
              {ui.peopleFieldError("people-new-password")}
            </div>
          )}
        </div>
      </section>
      <section className={ui.className("people-new-206", "v4card")} id={"ne2"} data-native-key="people-new-206">
        <div className={ui.className("people-new-207", "v4ch")} data-native-key="people-new-207">
          <h3 data-native-key="people-new-208">{ui.text("people-new-209", "2 · Role and office")}</h3>
        </div>
        <div className={ui.className("people-new-210", "v4fg")} data-native-key="people-new-210">
          <div className={ui.className("people-new-211", "fl")} data-native-key="people-new-211">
            <label data-native-key="people-new-212">{ui.text("people-new-213", "Title")}</label>
            <select disabled={ui.peopleInputsLocked()} className="sel" data-native-key="people-new-214" value={ui.value("people-new-214", "")} onChange={(event) => ui.change("people-new-214", event.target.value, event)}>
              <option value="">No designation</option>
              {ui.peopleOptions("designations").map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
            </select>
            {ui.peopleFieldError("people-new-214")}
          </div>
          <div className={ui.className("people-new-215", "fl")} data-native-key="people-new-215">
            <label data-native-key="people-new-216">{ui.text("people-new-217", "Role in Grid")}</label>
            <select disabled={ui.peopleInputsLocked()}
              className={ui.className("people-new-218", "sel")}
              data-ne={"r"}
              data-native-key="people-new-218"
              value={ui.value("people-new-218", ui.peopleDefault("roles"))}
              onChange={(event) => ui.change("people-new-218", event.target.value, event)}
            >
              <option value="">Select role</option>
              {ui.peopleOptions("roles").map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            {ui.peopleFieldError("people-new-218")}
          </div>
          <div className={ui.className("people-new-225", "fl")} data-native-key="people-new-225">
            <label data-native-key="people-new-226">{ui.text("people-new-227", "Office")}</label>
            <select disabled={ui.peopleInputsLocked()}
              className={ui.className("people-new-228", "sel")}
              data-ne={"o"}
              data-native-key="people-new-228"
              value={ui.value("people-new-228", ui.peopleDefault("offices"))}
              onChange={(event) => ui.change("people-new-228", event.target.value, event)}
            >
              <option value="">Select office</option>
              {ui.peopleOptions("offices").map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            {ui.peopleFieldError("people-new-228")}
          </div>
          <div className={ui.className("people-new-235", "fl")} data-native-key="people-new-235">
            <label data-native-key="people-new-236">{ui.text("people-new-237", "Base city")}</label>
            <input disabled={ui.peopleInputsLocked()}
              className={ui.className("people-new-238", "inp")}
              data-ne={"base"}
              data-native-key="people-new-238"
              value={ui.value("people-new-238", "")}
              onChange={(event) => ui.change("people-new-238", event.target.value, event)}
            />
            {ui.peopleFieldError("people-new-238")}
          </div>
          <div className={ui.className("people-new-239", "fl")} data-native-key="people-new-239">
            <label data-native-key="people-new-240">{ui.text("people-new-241", "Reports to")}</label>
            <select disabled={ui.peopleInputsLocked()}
              className={ui.className("people-new-242", "sel")}
              data-ne={"to"}
              data-native-key="people-new-242"
              value={ui.value("people-new-242", "")}
              onChange={(event) => ui.change("people-new-242", event.target.value, event)}
            >
              <option value="">No manager</option>
              {ui.peopleOptions("managers").map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            {ui.peopleFieldError("people-new-242")}
          </div>
        </div>
      </section>
    </div>
  )
}
