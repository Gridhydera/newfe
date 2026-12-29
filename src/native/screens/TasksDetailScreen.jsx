import Side from "./tasks-detail/Side"
import Hero from "./tasks-detail/Hero"
import Cols2 from "./tasks-detail/Cols2"
import SendReminderModal from "../components/SendReminderModal"
// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function TasksDetailScreen({ ui, shell = false }) {
  if (shell) return <TasksDetailContent ui={ui} />
  return (
    <div className="native-document native-shared" data-native-screen="tasks-detail">
      <Side ui={ui} />
      {ui.text("tasks-detail-137", "\n")}
      <div className={ui.className("tasks-detail-138", "main")} data-native-key="tasks-detail-138">
        {ui.text("tasks-detail-139", "\n  ")}
        <header className={ui.className("tasks-detail-140", "top")} data-native-key="tasks-detail-140">
          {ui.text("tasks-detail-141", "\n    ")}
          <div className={ui.className("tasks-detail-142", "crumb")} id={"crumb"} data-native-key="tasks-detail-142">
            {ui.text("tasks-detail-143", "Workspace › ")}
            <a
              href={"#"}
              data-lv={"0"}
              data-native-key="tasks-detail-144"
              onClick={(event) => ui.activate("tasks-detail-144", event)}
            >
              {ui.text("tasks-detail-145", "Tasks")}
            </a>
            {ui.text("tasks-detail-146", " › ")}
            <b data-native-key="tasks-detail-147">{ui.taskTitleShort()}</b>
          </div>
          {ui.text("tasks-detail-149", "\n    ")}
          <div
            className={ui.className("tasks-detail-150", "gsearch")}
            role={"button"}
            tabIndex={"0"}
            title={"Search · ⌘K"}
            data-native-key="tasks-detail-150"
            onClick={(event) => ui.activate("tasks-detail-150", event)}
          >
            <svg
              width={"14"}
              height={"14"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"2"}
              data-native-key="tasks-detail-151"
            >
              <circle cx={"11"} cy={"11"} r={"7"} data-native-key="tasks-detail-152"></circle>
              <path d={"m20 20-3.5-3.5"} data-native-key="tasks-detail-153"></path>
            </svg>
            {ui.text("tasks-detail-154", "Search tasks, leads, people…")}
          </div>
          {ui.text("tasks-detail-155", "\n    ")}
          {ui.text("tasks-detail-156", "\n    ")}
          <div
            className={ui.className("tasks-detail-157", "me")}
            id={"me"}
            role={"button"}
            tabIndex={"0"}
            title={"Account · profile, help, sign out"}
            data-native-key="tasks-detail-157"
            onClick={(event) => ui.account(event)}
          >
            <svg
              width={"18"}
              height={"18"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"#B5472B"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key="tasks-detail-158"
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key="tasks-detail-159"
              ></path>
            </svg>
            <span
              className={ui.className("tasks-detail-160", "avt")}
              title={"Rajender Reddy"}
              style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
              data-native-key="tasks-detail-160"
            >
              {ui.identity("initials")}
            </span>
            <div data-native-key="tasks-detail-162">
              <b data-native-key="tasks-detail-163">{ui.identity("name")}</b>
              <small data-native-key="tasks-detail-165">{ui.identity("role")}</small>
            </div>
          </div>
          {ui.text("tasks-detail-167", "\n  ")}
        </header>
        {ui.text("tasks-detail-168", "\n  ")}
        <TasksDetailContent ui={ui} />
        {ui.text("tasks-detail-374", "\n")}
      </div>
      {ui.text("tasks-detail-375", "\n")}
      <div className={ui.className("tasks-detail-376", "toast")} id={"toast"} data-native-key="tasks-detail-376"></div>
      {ui.text("tasks-detail-377", "\n\n\n\n")}
    </div>
  )
}
function TasksDetailContent({ ui }) {
  return (
    <div className={ui.className("tasks-detail-169", "wrap")} id={"view"} data-native-key="tasks-detail-169">
      <button
        className={ui.className("tasks-detail-170", "back")}
        data-back={"1"}
        type={"button"}
        data-native-key="tasks-detail-170"
        onClick={(event) => ui.activate("tasks-detail-170", event)}
      >
        {ui.text("tasks-detail-171", "← Back to Tasks")}
      </button>
      <Hero ui={ui} />
      <SendReminderModal
        inline
        open={Boolean(ui.reminderModal?.open)}
        onClose={ui.closeReminderModal}
        entityType={ui.reminderModal?.entityType || "tasks"}
        items={ui.reminderModal?.items || []}
        employees={ui.taskEmployees || []}
        user={ui.currentUser}
        notify={ui.notify}
        onSent={() => ui.refreshTaskDetail?.()}
      />
      <Cols2 ui={ui} />
    </div>
  )
}
