import Hd from "./Hd"
import PLog from "./PLog"
import PNotif from "./PNotif"

export default function Mainview({ ui }) {
  return (
    <div id={"mainview"} data-native-key="system-activity-167">
      {ui.text("system-activity-168", "\n    ")}
      <Hd ui={ui} />
      {ui.text("system-activity-207", "\n\n    ")}
      <div className={ui.className("system-activity-208", "admnote")} data-native-key="system-activity-208">
        <svg
          width={"16"}
          height={"16"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.9"}
          data-native-key="system-activity-209"
        >
          <rect x={"5"} y={"11"} width={"14"} height={"9"} rx={"2"} data-native-key="system-activity-210"></rect>
          <path d={"M8 11V8a4 4 0 0 1 8 0v3"} data-native-key="system-activity-211"></path>
        </svg>
        <span data-native-key="system-activity-212">
          <b data-native-key="system-activity-213">{ui.text("system-activity-214", "Admin only.")}</b>
          {ui.text(
            "system-activity-215",
            " Every action by members, managers and admins is written to this one log automatically. Entries cannot be edited or deleted, and they are kept for 12 months.",
          )}
        </span>
      </div>
      {ui.text("system-activity-216", "\n\n    ")}
      <div className={ui.className("system-activity-217", "tabs")} data-native-key="system-activity-217">
        {ui.text("system-activity-218", "\n      ")}
        <button
          className={ui.className("system-activity-219", "tab on")}
          data-tab={"log"}
          type={"button"}
          data-native-key="system-activity-219"
          onClick={(event) => ui.activate("system-activity-219", event)}
        >
          <svg
            width={"14"}
            height={"14"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"2"}
            data-native-key="system-activity-220"
          >
            <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="system-activity-221"></path>
          </svg>
          {ui.text("system-activity-222", "Activity Log")}
        </button>
        {ui.text("system-activity-223", "\n      ")}
        <button
          className={ui.className("system-activity-224", "tab")}
          data-tab={"all"}
          type={"button"}
          data-native-key="system-activity-224"
          onClick={(event) => ui.activate("system-activity-224", event)}
        >
          <svg
            width={"14"}
            height={"14"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            data-native-key="system-activity-225"
          >
            <rect x={"3"} y={"4"} width={"18"} height={"16"} rx={"2"} data-native-key="system-activity-226"></rect>
            <path d={"M3 10h18M9 4v16"} data-native-key="system-activity-227"></path>
          </svg>
          {ui.text("system-activity-228", "All data")}
        </button>
        {ui.text("system-activity-229", "\n      ")}
        <button
          className={ui.className("system-activity-230", "tab")}
          data-tab={"notif"}
          type={"button"}
          data-native-key="system-activity-230"
          onClick={(event) => ui.activate("system-activity-230", event)}
        >
          <svg
            width={"14"}
            height={"14"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            data-native-key="system-activity-231"
          >
            <path
              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
              data-native-key="system-activity-232"
            ></path>
          </svg>
          {ui.text("system-activity-233", "Notifications ")}
          <span className={ui.className("system-activity-234", "b")} id={"nb"} data-native-key="system-activity-234">
            {ui.text("system-activity-235", "5")}
          </span>
        </button>
        {ui.text("system-activity-236", "\n    ")}
      </div>
      {ui.text("system-activity-237", "\n\n    ")}
      <PLog ui={ui} />
      {ui.text("system-activity-914", "\n\n    ")}
      <section id={"p-all"} hidden={true} data-native-key="system-activity-915">
        {ui.text("system-activity-916", "\n      ")}
        <div
          className={ui.className("system-activity-917", "panel")}
          style={{
            padding: "16px 18px",
            marginBottom: "14px",
            display: "flex",
            alignItems: "center",
            gap: "14px",
            flexWrap: "wrap",
          }}
          data-native-key="system-activity-917"
        >
          {ui.text("system-activity-918", "\n        ")}
          <div style={{ flex: "1", minWidth: "220px" }} data-native-key="system-activity-919">
            <h3
              style={{ margin: "0 0 3px" }}
              data-native-key="system-activity-920"
              onClick={(event) => ui.fold("system-activity-920", event)}
            >
              {ui.text("system-activity-921", "All user activity · ")}
              <span id={"allsub"} data-native-key="system-activity-922"></span>
            </h3>
            <div className={ui.className("system-activity-923", "sub")} data-native-key="system-activity-923">
              {ui.text(
                "system-activity-924",
                "Every member, manager and admin together, ignoring filters. One click downloads it as a spreadsheet-ready CSV (summary per person + full log).",
              )}
            </div>
          </div>
          {ui.text("system-activity-925", "\n        ")}
          <button
            className={ui.className("system-activity-926", "btn pri")}
            id={"dlall2"}
            type={"button"}
            data-native-key="system-activity-926"
            onClick={(event) => ui.activate("system-activity-926", event)}
          >
            {ui.text("system-activity-927", "Download all activity")}
          </button>
          {ui.text("system-activity-928", "\n      ")}
        </div>
        {ui.text("system-activity-929", "\n      ")}
        <div
          className={ui.className("system-activity-930", "panel")}
          style={{ padding: "0", overflow: "auto", marginBottom: "14px" }}
          data-native-key="system-activity-930"
        >
          <table
            className={ui.className("system-activity-931", "at")}
            id={"alls"}
            data-native-key="system-activity-931"
          ></table>
        </div>
        {ui.text("system-activity-932", "\n      ")}
        <div
          className={ui.className("system-activity-933", "panel")}
          style={{ padding: "0", overflow: "auto", maxHeight: "560px" }}
          data-native-key="system-activity-933"
        >
          <table
            className={ui.className("system-activity-934", "at")}
            id={"allt"}
            data-native-key="system-activity-934"
          ></table>
        </div>
        {ui.text("system-activity-935", "\n    ")}
      </section>
      {ui.text("system-activity-936", "\n    ")}
      <PNotif ui={ui} />
      {ui.text("system-activity-1020", "\n   ")}
    </div>
  )
}
