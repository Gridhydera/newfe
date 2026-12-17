import DivBlock3 from "./DivBlock3"

export default function Cmt2({ ui }) {
  return (
    <div
      className={ui.className("reminders-comments-400", "cmt")}
      data-c={"S97"}
      data-native-key="reminders-comments-400"
      onClick={(event) => ui.activate("reminders-comments-400", event)}
    >
      <span
        className={ui.className("reminders-comments-401", "avt")}
        title={"Sneha Verma"}
        style={{ background: "#3B82F6", width: "32px", height: "32px", fontSize: "12px" }}
        data-native-key="reminders-comments-401"
      >
        {ui.text("reminders-comments-402", "SV")}
      </span>
      <DivBlock3 ui={ui} />
    </div>
  )
}
