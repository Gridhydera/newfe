import { renderOption1 } from "./rows"
import data from "./data.json"

export default function V4card({ ui }) {
  return (
    <section className={ui.className("people-new-206", "v4card")} id={"ne2"} data-native-key="people-new-206">
      <div className={ui.className("people-new-207", "v4ch")} data-native-key="people-new-207">
        <h3 data-native-key="people-new-208">{ui.text("people-new-209", "2 · Role and office")}</h3>
      </div>
      <div className={ui.className("people-new-210", "v4fg")} data-native-key="people-new-210">
        <div className={ui.className("people-new-211", "fl")} data-native-key="people-new-211">
          <label data-native-key="people-new-212">{ui.text("people-new-213", "Title")}</label>
          <input
            className={ui.className("people-new-214", "inp")}
            data-ne={"title"}
            data-native-key="people-new-214"
            value={ui.value("people-new-214", "Field Sales Engineer")}
            onChange={(event) => ui.change("people-new-214", event.target.value, event)}
          />
        </div>
        <div className={ui.className("people-new-215", "fl")} data-native-key="people-new-215">
          <label data-native-key="people-new-216">{ui.text("people-new-217", "Role in Grid")}</label>
          <select
            className={ui.className("people-new-218", "sel")}
            data-ne={"r"}
            data-native-key="people-new-218"
            value={ui.value("people-new-218", "Member")}
            onChange={(event) => ui.change("people-new-218", event.target.value, event)}
          >
            <option data-native-key="people-new-219">{ui.text("people-new-220", "Member")}</option>
            <option data-native-key="people-new-221">{ui.text("people-new-222", "Manager")}</option>
            <option data-native-key="people-new-223">{ui.text("people-new-224", "Admin")}</option>
          </select>
        </div>
        <div className={ui.className("people-new-225", "fl")} data-native-key="people-new-225">
          <label data-native-key="people-new-226">{ui.text("people-new-227", "Office")}</label>
          <select
            className={ui.className("people-new-228", "sel")}
            data-ne={"o"}
            data-native-key="people-new-228"
            value={ui.value("people-new-228", "Head office · LB Nagar")}
            onChange={(event) => ui.change("people-new-228", event.target.value, event)}
          >
            <option data-native-key="people-new-229">{ui.text("people-new-230", "Head office · LB Nagar")}</option>
            <option data-native-key="people-new-231">{ui.text("people-new-232", "Jeedimetla branch")}</option>
            <option data-native-key="people-new-233">{ui.text("people-new-234", "Pashamylaram Site Office")}</option>
          </select>
        </div>
        <div className={ui.className("people-new-235", "fl")} data-native-key="people-new-235">
          <label data-native-key="people-new-236">{ui.text("people-new-237", "Base city")}</label>
          <input
            className={ui.className("people-new-238", "inp")}
            data-ne={"base"}
            data-native-key="people-new-238"
            value={ui.value("people-new-238", "Hyderabad, Telangana")}
            onChange={(event) => ui.change("people-new-238", event.target.value, event)}
          />
        </div>
        <div className={ui.className("people-new-239", "fl")} data-native-key="people-new-239">
          <label data-native-key="people-new-240">{ui.text("people-new-241", "Reports to")}</label>
          <select
            className={ui.className("people-new-242", "sel")}
            data-ne={"to"}
            data-native-key="people-new-242"
            value={ui.value("people-new-242", "Dhiraj")}
            onChange={(event) => ui.change("people-new-242", event.target.value, event)}
          >
            {data.option1.map((row) => renderOption1[row[0]](ui, row))}
          </select>
        </div>
      </div>
    </section>
  )
}
