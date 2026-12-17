import Comp from "./Comp"

export default function Tth({ ui }) {
  return (
    <div
      className={ui.className("tasks-detail-248", "panel")}
      style={{ padding: "16px 18px" }}
      id={"tth"}
      data-native-key="tasks-detail-248"
    >
      <div className={ui.className("tasks-detail-249", "thd")} data-native-key="tasks-detail-249">
        <h3 data-native-key="tasks-detail-250" onClick={(event) => ui.fold("tasks-detail-250", event)}>
          {ui.text("tasks-detail-251", "Comments ")}
          <span className={ui.className("tasks-detail-252", "cn")} data-native-key="tasks-detail-252">
            {ui.taskCommentCount()}
          </span>
        </h3>
        <div
          className={ui.className("tasks-detail-254", "seg sm")}
          data-act={"filtwrap"}
          data-native-key="tasks-detail-254"
          onClick={(event) => ui.activate("tasks-detail-254", event)}
        >
          <button
            data-act={"filt"}
            data-f={"all"}
            className={ui.className("tasks-detail-255", ui.taskActivityFilter() === "all" ? "on" : "")}
            type={"button"}
            data-native-key="tasks-detail-255"
            onClick={(event) => ui.activate("tasks-detail-255", event)}
          >
            {ui.text("tasks-detail-256", "All")}
          </button>
          <button
            data-act={"filt"}
            data-f={"c"}
            className={ui.className("tasks-detail-257", ui.taskActivityFilter() === "comments" ? "on" : "")}
            type={"button"}
            data-native-key="tasks-detail-257"
            onClick={(event) => ui.activate("tasks-detail-257", event)}
          >
            {ui.text("tasks-detail-258", "Comments")}
          </button>
          <button
            data-act={"filt"}
            data-f={"s"}
            className={ui.className("tasks-detail-259", ui.taskActivityFilter() === "updates" ? "on" : "")}
            type={"button"}
            data-native-key="tasks-detail-259"
            onClick={(event) => ui.activate("tasks-detail-259", event)}
          >
            {ui.text("tasks-detail-260", "Updates")}
          </button>
        </div>
      </div>
      <div className={ui.className("tasks-detail-261", "task-comments")} data-native-key="tasks-detail-261">
        {ui.taskCommentRows().length ? (
          ui.taskTopLevelCommentRows().map((comment) => (
            <div
              className={
                ui.taskCommentPinned(comment) ? ui.className("tasks-detail-comment-pinned", "pinned") : undefined
              }
              key={comment.id}
            >
              {ui.taskCommentPinned(comment) ? (
                <div className={ui.className("tasks-detail-comment-pin-label", "pl")}>Pinned</div>
              ) : null}
              <div className={ui.className("tasks-detail-261", "cmt")}>
                <span
                  className={ui.className("tasks-detail-262", "avt")}
                  title={ui.taskCommentAuthor(comment)}
                  style={{ background: "#3B82F6", width: "32px", height: "32px", fontSize: "12px" }}
                >
                  {ui.taskCommentInitials(comment)}
                </span>
                <div>
                  <div className={ui.className("tasks-detail-265", "who")}>
                    <b>{ui.taskCommentAuthor(comment)}</b>
                    <span className={ui.className("tasks-detail-268", "role Member")}>
                      {comment.internal ? "Internal note" : "Comment"}
                    </span>
                    <span className={ui.className("tasks-detail-270", "when")}>
                      {ui.taskCommentDate(comment.createdAt)}
                    </span>
                  </div>
                  <div className={ui.className("tasks-detail-272", "body")}>{comment.text || "Attachment"}</div>
                  <div className={ui.className("tasks-detail-comment-reactions", "reacts")}>
                    <button
                      type="button"
                      className={ui.className(
                        "tasks-detail-comment-reaction",
                        `rc${ui.taskCommentReactedByMe(comment) ? " mine" : ""}`,
                      )}
                      title="React"
                      onClick={(event) => {
                        event.preventDefault()
                        event.stopPropagation()
                        ui.toggleTaskCommentReaction(comment)
                      }}
                    >
                      ☺{ui.taskCommentReactionCount(comment) ? ` ${ui.taskCommentReactionCount(comment)}` : ""}
                    </button>
                  </div>
                  <div className={ui.className("tasks-detail-comment-actions", "cact")}>
                    <a
                      href="#"
                      onClick={(event) => {
                        event.preventDefault()
                        event.stopPropagation()
                        ui.replyToTaskComment(comment.id)
                      }}
                    >
                      Reply
                    </a>
                    <a
                      href="#"
                      onClick={(event) => {
                        event.preventDefault()
                        event.stopPropagation()
                        ui.toggleTaskCommentPin(comment)
                      }}
                    >
                      {ui.taskCommentPinned(comment) ? "Unpin" : "Pin"}
                    </a>
                  </div>
                  {ui.taskCommentReplies(comment).length ? (
                    <div className={ui.className("tasks-detail-comment-replies", "rep")}>
                      {ui.taskCommentReplies(comment).map((reply) => (
                        <div className={ui.className("tasks-detail-261", "cmt")} key={reply.id}>
                          <span
                            className={ui.className("tasks-detail-262", "avt")}
                            title={ui.taskCommentAuthor(reply)}
                            style={{ background: "#3B82F6", width: "32px", height: "32px", fontSize: "12px" }}
                          >
                            {ui.taskCommentInitials(reply)}
                          </span>
                          <div>
                            <div className={ui.className("tasks-detail-265", "who")}>
                              <b>{ui.taskCommentAuthor(reply)}</b>
                              <span className={ui.className("tasks-detail-268", "role Member")}>
                                {reply.internal ? "Internal note" : "Comment"}
                              </span>
                              <span className={ui.className("tasks-detail-270", "when")}>
                                {ui.taskCommentDate(reply.createdAt)}
                              </span>
                            </div>
                            <div className={ui.className("tasks-detail-272", "body")}>{reply.text || "Attachment"}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          ))
        ) : ui.taskActivityFilter() === "updates" ? null : (
          <div className={ui.className("tasks-detail-261", "note")}>
            {ui.taskLoading() ? "Loading comments…" : "No comments yet."}
          </div>
        )}
        {ui.taskReminderRows().length
          ? ui.taskReminderRows().map((reminder) => (
              <div className={ui.className("tasks-detail-289", "sysc")} key={reminder.id}>
                <span className={ui.className("tasks-detail-290", "si")}>
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0" />
                  </svg>
                </span>
                <span>
                  <b>{reminder.createdByName || ui.taskEmployeeName(reminder.createdBy) || "Team member"}</b> sent a
                  reminder to {ui.taskReminderRecipients(reminder)} · {ui.taskReminderChannels(reminder).join(", ")} ·{" "}
                  {ui.taskCommentDate(reminder.sentAt || reminder.createdAt || reminder.scheduledAt)}
                </span>
              </div>
            ))
          : null}
        <div className={ui.className("tasks-detail-297", "seen")}>{ui.taskReadReceiptsLabel()}</div>
      </div>
      <Comp ui={ui} />
    </div>
  )
}
