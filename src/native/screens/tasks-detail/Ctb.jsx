export default function Ctb({ ui }) {
  return (
    <div className={ui.className("tasks-detail-309", "ctb")} data-native-key="tasks-detail-309">
      <button
        className={ui.className("tasks-detail-310", "i")}
        data-act={"tb"}
        data-t={"b"}
        title={"Bold"}
        type={"button"}
        data-native-key="tasks-detail-310"
        onClick={(event) => ui.activate("tasks-detail-310", event)}
      >
        {ui.text("tasks-detail-311", "B")}
      </button>
      <button
        className={ui.className("tasks-detail-312", "i")}
        data-act={"tb"}
        data-t={"i"}
        title={"Italic"}
        style={{ fontStyle: "italic", fontFamily: "Georgia,serif" }}
        type={"button"}
        data-native-key="tasks-detail-312"
        onClick={(event) => ui.activate("tasks-detail-312", event)}
      >
        {ui.text("tasks-detail-313", "I")}
      </button>
      <button
        className={ui.className("tasks-detail-314", "i")}
        data-act={"tb"}
        data-t={"l"}
        title={"Bulleted list"}
        type={"button"}
        data-native-key="tasks-detail-314"
        onClick={(event) => ui.activate("tasks-detail-314", event)}
      >
        <svg
          width={"15"}
          height={"15"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key="tasks-detail-315"
        >
          <path d={"M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"} data-native-key="tasks-detail-316"></path>
        </svg>
      </button>
      <span className={ui.className("tasks-detail-317", "dv")} data-native-key="tasks-detail-317"></span>
      <button
        className={ui.className("tasks-detail-318", "i")}
        data-act={"tb"}
        data-t={"@"}
        title={"Mention someone"}
        type={"button"}
        data-native-key="tasks-detail-318"
        onClick={(event) => ui.activate("tasks-detail-318", event)}
      >
        {ui.text("tasks-detail-319", "@")}
      </button>
      <button
        className={ui.className("tasks-detail-320", "i")}
        data-act={"attach"}
        title={"Attach file or photo"}
        type={"button"}
        data-native-key="tasks-detail-320"
        onClick={(event) => ui.activate("tasks-detail-320", event)}
      >
        <svg
          width={"15"}
          height={"15"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key="tasks-detail-321"
        >
          <path
            d={"m21 11-8.5 8.5a5 5 0 0 1-7-7L14 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L15 7"}
            data-native-key="tasks-detail-322"
          ></path>
        </svg>
      </button>
      <button
        className={ui.className("tasks-detail-323", "i")}
        data-act={"cpal"}
        title={"Emoji"}
        type={"button"}
        data-native-key="tasks-detail-323"
        onClick={(event) => ui.activate("tasks-detail-323", event)}
      >
        <svg
          width={"15"}
          height={"15"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key="tasks-detail-324"
        >
          <circle cx={"12"} cy={"12"} r={"9"} data-native-key="tasks-detail-325"></circle>
          <path d={"M8.5 14a4 4 0 0 0 7 0M9 9.5h.01M15 9.5h.01"} data-native-key="tasks-detail-326"></path>
        </svg>
      </button>
      <button
        className={ui.className("tasks-detail-327", "i")}
        data-act={"voice"}
        title={"Voice note"}
        type={"button"}
        data-native-key="tasks-detail-327"
        onClick={(event) => ui.activate("tasks-detail-327", event)}
      >
        <svg
          width={"15"}
          height={"15"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key="tasks-detail-328"
        >
          <rect x={"9"} y={"3"} width={"6"} height={"11"} rx={"3"} data-native-key="tasks-detail-329"></rect>
          <path d={"M5 11a7 7 0 0 0 14 0M12 18v3"} data-native-key="tasks-detail-330"></path>
        </svg>
      </button>
      <span className={ui.className("tasks-detail-331", "sp")} data-native-key="tasks-detail-331"></span>
      <label
        className={ui.className("tasks-detail-332", "intt")}
        title={"Only managers and admins can see internal notes"}
        data-native-key="tasks-detail-332"
      >
        <input
          type={"checkbox"}
          data-act={"int"}
          data-native-key="tasks-detail-333"
          checked={ui.checked("tasks-detail-333", false)}
          onChange={(event) => ui.change("tasks-detail-333", event.target.checked, event)}
        />
        <svg
          width={"11"}
          height={"11"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key="tasks-detail-334"
        >
          <rect x={"5"} y={"11"} width={"14"} height={"10"} rx={"2"} data-native-key="tasks-detail-335"></rect>
          <path d={"M8 11V8a4 4 0 0 1 8 0v3"} data-native-key="tasks-detail-336"></path>
        </svg>
        {ui.text("tasks-detail-337", "Internal note")}
      </label>
      <span className={ui.className("tasks-detail-338", "hint")} data-native-key="tasks-detail-338">
        {ui.text("tasks-detail-339", "Ctrl + Enter to send")}
      </span>
      <button
        className={ui.className("tasks-detail-340", "btn pri sm")}
        data-act={"send"}
        type={"button"}
        data-native-key="tasks-detail-340"
        onClick={(event) => {
          event.preventDefault()
          event.stopPropagation()
          ui.submitTaskComment()
        }}
      >
        {ui.text("tasks-detail-341", "Send ")}
        <svg
          width={"12"}
          height={"12"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key="tasks-detail-342"
        >
          <path d={"M22 2 11 13M22 2l-7 20-4-9-9-4z"} data-native-key="tasks-detail-343"></path>
        </svg>
      </button>
    </div>
  )
}
