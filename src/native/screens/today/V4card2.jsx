import { renderAItem6 } from "./rows"
import data from "./data.json"

export default function V4card2({ ui }) {
  return (
    <section className={ui.className("today-602", "v4card")} id={"td-team"} data-native-key="today-602">
      <div className={ui.className("today-603", "v4ch")} data-native-key="today-603">
        <h3 data-native-key="today-604" onClick={(event) => ui.fold("today-604", event)}>
          {ui.text("today-605", "Team today · 12")}
        </h3>
        <a
          href={"#"}
          className={ui.className("today-606", "v4l")}
          data-tdpeople={"att"}
          data-native-key="today-606"
          onClick={(event) => ui.activate("today-606", event)}
        >
          {ui.text("today-607", "Attendance →")}
        </a>
      </div>
      <div className={ui.className("today-608", "v4tg2")} data-native-key="today-608">
        <div className={ui.className("today-609", "v4tgh")} data-native-key="today-609">
          <span className={ui.className("today-610", "v4att a")} data-native-key="today-610">
            {ui.text("today-611", "Late")}
          </span>
          <b data-native-key="today-612">{ui.text("today-613", "2")}</b>
        </div>
        <div className={ui.className("today-614", "v4avs")} data-native-key="today-614">
          <a
            href={"#"}
            className={ui.className("today-615", "v4pp")}
            data-tdp={"Dhiraj"}
            title={"Dhiraj"}
            data-native-key="today-615"
            onClick={(event) => ui.activate("today-615", event)}
          >
            <span
              className={ui.className("today-616", "avt")}
              title={"Dhiraj"}
              style={{ background: "#E0574F", width: "26px", height: "26px", fontSize: "10px" }}
              data-native-key="today-616"
            >
              {ui.text("today-617", "D")}
            </span>
            <span data-native-key="today-618">
              {ui.text("today-619", "Dhiraj")}
              <small data-native-key="today-620">{ui.text("today-621", "09:52 am")}</small>
            </span>
          </a>
          <a
            href={"#"}
            className={ui.className("today-622", "v4pp")}
            data-tdp={"Ravi Kumar"}
            title={"Ravi Kumar"}
            data-native-key="today-622"
            onClick={(event) => ui.activate("today-622", event)}
          >
            <span
              className={ui.className("today-623", "avt")}
              title={"Ravi Kumar"}
              style={{ background: "#0F766E", width: "26px", height: "26px", fontSize: "10px" }}
              data-native-key="today-623"
            >
              {ui.text("today-624", "RK")}
            </span>
            <span data-native-key="today-625">
              {ui.text("today-626", "Ravi")}
              <small data-native-key="today-627">{ui.text("today-628", "08:47 am")}</small>
            </span>
          </a>
        </div>
      </div>
      <div className={ui.className("today-629", "v4tg2")} data-native-key="today-629">
        <div className={ui.className("today-630", "v4tgh")} data-native-key="today-630">
          <span className={ui.className("today-631", "v4att r")} data-native-key="today-631">
            {ui.text("today-632", "Not checked in")}
          </span>
          <b data-native-key="today-633">{ui.text("today-634", "1")}</b>
        </div>
        <div className={ui.className("today-635", "v4avs")} data-native-key="today-635">
          <a
            href={"#"}
            className={ui.className("today-636", "v4pp")}
            data-tdp={"Amit Patil"}
            title={"Amit Patil"}
            data-native-key="today-636"
            onClick={(event) => ui.activate("today-636", event)}
          >
            <span
              className={ui.className("today-637", "avt")}
              title={"Amit Patil"}
              style={{ background: "#9D174D", width: "26px", height: "26px", fontSize: "10px" }}
              data-native-key="today-637"
            >
              {ui.text("today-638", "AP")}
            </span>
            <span data-native-key="today-639">{ui.text("today-640", "Amit")}</span>
          </a>
        </div>
      </div>
      <div className={ui.className("today-641", "v4tg2")} data-native-key="today-641">
        <div className={ui.className("today-642", "v4tgh")} data-native-key="today-642">
          <span className={ui.className("today-643", "v4att b")} data-native-key="today-643">
            {ui.text("today-644", "On leave")}
          </span>
          <b data-native-key="today-645">{ui.text("today-646", "1")}</b>
        </div>
        <div className={ui.className("today-647", "v4avs")} data-native-key="today-647">
          <a
            href={"#"}
            className={ui.className("today-648", "v4pp")}
            data-tdp={"Naveen Kumar S"}
            title={"Naveen Kumar S"}
            data-native-key="today-648"
            onClick={(event) => ui.activate("today-648", event)}
          >
            <span
              className={ui.className("today-649", "avt")}
              title={"Naveen Kumar S"}
              style={{ background: "#6B5BD6", width: "26px", height: "26px", fontSize: "10px" }}
              data-native-key="today-649"
            >
              {ui.text("today-650", "NK")}
            </span>
            <span data-native-key="today-651">{ui.text("today-652", "Naveen")}</span>
          </a>
        </div>
      </div>
      <div className={ui.className("today-653", "v4tg2")} data-native-key="today-653">
        <div className={ui.className("today-654", "v4tgh")} data-native-key="today-654">
          <span className={ui.className("today-655", "v4att g")} data-native-key="today-655">
            {ui.text("today-656", "In the field")}
          </span>
          <b data-native-key="today-657">{ui.text("today-658", "5")}</b>
        </div>
        <div className={ui.className("today-659", "v4avs")} data-native-key="today-659">
          {data.aItem6.map((row) => renderAItem6[row[0]](ui, row))}
        </div>
      </div>
      <div className={ui.className("today-695", "v4tg2")} data-native-key="today-695">
        <div className={ui.className("today-696", "v4tgh")} data-native-key="today-696">
          <span className={ui.className("today-697", "v4att g")} data-native-key="today-697">
            {ui.text("today-698", "In office")}
          </span>
          <b data-native-key="today-699">{ui.text("today-700", "3")}</b>
        </div>
        <div className={ui.className("today-701", "v4avs")} data-native-key="today-701">
          <a
            href={"#"}
            className={ui.className("today-702", "v4pp")}
            data-tdp={"Rajender Reddy"}
            title={"Rajender Reddy"}
            data-native-key="today-702"
            onClick={(event) => ui.activate("today-702", event)}
          >
            <span
              className={ui.className("today-703", "avt")}
              title={"Rajender Reddy"}
              style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
              data-native-key="today-703"
            >
              {ui.text("today-704", "RR")}
            </span>
            <span data-native-key="today-705">
              {ui.text("today-706", "Rajender")}
              <small data-native-key="today-707">{ui.text("today-708", "09:18 am")}</small>
            </span>
          </a>
          <a
            href={"#"}
            className={ui.className("today-709", "v4pp")}
            data-tdp={"Priya"}
            title={"Priya"}
            data-native-key="today-709"
            onClick={(event) => ui.activate("today-709", event)}
          >
            <span
              className={ui.className("today-710", "avt")}
              title={"Priya"}
              style={{ background: "#2F5D8A", width: "26px", height: "26px", fontSize: "10px" }}
              data-native-key="today-710"
            >
              {ui.text("today-711", "P")}
            </span>
            <span data-native-key="today-712">
              {ui.text("today-713", "Priya")}
              <small data-native-key="today-714">{ui.text("today-715", "09:30 am")}</small>
            </span>
          </a>
          <a
            href={"#"}
            className={ui.className("today-716", "v4pp")}
            data-tdp={"Swapnil Rawal"}
            title={"Swapnil Rawal"}
            data-native-key="today-716"
            onClick={(event) => ui.activate("today-716", event)}
          >
            <span
              className={ui.className("today-717", "avt")}
              title={"Swapnil Rawal"}
              style={{ background: "#2563EB", width: "26px", height: "26px", fontSize: "10px" }}
              data-native-key="today-717"
            >
              {ui.text("today-718", "SR")}
            </span>
            <span data-native-key="today-719">
              {ui.text("today-720", "Swapnil")}
              <small data-native-key="today-721">{ui.text("today-722", "08:52 am")}</small>
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
