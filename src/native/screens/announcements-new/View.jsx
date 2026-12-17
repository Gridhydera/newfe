import Cols22 from "./Cols22"

export default function View({ ui }) {
  return (
    <div className={ui.className("announcements-new-169", "wrap")} id={"view"} data-native-key="announcements-new-169">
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
      <Cols22 ui={ui} />
    </div>
  )
}
