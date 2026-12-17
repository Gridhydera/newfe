import { renderHeaderCell9, renderTableRow10 } from "./rows"
import data from "./data.json"

export default function TbodyBlock2({ ui }) {
  return (
    <tbody data-native-key="people-att-263">
      {ui.rows(
        "people-att-263",
        <>
          <tr data-native-key="people-att-264" onClick={(event) => ui.activate("people-att-264", event)}>
            {data.headerCell9.map((row) => renderHeaderCell9[row[0]](ui, row))}
          </tr>
          {ui.visible("people-att-278") && (
            <tr
              className={ui.className("people-att-278", "v4row")}
              data-ppp={"Rajender Reddy"}
              data-native-key="people-att-278"
              onClick={(event) => ui.activate("people-att-278", event)}
            >
              <td data-native-key="people-att-279">
                <span
                  style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                  data-native-key="people-att-280"
                >
                  <span
                    className={ui.className("people-att-281", "avt")}
                    title={"Rajender Reddy"}
                    style={{
                      background: "#F29D1B",
                      width: "26px",
                      height: "26px",
                      fontSize: "10px",
                    }}
                    data-native-key="people-att-281"
                  >
                    {ui.text("people-att-282", "RR")}
                  </span>
                  <b data-native-key="people-att-283">{ui.text("people-att-284", "Rajender Reddy")}</b>
                </span>
              </td>
              <td data-native-key="people-att-285">
                <span className={ui.className("people-att-286", "v4att g")} data-native-key="people-att-286">
                  {ui.text("people-att-287", "Present")}
                </span>
              </td>
              <td data-native-key="people-att-288">{ui.text("people-att-289", "09:18 am")}</td>
              <td data-native-key="people-att-290">
                <small data-native-key="people-att-291">{ui.text("people-att-292", "on duty")}</small>
              </td>
              <td data-native-key="people-att-293">{ui.text("people-att-294", "09:30 am · 15 min")}</td>
              <td data-native-key="people-att-295">{ui.text("people-att-296", "Head office · LB Nagar")}</td>
              <td style={{ textAlign: "right" }} data-native-key="people-att-297"></td>
            </tr>
          )}
          {ui.visible("people-att-298") && (
            <tr
              className={ui.className("people-att-298", "v4row")}
              data-ppp={"Naveen Kumar S"}
              data-native-key="people-att-298"
              onClick={(event) => ui.activate("people-att-298", event)}
            >
              <td data-native-key="people-att-299">
                <span
                  style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                  data-native-key="people-att-300"
                >
                  <span
                    className={ui.className("people-att-301", "avt")}
                    title={"Naveen Kumar S"}
                    style={{
                      background: "#6B5BD6",
                      width: "26px",
                      height: "26px",
                      fontSize: "10px",
                    }}
                    data-native-key="people-att-301"
                  >
                    {ui.text("people-att-302", "NK")}
                  </span>
                  <b data-native-key="people-att-303">{ui.text("people-att-304", "Naveen Kumar S")}</b>
                </span>
              </td>
              <td data-native-key="people-att-305">
                <span className={ui.className("people-att-306", "v4att b")} data-native-key="people-att-306">
                  {ui.text("people-att-307", "On leave")}
                </span>
                <small data-native-key="people-att-308">{ui.text("people-att-309", "Casual Leave")}</small>
              </td>
              <td data-native-key="people-att-310">{ui.text("people-att-311", "—")}</td>
              <td data-native-key="people-att-312">{ui.text("people-att-313", "—")}</td>
              <td data-native-key="people-att-314">{ui.text("people-att-315", "09:30 am · 15 min")}</td>
              <td data-native-key="people-att-316">{ui.text("people-att-317", "—")}</td>
              <td style={{ textAlign: "right" }} data-native-key="people-att-318"></td>
            </tr>
          )}
          {ui.visible("people-att-319") && (
            <tr
              className={ui.className("people-att-319", "v4row")}
              data-ppp={"Dhiraj"}
              data-native-key="people-att-319"
              onClick={(event) => ui.activate("people-att-319", event)}
            >
              <td data-native-key="people-att-320">
                <span
                  style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                  data-native-key="people-att-321"
                >
                  <span
                    className={ui.className("people-att-322", "avt")}
                    title={"Dhiraj"}
                    style={{
                      background: "#E0574F",
                      width: "26px",
                      height: "26px",
                      fontSize: "10px",
                    }}
                    data-native-key="people-att-322"
                  >
                    {ui.text("people-att-323", "D")}
                  </span>
                  <b data-native-key="people-att-324">{ui.text("people-att-325", "Dhiraj")}</b>
                </span>
              </td>
              <td data-native-key="people-att-326">
                <span className={ui.className("people-att-327", "v4att a")} data-native-key="people-att-327">
                  {ui.text("people-att-328", "Late · 22 min")}
                </span>
              </td>
              <td data-native-key="people-att-329">{ui.text("people-att-330", "09:52 am")}</td>
              <td data-native-key="people-att-331">{ui.text("people-att-332", "07:10 pm")}</td>
              <td data-native-key="people-att-333">{ui.text("people-att-334", "09:30 am · 15 min")}</td>
              <td data-native-key="people-att-335">{ui.text("people-att-336", "Head office · LB Nagar")}</td>
              <td style={{ textAlign: "right" }} data-native-key="people-att-337">
                <button
                  className={ui.className("people-att-338", "btn sm")}
                  data-ppreg={"Dhiraj"}
                  type={"button"}
                  data-native-key="people-att-338"
                  onClick={(event) => ui.activate("people-att-338", event)}
                >
                  {ui.text("people-att-339", "Regularise")}
                </button>
              </td>
            </tr>
          )}
          {ui.visible("people-att-340") && (
            <tr
              className={ui.className("people-att-340", "v4row")}
              data-ppp={"Priya"}
              data-native-key="people-att-340"
              onClick={(event) => ui.activate("people-att-340", event)}
            >
              <td data-native-key="people-att-341">
                <span
                  style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                  data-native-key="people-att-342"
                >
                  <span
                    className={ui.className("people-att-343", "avt")}
                    title={"Priya"}
                    style={{
                      background: "#2F5D8A",
                      width: "26px",
                      height: "26px",
                      fontSize: "10px",
                    }}
                    data-native-key="people-att-343"
                  >
                    {ui.text("people-att-344", "P")}
                  </span>
                  <b data-native-key="people-att-345">{ui.text("people-att-346", "Priya")}</b>
                </span>
              </td>
              <td data-native-key="people-att-347">
                <span className={ui.className("people-att-348", "v4att g")} data-native-key="people-att-348">
                  {ui.text("people-att-349", "Present")}
                </span>
              </td>
              <td data-native-key="people-att-350">{ui.text("people-att-351", "09:30 am")}</td>
              <td data-native-key="people-att-352">{ui.text("people-att-353", "07:30 pm")}</td>
              <td data-native-key="people-att-354">{ui.text("people-att-355", "10:00 am · 15 min")}</td>
              <td data-native-key="people-att-356">{ui.text("people-att-357", "Head office · LB Nagar")}</td>
              <td style={{ textAlign: "right" }} data-native-key="people-att-358"></td>
            </tr>
          )}
          {ui.visible("people-att-359") && (
            <tr
              className={ui.className("people-att-359", "v4row")}
              data-ppp={"Sneha Verma"}
              data-native-key="people-att-359"
              onClick={(event) => ui.activate("people-att-359", event)}
            >
              <td data-native-key="people-att-360">
                <span
                  style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                  data-native-key="people-att-361"
                >
                  <span
                    className={ui.className("people-att-362", "avt")}
                    title={"Sneha Verma"}
                    style={{
                      background: "#3B82F6",
                      width: "26px",
                      height: "26px",
                      fontSize: "10px",
                    }}
                    data-native-key="people-att-362"
                  >
                    {ui.text("people-att-363", "SV")}
                  </span>
                  <b data-native-key="people-att-364">{ui.text("people-att-365", "Sneha Verma")}</b>
                </span>
              </td>
              <td data-native-key="people-att-366">
                <span className={ui.className("people-att-367", "v4att g")} data-native-key="people-att-367">
                  {ui.text("people-att-368", "Present")}
                </span>
              </td>
              <td data-native-key="people-att-369">{ui.text("people-att-370", "09:05 am")}</td>
              <td data-native-key="people-att-371">
                {ui.text("people-att-372", "05:40 pm")}
                <small style={{ color: "var(--red)" }} data-native-key="people-att-373">
                  {ui.text("people-att-374", "20 min early")}
                </small>
              </td>
              <td data-native-key="people-att-375">{ui.text("people-att-376", "09:00 am · 10 min")}</td>
              <td data-native-key="people-att-377">{ui.text("people-att-378", "Field · Hyderabad")}</td>
              <td style={{ textAlign: "right" }} data-native-key="people-att-379"></td>
            </tr>
          )}
          {ui.visible("people-att-380") && (
            <tr
              className={ui.className("people-att-380", "v4row")}
              data-ppp={"Akshay"}
              data-native-key="people-att-380"
              onClick={(event) => ui.activate("people-att-380", event)}
            >
              <td data-native-key="people-att-381">
                <span
                  style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                  data-native-key="people-att-382"
                >
                  <span
                    className={ui.className("people-att-383", "avt")}
                    title={"Akshay"}
                    style={{
                      background: "#A855F7",
                      width: "26px",
                      height: "26px",
                      fontSize: "10px",
                    }}
                    data-native-key="people-att-383"
                  >
                    {ui.text("people-att-384", "A")}
                  </span>
                  <b data-native-key="people-att-385">{ui.text("people-att-386", "Akshay")}</b>
                </span>
              </td>
              <td data-native-key="people-att-387">
                <span className={ui.className("people-att-388", "v4att g")} data-native-key="people-att-388">
                  {ui.text("people-att-389", "Present")}
                </span>
              </td>
              <td data-native-key="people-att-390">{ui.text("people-att-391", "08:56 am")}</td>
              <td data-native-key="people-att-392">{ui.text("people-att-393", "06:12 pm")}</td>
              <td data-native-key="people-att-394">{ui.text("people-att-395", "09:00 am · 10 min")}</td>
              <td data-native-key="people-att-396">{ui.text("people-att-397", "Field · Hyderabad")}</td>
              <td style={{ textAlign: "right" }} data-native-key="people-att-398"></td>
            </tr>
          )}
          {ui.visible("people-att-399") && (
            <tr
              className={ui.className("people-att-399", "v4row")}
              data-ppp={"Ravi Kumar"}
              data-native-key="people-att-399"
              onClick={(event) => ui.activate("people-att-399", event)}
            >
              <td data-native-key="people-att-400">
                <span
                  style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                  data-native-key="people-att-401"
                >
                  <span
                    className={ui.className("people-att-402", "avt")}
                    title={"Ravi Kumar"}
                    style={{
                      background: "#0F766E",
                      width: "26px",
                      height: "26px",
                      fontSize: "10px",
                    }}
                    data-native-key="people-att-402"
                  >
                    {ui.text("people-att-403", "RK")}
                  </span>
                  <b data-native-key="people-att-404">{ui.text("people-att-405", "Ravi Kumar")}</b>
                </span>
              </td>
              <td data-native-key="people-att-406">
                <span className={ui.className("people-att-407", "v4att a")} data-native-key="people-att-407">
                  {ui.text("people-att-408", "Late · 17 min")}
                </span>
              </td>
              <td data-native-key="people-att-409">{ui.text("people-att-410", "08:47 am")}</td>
              <td data-native-key="people-att-411">{ui.text("people-att-412", "05:35 pm")}</td>
              <td data-native-key="people-att-413">{ui.text("people-att-414", "08:30 am · 10 min")}</td>
              <td data-native-key="people-att-415">{ui.text("people-att-416", "Field · Hyderabad")}</td>
              <td style={{ textAlign: "right" }} data-native-key="people-att-417">
                <button
                  className={ui.className("people-att-418", "btn sm")}
                  data-ppreg={"Ravi Kumar"}
                  type={"button"}
                  data-native-key="people-att-418"
                  onClick={(event) => ui.activate("people-att-418", event)}
                >
                  {ui.text("people-att-419", "Regularise")}
                </button>
              </td>
            </tr>
          )}
          {ui.visible("people-att-420") && (
            <tr
              className={ui.className("people-att-420", "v4row")}
              data-ppp={"Anil"}
              data-native-key="people-att-420"
              onClick={(event) => ui.activate("people-att-420", event)}
            >
              <td data-native-key="people-att-421">
                <span
                  style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                  data-native-key="people-att-422"
                >
                  <span
                    className={ui.className("people-att-423", "avt")}
                    title={"Anil"}
                    style={{
                      background: "#C2410C",
                      width: "26px",
                      height: "26px",
                      fontSize: "10px",
                    }}
                    data-native-key="people-att-423"
                  >
                    {ui.text("people-att-424", "A")}
                  </span>
                  <b data-native-key="people-att-425">{ui.text("people-att-426", "Anil")}</b>
                </span>
              </td>
              <td data-native-key="people-att-427">
                <span className={ui.className("people-att-428", "v4att g")} data-native-key="people-att-428">
                  {ui.text("people-att-429", "Present")}
                </span>
              </td>
              <td data-native-key="people-att-430">{ui.text("people-att-431", "07:55 am")}</td>
              <td data-native-key="people-att-432">{ui.text("people-att-433", "05:05 pm")}</td>
              <td data-native-key="people-att-434">{ui.text("people-att-435", "08:00 am · 10 min")}</td>
              <td data-native-key="people-att-436">{ui.text("people-att-437", "Field · Sangareddy")}</td>
              <td style={{ textAlign: "right" }} data-native-key="people-att-438"></td>
            </tr>
          )}
          {data.tableRow10.map((row) => renderTableRow10[row[0]](ui, row))}
        </>,
      )}
    </tbody>
  )
}
