import DivBlock2 from "./DivBlock2"

export default function Cmt({ ui }) {
  return (
    <div
      className={ui.className("reminders-comments-356", "cmt")}
      data-c={"S96"}
      data-native-key="reminders-comments-356"
      onClick={(event) => ui.activate("reminders-comments-356", event)}
    >
      <span
        className={ui.className("reminders-comments-357", "avt")}
        title={"Priya"}
        style={{ background: "#2F5D8A", width: "32px", height: "32px", fontSize: "12px" }}
        data-native-key="reminders-comments-357"
      >
        {ui.text("reminders-comments-358", "P")}
      </span>
      <DivBlock2 ui={ui} />
    </div>
  )
}
