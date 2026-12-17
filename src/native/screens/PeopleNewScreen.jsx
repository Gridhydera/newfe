import V4pg from "./people-new/V4pg"
import Side from "./people-new/Side"
import Main from "./people-new/Main"
// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function PeopleNewScreen({ ui, shell = false }) {
  if (shell)
    return (
      <div className={ui.className("people-new-169", "wrap")} id={"view"} data-native-key="people-new-169">
        <V4pg ui={ui} />
      </div>
    )
  return (
    <div className="native-document native-shared" data-native-screen="people-new">
      <Side ui={ui} />
      {ui.text("people-new-137", "\n")}
      <Main ui={ui} />
      {ui.text("people-new-293", "\n")}
      <div className={ui.className("people-new-294", "toast")} id={"toast"} data-native-key="people-new-294"></div>
      {ui.text("people-new-295", "\n\n\n\n")}
    </div>
  )
}
