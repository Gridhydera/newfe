import V4chips from "./V4chips"
import { renderOption5 } from "./rows"
import data from "./data.json"

export default function V4card2({ ui }) {
  return (
    <section className={ui.className("leave-new-185", "v4card")} id={"nl1"} data-native-key="leave-new-185">
      <div className={ui.className("leave-new-186", "v4ch")} data-native-key="leave-new-186">
        <h3 data-native-key="leave-new-187">{ui.text("leave-new-188", "Leave")}</h3>
      </div>
      <div className={ui.className("leave-new-189", "fl")} data-native-key="leave-new-189">
        <label data-native-key="leave-new-190">{ui.text("leave-new-191", "For")}</label>
        <select
          className={ui.className("leave-new-192", "sel")}
          data-nl={"who"}
          data-native-key="leave-new-192"
          value={ui.value("leave-new-192", "Rajender Reddy")}
          onChange={(event) => ui.change("leave-new-192", event.target.value, event)}
        >
          {data.option5.map((row) => renderOption5[row[0]](ui, row))}
        </select>
      </div>
      <V4chips ui={ui} />
      <div className={ui.className("leave-new-245", "v4fg")} data-native-key="leave-new-245">
        <div className={ui.className("leave-new-246", "fl")} data-native-key="leave-new-246">
          <label data-native-key="leave-new-247">{ui.text("leave-new-248", "From")}</label>
          <input
            type={"date"}
            className={ui.className("leave-new-249", "inp")}
            data-nl={"a"}
            min={"2026-12-03"}
            data-native-key="leave-new-249"
            value={ui.value("leave-new-249", "2026-12-10")}
            onChange={(event) => ui.change("leave-new-249", event.target.value, event)}
          />
        </div>
        <div className={ui.className("leave-new-250", "fl")} data-native-key="leave-new-250">
          <label data-native-key="leave-new-251">{ui.text("leave-new-252", "To")}</label>
          <input
            type={"date"}
            className={ui.className("leave-new-253", "inp")}
            data-nl={"b"}
            min={"2026-12-03"}
            data-native-key="leave-new-253"
            value={ui.value("leave-new-253", "2026-12-10")}
            onChange={(event) => ui.change("leave-new-253", event.target.value, event)}
          />
        </div>
        <div className={ui.className("leave-new-254", "fl")} data-native-key="leave-new-254">
          <label data-native-key="leave-new-255">{ui.text("leave-new-256", "Half day")}</label>
          <button
            type={"button"}
            className={ui.className("leave-new-257", "v4sw")}
            id={"nlhalf"}
            role={"switch"}
            aria-checked={"false"}
            aria-label={"Half day"}
            data-native-key="leave-new-257"
            onClick={(event) => ui.activate("leave-new-257", event)}
          ></button>
        </div>
      </div>
      <div className={ui.className("leave-new-258", "fl")} data-native-key="leave-new-258">
        <label data-native-key="leave-new-259">{ui.text("leave-new-260", "Reason")}</label>
        <textarea
          className={ui.className("leave-new-261", "inp")}
          rows={"3"}
          data-nl={"why"}
          placeholder={"Say why — your approver sees this"}
          data-native-key="leave-new-261"
          value={ui.value("leave-new-261", "")}
          onChange={(event) => ui.change("leave-new-261", event.target.value, event)}
        ></textarea>
      </div>
      <div className={ui.className("leave-new-262", "fl")} data-native-key="leave-new-262">
        <label data-native-key="leave-new-263">{ui.text("leave-new-264", "Document (optional)")}</label>
        <span style={{ display: "flex", gap: "8px", alignItems: "center" }} data-native-key="leave-new-265">
          <label
            className={ui.className("leave-new-266", "btn sm")}
            style={{ cursor: "pointer" }}
            data-native-key="leave-new-266"
          >
            <svg
              width={"12"}
              height={"12"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key="leave-new-267"
            >
              <path
                d={"m21 11-8.5 8.5a5 5 0 0 1-7-7L14 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L15 7"}
                data-native-key="leave-new-268"
              ></path>
            </svg>
            {ui.text("leave-new-269", "Attach a file")}
            <input
              type={"file"}
              id={"nlfile"}
              hidden={true}
              data-native-key="leave-new-270"
              onChange={(event) => ui.file("leave-new-270", event.target.files)}
            />
          </label>
          <button
            className={ui.className("leave-new-271", "btn sm")}
            id={"nlsample"}
            type={"button"}
            data-native-key="leave-new-271"
            onClick={(event) => ui.activate("leave-new-271", event)}
          >
            {ui.text("leave-new-272", "Use sample: doctor_note.pdf")}
          </button>
        </span>
      </div>
    </section>
  )
}
