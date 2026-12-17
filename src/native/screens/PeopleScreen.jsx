import V4pg from "./people/V4pg"
import Side from "./people/Side"
import Main from "./people/Main"
// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function PeopleScreen({ ui, shell = false }) {
  if (shell)
    return (
      <div className={ui.className("people-166", "wrap")} id={"view"} data-native-key="people-166">
        <V4pg ui={ui} />
      </div>
    )
  return (
    <div className="native-document native-shared" data-native-screen="people">
      <Side ui={ui} />
      {ui.text("people-137", "\n")}
      <Main ui={ui} />
      {ui.text("people-725", "\n")}
      <div className={ui.className("people-726", "toast")} id={"toast"} data-native-key="people-726"></div>
      {ui.text("people-727", "\n\n\n\n")}
    </div>
  )
}
