import { renderOption3, renderOption4, renderButtonItem5 } from "./rows"
import data from "./data.json"

export default function Fbar({ ui }) {
  return (
    <div className={ui.className("task-filters-200", "fbar")} data-native-key="task-filters-200">
      <div className={ui.className("task-filters-201", "fl")} data-native-key="task-filters-201">
        <label data-native-key="task-filters-202">{ui.text("task-filters-203", "Search")}</label>
        <label
          className={ui.className("task-filters-204", "pill")}
          style={{ padding: "6px 12px" }}
          data-native-key="task-filters-204"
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
            data-native-key="task-filters-205"
          >
            <circle cx={"11"} cy={"11"} r={"7"} data-native-key="task-filters-206"></circle>
            <path d={"m20 20-3.5-3.5"} data-native-key="task-filters-207"></path>
          </svg>
          <input
            id={"tq"}
            placeholder={"Task or customer"}
            style={{ width: "150px" }}
            data-native-key="task-filters-208"
            value={ui.value("task-filters-208", "")}
            onChange={(event) => ui.change("task-filters-208", event.target.value, event)}
          />
        </label>
      </div>
      <div className={ui.className("task-filters-209", "fl")} data-native-key="task-filters-209">
        <label data-native-key="task-filters-210">{ui.text("task-filters-211", "Date")}</label>
        <div className={ui.className("task-filters-212", "grp")} data-native-key="task-filters-212">
          <select
            className={ui.className("task-filters-213", "sel")}
            id={"tfield"}
            data-native-key="task-filters-213"
            value={ui.value("task-filters-213", "due")}
            onChange={(event) => ui.change("task-filters-213", event.target.value, event)}
          >
            <option data-native-key="task-filters-214">{ui.text("task-filters-215", "Due date")}</option>
            <option data-native-key="task-filters-216">{ui.text("task-filters-217", "Created date")}</option>
            <option data-native-key="task-filters-218">{ui.text("task-filters-219", "Last modified")}</option>
          </select>
          <select
            className={ui.className("task-filters-220", "sel")}
            id={"tdate"}
            data-native-key="task-filters-220"
            value={ui.value("task-filters-220", "any")}
            onChange={(event) => ui.change("task-filters-220", event.target.value, event)}
          >
            {data.option3.map((row) => renderOption3[row[0]](ui, row))}
          </select>
        </div>
      </div>
      <div className={ui.className("task-filters-235", "fl")} data-native-key="task-filters-235">
        <label title={"Days since the task was created"} data-native-key="task-filters-236">
          {ui.text("task-filters-237", "Age · days open")}
        </label>
        <select
          className={ui.className("task-filters-238", "sel")}
          id={"tage"}
          data-native-key="task-filters-238"
          value={ui.value("task-filters-238", "any")}
          onChange={(event) => ui.change("task-filters-238", event.target.value, event)}
        >
          {data.option4.map((row) => renderOption4[row[0]](ui, row))}
        </select>
      </div>
      <div className={ui.className("task-filters-249", "fl")} data-native-key="task-filters-249">
        <label data-native-key="task-filters-250">{ui.text("task-filters-251", "Member name")}</label>
        <div className={ui.className("task-filters-252", "mdd")} data-native-key="task-filters-252">
          <button
            className={ui.className("task-filters-253", "mbtn")}
            id={"tmem"}
            type={"button"}
            data-native-key="task-filters-253"
            onClick={(event) => ui.activate("task-filters-253", event)}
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
              data-native-key="task-filters-254"
            >
              <circle cx={"9"} cy={"8"} r={"3.5"} data-native-key="task-filters-255"></circle>
              <path
                d={"M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"}
                data-native-key="task-filters-256"
              ></path>
            </svg>
            {ui.text("task-filters-257", "All members")}
            <svg
              width={"13"}
              height={"13"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key="task-filters-258"
            >
              <path d={"m6 9 6 6 6-6"} data-native-key="task-filters-259"></path>
            </svg>
          </button>
        </div>
      </div>
      <div className={ui.className("task-filters-260", "fl")} data-native-key="task-filters-260">
        <label data-native-key="task-filters-261">{ui.text("task-filters-262", "Priority")}</label>
        <div className={ui.className("task-filters-263", "grp")} data-native-key="task-filters-263">
          {data.buttonItem5.map((row) => renderButtonItem5[row[0]](ui, row))}
        </div>
      </div>
    </div>
  )
}
