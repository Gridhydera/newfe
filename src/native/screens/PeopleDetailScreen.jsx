import V4pg from "./people-detail/V4pg"
import Side from "./people-detail/Side"
import Main from "./people-detail/Main"
// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function PeopleDetailScreen({ ui, shell = false }) {
  if (shell)
    return (
      <div className={ui.className("people-detail-169", "wrap")} id={"view"} data-native-key="people-detail-169">
        <V4pg ui={ui} />
      </div>
    )
  return (
    <div className="native-document native-shared" data-native-screen="people-detail">
      <Side ui={ui} />
      {ui.text("people-detail-137", "\n")}
      <Main ui={ui} />
      {ui.text("people-detail-439", "\n")}
      <div
        className={ui.className("people-detail-440", "toast")}
        id={"toast"}
        data-native-key="people-detail-440"
      ></div>
      {ui.text("people-detail-441", "\n\n\n\n")}
    </div>
  )
}
