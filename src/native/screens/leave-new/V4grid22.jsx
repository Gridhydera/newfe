import DivBlock2 from "./DivBlock2"
import { renderDtItem6 } from "./rows"
import data from "./data.json"

export default function V4grid22({ ui }) {
  return (
    <div className={ui.className("leave-new-183", "v4grid2")} data-native-key="leave-new-183">
      <DivBlock2 ui={ui} />
      <div data-native-key="leave-new-273">
        <section className={ui.className("leave-new-274", "v4card")} id={"nl2"} data-native-key="leave-new-274">
          <div className={ui.className("leave-new-275", "v4ch")} data-native-key="leave-new-275">
            <h3 data-native-key="leave-new-276">{ui.text("leave-new-277", "Check before you send")}</h3>
          </div>
          <dl className={ui.className("leave-new-278", "kv")} data-native-key="leave-new-278">
            {data.dtItem6.map((row) => renderDtItem6[row[0]](ui, row))}
          </dl>
        </section>
        <div className={ui.className("leave-new-297", "v4mf")} data-native-key="leave-new-297">
          <span className={ui.className("leave-new-298", "err")} data-native-key="leave-new-298"></span>
          <button
            className={ui.className("leave-new-299", "btn")}
            id={"nlcancel"}
            type={"button"}
            data-native-key="leave-new-299"
            onClick={(event) => ui.activate("leave-new-299", event)}
          >
            {ui.text("leave-new-300", "Cancel")}
          </button>
          <button
            className={ui.className("leave-new-301", "btn pri")}
            id={"nlsend"}
            type={"button"}
            data-native-key="leave-new-301"
            onClick={(event) => ui.activate("leave-new-301", event)}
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
              data-native-key="leave-new-302"
            >
              <path d={"M22 2 11 13M22 2l-7 20-4-9-9-4z"} data-native-key="leave-new-303"></path>
            </svg>
            {ui.text("leave-new-304", "Send for approval")}
          </button>
        </div>
      </div>
    </div>
  )
}
