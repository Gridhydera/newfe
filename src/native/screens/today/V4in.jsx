export default function V4in({ ui }) {
  const card = ui.absentCardState || null
  const isMarkedAbsent = Boolean(card?.markedAbsent)
  return (
    <div className={ui.className("today-314", "v4in")} data-native-key="today-314">
      <span className={ui.className("today-315", "v4ii r")} data-native-key="today-315">
        <svg
          width={"14"}
          height={"14"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key="today-316"
        >
          <path d={"M12 3 2 21h20zM12 10v5M12 18v.5"} data-native-key="today-317"></path>
        </svg>
      </span>
      <div className={ui.className("today-318", "v4it")} data-native-key="today-318">
        <div data-native-key="today-319">
          <b data-native-key="today-320">{isMarkedAbsent ? card.title : ui.text("today-321", "Amit Patil")}</b>
          {isMarkedAbsent ? "" : ui.text("today-322", " has not checked in today")}
        </div>
        <small data-native-key="today-323">{isMarkedAbsent ? card.subtitle : ui.text("today-324", "No leave applied · reporting time 09:30 am")}</small>
        <div className={ui.className("today-325", "v4ia")} data-native-key="today-325">
          {!isMarkedAbsent && (
            <>
              <a
                className={ui.className("today-326", "btn sm")}
                href={"tel:+919000010012"}
                data-native-key="today-326"
                onClick={(event) => ui.activate("today-326", event)}
              >
                <svg
                  width={"12"}
                  height={"12"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key="today-327"
                >
                  <path
                    d={
                      "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"
                    }
                    data-native-key="today-328"
                  ></path>
                </svg>
                {ui.text("today-329", "Call")}
              </a>
              <button
                className={ui.className("today-330", "btn sm")}
                data-tdnudge={"Amit Patil"}
                type={"button"}
                disabled={Boolean(ui.absentRemindState?.disabled)}
                title={ui.absentRemindState?.title || ""}
                aria-label={ui.absentRemindState?.label || "Remind"}
                style={ui.absentRemindState?.reminded ? { background: "#E8F4ED", borderColor: "#BFDDCB", color: "#0F4A3A", fontWeight: 700, letterSpacing: "0.04em", cursor: "default", opacity: 1 } : ui.absentRemindState?.busy ? { opacity: 0.7, cursor: "wait" } : undefined}
                data-native-key="today-330"
                onClick={(event) => ui.activate("today-330", event)}
              >
                <svg
                  width={"12"}
                  height={"12"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={ui.absentRemindState?.reminded ? "2.2" : "1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key="today-331"
                >
                  {ui.absentRemindState?.reminded ? (
                    <path d={"m5 13 4 4L19 7"} data-native-key="today-332"></path>
                  ) : (
                    <path
                      d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                      data-native-key="today-332"
                    ></path>
                  )}
                </svg>
                {ui.absentRemindState?.label || ui.text("today-333", "Remind")}
              </button>
            </>
          )}
          <button
            className={ui.className("today-334", "btn sm")}
            data-tdabs={"Amit Patil"}
            style={isMarkedAbsent ? undefined : { color: "var(--red)" }}
            type={"button"}
            disabled={Boolean(card?.busy)}
            data-native-key="today-334"
            onClick={(event) => ui.activate("today-334", event)}
          >
            {isMarkedAbsent ? (card.busy ? "Undoing…" : "Undo") : (card?.busy ? "Marking…" : ui.text("today-335", "Mark absent"))}
          </button>
          <button
            className={ui.className("today-336", "v4x")}
            data-tddone={"absAmit Patil"}
            title={"Mark as done"}
            type={"button"}
            data-native-key="today-336"
            onClick={(event) => ui.activate("today-336", event)}
          >
            {ui.text("today-337", "Done")}
          </button>
        </div>
      </div>
    </div>
  )
}
