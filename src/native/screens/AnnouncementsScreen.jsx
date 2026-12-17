import Anc from "./announcements/Anc"
import Anc2 from "./announcements/Anc2"
import Side from "./announcements/Side"
import Main from "./announcements/Main"
import { renderDivItem1, renderButtonItem2, renderDivItem3 } from "./announcements/rows"
import data from "./announcements/data.json"
// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function AnnouncementsScreen({ ui, shell = false }) {
  if (shell)
    return (
      <div className={ui.className("announcements-166", "wrap")} id={"view"} data-native-key="announcements-166">
        <div className={ui.className("announcements-167", "hd")} data-native-key="announcements-167">
          <div data-native-key="announcements-168">
            <h1 data-native-key="announcements-169">
              {ui.heading("announcements-170", "Announce")}
              <em data-native-key="announcements-171">{ui.text("announcements-172", "ments.")}</em>
            </h1>
            <div className={ui.className("announcements-173", "sub")} data-native-key="announcements-173">
              {ui.text(
                "announcements-174",
                "Post once — it goes to the Grid app, email and WhatsApp together. Only admins can create announcements.",
              )}
            </div>
          </div>
          <div className={ui.className("announcements-175", "r")} data-native-key="announcements-175">
            <button
              className={ui.className("announcements-176", "btn pri")}
              id={"annnew"}
              type={"button"}
              data-native-key="announcements-176"
              onClick={(event) => ui.activate("announcements-176", event)}
            >
              <svg
                width={"14"}
                height={"14"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key="announcements-177"
              >
                <path
                  d={"M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"}
                  data-native-key="announcements-178"
                ></path>
              </svg>
              {ui.text("announcements-179", "New announcement")}
            </button>
          </div>
        </div>
        <div className={ui.className("announcements-180", "kpis dk")} data-native-key="announcements-180">
          {data.divItem1.map((row) => renderDivItem1[row[0]](ui, row))}
        </div>
        <div
          className={ui.className("announcements-209", "grp")}
          style={{ display: "flex", gap: "6px", marginBottom: "12px" }}
          data-native-key="announcements-209"
        >
          {data.buttonItem2.map((row) => renderButtonItem2[row[0]](ui, row))}
        </div>
        <div
          className={ui.className("announcements-218", "anc")}
          data-an={"ANN-017"}
          data-native-key="announcements-218"
          onClick={(event) => ui.activate("announcements-218", event)}
        >
          <div data-native-key="announcements-219">
            <h4 data-native-key="announcements-220" onClick={(event) => ui.fold("announcements-220", event)}>
              {ui.text("announcements-221", "Year-end sales review on 20 Dec")}
              <span className={ui.className("announcements-222", "ast Scheduled")} data-native-key="announcements-222">
                {ui.text("announcements-223", "Scheduled")}
              </span>
            </h4>
            <p data-native-key="announcements-224">
              {ui.text(
                "announcements-225",
                "Managers and admins: the year-end sales review is on 20 Dec at 11:00 am in the LB Nagar conference room. Bring your Q4 pipeline numbers.",
              )}
            </p>
            <div className={ui.className("announcements-226", "mm")} data-native-key="announcements-226">
              <span
                className={ui.className("announcements-227", "avt")}
                title={"Rajender Reddy"}
                style={{ background: "#F29D1B", width: "18px", height: "18px", fontSize: "8px" }}
                data-native-key="announcements-227"
              >
                {ui.text("announcements-228", "RR")}
              </span>
              {ui.text("announcements-229", "Rajender Reddy · 05 Dec 2026, 09:00 am · ")}
              <svg
                width={"12"}
                height={"12"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key="announcements-230"
              >
                <circle cx={"9"} cy={"8"} r={"3.5"} data-native-key="announcements-231"></circle>
                <path
                  d={"M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"}
                  data-native-key="announcements-232"
                ></path>
              </svg>
              {ui.text("announcements-233", "Admin, Manager (4) · ")}
              <span className={ui.className("announcements-234", "chn App")} data-native-key="announcements-234">
                {ui.text("announcements-235", "App")}
              </span>
              {ui.text("announcements-236", " ")}
              <span className={ui.className("announcements-237", "chn Email")} data-native-key="announcements-237">
                {ui.text("announcements-238", "Email")}
              </span>
            </div>
          </div>
          <div data-native-key="announcements-239">
            <div
              className={ui.className("announcements-240", "note")}
              style={{ alignSelf: "center" }}
              data-native-key="announcements-240"
            >
              <svg
                width={"12"}
                height={"12"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key="announcements-241"
              >
                <circle cx={"12"} cy={"12"} r={"9"} data-native-key="announcements-242"></circle>
                <path d={"M12 7v5l3 2"} data-native-key="announcements-243"></path>
              </svg>
              {ui.text("announcements-244", " Goes out 05 Dec 2026, 09:00 am to 4 people")}
            </div>
          </div>
        </div>
        <Anc ui={ui} />
        <div
          className={ui.className("announcements-287", "anc")}
          data-an={"ANN-015"}
          data-native-key="announcements-287"
          onClick={(event) => ui.activate("announcements-287", event)}
        >
          <div data-native-key="announcements-288">
            <h4 data-native-key="announcements-289" onClick={(event) => ui.fold("announcements-289", event)}>
              {ui.text("announcements-290", "Your reporting time is now set individually")}
              <span className={ui.className("announcements-291", "ast Sent")} data-native-key="announcements-291">
                {ui.text("announcements-292", "Sent")}
              </span>
            </h4>
            <p data-native-key="announcements-293">
              {ui.text(
                "announcements-294",
                "From 01 Dec, everyone has their own reporting time, end time and grace period in Grid — see yours in My Profile. Sneha Verma and Akshay now report at 09:00 am with a 10-minute grace period; check-ins after the grace period are marked Late in Attendance.",
              )}
            </p>
            <div className={ui.className("announcements-295", "mm")} data-native-key="announcements-295">
              <span
                className={ui.className("announcements-296", "avt")}
                title={"Rajender Reddy"}
                style={{ background: "#F29D1B", width: "18px", height: "18px", fontSize: "8px" }}
                data-native-key="announcements-296"
              >
                {ui.text("announcements-297", "RR")}
              </span>
              {ui.text("announcements-298", "Rajender Reddy · 30 Nov 2026, 06:00 pm · ")}
              <svg
                width={"12"}
                height={"12"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key="announcements-299"
              >
                <circle cx={"9"} cy={"8"} r={"3.5"} data-native-key="announcements-300"></circle>
                <path
                  d={"M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"}
                  data-native-key="announcements-301"
                ></path>
              </svg>
              {ui.text("announcements-302", "Everyone (12) · ")}
              <span className={ui.className("announcements-303", "chn App")} data-native-key="announcements-303">
                {ui.text("announcements-304", "App")}
              </span>
              {ui.text("announcements-305", " ")}
              <span className={ui.className("announcements-306", "chn Email")} data-native-key="announcements-306">
                {ui.text("announcements-307", "Email")}
              </span>
              {ui.text("announcements-308", " ")}
              <span className={ui.className("announcements-309", "chn WhatsApp")} data-native-key="announcements-309">
                {ui.text("announcements-310", "WhatsApp")}
              </span>
            </div>
          </div>
          <div data-native-key="announcements-311">{data.divItem3.map((row) => renderDivItem3[row[0]](ui, row))}</div>
        </div>
        <Anc2 ui={ui} />
      </div>
    )
  return (
    <div className="native-document native-shared" data-native-screen="announcements">
      <Side ui={ui} />
      {ui.text("announcements-137", "\n")}
      <Main ui={ui} />
      {ui.text("announcements-391", "\n")}
      <div
        className={ui.className("announcements-392", "toast")}
        id={"toast"}
        data-native-key="announcements-392"
      ></div>
      {ui.text("announcements-393", "\n\n\n\n")}
    </div>
  )
}
