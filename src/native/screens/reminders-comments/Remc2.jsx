import Rrow from "./Rrow"
import { renderOption9 } from "./rows"
import data from "./data.json"

export default function Remc2({ ui }) {
  return (
    <div
      className={ui.className("reminders-comments-217", "remc")}
      data-rk={"task-TSK-1873"}
      data-native-key="reminders-comments-217"
      onClick={(event) => ui.activate("reminders-comments-217", event)}
    >
      <div className={ui.className("reminders-comments-218", "rh")} data-native-key="reminders-comments-218">
        <svg
          width={"16"}
          height={"16"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"#0F4A3A"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key="reminders-comments-219"
        >
          <path
            d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
            data-native-key="reminders-comments-220"
          ></path>
        </svg>
        <b data-native-key="reminders-comments-221">{ui.text("reminders-comments-222", "Send a reminder")}</b>
        <span className={ui.className("reminders-comments-223", "sub")} data-native-key="reminders-comments-223">
          {ui.text("reminders-comments-224", "about “Send revised quote to MRK Castings”")}
        </span>
      </div>
      <div className={ui.className("reminders-comments-225", "rrow")} data-native-key="reminders-comments-225">
        <label data-native-key="reminders-comments-226">{ui.text("reminders-comments-227", "To")}</label>
        <div className={ui.className("reminders-comments-228", "wr")} data-native-key="reminders-comments-228">
          <span className={ui.className("reminders-comments-229", "pch")} data-native-key="reminders-comments-229">
            <span
              className={ui.className("reminders-comments-230", "avt")}
              title={"Sneha Verma"}
              style={{ background: "#3B82F6", width: "20px", height: "20px", fontSize: "8px" }}
              data-native-key="reminders-comments-230"
            >
              {ui.text("reminders-comments-231", "SV")}
            </span>
            {ui.text("reminders-comments-232", "Sneha Verma")}
            <b
              data-ra={"rmto"}
              data-n={"Sneha Verma"}
              data-native-key="reminders-comments-233"
              onClick={(event) => ui.activate("reminders-comments-233", event)}
            >
              {ui.text("reminders-comments-234", "×")}
            </b>
          </span>
          <select
            className={ui.className("reminders-comments-235", "sel")}
            data-ra={"addto"}
            data-native-key="reminders-comments-235"
            value={ui.value("reminders-comments-235", "")}
            onChange={(event) => ui.change("reminders-comments-235", event.target.value, event)}
          >
            {data.option9.map((row) => renderOption9[row[0]](ui, row))}
          </select>
        </div>
      </div>
      <Rrow ui={ui} />
      <div className={ui.className("reminders-comments-277", "rrow")} data-native-key="reminders-comments-277">
        <label data-native-key="reminders-comments-278">{ui.text("reminders-comments-279", "Message")}</label>
        <textarea
          className={ui.className("reminders-comments-280", "inp")}
          rows={"3"}
          data-ra={"msg"}
          data-native-key="reminders-comments-280"
          value={ui.value(
            "reminders-comments-280",
            "Hi Sneha, a reminder about “Send revised quote to MRK Castings” — due 04 Dec. Please update the status in Grid today.",
          )}
          onChange={(event) => ui.change("reminders-comments-280", event.target.value, event)}
        ></textarea>
      </div>
      <div className={ui.className("reminders-comments-281", "rrow")} data-native-key="reminders-comments-281">
        <label data-native-key="reminders-comments-282">{ui.text("reminders-comments-283", "When")}</label>
        <div className={ui.className("reminders-comments-284", "wr")} data-native-key="reminders-comments-284">
          <button
            className={ui.className("reminders-comments-285", "tgl on")}
            data-ra={"when"}
            data-w={"now"}
            type={"button"}
            data-native-key="reminders-comments-285"
            onClick={(event) => ui.activate("reminders-comments-285", event)}
          >
            {ui.text("reminders-comments-286", "Send now")}
          </button>
          <button
            className={ui.className("reminders-comments-287", "tgl")}
            data-ra={"when"}
            data-w={"sched"}
            type={"button"}
            data-native-key="reminders-comments-287"
            onClick={(event) => ui.activate("reminders-comments-287", event)}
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
              data-native-key="reminders-comments-288"
            >
              <rect x={"4"} y={"5"} width={"16"} height={"16"} rx={"2"} data-native-key="reminders-comments-289"></rect>
              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="reminders-comments-290"></path>
            </svg>
            {ui.text("reminders-comments-291", "Schedule")}
          </button>
          <button
            className={ui.className("reminders-comments-292", "tgl")}
            data-ra={"when"}
            data-w={"daily"}
            type={"button"}
            data-native-key="reminders-comments-292"
            onClick={(event) => ui.activate("reminders-comments-292", event)}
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
              data-native-key="reminders-comments-293"
            >
              <path
                d={"M20 11a8 8 0 0 0-14.9-3M4 4v4h4M4 13a8 8 0 0 0 14.9 3M20 20v-4h-4"}
                data-native-key="reminders-comments-294"
              ></path>
            </svg>
            {ui.text("reminders-comments-295", "Every day until task is done")}
          </button>
        </div>
      </div>
      <div className={ui.className("reminders-comments-296", "rprev")} data-native-key="reminders-comments-296">
        <svg
          width={"12"}
          height={"12"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key="reminders-comments-297"
        >
          <path d={"m5 13 4 4L19 7"} data-native-key="reminders-comments-298"></path>
        </svg>
        {ui.text("reminders-comments-299", " Sneha Verma will get this on App, WhatsApp now.")}
      </div>
      <div style={{ display: "flex", gap: "8px" }} data-native-key="reminders-comments-300">
        <button
          className={ui.className("reminders-comments-301", "btn pri")}
          data-ra={"send"}
          type={"button"}
          data-native-key="reminders-comments-301"
          onClick={(event) => ui.activate("reminders-comments-301", event)}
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
            data-native-key="reminders-comments-302"
          >
            <path d={"M22 2 11 13M22 2l-7 20-4-9-9-4z"} data-native-key="reminders-comments-303"></path>
          </svg>
          {ui.text("reminders-comments-304", "Send reminder")}
        </button>
        <button
          className={ui.className("reminders-comments-305", "btn")}
          data-ra={"cancel"}
          type={"button"}
          data-native-key="reminders-comments-305"
          onClick={(event) => ui.activate("reminders-comments-305", event)}
        >
          {ui.text("reminders-comments-306", "Cancel")}
        </button>
      </div>
    </div>
  )
}
