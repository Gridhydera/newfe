import Cols2 from "./announcements-new/Cols2"
import Side from "./announcements-new/Side"
import Main from "./announcements-new/Main"
// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function AnnouncementsNewScreen({ ui, shell = false }) {
  if (shell)
    return (
      <div
        className={ui.className("announcements-new-169", "wrap")}
        id={"view"}
        data-native-key="announcements-new-169"
      >
        <button
          className={ui.className("announcements-new-170", "back")}
          data-back={"1"}
          type={"button"}
          data-native-key="announcements-new-170"
          onClick={(event) => ui.activate("announcements-new-170", event)}
        >
          {ui.text("announcements-new-171", "← Back to Announcements")}
        </button>
        <div className={ui.className("announcements-new-172", "hd")} data-native-key="announcements-new-172">
          <div data-native-key="announcements-new-173">
            <h1 data-native-key="announcements-new-174">
              {ui.heading("announcements-new-175", "New ")}
              <em data-native-key="announcements-new-176">{ui.text("announcements-new-177", "announcement.")}</em>
            </h1>
            <div className={ui.className("announcements-new-178", "sub")} data-native-key="announcements-new-178">
              {ui.text(
                "announcements-new-179",
                "Write once, choose who gets it and on which channels. The previews update as you type.",
              )}
            </div>
          </div>
        </div>
        <Cols2 ui={ui} />
      </div>
    )
  return (
    <div className="native-document native-shared" data-native-screen="announcements-new">
      <Side ui={ui} />
      {ui.text("announcements-new-137", "\n")}
      <Main ui={ui} />
      {ui.text("announcements-new-352", "\n")}
      <div
        className={ui.className("announcements-new-353", "toast")}
        id={"toast"}
        data-native-key="announcements-new-353"
      ></div>
      {ui.text("announcements-new-354", "\n\n\n\n")}
    </div>
  )
}
