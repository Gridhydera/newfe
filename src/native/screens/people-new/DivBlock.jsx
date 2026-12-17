import V4card from "./V4card"

export default function DivBlock({ ui }) {
  return (
    <div data-native-key="people-new-184">
      <section className={ui.className("people-new-185", "v4card")} id={"ne1"} data-native-key="people-new-185">
        <div className={ui.className("people-new-186", "v4ch")} data-native-key="people-new-186">
          <h3 data-native-key="people-new-187">{ui.text("people-new-188", "1 · Personal details")}</h3>
        </div>
        <div className={ui.className("people-new-189", "v4fg")} data-native-key="people-new-189">
          <div className={ui.className("people-new-190", "fl")} data-native-key="people-new-190">
            <label data-native-key="people-new-191">{ui.text("people-new-192", "Full name")}</label>
            <input
              className={ui.className("people-new-193", "inp")}
              data-ne={"n"}
              placeholder={"e.g. Kiran Rao"}
              data-native-key="people-new-193"
              value={ui.value("people-new-193", "")}
              onChange={(event) => ui.change("people-new-193", event.target.value, event)}
            />
          </div>
          <div className={ui.className("people-new-194", "fl")} data-native-key="people-new-194">
            <label data-native-key="people-new-195">{ui.text("people-new-196", "Mobile (WhatsApp)")}</label>
            <input
              className={ui.className("people-new-197", "inp")}
              data-ne={"ph"}
              placeholder={"+91 90000 00000"}
              data-native-key="people-new-197"
              value={ui.value("people-new-197", "")}
              onChange={(event) => ui.change("people-new-197", event.target.value, event)}
            />
          </div>
          <div className={ui.className("people-new-198", "fl")} data-native-key="people-new-198">
            <label data-native-key="people-new-199">{ui.text("people-new-200", "Work email")}</label>
            <input
              className={ui.className("people-new-201", "inp")}
              data-ne={"em"}
              placeholder={"name@clearenergy.ai"}
              data-native-key="people-new-201"
              value={ui.value("people-new-201", "")}
              onChange={(event) => ui.change("people-new-201", event.target.value, event)}
            />
          </div>
          <div className={ui.className("people-new-202", "fl")} data-native-key="people-new-202">
            <label data-native-key="people-new-203">{ui.text("people-new-204", "Joining date")}</label>
            <input
              className={ui.className("people-new-205", "inp")}
              type={"date"}
              data-ne={"join"}
              data-native-key="people-new-205"
              value={ui.value("people-new-205", "2026-12-07")}
              onChange={(event) => ui.change("people-new-205", event.target.value, event)}
            />
          </div>
        </div>
      </section>
      <V4card ui={ui} />
    </div>
  )
}
