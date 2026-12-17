import { renderListItem9, renderListItem10 } from "./rows"
import data from "./data.json"

export default function LiBlock2({ ui }) {
  return (
    <li data-native-key="people-org-251">
      <a
        href={"#"}
        className={ui.className("people-org-252", "v4on")}
        data-ppp={"Rajender Reddy"}
        data-native-key="people-org-252"
        onClick={(event) => ui.activate("people-org-252", event)}
      >
        <span
          className={ui.className("people-org-253", "avt")}
          title={"Rajender Reddy"}
          style={{ background: "#F29D1B", width: "30px", height: "30px", fontSize: "11px" }}
          data-native-key="people-org-253"
        >
          {ui.text("people-org-254", "RR")}
        </span>
        <span data-native-key="people-org-255">
          <b data-native-key="people-org-256">{ui.text("people-org-257", "Rajender Reddy")}</b>
          <small data-native-key="people-org-258">{ui.text("people-org-259", "Founder & Managing Director")}</small>
          <span className={ui.className("people-org-260", "v4att g")} data-native-key="people-org-260">
            {ui.text("people-org-261", "Present")}
          </span>
        </span>
      </a>
      <ul data-native-key="people-org-262">
        <li data-native-key="people-org-263">
          <a
            href={"#"}
            className={ui.className("people-org-264", "v4on")}
            data-ppp={"Dhiraj"}
            data-native-key="people-org-264"
            onClick={(event) => ui.activate("people-org-264", event)}
          >
            <span
              className={ui.className("people-org-265", "avt")}
              title={"Dhiraj"}
              style={{ background: "#E0574F", width: "30px", height: "30px", fontSize: "11px" }}
              data-native-key="people-org-265"
            >
              {ui.text("people-org-266", "D")}
            </span>
            <span data-native-key="people-org-267">
              <b data-native-key="people-org-268">{ui.text("people-org-269", "Dhiraj")}</b>
              <small data-native-key="people-org-270">{ui.text("people-org-271", "Sales Manager · Industrial")}</small>
              <span className={ui.className("people-org-272", "v4att a")} data-native-key="people-org-272">
                {ui.text("people-org-273", "Late · 22 min")}
              </span>
            </span>
          </a>
          <ul data-native-key="people-org-274">{data.listItem9.map((row) => renderListItem9[row[0]](ui, row))}</ul>
        </li>
        <li data-native-key="people-org-319">
          <a
            href={"#"}
            className={ui.className("people-org-320", "v4on")}
            data-ppp={"Priya"}
            data-native-key="people-org-320"
            onClick={(event) => ui.activate("people-org-320", event)}
          >
            <span
              className={ui.className("people-org-321", "avt")}
              title={"Priya"}
              style={{ background: "#2F5D8A", width: "30px", height: "30px", fontSize: "11px" }}
              data-native-key="people-org-321"
            >
              {ui.text("people-org-322", "P")}
            </span>
            <span data-native-key="people-org-323">
              <b data-native-key="people-org-324">{ui.text("people-org-325", "Priya")}</b>
              <small data-native-key="people-org-326">{ui.text("people-org-327", "Sales Manager · Commercial")}</small>
              <span className={ui.className("people-org-328", "v4att g")} data-native-key="people-org-328">
                {ui.text("people-org-329", "Present")}
              </span>
            </span>
          </a>
          <ul data-native-key="people-org-330">{data.listItem10.map((row) => renderListItem10[row[0]](ui, row))}</ul>
        </li>
      </ul>
    </li>
  )
}
