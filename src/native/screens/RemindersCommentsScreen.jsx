import Hero from "./reminders-comments/Hero"
import Cols2 from "./reminders-comments/Cols2"
import Side from "./reminders-comments/Side"
import Main from "./reminders-comments/Main"
// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function RemindersCommentsScreen({ ui, shell = false }) {
  if (shell)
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
        <Hero ui={ui} />
        <Cols2 ui={ui} />
      </div>
    )
  return (
    <div className="native-document native-shared" data-native-screen="reminders-comments">
      <Side ui={ui} />
      {ui.text("reminders-comments-137", "\n")}
      <Main ui={ui} />
      {ui.text("reminders-comments-577", "\n")}
      <div
        className={ui.className("reminders-comments-578", "toast")}
        id={"toast"}
        data-native-key="reminders-comments-578"
      ></div>
      {ui.text("reminders-comments-579", "\n\n\n\n")}
    </div>
  )
}
