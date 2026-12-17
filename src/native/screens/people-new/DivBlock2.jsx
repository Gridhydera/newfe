export default function DivBlock2({ ui }) {
  return (
    <div data-native-key="people-new-251">
      <section className={ui.className("people-new-252", "v4card")} id={"ne3"} data-native-key="people-new-252">
        <div className={ui.className("people-new-253", "v4ch")} data-native-key="people-new-253">
          <h3 data-native-key="people-new-254">{ui.text("people-new-255", "3 · Reporting timing")}</h3>
        </div>
        <div className={ui.className("people-new-256", "v4fg")} data-native-key="people-new-256">
          <div className={ui.className("people-new-257", "fl")} data-native-key="people-new-257">
            <label data-native-key="people-new-258">{ui.text("people-new-259", "Reporting time")}</label>
            <input disabled={ui.peopleInputsLocked()}
              className={ui.className("people-new-260", "inp")}
              type={"time"}
              data-ne={"s"}
              data-native-key="people-new-260"
              value={ui.value("people-new-260", "09:30")}
              onChange={(event) => ui.change("people-new-260", event.target.value, event)}
            />
            {ui.peopleFieldError("people-new-260")}
          </div>
          <div className={ui.className("people-new-261", "fl")} data-native-key="people-new-261">
            <label data-native-key="people-new-262">{ui.text("people-new-263", "End time")}</label>
            <input disabled={ui.peopleInputsLocked()}
              className={ui.className("people-new-264", "inp")}
              type={"time"}
              data-ne={"e"}
              data-native-key="people-new-264"
              value={ui.value("people-new-264", "18:30")}
              onChange={(event) => ui.change("people-new-264", event.target.value, event)}
            />
            {ui.peopleFieldError("people-new-264")}
          </div>
          <div className={ui.className("people-new-265", "fl")} data-native-key="people-new-265">
            <label data-native-key="people-new-266">{ui.text("people-new-267", "Grace period (min)")}</label>
            <input disabled={ui.peopleInputsLocked()}
              className={ui.className("people-new-268", "inp")}
              type={"number"}
              min={"0"}
              max={"180"}
              data-ne={"g"}
              data-native-key="people-new-268"
              value={ui.value("people-new-268", "15")}
              onChange={(event) => ui.change("people-new-268", event.target.value, event)}
            />
            {ui.peopleFieldError("people-new-268")}
          </div>
        </div>
        <div className={ui.className("people-new-269", "note")} data-native-key="people-new-269">
          {ui.text("people-new-270", "Marked late after 09:45 am.")}
        </div>
      </section>
      <section className={ui.className("people-new-271", "v4card")} id={"ne4"} data-native-key="people-new-271">
        <div className={ui.className("people-new-272", "v4ch")} data-native-key="people-new-272">
          <h3 data-native-key="people-new-273">{ui.text("people-new-274", "4 · Leave policy")}</h3>
        </div>
        <div className={ui.className("people-new-275", "note")} data-native-key="people-new-275">
          {ui.text(
            "people-new-276",
            "From Settings › Leave policy: Casual Leave 6 · Sick Leave 6 · Earned Leave 12 · Work From Home 1 · Emergency 0 · Comp-off as earned days a year, credited from the joining date.",
          )}
        </div>
      </section>
      <section className={ui.className("people-new-277", "v4card")} id={"ne5"} data-native-key="people-new-277">
        <div className={ui.className("people-new-278", "v4ch")} data-native-key="people-new-278">
          <h3 data-native-key="people-new-279">{ui.text("people-new-280", "5 · What they can do")}</h3>
          {ui.text("people-new-281", " ")}
        </div>
        <div className={ui.className("people-new-282", "note")} data-native-key="people-new-282">
          {ui.text(
            "people-new-283",
            "Members: Today — View own · Dashboard — View own · Tasks — Edit own · Leads — Edit own · Vendors & quotes — View own · Items & price comparison — View own …",
          )}
        </div>
      </section>
      <div className={ui.className("people-new-284", "v4mf")} data-native-key="people-new-284">
        <span className={ui.className("people-new-285", "err")} role="alert" data-native-key="people-new-285">{ui.peopleFormError()}</span>
        <button
          className={ui.className("people-new-286", "btn")}
          id={"necancel"}
          type={"button"}
          data-native-key="people-new-286"
          onClick={(event) => ui.activate("people-new-286", event)}
        >
          {ui.text("people-new-287", "Cancel")}
        </button>
        <button
          className={ui.className("people-new-288", "btn pri")}
          id={"nesave"}
          type={"button"}
          data-native-key="people-new-288"
          disabled={ui.peopleSaving()}
          onClick={(event) => ui.activate("people-new-288", event)}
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
            data-native-key="people-new-289"
          >
            <path d={"m5 13 4 4L19 7"} data-native-key="people-new-290"></path>
          </svg>
          {ui.text("people-new-291", "Add member")}
        </button>
      </div>
    </div>
  )
}
