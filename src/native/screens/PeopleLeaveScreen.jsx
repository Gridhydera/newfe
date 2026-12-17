import V4pg from "./people-leave/V4pg"
import Side from "./people-leave/Side"
import Main from "./people-leave/Main"
// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function PeopleLeaveScreen({ ui, shell = false }) {
  if (shell)
    return (
      <div className={ui.className("people-leave-166", "wrap")} id={"view"} data-native-key="people-leave-166">
        <V4pg ui={ui} />
      </div>
    )
  return (
    <div className="native-document native-shared" data-native-screen="people-leave">
      <Side ui={ui} />
      {ui.text("people-leave-137", "\n")}
      <Main ui={ui} />
      {ui.text("people-leave-687", "\n")}
      <div className={ui.className("people-leave-688", "toast")} id={"toast"} data-native-key="people-leave-688"></div>
      {ui.text("people-leave-689", "\n\n\n\n")}
    </div>
  )
}
