import V4pg from "./leave-new/V4pg"
import Side from "./leave-new/Side"
import Main from "./leave-new/Main"
// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function LeaveNewScreen({ ui, shell = false }) {
  if (shell)
    return (
      <div className={ui.className("leave-new-169", "wrap")} id={"view"} data-native-key="leave-new-169">
        <V4pg ui={ui} />
      </div>
    )
  return (
    <div className="native-document native-shared" data-native-screen="leave-new">
      <Side ui={ui} />
      {ui.text("leave-new-137", "\n")}
      <Main ui={ui} />
      {ui.text("leave-new-306", "\n")}
      <div className={ui.className("leave-new-307", "toast")} id={"toast"} data-native-key="leave-new-307"></div>
      {ui.text("leave-new-308", "\n\n\n\n")}
    </div>
  )
}
