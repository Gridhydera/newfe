import V4in from "./V4in"

export default function V4card({ ui }) {
  return (
    <section className={ui.className("today-237", "v4card")} id={"td-inbox"} data-native-key="today-237">
      <div className={ui.className("today-238", "v4ch")} data-native-key="today-238">
        <h3 data-native-key="today-239" onClick={(event) => ui.fold("today-239", event)}>
          {ui.text("today-240", "Needs you · 9")}
        </h3>
        <span className={ui.className("today-241", "note")} data-native-key="today-241">
          {ui.text("today-242", "Approvals, late check-ins, mentions and reminders")}
        </span>
      </div>
      <div className={ui.className("today-243", "v4in")} data-native-key="today-243">
        <span className={ui.className("today-244", "v4ii a")} data-native-key="today-244">
          <svg
            width={"14"}
            height={"14"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            data-native-key="today-245"
          >
            <rect x={"4"} y={"5"} width={"16"} height={"16"} rx={"2"} data-native-key="today-246"></rect>
            <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="today-247"></path>
          </svg>
        </span>
        <div className={ui.className("today-248", "v4it")} data-native-key="today-248">
          <div data-native-key="today-249">
            <b data-native-key="today-250">{ui.text("today-251", "Akshay")}</b>
            {ui.text("today-252", " asked for 1 day of work from home · 10 Dec")}
          </div>
          <small data-native-key="today-253">
            {ui.text("today-254", "Waiting at home for the gas connection inspection")}
          </small>
          <div className={ui.className("today-255", "v4ia")} data-native-key="today-255">
            <button
              className={ui.className("today-256", "btn sm green")}
              data-tdapp={"LV-0397"}
              type={"button"}
              data-native-key="today-256"
              onClick={(event) => ui.activate("today-256", event)}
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
                data-native-key="today-257"
              >
                <path d={"m5 13 4 4L19 7"} data-native-key="today-258"></path>
              </svg>
              {ui.text("today-259", "Approve")}
            </button>
            <button
              className={ui.className("today-260", "btn sm")}
              data-tdlv={"LV-0397"}
              type={"button"}
              data-native-key="today-260"
              onClick={(event) => ui.activate("today-260", event)}
            >
              {ui.text("today-261", "Review")}
            </button>
            <button
              className={ui.className("today-262", "v4x")}
              data-tddone={"lvLV-0397"}
              title={"Mark as done"}
              type={"button"}
              data-native-key="today-262"
              onClick={(event) => ui.activate("today-262", event)}
            >
              {ui.text("today-263", "Done")}
            </button>
          </div>
        </div>
      </div>
      <div className={ui.className("today-264", "v4in")} data-native-key="today-264">
        <span className={ui.className("today-265", "v4ii p")} data-native-key="today-265">
          <svg
            width={"14"}
            height={"14"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            data-native-key="today-266"
          >
            <path
              d={"M20 11a8 8 0 0 0-14.9-3M4 4v4h4M4 13a8 8 0 0 0 14.9 3M20 20v-4h-4"}
              data-native-key="today-267"
            ></path>
          </svg>
        </span>
        <div className={ui.className("today-268", "v4it")} data-native-key="today-268">
          <div data-native-key="today-269">
            <b data-native-key="today-270">{ui.text("today-271", "Ravi Kumar")}</b>
            {ui.text("today-272", " appealed a rejected casual leave")}
          </div>
          <small data-native-key="today-273">{ui.text("today-274", "Appeal window closes 07 Dec")}</small>
          <div className={ui.className("today-275", "v4ia")} data-native-key="today-275">
            <button
              className={ui.className("today-276", "btn sm")}
              data-tdlv={"LV-0388"}
              type={"button"}
              data-native-key="today-276"
              onClick={(event) => ui.activate("today-276", event)}
            >
              {ui.text("today-277", "Review appeal")}
            </button>
            <button
              className={ui.className("today-278", "v4x")}
              data-tddone={"apLV-0388"}
              title={"Mark as done"}
              type={"button"}
              data-native-key="today-278"
              onClick={(event) => ui.activate("today-278", event)}
            >
              {ui.text("today-279", "Done")}
            </button>
          </div>
        </div>
      </div>
      <div className={ui.className("today-280", "v4in")} data-native-key="today-280">
        <span className={ui.className("today-281", "v4ii r")} data-native-key="today-281">
          <svg
            width={"14"}
            height={"14"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            data-native-key="today-282"
          >
            <circle cx={"12"} cy={"12"} r={"9"} data-native-key="today-283"></circle>
            <path d={"M12 7v5l3 2"} data-native-key="today-284"></path>
          </svg>
        </span>
        <div className={ui.className("today-285", "v4it")} data-native-key="today-285">
          <div data-native-key="today-286">
            <b data-native-key="today-287">{ui.text("today-288", "Dhiraj")}</b>
            {ui.text("today-289", " checked in late · 09:52 am")}
          </div>
          <small data-native-key="today-290">{ui.text("today-291", "22 min after the 09:30 am reporting time")}</small>
          <div className={ui.className("today-292", "v4ia")} data-native-key="today-292">
            <button
              className={ui.className("today-293", "btn sm")}
              data-tdp={"Dhiraj"}
              type={"button"}
              data-native-key="today-293"
              onClick={(event) => ui.activate("today-293", event)}
            >
              {ui.text("today-294", "Open attendance")}
            </button>
            <button
              className={ui.className("today-295", "v4x")}
              data-tddone={"lateDhiraj"}
              title={"Mark as done"}
              type={"button"}
              data-native-key="today-295"
              onClick={(event) => ui.activate("today-295", event)}
            >
              {ui.text("today-296", "Done")}
            </button>
          </div>
        </div>
      </div>
      <div className={ui.className("today-297", "v4in")} data-native-key="today-297">
        <span className={ui.className("today-298", "v4ii r")} data-native-key="today-298">
          <svg
            width={"14"}
            height={"14"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            data-native-key="today-299"
          >
            <circle cx={"12"} cy={"12"} r={"9"} data-native-key="today-300"></circle>
            <path d={"M12 7v5l3 2"} data-native-key="today-301"></path>
          </svg>
        </span>
        <div className={ui.className("today-302", "v4it")} data-native-key="today-302">
          <div data-native-key="today-303">
            <b data-native-key="today-304">{ui.text("today-305", "Ravi Kumar")}</b>
            {ui.text("today-306", " checked in late · 08:47 am")}
          </div>
          <small data-native-key="today-307">{ui.text("today-308", "17 min after the 08:30 am reporting time")}</small>
          <div className={ui.className("today-309", "v4ia")} data-native-key="today-309">
            <button
              className={ui.className("today-310", "btn sm")}
              data-tdp={"Ravi Kumar"}
              type={"button"}
              data-native-key="today-310"
              onClick={(event) => ui.activate("today-310", event)}
            >
              {ui.text("today-311", "Open attendance")}
            </button>
            <button
              className={ui.className("today-312", "v4x")}
              data-tddone={"lateRavi Kumar"}
              title={"Mark as done"}
              type={"button"}
              data-native-key="today-312"
              onClick={(event) => ui.activate("today-312", event)}
            >
              {ui.text("today-313", "Done")}
            </button>
          </div>
        </div>
      </div>
      <V4in ui={ui} />
      <div className={ui.className("today-338", "v4in")} data-native-key="today-338">
        <span className={ui.className("today-339", "v4ii a")} data-native-key="today-339">
          <svg
            width={"14"}
            height={"14"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            data-native-key="today-340"
          >
            <path d={"M12 5v14M5 12h14"} data-native-key="today-341"></path>
          </svg>
        </span>
        <div className={ui.className("today-342", "v4it")} data-native-key="today-342">
          <div data-native-key="today-343">
            <b data-native-key="today-344">{ui.text("today-345", "Ravi Kumar")}</b>
            {ui.text("today-346", " submitted a new item · LPG rubber hose 8 mm ID, 1.5 m with clamps (IS 9573)")}
          </div>
          <small data-native-key="today-347">
            {ui.text("today-348", "Cylinders & LPG › Hoses, adaptors & pipes · cost ₹410.00 · selling ₹520.00")}
          </small>
          <div className={ui.className("today-349", "v4ia")} data-native-key="today-349">
            <button
              className={ui.className("today-350", "btn sm")}
              data-v10go={"NI-0007"}
              type={"button"}
              data-native-key="today-350"
              onClick={(event) => ui.activate("today-350", event)}
            >
              {ui.text("today-351", "Review")}
            </button>
            <button
              className={ui.className("today-352", "v4x")}
              data-tddone={"niNI-0007"}
              title={"Mark as done"}
              type={"button"}
              data-native-key="today-352"
              onClick={(event) => ui.activate("today-352", event)}
            >
              {ui.text("today-353", "Done")}
            </button>
          </div>
        </div>
      </div>
      <div className={ui.className("today-354", "v4in")} data-native-key="today-354">
        <span className={ui.className("today-355", "v4ii a")} data-native-key="today-355">
          <svg
            width={"14"}
            height={"14"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            data-native-key="today-356"
          >
            <path d={"M12 5v14M5 12h14"} data-native-key="today-357"></path>
          </svg>
        </span>
        <div className={ui.className("today-358", "v4it")} data-native-key="today-358">
          <div data-native-key="today-359">
            <b data-native-key="today-360">{ui.text("today-361", "Sneha Verma")}</b>
            {ui.text("today-362", " submitted a new item · Gas filter Madas FM25 (DN25, 6 bar, 50 µ)")}
          </div>
          <small data-native-key="today-363">
            {ui.text(
              "today-364",
              "Filters & strainers › Gas filters & filter elements · cost ₹4,150.00 · selling ₹4,980.00 · from a quotation",
            )}
          </small>
          <div className={ui.className("today-365", "v4ia")} data-native-key="today-365">
            <button
              className={ui.className("today-366", "btn sm")}
              data-v10go={"NI-0008"}
              type={"button"}
              data-native-key="today-366"
              onClick={(event) => ui.activate("today-366", event)}
            >
              {ui.text("today-367", "Review")}
            </button>
            <button
              className={ui.className("today-368", "v4x")}
              data-tddone={"niNI-0008"}
              title={"Mark as done"}
              type={"button"}
              data-native-key="today-368"
              onClick={(event) => ui.activate("today-368", event)}
            >
              {ui.text("today-369", "Done")}
            </button>
          </div>
        </div>
      </div>
      <div className={ui.className("today-370", "v4in")} data-native-key="today-370">
        <span className={ui.className("today-371", "v4ii a")} data-native-key="today-371">
          <svg
            width={"14"}
            height={"14"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            data-native-key="today-372"
          >
            <path d={"M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"} data-native-key="today-373"></path>
          </svg>
        </span>
        <div className={ui.className("today-374", "v4it")} data-native-key="today-374">
          <div data-native-key="today-375">
            <b data-native-key="today-376">{ui.text("today-377", "Ravi Kumar")}</b>
            {ui.text("today-378", " requests material for ")}
            <b data-native-key="today-379">{ui.text("today-380", "Bharat Polymers")}</b>
          </div>
          <small data-native-key="today-381">
            {ui.text("today-382", "2 × Glycerin Filled Bourdon Tube Pre, 1 × 10 Point VOT Manifold · Dulapally")}
          </small>
          <div className={ui.className("today-383", "v4ia")} data-native-key="today-383">
            <button
              className={ui.className("today-384", "btn sm")}
              data-v101go={"ISS-0044"}
              type={"button"}
              data-native-key="today-384"
              onClick={(event) => ui.activate("today-384", event)}
            >
              {ui.text("today-385", "Review")}
            </button>
            <button
              className={ui.className("today-386", "v4x")}
              data-tddone={"invISS-0044"}
              title={"Mark as done"}
              type={"button"}
              data-native-key="today-386"
              onClick={(event) => ui.activate("today-386", event)}
            >
              {ui.text("today-387", "Done")}
            </button>
          </div>
        </div>
      </div>
      <div className={ui.className("today-388", "v4in")} data-native-key="today-388">
        <span className={ui.className("today-389", "v4ii a")} data-native-key="today-389">
          <svg
            width={"14"}
            height={"14"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            data-native-key="today-390"
          >
            <path d={"M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"} data-native-key="today-391"></path>
          </svg>
        </span>
        <div className={ui.className("today-392", "v4it")} data-native-key="today-392">
          <div data-native-key="today-393">
            <b data-native-key="today-394">{ui.text("today-395", "Ravi Kumar")}</b>
            {ui.text("today-396", " recorded goods received GRN-0033")}
          </div>
          <small data-native-key="today-397">
            {ui.text("today-398", '10 × 3/8" Omega Enolgas ball valve M  · Dulapally')}
          </small>
          <div className={ui.className("today-399", "v4ia")} data-native-key="today-399">
            <button
              className={ui.className("today-400", "btn sm")}
              data-v101go={"GRN-0033"}
              type={"button"}
              data-native-key="today-400"
              onClick={(event) => ui.activate("today-400", event)}
            >
              {ui.text("today-401", "Review")}
            </button>
            <button
              className={ui.className("today-402", "v4x")}
              data-tddone={"invGRN-0033"}
              title={"Mark as done"}
              type={"button"}
              data-native-key="today-402"
              onClick={(event) => ui.activate("today-402", event)}
            >
              {ui.text("today-403", "Done")}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
