import V4grid2 from "./V4grid2"

export default function V4pg({ ui }) {
  return (
    <div className={ui.className("people-new-170", "v4pg")} data-native-key="people-new-170">
      <button
        className={ui.className("people-new-171", "back")}
        data-back={"1"}
        type={"button"}
        data-native-key="people-new-171"
        onClick={(event) => ui.activate("people-new-171", event)}
      >
        <svg
          width={"14"}
          height={"14"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key="people-new-172"
        >
          <path d={"M19 12H5M11 18l-6-6 6-6"} data-native-key="people-new-173"></path>
        </svg>
        {ui.text("people-new-174", " ← Back to People")}
      </button>
      <div className={ui.className("people-new-175", "hd")} data-native-key="people-new-175">
        <div data-native-key="people-new-176">
          <h1 data-native-key="people-new-177">
            {ui.heading("people-new-178", "Add ")}
            <em data-native-key="people-new-179">{ui.text("people-new-180", "member.")}</em>
          </h1>
          <div className={ui.className("people-new-181", "sub")} data-native-key="people-new-181">
            {ui.text(
              "people-new-182",
              "They get a WhatsApp and email invite to set up the Grid app on the joining date.",
            )}
          </div>
        </div>
      </div>
      <V4grid2 ui={ui} />
    </div>
  )
}
