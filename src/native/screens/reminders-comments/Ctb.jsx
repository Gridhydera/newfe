export default function Ctb({ ui }) {
  return (
    <div className={ui.className("reminders-comments-511", "ctb")} data-native-key="reminders-comments-511">
      <button
        className={ui.className("reminders-comments-512", "i")}
        data-act={"tb"}
        data-t={"b"}
        title={"Bold"}
        type={"button"}
        data-native-key="reminders-comments-512"
        onClick={(event) => ui.activate("reminders-comments-512", event)}
      >
        {ui.text("reminders-comments-513", "B")}
      </button>
      <button
        className={ui.className("reminders-comments-514", "i")}
        data-act={"tb"}
        data-t={"i"}
        title={"Italic"}
        style={{ fontStyle: "italic", fontFamily: "Georgia,serif" }}
        type={"button"}
        data-native-key="reminders-comments-514"
        onClick={(event) => ui.activate("reminders-comments-514", event)}
      >
        {ui.text("reminders-comments-515", "I")}
      </button>
      <button
        className={ui.className("reminders-comments-516", "i")}
        data-act={"tb"}
        data-t={"l"}
        title={"Bulleted list"}
        type={"button"}
        data-native-key="reminders-comments-516"
        onClick={(event) => ui.activate("reminders-comments-516", event)}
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
          data-native-key="reminders-comments-517"
        >
          <path
            d={"M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"}
            data-native-key="reminders-comments-518"
          ></path>
        </svg>
      </button>
      <span className={ui.className("reminders-comments-519", "dv")} data-native-key="reminders-comments-519"></span>
      <button
        className={ui.className("reminders-comments-520", "i")}
        data-act={"tb"}
        data-t={"@"}
        title={"Mention someone"}
        type={"button"}
        data-native-key="reminders-comments-520"
        onClick={(event) => ui.activate("reminders-comments-520", event)}
      >
        {ui.text("reminders-comments-521", "@")}
      </button>
      <button
        className={ui.className("reminders-comments-522", "i")}
        data-act={"attach"}
        title={"Attach file or photo"}
        type={"button"}
        data-native-key="reminders-comments-522"
        onClick={(event) => ui.activate("reminders-comments-522", event)}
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
          data-native-key="reminders-comments-523"
        >
          <path
            d={"m21 11-8.5 8.5a5 5 0 0 1-7-7L14 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L15 7"}
            data-native-key="reminders-comments-524"
          ></path>
        </svg>
      </button>
      <button
        className={ui.className("reminders-comments-525", "i")}
        data-act={"cpal"}
        title={"Emoji"}
        type={"button"}
        data-native-key="reminders-comments-525"
        onClick={(event) => ui.activate("reminders-comments-525", event)}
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
          data-native-key="reminders-comments-526"
        >
          <circle cx={"12"} cy={"12"} r={"9"} data-native-key="reminders-comments-527"></circle>
          <path d={"M8.5 14a4 4 0 0 0 7 0M9 9.5h.01M15 9.5h.01"} data-native-key="reminders-comments-528"></path>
        </svg>
      </button>
      <button
        className={ui.className("reminders-comments-529", "i")}
        data-act={"voice"}
        title={"Voice note"}
        type={"button"}
        data-native-key="reminders-comments-529"
        onClick={(event) => ui.activate("reminders-comments-529", event)}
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
          data-native-key="reminders-comments-530"
        >
          <rect x={"9"} y={"3"} width={"6"} height={"11"} rx={"3"} data-native-key="reminders-comments-531"></rect>
          <path d={"M5 11a7 7 0 0 0 14 0M12 18v3"} data-native-key="reminders-comments-532"></path>
        </svg>
      </button>
      <span className={ui.className("reminders-comments-533", "sp")} data-native-key="reminders-comments-533"></span>
      <label
        className={ui.className("reminders-comments-534", "intt")}
        title={"Only managers and admins can see internal notes"}
        data-native-key="reminders-comments-534"
      >
        <input
          type={"checkbox"}
          data-act={"int"}
          data-native-key="reminders-comments-535"
          checked={ui.checked("reminders-comments-535", false)}
          onChange={(event) => ui.change("reminders-comments-535", event.target.checked, event)}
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
          data-native-key="reminders-comments-536"
        >
          <rect x={"5"} y={"11"} width={"14"} height={"10"} rx={"2"} data-native-key="reminders-comments-537"></rect>
          <path d={"M8 11V8a4 4 0 0 1 8 0v3"} data-native-key="reminders-comments-538"></path>
        </svg>
        {ui.text("reminders-comments-539", "Internal note")}
      </label>
      <span className={ui.className("reminders-comments-540", "hint")} data-native-key="reminders-comments-540">
        {ui.text("reminders-comments-541", "Ctrl + Enter to send")}
      </span>
      <button
        className={ui.className("reminders-comments-542", "btn pri sm")}
        data-act={"send"}
        type={"button"}
        data-native-key="reminders-comments-542"
        onClick={(event) => ui.activate("reminders-comments-542", event)}
      >
        {ui.text("reminders-comments-543", "Send ")}
        <svg
          width={"12"}
          height={"12"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key="reminders-comments-544"
        >
          <path d={"M22 2 11 13M22 2l-7 20-4-9-9-4z"} data-native-key="reminders-comments-545"></path>
        </svg>
      </button>
    </div>
  )
}
