import Side from "./system-activity/Side"
import Main from "./system-activity/Main"
// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function SystemActivityScreen({ ui }) {
  return (
    <div className="native-document native-activity" data-native-screen="system-activity">
      <Side ui={ui} />
      {ui.text("system-activity-137", "\n\n")}
      <Main ui={ui} />
      {ui.text("system-activity-1025", "\n\n")}
      <div
        className={ui.className("system-activity-1026", "toast")}
        id={"toast"}
        data-native-key="system-activity-1026"
      ></div>
      {ui.text("system-activity-1027", "\n\n\n\n\n\n")}
    </div>
  )
}
