export default function Anc({ ui }) {
  return (
    <div
      className={ui.className("announcements-245", "anc")}
      data-an={"ANN-016"}
      data-native-key="announcements-245"
      onClick={(event) => ui.activate("announcements-245", event)}
    >
      <div data-native-key="announcements-246">
        <h4 data-native-key="announcements-247" onClick={(event) => ui.fold("announcements-247", event)}>
          {ui.text("announcements-248", "Office closed on 25 Dec – Christmas")}
          <span className={ui.className("announcements-249", "ast Sent")} data-native-key="announcements-249">
            {ui.text("announcements-250", "Sent")}
          </span>
          <span className={ui.className("announcements-251", "lockb")} data-native-key="announcements-251">
            <svg
              width={"10"}
              height={"10"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key="announcements-252"
            >
              <path d={"M12 17v5M5 17h14l-2-4V5H7v8z"} data-native-key="announcements-253"></path>
            </svg>
            {ui.text("announcements-254", "Pinned")}
          </span>
        </h4>
        <p data-native-key="announcements-255">
          {ui.text(
            "announcements-256",
            "The head office and both branches will be closed on Friday, 25 Dec. Emergency cylinder deliveries continue as per the on-call roster shared by Priya.",
          )}
        </p>
        <div className={ui.className("announcements-257", "mm")} data-native-key="announcements-257">
          <span
            className={ui.className("announcements-258", "avt")}
            title={"Naveen Kumar S"}
            style={{ background: "#6B5BD6", width: "18px", height: "18px", fontSize: "8px" }}
            data-native-key="announcements-258"
          >
            {ui.text("announcements-259", "NK")}
          </span>
          {ui.text("announcements-260", "Naveen Kumar S · 01 Dec 2026, 10:00 am · ")}
          <svg
            width={"12"}
            height={"12"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            data-native-key="announcements-261"
          >
            <circle cx={"9"} cy={"8"} r={"3.5"} data-native-key="announcements-262"></circle>
            <path
              d={"M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"}
              data-native-key="announcements-263"
            ></path>
          </svg>
          {ui.text("announcements-264", "Everyone (12) · ")}
          <span className={ui.className("announcements-265", "chn App")} data-native-key="announcements-265">
            {ui.text("announcements-266", "App")}
          </span>
          {ui.text("announcements-267", " ")}
          <span className={ui.className("announcements-268", "chn Email")} data-native-key="announcements-268">
            {ui.text("announcements-269", "Email")}
          </span>
        </div>
      </div>
      <div data-native-key="announcements-270">
        <div className={ui.className("announcements-271", "sbar")} data-native-key="announcements-271">
          <div className={ui.className("announcements-272", "l")} data-native-key="announcements-272">
            <span data-native-key="announcements-273">{ui.text("announcements-274", "App · read")}</span>
            <b data-native-key="announcements-275">{ui.text("announcements-276", "8 / 12")}</b>
          </div>
          <div className={ui.className("announcements-277", "t")} data-native-key="announcements-277">
            <i style={{ width: "67%" }} data-native-key="announcements-278"></i>
          </div>
        </div>
        <div className={ui.className("announcements-279", "sbar")} data-native-key="announcements-279">
          <div className={ui.className("announcements-280", "l")} data-native-key="announcements-280">
            <span data-native-key="announcements-281">{ui.text("announcements-282", "Email · opened")}</span>
            <b data-native-key="announcements-283">{ui.text("announcements-284", "6 / 12")}</b>
          </div>
          <div className={ui.className("announcements-285", "t")} data-native-key="announcements-285">
            <i style={{ width: "50%" }} data-native-key="announcements-286"></i>
          </div>
        </div>
      </div>
    </div>
  )
}
