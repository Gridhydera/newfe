export default function Anc2({ ui }) {
  return (
    <div
      className={ui.className("announcements-344", "anc")}
      data-an={"ANN-014"}
      data-native-key="announcements-344"
      onClick={(event) => ui.activate("announcements-344", event)}
    >
      <div data-native-key="announcements-345">
        <h4 data-native-key="announcements-346" onClick={(event) => ui.fold("announcements-346", event)}>
          {ui.text("announcements-347", "PESO checklist before every manifold handover")}
          <span className={ui.className("announcements-348", "ast Sent")} data-native-key="announcements-348">
            {ui.text("announcements-349", "Sent")}
          </span>
        </h4>
        <p data-native-key="announcements-350">
          {ui.text(
            "announcements-351",
            "Before handing over any LPG manifold or vaporiser installation, complete the 12-point PESO checklist in Grid and upload the signed copy. Handovers without the checklist will not be closed.",
          )}
        </p>
        <div className={ui.className("announcements-352", "mm")} data-native-key="announcements-352">
          <span
            className={ui.className("announcements-353", "avt")}
            title={"Rajender Reddy"}
            style={{ background: "#F29D1B", width: "18px", height: "18px", fontSize: "8px" }}
            data-native-key="announcements-353"
          >
            {ui.text("announcements-354", "RR")}
          </span>
          {ui.text("announcements-355", "Rajender Reddy · 28 Nov 2026, 11:30 am · ")}
          <svg
            width={"12"}
            height={"12"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            data-native-key="announcements-356"
          >
            <circle cx={"9"} cy={"8"} r={"3.5"} data-native-key="announcements-357"></circle>
            <path
              d={"M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"}
              data-native-key="announcements-358"
            ></path>
          </svg>
          {ui.text("announcements-359", "Manager, Member (10) · ")}
          <span className={ui.className("announcements-360", "chn App")} data-native-key="announcements-360">
            {ui.text("announcements-361", "App")}
          </span>
          {ui.text("announcements-362", " ")}
          <span className={ui.className("announcements-363", "chn WhatsApp")} data-native-key="announcements-363">
            {ui.text("announcements-364", "WhatsApp")}
          </span>
        </div>
      </div>
      <div data-native-key="announcements-365">
        <div className={ui.className("announcements-366", "sbar")} data-native-key="announcements-366">
          <div className={ui.className("announcements-367", "l")} data-native-key="announcements-367">
            <span data-native-key="announcements-368">{ui.text("announcements-369", "App · read")}</span>
            <b data-native-key="announcements-370">{ui.text("announcements-371", "8 / 10")}</b>
          </div>
          <div className={ui.className("announcements-372", "t")} data-native-key="announcements-372">
            <i style={{ width: "80%" }} data-native-key="announcements-373"></i>
          </div>
        </div>
        <div className={ui.className("announcements-374", "sbar")} data-native-key="announcements-374">
          <div className={ui.className("announcements-375", "l")} data-native-key="announcements-375">
            <span data-native-key="announcements-376">{ui.text("announcements-377", "WhatsApp · read")}</span>
            <b data-native-key="announcements-378">{ui.text("announcements-379", "6 / 9")}</b>
          </div>
          <div className={ui.className("announcements-380", "t")} data-native-key="announcements-380">
            <i style={{ width: "67%" }} data-native-key="announcements-381"></i>
          </div>
        </div>
        <div className={ui.className("announcements-382", "sbar")} data-native-key="announcements-382">
          <div className={ui.className("announcements-383", "l")} data-native-key="announcements-383">
            <span data-native-key="announcements-384">{ui.text("announcements-385", "Acknowledged")}</span>
            <b data-native-key="announcements-386">{ui.text("announcements-387", "6 / 10")}</b>
          </div>
          <div className={ui.className("announcements-388", "t")} data-native-key="announcements-388">
            <i style={{ width: "60%", background: "var(--gold)" }} data-native-key="announcements-389"></i>
          </div>
        </div>
      </div>
    </div>
  )
}
