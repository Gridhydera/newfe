import DivBlock5 from "./DivBlock5"

export default function Cols22({ ui }) {
  return (
    <div className={ui.className("reminders-comments-214", "cols2")} data-native-key="reminders-comments-214">
      <DivBlock5 ui={ui} />
      <aside data-native-key="reminders-comments-547">
        <div className={ui.className("reminders-comments-548", "panel")} data-native-key="reminders-comments-548">
          <h3 data-native-key="reminders-comments-549" onClick={(event) => ui.fold("reminders-comments-549", event)}>
            {ui.text("reminders-comments-550", "Reminders sent")}
          </h3>
          <div id={"trh"} data-native-key="reminders-comments-551">
            <div className={ui.className("reminders-comments-552", "hist")} data-native-key="reminders-comments-552">
              <div className={ui.className("reminders-comments-553", "hi")} data-native-key="reminders-comments-553">
                <span className={ui.className("reminders-comments-554", "bi")} data-native-key="reminders-comments-554">
                  <svg
                    width={"12"}
                    height={"12"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="reminders-comments-555"
                  >
                    <path
                      d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                      data-native-key="reminders-comments-556"
                    ></path>
                  </svg>
                </span>
                <div data-native-key="reminders-comments-557">
                  <b data-native-key="reminders-comments-558">{ui.text("reminders-comments-559", "Rajender Reddy")}</b>
                  {ui.text("reminders-comments-560", " → Sneha Verma")}
                  <small data-native-key="reminders-comments-561">
                    {ui.text("reminders-comments-562", "Today, 06:10 pm · ")}
                    <span
                      className={ui.className("reminders-comments-563", "chn App")}
                      data-native-key="reminders-comments-563"
                    >
                      {ui.text("reminders-comments-564", "App")}
                    </span>
                    {ui.text("reminders-comments-565", " ")}
                    <span
                      className={ui.className("reminders-comments-566", "chn WhatsApp")}
                      data-native-key="reminders-comments-566"
                    >
                      {ui.text("reminders-comments-567", "WhatsApp")}
                    </span>
                    {ui.text("reminders-comments-568", " · Sent")}
                  </small>
                  <small style={{ color: "#444", fontStyle: "italic" }} data-native-key="reminders-comments-569">
                    {ui.text(
                      "reminders-comments-570",
                      "“Hi Sneha, the revised quote for MRK Castings is due tomorrow (04 Dec). Please send it to…”",
                    )}
                  </small>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={ui.className("reminders-comments-571", "panel")} data-native-key="reminders-comments-571">
          <h3 data-native-key="reminders-comments-572" onClick={(event) => ui.fold("reminders-comments-572", event)}>
            {ui.text("reminders-comments-573", "Last modified")}
          </h3>
          <div className={ui.className("reminders-comments-574", "note")} data-native-key="reminders-comments-574">
            {ui.text(
              "reminders-comments-575",
              "03 Dec 2026 · comments, reminders and status changes are also recorded in System Activity.",
            )}
          </div>
        </div>
      </aside>
    </div>
  )
}
