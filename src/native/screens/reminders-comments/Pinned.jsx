import Cmt from "./Cmt"

export default function Pinned({ ui }) {
  return (
    <div className={ui.className("reminders-comments-351", "pinned")} data-native-key="reminders-comments-351">
      <div className={ui.className("reminders-comments-352", "pl")} data-native-key="reminders-comments-352">
        <svg
          width={"11"}
          height={"11"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key="reminders-comments-353"
        >
          <path d={"M12 17v5M5 17h14l-2-4V5H7v8z"} data-native-key="reminders-comments-354"></path>
        </svg>
        {ui.text("reminders-comments-355", "Pinned")}
      </div>
      <Cmt ui={ui} />
    </div>
  )
}
