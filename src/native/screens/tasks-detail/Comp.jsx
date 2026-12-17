import Ctb from "./Ctb"

export default function Comp({ ui }) {
  return (
    <div
      className={ui.className("tasks-detail-302", "comp")}
      data-k={`${ui.taskRecord()?.code || ui.taskRecord()?.id || ""}|`}
      data-native-key="tasks-detail-302"
    >
      <div className={ui.className("tasks-detail-303", "mdrop")} hidden={true} data-native-key="tasks-detail-303"></div>
      <textarea
        data-act={"txt"}
        placeholder={"Write a comment… type @ to mention someone"}
        data-native-key="tasks-detail-304"
        value={ui.value("tasks-detail-304", "")}
        onChange={(event) => ui.change("tasks-detail-304", event.target.value, event)}
      ></textarea>
      <div className={ui.className("tasks-detail-305", "mh")} hidden={true} data-native-key="tasks-detail-305">
        <svg
          width={"11"}
          height={"11"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key="tasks-detail-306"
        >
          <path
            d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
            data-native-key="tasks-detail-307"
          ></path>
        </svg>
        {ui.text("tasks-detail-308", "  will be notified on the app")}
      </div>
      <Ctb ui={ui} />
      <input
        type={"file"}
        multiple={true}
        hidden={true}
        data-act={"file"}
        data-native-key="tasks-detail-344"
        onChange={(event) => ui.file("tasks-detail-344", event.target.files)}
      />
    </div>
  )
}
