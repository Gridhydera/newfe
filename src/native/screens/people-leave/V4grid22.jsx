import { renderAItem9, renderTableRow10 } from "./rows"
import data from "./data.json"

export default function V4grid22({ ui }) {
  return (
    <div className={ui.className("people-leave-245", "v4grid2")} data-native-key="people-leave-245">
      <div data-native-key="people-leave-246">
        <section
          className={ui.className("people-leave-247", "v4card")}
          id={"pl-out"}
          data-native-key="people-leave-247"
        >
          <div className={ui.className("people-leave-248", "v4ch")} data-native-key="people-leave-248">
            <h3 data-native-key="people-leave-249">{ui.text("people-leave-250", "Out today · 1")}</h3>
          </div>
          <a
            href={"#"}
            className={ui.className("people-leave-251", "v4wk")}
            data-pplv={"LV-0396"}
            data-native-key="people-leave-251"
            onClick={(event) => ui.activate("people-leave-251", event)}
          >
            <span className={ui.className("people-leave-252", "v4wd")} data-native-key="people-leave-252">
              <span
                className={ui.className("people-leave-253", "avt")}
                title={"Naveen Kumar S"}
                style={{ background: "#6B5BD6", width: "26px", height: "26px", fontSize: "10px" }}
                data-native-key="people-leave-253"
              >
                {ui.text("people-leave-254", "NK")}
              </span>
            </span>
            <span data-native-key="people-leave-255">
              <b data-native-key="people-leave-256">{ui.text("people-leave-257", "Naveen Kumar S")}</b>
              {ui.text("people-leave-258", " · Casual Leave · back on 05 Dec")}
            </span>
          </a>
        </section>
        <section className={ui.className("people-leave-259", "v4card")} id={"pl-up"} data-native-key="people-leave-259">
          <div className={ui.className("people-leave-260", "v4ch")} data-native-key="people-leave-260">
            <h3 data-native-key="people-leave-261" onClick={(event) => ui.fold("people-leave-261", event)}>
              {ui.text("people-leave-262", "Upcoming · approved and pending")}
            </h3>
            <a
              href={"#"}
              className={ui.className("people-leave-263", "v4l")}
              data-ppopen={"leave-appeals"}
              data-native-key="people-leave-263"
              onClick={(event) => ui.activate("people-leave-263", event)}
            >
              {ui.text("people-leave-264", "Leave requests →")}
            </a>
          </div>
          {data.aItem9.map((row) => renderAItem9[row[0]](ui, row))}
        </section>
      </div>
      <div data-native-key="people-leave-321">
        <section
          className={ui.className("people-leave-322", "v4card")}
          id={"pl-bal"}
          data-native-key="people-leave-322"
        >
          <div className={ui.className("people-leave-323", "v4ch")} data-native-key="people-leave-323">
            <h3 data-native-key="people-leave-324" onClick={(event) => ui.fold("people-leave-324", event)}>
              {ui.text("people-leave-325", "Balances · 2026")}
            </h3>
            <a
              href={"#"}
              className={ui.className("people-leave-326", "v4l")}
              data-ppopen={"reporting-timings:leave"}
              data-native-key="people-leave-326"
              onClick={(event) => ui.activate("people-leave-326", event)}
            >
              {ui.text("people-leave-327", "Leave policy →")}
            </a>
          </div>
          <div className={ui.className("people-leave-328", "tw")} data-native-key="people-leave-328">
            <table className={ui.className("people-leave-329", "at v4tbl")} data-native-key="people-leave-329">
              <tbody data-native-key="people-leave-330">
                {ui.rows("people-leave-330", <>{data.tableRow10.map((row) => renderTableRow10[row[0]](ui, row))}</>)}
              </tbody>
            </table>
          </div>
        </section>
        <button
          className={ui.className("people-leave-682", "btn pri")}
          id={"ppapply"}
          type={"button"}
          data-native-key="people-leave-682"
          onClick={(event) => ui.activate("people-leave-682", event)}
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
            data-native-key="people-leave-683"
          >
            <path d={"M12 5v14M5 12h14"} data-native-key="people-leave-684"></path>
          </svg>
          {ui.text("people-leave-685", "Apply leave")}
        </button>
      </div>
    </div>
  )
}
