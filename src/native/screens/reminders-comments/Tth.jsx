import Pinned from "./Pinned"
import Cmt2 from "./Cmt2"
import CmtIntc from "./CmtIntc"
import Comp from "./Comp"

export default function Tth({ ui }) {
  return (
    <div
      className={ui.className("reminders-comments-338", "panel")}
      style={{ padding: "16px 18px" }}
      id={"tth"}
      data-native-key="reminders-comments-338"
    >
      <div className={ui.className("reminders-comments-339", "thd")} data-native-key="reminders-comments-339">
        <h3 data-native-key="reminders-comments-340" onClick={(event) => ui.fold("reminders-comments-340", event)}>
          {ui.text("reminders-comments-341", "Comments ")}
          <span className={ui.className("reminders-comments-342", "cn")} data-native-key="reminders-comments-342">
            {ui.text("reminders-comments-343", "3")}
          </span>
        </h3>
        <div
          className={ui.className("reminders-comments-344", "seg sm")}
          data-act={"filtwrap"}
          data-native-key="reminders-comments-344"
          onClick={(event) => ui.activate("reminders-comments-344", event)}
        >
          <button
            data-act={"filt"}
            data-f={"all"}
            className={ui.className("reminders-comments-345", "on")}
            type={"button"}
            data-native-key="reminders-comments-345"
            onClick={(event) => ui.activate("reminders-comments-345", event)}
          >
            {ui.text("reminders-comments-346", "All")}
          </button>
          <button
            data-act={"filt"}
            data-f={"c"}
            type={"button"}
            data-native-key="reminders-comments-347"
            onClick={(event) => ui.activate("reminders-comments-347", event)}
          >
            {ui.text("reminders-comments-348", "Comments")}
          </button>
          <button
            data-act={"filt"}
            data-f={"s"}
            type={"button"}
            data-native-key="reminders-comments-349"
            onClick={(event) => ui.activate("reminders-comments-349", event)}
          >
            {ui.text("reminders-comments-350", "Updates")}
          </button>
        </div>
      </div>
      <Pinned ui={ui} />
      <div className={ui.className("reminders-comments-391", "sysc")} data-native-key="reminders-comments-391">
        <span className={ui.className("reminders-comments-392", "si")} data-native-key="reminders-comments-392">
          <svg
            width={"12"}
            height={"12"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            data-native-key="reminders-comments-393"
          >
            <circle cx={"12"} cy={"8"} r={"4"} data-native-key="reminders-comments-394"></circle>
            <path d={"M4 21a8 8 0 0 1 16 0"} data-native-key="reminders-comments-395"></path>
          </svg>
        </span>
        <span data-native-key="reminders-comments-396">
          <b data-native-key="reminders-comments-397">{ui.text("reminders-comments-398", "Priya")}</b>
          {ui.text("reminders-comments-399", " reassigned this task from Anil to Sneha Verma · Today, 09:36 am")}
        </span>
      </div>
      <Cmt2 ui={ui} />
      <CmtIntc ui={ui} />
      <div className={ui.className("reminders-comments-491", "sysc")} data-native-key="reminders-comments-491">
        <span className={ui.className("reminders-comments-492", "si")} data-native-key="reminders-comments-492">
          <svg
            width={"12"}
            height={"12"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            data-native-key="reminders-comments-493"
          >
            <path
              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
              data-native-key="reminders-comments-494"
            ></path>
          </svg>
        </span>
        <span data-native-key="reminders-comments-495">
          <b data-native-key="reminders-comments-496">{ui.text("reminders-comments-497", "Rajender Reddy")}</b>
          {ui.text("reminders-comments-498", " sent a reminder to Sneha Verma · App, WhatsApp · Today, 06:10 pm")}
        </span>
      </div>
      <div className={ui.className("reminders-comments-499", "seen")} data-native-key="reminders-comments-499">
        <svg
          width={"12"}
          height={"12"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key="reminders-comments-500"
        >
          <path d={"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"} data-native-key="reminders-comments-501"></path>
          <circle cx={"12"} cy={"12"} r={"3"} data-native-key="reminders-comments-502"></circle>
        </svg>
        {ui.text("reminders-comments-503", "Seen by Rajender Reddy, Naveen Kumar S, Priya")}
      </div>
      <Comp ui={ui} />
    </div>
  )
}
