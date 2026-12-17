import V4pg from "./people-cards/V4pg"
import Side from "./people-cards/Side"
import Main from "./people-cards/Main"
// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function PeopleCardsScreen({ ui, shell = false }) {
  if (shell)
    return (
      <div className={ui.className("people-cards-166", "wrap")} id={"view"} data-native-key="people-cards-166">
        <V4pg ui={ui} />
      </div>
    )
  return (
    <div className="native-document native-shared" data-native-screen="people-cards">
      <Side ui={ui} />
      {ui.text("people-cards-137", "\n")}
      <Main ui={ui} />
      {ui.text("people-cards-414", "\n")}
      <div className={ui.className("people-cards-415", "toast")} id={"toast"} data-native-key="people-cards-415"></div>
      {ui.text("people-cards-416", "\n\n\n\n")}
    </div>
  )
}
