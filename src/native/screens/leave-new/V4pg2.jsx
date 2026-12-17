import V4grid22 from "./V4grid22"

export default function V4pg2({ ui }) {
  return (
    <div className={ui.className("leave-new-170", "v4pg")} data-native-key="leave-new-170">
      <button
        className={ui.className("leave-new-171", "back")}
        data-back={"1"}
        type={"button"}
        data-native-key="leave-new-171"
        onClick={(event) => ui.activate("leave-new-171", event)}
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
          data-native-key="leave-new-172"
        >
          <path d={"M19 12H5M11 18l-6-6 6-6"} data-native-key="leave-new-173"></path>
        </svg>
        {ui.text("leave-new-174", " ← Back to Leave Management")}
      </button>
      <div className={ui.className("leave-new-175", "hd")} data-native-key="leave-new-175">
        <div data-native-key="leave-new-176">
          <h1 data-native-key="leave-new-177">
            {ui.heading("leave-new-178", "Apply ")}
            <em data-native-key="leave-new-179">{ui.text("leave-new-180", "leave.")}</em>
          </h1>
          <div className={ui.className("leave-new-181", "sub")} data-native-key="leave-new-181">
            {ui.text("leave-new-182", "Goes to an admin for approval. You are told on the app, email and WhatsApp.")}
          </div>
        </div>
      </div>
      <V4grid22 ui={ui} />
    </div>
  )
}
