import Hero2 from "./Hero2"
import Cols22 from "./Cols22"

export default function View({ ui }) {
  return (
    <div
      className={ui.className("reminders-comments-169", "wrap")}
      id={"view"}
      data-native-key="reminders-comments-169"
    >
      <button
        className={ui.className("reminders-comments-170", "back")}
        data-back={"1"}
        type={"button"}
        data-native-key="reminders-comments-170"
        onClick={(event) => ui.activate("reminders-comments-170", event)}
      >
        {ui.text("reminders-comments-171", "← Back to Tasks")}
      </button>
      <Hero2 ui={ui} />
      <Cols22 ui={ui} />
    </div>
  )
}
