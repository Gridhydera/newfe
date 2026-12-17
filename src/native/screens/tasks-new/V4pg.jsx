import V4card from "./V4card"

export default function V4pg({ ui }) {
  return (
    <div className={ui.className("tasks-new-170", "v4pg")} data-native-key="tasks-new-170">
      <button
        className={ui.className("tasks-new-171", "back")}
        data-back={"1"}
        type={"button"}
        data-native-key="tasks-new-171"
        onClick={(event) => ui.activate("tasks-new-171", event)}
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
          data-native-key="tasks-new-172"
        >
          <path d={"M19 12H5M11 18l-6-6 6-6"} data-native-key="tasks-new-173"></path>
        </svg>
        {ui.text("tasks-new-174", ui.taskIsEditing() ? " ← Back to task" : " ← Back to Tasks")}
      </button>
      <div className={ui.className("tasks-new-175", "hd")} data-native-key="tasks-new-175">
        <div data-native-key="tasks-new-176">
          <h1 data-native-key="tasks-new-177">
            {ui.heading("tasks-new-178", ui.taskIsEditing() ? "Edit " : "New ")}
            <em data-native-key="tasks-new-179">{ui.text("tasks-new-180", "task.")}</em>
          </h1>
          <div className={ui.className("tasks-new-181", "sub")} data-native-key="tasks-new-181">
            {ui.text(
              "tasks-new-182",
              ui.taskIsEditing()
                ? "Update the task details and save your changes."
                : "Everyone assigned is told on the app. It appears in To-Do.",
            )}
          </div>
        </div>
      </div>
      <V4card ui={ui} />
      <div className={ui.className("tasks-new-361", "v4mf")} data-native-key="tasks-new-361">
        <span className={ui.className("tasks-new-362", "err")} data-native-key="tasks-new-362"></span>
        <button
          className={ui.className("tasks-new-363", "btn")}
          id={"ntcancel"}
          type={"button"}
          data-native-key="tasks-new-363"
          onClick={(event) => ui.activate("tasks-new-363", event)}
        >
          {ui.text("tasks-new-364", "Cancel")}
        </button>
        <button
          className={ui.className("tasks-new-365", "btn pri")}
          id={"ntsave"}
          type={"button"}
          data-native-key="tasks-new-365"
          onClick={(event) => ui.activate("tasks-new-365", event)}
        >
          <svg
            width={"13"}
            height={"13"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            data-native-key="tasks-new-366"
          >
            <path d={"m5 13 4 4L19 7"} data-native-key="tasks-new-367"></path>
          </svg>
          {ui.text("tasks-new-368", ui.taskIsEditing() ? "Save changes" : "Create task")}
        </button>
      </div>
    </div>
  )
}
