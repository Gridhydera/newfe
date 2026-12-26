export default function PNotif({ ui }) {
  const notifications = ui.sysNotifications || []
  const unreadCount = Number(ui.sysUnreadNotificationCount ?? 0)
  const loading = ui.sysActivityLoading

  return (
    <section id={"p-notif"} data-native-key="system-activity-937">
      <div className="panel" style={{ padding: "14px 16px", marginBottom: "12px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
        <div>
          <h3 style={{ margin: "0 0 2px" }}>{`Notifications · ${unreadCount} unread`}</h3>
          <div className="sub">System alerts, reminders, and workflow notifications for your account.</div>
        </div>
        {unreadCount > 0 && (
          <button
            type="button"
            className="btn"
            onClick={() => ui.markAllNotificationsRead?.()}
          >
            Mark all as read
          </button>
        )}
      </div>

      <div id={"nlist"} className="panel" style={{ padding: "0", overflow: "hidden" }} data-native-key="system-activity-939">
        {loading && !notifications.length ? (
          <div style={{ padding: "16px", fontSize: "13px", color: "var(--muted)" }}>
            Loading notifications…
          </div>
        ) : notifications.length === 0 ? (
          <div style={{ padding: "16px", fontSize: "13px", color: "var(--muted)" }}>
            No notifications right now.
          </div>
        ) : (
          notifications.map((n) => {
            const isUnread = !n.readAt
            return (
              <div
                key={n.id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  gap: "12px",
                  padding: "12px 16px",
                  borderBottom: "1px solid var(--border)",
                  background: isUnread ? "#FAF8F2" : "#fff",
                }}
              >
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                    {isUnread && (
                      <span
                        aria-label="Unread"
                        style={{ width: "8px", height: "8px", borderRadius: "999px", background: "#1B5E3F", display: "inline-block" }}
                      />
                    )}
                    <b style={{ fontSize: "13.5px", color: "var(--ink)" }}>{n.title || n.subject || n.type || "Notification"}</b>
                    {n.channel && <span className="pill">{n.channel}</span>}
                  </div>
                  {(n.message || n.body || n.text) && (
                    <div style={{ fontSize: "13px", color: "var(--charcoal)", marginTop: "4px" }}>
                      {n.message || n.body || n.text}
                    </div>
                  )}
                  <div style={{ fontSize: "11.5px", color: "var(--muted)", marginTop: "5px" }}>
                    {n.createdAt ? new Date(n.createdAt).toLocaleString() : ""}
                  </div>
                </div>
                {isUnread && (
                  <button
                    type="button"
                    className="btn sm"
                    onClick={() => ui.markNotificationRead?.(n.id)}
                  >
                    Mark read
                  </button>
                )}
              </div>
            )
          })
        )}
      </div>
    </section>
  )
}
