import { renderOption3, renderOption4, renderButtonItem5 } from "./rows"
import data from "./data.json"

export default function Fbar({ ui }) {
  return (
    <div className={ui.className("tasks-list-200", "fbar")} data-native-key="tasks-list-200">
      <div className={ui.className("tasks-list-201", "fl")} data-native-key="tasks-list-201">
        <label data-native-key="tasks-list-202">{ui.text("tasks-list-203", "Search")}</label>
        <label
          className={ui.className("tasks-list-204", "pill")}
          style={{ padding: "6px 12px" }}
          data-native-key="tasks-list-204"
        >
          <svg
            width={"13"}
            height={"13"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            data-native-key="tasks-list-205"
          >
            <circle cx={"11"} cy={"11"} r={"7"} data-native-key="tasks-list-206"></circle>
            <path d={"m20 20-3.5-3.5"} data-native-key="tasks-list-207"></path>
          </svg>
          <input
            id={"tq"}
            placeholder={"Task or customer"}
            style={{ width: "150px" }}
            data-native-key="tasks-list-208"
            value={ui.value("tasks-list-208", "")}
            onChange={(event) => ui.change("tasks-list-208", event.target.value, event)}
          />
        </label>
      </div>
      <div className={ui.className("tasks-list-209", "fl")} data-native-key="tasks-list-209">
        <label data-native-key="tasks-list-210">{ui.text("tasks-list-211", "Date")}</label>
        <div className={ui.className("tasks-list-212", "grp")} data-native-key="tasks-list-212">
          <select
            className={ui.className("tasks-list-213", "sel")}
            id={"tfield"}
            data-native-key="tasks-list-213"
            value={ui.value("tasks-list-213", "due")}
            onChange={(event) => ui.change("tasks-list-213", event.target.value, event)}
          >
            <option data-native-key="tasks-list-214">{ui.text("tasks-list-215", "Due date")}</option>
            <option data-native-key="tasks-list-216">{ui.text("tasks-list-217", "Created date")}</option>
            <option data-native-key="tasks-list-218">{ui.text("tasks-list-219", "Last modified")}</option>
          </select>
          <select
            className={ui.className("tasks-list-220", "sel")}
            id={"tdate"}
            data-native-key="tasks-list-220"
            value={ui.value("tasks-list-220", "any")}
            onChange={(event) => ui.change("tasks-list-220", event.target.value, event)}
          >
            {data.option3.map((row) => renderOption3[row[0]](ui, row))}
          </select>
        </div>
      </div>
      <div className={ui.className("tasks-list-235", "fl")} data-native-key="tasks-list-235">
        <label title={"Days since the task was created"} data-native-key="tasks-list-236">
          {ui.text("tasks-list-237", "Age · days open")}
        </label>
        <select
          className={ui.className("tasks-list-238", "sel")}
          id={"tage"}
          data-native-key="tasks-list-238"
          value={ui.value("tasks-list-238", "any")}
          onChange={(event) => ui.change("tasks-list-238", event.target.value, event)}
        >
          {data.option4.map((row) => renderOption4[row[0]](ui, row))}
        </select>
      </div>
      <div className={ui.className("tasks-list-249", "fl")} data-native-key="tasks-list-249">
        <label data-native-key="tasks-list-250">{ui.text("tasks-list-251", "Member name")}</label>
        <div className={ui.className("tasks-list-252", "mdd")} data-native-key="tasks-list-252">
          <button
            className={ui.className("tasks-list-253", "mbtn")}
            id={"tmem"}
            type={"button"}
            data-native-key="tasks-list-253"
            onClick={(event) => ui.activate("tasks-list-253", event)}
          >
            <svg
              width={"14"}
              height={"14"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key="tasks-list-254"
            >
              <circle cx={"9"} cy={"8"} r={"3.5"} data-native-key="tasks-list-255"></circle>
              <path
                d={"M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"}
                data-native-key="tasks-list-256"
              ></path>
            </svg>
            {ui.text("tasks-list-257", "All members")}
            <svg
              width={"13"}
              height={"13"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key="tasks-list-258"
            >
              <path d={"m6 9 6 6 6-6"} data-native-key="tasks-list-259"></path>
            </svg>
          </button>
        </div>
      </div>
      <div className={ui.className("tasks-list-260", "fl")} data-native-key="tasks-list-260">
        <label data-native-key="tasks-list-261">{ui.text("tasks-list-262", "Priority")}</label>
        <div className={ui.className("tasks-list-263", "grp")} data-native-key="tasks-list-263">
          {data.buttonItem5.map((row) => renderButtonItem5[row[0]](ui, row))}
        </div>
      </div>
    </div>
  )
}
