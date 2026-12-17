import Fr from "./Fr"
import { renderButtonItem4 } from "./rows"
import data from "./data.json"

export default function Aform2({ ui }) {
  return (
    <div
      className={ui.className("announcements-new-181", "panel aform")}
      style={{ padding: "18px 20px" }}
      data-native-key="announcements-new-181"
    >
      <div className={ui.className("announcements-new-182", "fr")} data-native-key="announcements-new-182">
        <label data-native-key="announcements-new-183">{ui.text("announcements-new-184", "Title")}</label>
        <input
          className={ui.className("announcements-new-185", "inp")}
          id={"adt"}
          maxLength={"80"}
          placeholder={"e.g. Office closed on 25 Dec"}
          data-native-key="announcements-new-185"
          value={ui.value("announcements-new-185", "")}
          onChange={(event) => ui.change("announcements-new-185", event.target.value, event)}
        />
      </div>
      <div className={ui.className("announcements-new-186", "fr")} data-native-key="announcements-new-186">
        <label data-native-key="announcements-new-187">{ui.text("announcements-new-188", "Message")}</label>
        <div className={ui.className("announcements-new-189", "rtb")} data-native-key="announcements-new-189">
          <button
            data-fmt={"b"}
            title={"Bold"}
            type={"button"}
            data-native-key="announcements-new-190"
            onClick={(event) => ui.activate("announcements-new-190", event)}
          >
            {ui.text("announcements-new-191", "B")}
          </button>
          <button
            data-fmt={"i"}
            title={"Italic"}
            style={{ fontStyle: "italic", fontFamily: "Georgia,serif" }}
            type={"button"}
            data-native-key="announcements-new-192"
            onClick={(event) => ui.activate("announcements-new-192", event)}
          >
            {ui.text("announcements-new-193", "I")}
          </button>
          <button
            data-fmt={"l"}
            title={"List"}
            type={"button"}
            data-native-key="announcements-new-194"
            onClick={(event) => ui.activate("announcements-new-194", event)}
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
              data-native-key="announcements-new-195"
            >
              <path
                d={"M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"}
                data-native-key="announcements-new-196"
              ></path>
            </svg>
          </button>
        </div>
        <textarea
          className={ui.className("announcements-new-197", "inp")}
          id={"adb"}
          rows={"6"}
          placeholder={"Write the announcement…"}
          data-native-key="announcements-new-197"
          value={ui.value("announcements-new-197", "")}
          onChange={(event) => ui.change("announcements-new-197", event.target.value, event)}
        ></textarea>
        <div
          style={{ display: "flex", gap: "8px", alignItems: "center", marginTop: "8px" }}
          data-native-key="announcements-new-198"
        >
          <button
            className={ui.className("announcements-new-199", "btn sm")}
            id={"adatt"}
            type={"button"}
            data-native-key="announcements-new-199"
            onClick={(event) => ui.activate("announcements-new-199", event)}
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
              data-native-key="announcements-new-200"
            >
              <path
                d={"m21 11-8.5 8.5a5 5 0 0 1-7-7L14 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L15 7"}
                data-native-key="announcements-new-201"
              ></path>
            </svg>
            {ui.text("announcements-new-202", "Attach image or PDF")}
          </button>
          <span id={"adfile"} data-native-key="announcements-new-203"></span>
          <input
            type={"file"}
            id={"adf"}
            hidden={true}
            data-native-key="announcements-new-204"
            onChange={(event) => ui.file("announcements-new-204", event.target.files)}
          />
        </div>
      </div>
      <div className={ui.className("announcements-new-205", "fr")} data-native-key="announcements-new-205">
        <label data-native-key="announcements-new-206">{ui.text("announcements-new-207", "Who gets it")}</label>
        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }} data-native-key="announcements-new-208">
          {data.buttonItem4.map((row) => renderButtonItem4[row[0]](ui, row))}
        </div>
        <div
          className={ui.className("announcements-new-217", "note")}
          style={{ marginTop: "8px" }}
          id={"adcount"}
          data-native-key="announcements-new-217"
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
            data-native-key="announcements-new-218"
          >
            <circle cx={"9"} cy={"8"} r={"3.5"} data-native-key="announcements-new-219"></circle>
            <path
              d={"M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"}
              data-native-key="announcements-new-220"
            ></path>
          </svg>
          {ui.text("announcements-new-221", " ")}
          <b style={{ color: "var(--ink)" }} data-native-key="announcements-new-222">
            {ui.text("announcements-new-223", "12")}
          </b>
          {ui.text("announcements-new-224", " people will receive this")}
        </div>
      </div>
      <Fr ui={ui} />
      <div className={ui.className("announcements-new-262", "fr")} data-native-key="announcements-new-262">
        <label data-native-key="announcements-new-263">{ui.text("announcements-new-264", "Options")}</label>
        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }} data-native-key="announcements-new-265">
          <button
            className={ui.className("announcements-new-266", "tgl")}
            id={"adpin"}
            type={"button"}
            data-native-key="announcements-new-266"
            onClick={(event) => ui.activate("announcements-new-266", event)}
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
              data-native-key="announcements-new-267"
            >
              <path d={"M12 17v5M5 17h14l-2-4V5H7v8z"} data-native-key="announcements-new-268"></path>
            </svg>
            {ui.text("announcements-new-269", "Pin at the top of the app for 7 days")}
          </button>
          <button
            className={ui.className("announcements-new-270", "tgl")}
            id={"adack"}
            type={"button"}
            data-native-key="announcements-new-270"
            onClick={(event) => ui.activate("announcements-new-270", event)}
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
              data-native-key="announcements-new-271"
            >
              <path d={"m5 13 4 4L19 7"} data-native-key="announcements-new-272"></path>
            </svg>
            {ui.text("announcements-new-273", "Ask people to acknowledge")}
          </button>
        </div>
      </div>
      <div className={ui.className("announcements-new-274", "fr")} data-native-key="announcements-new-274">
        <label data-native-key="announcements-new-275">{ui.text("announcements-new-276", "When")}</label>
        <div
          style={{ display: "flex", gap: "6px", flexWrap: "wrap", alignItems: "center" }}
          data-native-key="announcements-new-277"
        >
          <button
            className={ui.className("announcements-new-278", "tgl on")}
            data-when={"now"}
            type={"button"}
            data-native-key="announcements-new-278"
            onClick={(event) => ui.activate("announcements-new-278", event)}
          >
            {ui.text("announcements-new-279", "Send now")}
          </button>
          <button
            className={ui.className("announcements-new-280", "tgl")}
            data-when={"later"}
            type={"button"}
            data-native-key="announcements-new-280"
            onClick={(event) => ui.activate("announcements-new-280", event)}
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
              data-native-key="announcements-new-281"
            >
              <rect x={"4"} y={"5"} width={"16"} height={"16"} rx={"2"} data-native-key="announcements-new-282"></rect>
              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="announcements-new-283"></path>
            </svg>
            {ui.text("announcements-new-284", "Schedule")}
          </button>
        </div>
      </div>
      <div
        style={{
          display: "flex",
          gap: "8px",
          borderTop: "1px solid var(--border)",
          paddingTop: "14px",
        }}
        data-native-key="announcements-new-285"
      >
        <button
          className={ui.className("announcements-new-286", "btn pri")}
          id={"adsend"}
          type={"button"}
          data-native-key="announcements-new-286"
          onClick={(event) => ui.activate("announcements-new-286", event)}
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
            data-native-key="announcements-new-287"
          >
            <path d={"M22 2 11 13M22 2l-7 20-4-9-9-4z"} data-native-key="announcements-new-288"></path>
          </svg>
          {ui.text("announcements-new-289", "Send now")}
        </button>
        <button
          className={ui.className("announcements-new-290", "btn")}
          id={"addraft"}
          type={"button"}
          data-native-key="announcements-new-290"
          onClick={(event) => ui.activate("announcements-new-290", event)}
        >
          {ui.text("announcements-new-291", "Save draft")}
        </button>
        <button
          className={ui.className("announcements-new-292", "btn ghost")}
          data-back={"1"}
          type={"button"}
          data-native-key="announcements-new-292"
          onClick={(event) => ui.activate("announcements-new-292", event)}
        >
          {ui.text("announcements-new-293", "Cancel")}
        </button>
      </div>
    </div>
  )
}
