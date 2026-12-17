import V4pg from "./people-org/V4pg"
import Side from "./people-org/Side"
import Main from "./people-org/Main"
// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function PeopleOrgScreen({ ui, shell = false }) {
  if (shell)
    return (
      <div className={ui.className("people-org-166", "wrap")} id={"view"} data-native-key="people-org-166">
        <V4pg ui={ui} />
      </div>
    )
  return (
    <div className="native-document native-shared" data-native-screen="people-org">
      <Side ui={ui} />
      {ui.text("people-org-137", "\n")}
      <Main ui={ui} />
      {ui.text("people-org-387", "\n")}
      <div className={ui.className("people-org-388", "toast")} id={"toast"} data-native-key="people-org-388"></div>
      {ui.text("people-org-389", "\n\n\n\n")}
    </div>
  )
}
