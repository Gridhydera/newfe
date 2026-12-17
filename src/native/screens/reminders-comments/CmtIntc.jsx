import DivBlock4 from "./DivBlock4"

export default function CmtIntc({ ui }) {
  return (
    <div
      className={ui.className("reminders-comments-458", "cmt intc")}
      data-c={"S99"}
      data-native-key="reminders-comments-458"
      onClick={(event) => ui.activate("reminders-comments-458", event)}
    >
      <span
        className={ui.className("reminders-comments-459", "avt")}
        title={"Dhiraj"}
        style={{ background: "#E0574F", width: "32px", height: "32px", fontSize: "12px" }}
        data-native-key="reminders-comments-459"
      >
        {ui.text("reminders-comments-460", "D")}
      </span>
      <DivBlock4 ui={ui} />
    </div>
  )
}
