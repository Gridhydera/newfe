import Ctb from "./Ctb"

export default function Comp({ ui }) {
  return (
    <div
      className={ui.className("reminders-comments-504", "comp")}
      data-k={"TSK-1873|"}
      data-native-key="reminders-comments-504"
      onClick={(event) => ui.activate("reminders-comments-504", event)}
    >
      <div
        className={ui.className("reminders-comments-505", "mdrop")}
        hidden={true}
        data-native-key="reminders-comments-505"
      ></div>
      <textarea
        data-act={"txt"}
        placeholder={"Write a comment… type @ to mention someone"}
        data-native-key="reminders-comments-506"
        value={ui.value("reminders-comments-506", "")}
        onChange={(event) => ui.change("reminders-comments-506", event.target.value, event)}
      ></textarea>
      <div
        className={ui.className("reminders-comments-507", "mh")}
        hidden={true}
        data-native-key="reminders-comments-507"
      >
        <svg
          width={"11"}
          height={"11"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key="reminders-comments-508"
        >
          <path
            d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
            data-native-key="reminders-comments-509"
          ></path>
        </svg>
        {ui.text("reminders-comments-510", "  will be notified on the app")}
      </div>
      <Ctb ui={ui} />
      <input
        type={"file"}
        multiple={true}
        hidden={true}
        data-act={"file"}
        data-native-key="reminders-comments-546"
        onChange={(event) => ui.file("reminders-comments-546", event.target.files)}
      />
    </div>
  )
}
