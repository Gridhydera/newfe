// Table bodies and other blocks that ui.rows() / ui.boardColumn() read element by element.
// They are plain render functions (not components) so those helpers still see the real <tr>/<div> elements.

export function renderTrBlock(ui) {
  return (
    <tr data-native-key="tasks-trash-248" onClick={(event) => ui.activate("tasks-trash-248", event)}>
      <td className={ui.className("tasks-trash-249", "sno")} data-native-key="tasks-trash-249">
        {ui.text("tasks-trash-250", "1")}
      </td>
      <td data-native-key="tasks-trash-251">
        <b data-native-key="tasks-trash-252">
          {ui.text("tasks-trash-253", "Call Bharat Polymers about the diesel quote")}
        </b>
        <small data-native-key="tasks-trash-254">
          {ui.text("tasks-trash-255", "TSK-1860 · Bharat Polymers · Ravi Kumar")}
        </small>
      </td>
      <td data-native-key="tasks-trash-256">
        <span style={{ display: "inline-flex", gap: "6px", alignItems: "center" }} data-native-key="tasks-trash-257">
          <svg
            width={"13"}
            height={"13"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            data-native-key="tasks-trash-258"
          >
            <rect x={"4"} y={"4"} width={"16"} height={"16"} rx={"2"} data-native-key="tasks-trash-259"></rect>
            <path d={"m8 12 3 3 5-6"} data-native-key="tasks-trash-260"></path>
          </svg>
          {ui.text("tasks-trash-261", "Task")}
        </span>
      </td>
      <td data-native-key="tasks-trash-262">{ui.text("tasks-trash-263", "Tasks")}</td>
      <td data-native-key="tasks-trash-264">
        <span style={{ display: "inline-flex", gap: "7px", alignItems: "center" }} data-native-key="tasks-trash-265">
          <span
            className={ui.className("tasks-trash-266", "avt")}
            title={"Priya"}
            style={{
              background: "#2F5D8A",
              width: "20px",
              height: "20px",
              fontSize: "8px",
            }}
            data-native-key="tasks-trash-266"
          >
            {ui.text("tasks-trash-267", "P")}
          </span>
          {ui.text("tasks-trash-268", "Priya")}
        </span>
        <small data-native-key="tasks-trash-269">{ui.text("tasks-trash-270", "03 Dec 2026 · 14:29")}</small>
      </td>
      <td data-native-key="tasks-trash-271">
        <span className={ui.className("tasks-trash-272", "due")} data-native-key="tasks-trash-272">
          {ui.text("tasks-trash-273", "30 days")}
        </span>
      </td>
      <td style={{ textAlign: "right", whiteSpace: "nowrap" }} data-native-key="tasks-trash-274">
        <button
          className={ui.className("tasks-trash-275", "btn sm")}
          data-trr={"Task|TSK-1860"}
          type={"button"}
          data-native-key="tasks-trash-275"
          onClick={(event) => ui.activate("tasks-trash-275", event)}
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
            data-native-key="tasks-trash-276"
          >
            <path
              d={"M20 11a8 8 0 0 0-14.9-3M4 4v4h4M4 13a8 8 0 0 0 14.9 3M20 20v-4h-4"}
              data-native-key="tasks-trash-277"
            ></path>
          </svg>
          {ui.text("tasks-trash-278", "Restore")}
        </button>
        {ui.text("tasks-trash-279", " ")}
        <button
          className={ui.className("tasks-trash-280", "btn sm")}
          data-trp={"Task|TSK-1860"}
          style={{ color: "var(--red)" }}
          type={"button"}
          data-native-key="tasks-trash-280"
          onClick={(event) => ui.activate("tasks-trash-280", event)}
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
            data-native-key="tasks-trash-281"
          >
            <path d={"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"} data-native-key="tasks-trash-282"></path>
          </svg>
          {ui.text("tasks-trash-283", "Delete forever")}
        </button>
      </td>
    </tr>
  )
}

export function renderTrBlock2(ui) {
  return (
    <tr data-native-key="tasks-trash-284" onClick={(event) => ui.activate("tasks-trash-284", event)}>
      <td className={ui.className("tasks-trash-285", "sno")} data-native-key="tasks-trash-285">
        {ui.text("tasks-trash-286", "2")}
      </td>
      <td data-native-key="tasks-trash-287">
        <b data-native-key="tasks-trash-288">
          {ui.text(
            "tasks-trash-289",
            "Q-2026-109 · Gas filter Madas FM060000-D20 — Pipeline & fittings dealer (Hyderabad)",
          )}
        </b>
        <small data-native-key="tasks-trash-290">
          {ui.text("tasks-trash-291", "Q-2026-109 · superseded by Q-2026-127 · ₹3,520.00")}
        </small>
      </td>
      <td data-native-key="tasks-trash-292">
        <span style={{ display: "inline-flex", gap: "6px", alignItems: "center" }} data-native-key="tasks-trash-293">
          <svg
            width={"13"}
            height={"13"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            data-native-key="tasks-trash-294"
          >
            <path d={"M6 2h9l5 5v15H6z"} data-native-key="tasks-trash-295"></path>
            <path d={"M14 2v6h6"} data-native-key="tasks-trash-296"></path>
          </svg>
          {ui.text("tasks-trash-297", "Quote")}
        </span>
      </td>
      <td data-native-key="tasks-trash-298">{ui.text("tasks-trash-299", "Vendors")}</td>
      <td data-native-key="tasks-trash-300">
        <span style={{ display: "inline-flex", gap: "7px", alignItems: "center" }} data-native-key="tasks-trash-301">
          <span
            className={ui.className("tasks-trash-302", "avt")}
            title={"Sneha Verma"}
            style={{
              background: "#3B82F6",
              width: "20px",
              height: "20px",
              fontSize: "8px",
            }}
            data-native-key="tasks-trash-302"
          >
            {ui.text("tasks-trash-303", "SV")}
          </span>
          {ui.text("tasks-trash-304", "Sneha Verma")}
        </span>
        <small data-native-key="tasks-trash-305">{ui.text("tasks-trash-306", "01 Dec 2026 · 12:10")}</small>
      </td>
      <td data-native-key="tasks-trash-307">
        <span className={ui.className("tasks-trash-308", "due")} data-native-key="tasks-trash-308">
          {ui.text("tasks-trash-309", "28 days")}
        </span>
      </td>
      <td style={{ textAlign: "right", whiteSpace: "nowrap" }} data-native-key="tasks-trash-310">
        <button
          className={ui.className("tasks-trash-311", "btn sm")}
          data-trr={"Quote|Q-2026-109"}
          type={"button"}
          data-native-key="tasks-trash-311"
          onClick={(event) => ui.activate("tasks-trash-311", event)}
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
            data-native-key="tasks-trash-312"
          >
            <path
              d={"M20 11a8 8 0 0 0-14.9-3M4 4v4h4M4 13a8 8 0 0 0 14.9 3M20 20v-4h-4"}
              data-native-key="tasks-trash-313"
            ></path>
          </svg>
          {ui.text("tasks-trash-314", "Restore")}
        </button>
        {ui.text("tasks-trash-315", " ")}
        <button
          className={ui.className("tasks-trash-316", "btn sm")}
          data-trp={"Quote|Q-2026-109"}
          style={{ color: "var(--red)" }}
          type={"button"}
          data-native-key="tasks-trash-316"
          onClick={(event) => ui.activate("tasks-trash-316", event)}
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
            data-native-key="tasks-trash-317"
          >
            <path d={"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"} data-native-key="tasks-trash-318"></path>
          </svg>
          {ui.text("tasks-trash-319", "Delete forever")}
        </button>
      </td>
    </tr>
  )
}

export function renderTrBlock3(ui) {
  return (
    <tr data-native-key="tasks-trash-320" onClick={(event) => ui.activate("tasks-trash-320", event)}>
      <td className={ui.className("tasks-trash-321", "sno")} data-native-key="tasks-trash-321">
        {ui.text("tasks-trash-322", "3")}
      </td>
      <td data-native-key="tasks-trash-323">
        <b data-native-key="tasks-trash-324">{ui.text("tasks-trash-325", "Shakti Gas Equipments (Pune)")}</b>
        <small data-native-key="tasks-trash-326">
          {ui.text("tasks-trash-327", "VEN-0141 · 1 quote · Gas regulator 25 mm, 2-stage")}
        </small>
      </td>
      <td data-native-key="tasks-trash-328">
        <span style={{ display: "inline-flex", gap: "6px", alignItems: "center" }} data-native-key="tasks-trash-329">
          <svg
            width={"13"}
            height={"13"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            data-native-key="tasks-trash-330"
          >
            <rect x={"5"} y={"3"} width={"14"} height={"18"} rx={"1"} data-native-key="tasks-trash-331"></rect>
            <path d={"M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"} data-native-key="tasks-trash-332"></path>
          </svg>
          {ui.text("tasks-trash-333", "Vendor")}
        </span>
      </td>
      <td data-native-key="tasks-trash-334">{ui.text("tasks-trash-335", "Vendors")}</td>
      <td data-native-key="tasks-trash-336">
        <span style={{ display: "inline-flex", gap: "7px", alignItems: "center" }} data-native-key="tasks-trash-337">
          <span
            className={ui.className("tasks-trash-338", "avt")}
            title={"Dhiraj"}
            style={{
              background: "#E0574F",
              width: "20px",
              height: "20px",
              fontSize: "8px",
            }}
            data-native-key="tasks-trash-338"
          >
            {ui.text("tasks-trash-339", "D")}
          </span>
          {ui.text("tasks-trash-340", "Dhiraj")}
        </span>
        <small data-native-key="tasks-trash-341">{ui.text("tasks-trash-342", "28 Nov 2026 · 15:40")}</small>
      </td>
      <td data-native-key="tasks-trash-343">
        <span className={ui.className("tasks-trash-344", "due")} data-native-key="tasks-trash-344">
          {ui.text("tasks-trash-345", "25 days")}
        </span>
      </td>
      <td style={{ textAlign: "right", whiteSpace: "nowrap" }} data-native-key="tasks-trash-346">
        <button
          className={ui.className("tasks-trash-347", "btn sm")}
          data-trr={"Vendor|VEN-0141"}
          type={"button"}
          data-native-key="tasks-trash-347"
          onClick={(event) => ui.activate("tasks-trash-347", event)}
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
            data-native-key="tasks-trash-348"
          >
            <path
              d={"M20 11a8 8 0 0 0-14.9-3M4 4v4h4M4 13a8 8 0 0 0 14.9 3M20 20v-4h-4"}
              data-native-key="tasks-trash-349"
            ></path>
          </svg>
          {ui.text("tasks-trash-350", "Restore")}
        </button>
        {ui.text("tasks-trash-351", " ")}
        <button
          className={ui.className("tasks-trash-352", "btn sm")}
          data-trp={"Vendor|VEN-0141"}
          style={{ color: "var(--red)" }}
          type={"button"}
          data-native-key="tasks-trash-352"
          onClick={(event) => ui.activate("tasks-trash-352", event)}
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
            data-native-key="tasks-trash-353"
          >
            <path d={"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"} data-native-key="tasks-trash-354"></path>
          </svg>
          {ui.text("tasks-trash-355", "Delete forever")}
        </button>
      </td>
    </tr>
  )
}

export function renderTrBlock4(ui) {
  return (
    <tr data-native-key="tasks-trash-356" onClick={(event) => ui.activate("tasks-trash-356", event)}>
      <td className={ui.className("tasks-trash-357", "sno")} data-native-key="tasks-trash-357">
        {ui.text("tasks-trash-358", "4")}
      </td>
      <td data-native-key="tasks-trash-359">
        <b data-native-key="tasks-trash-360">{ui.text("tasks-trash-361", "Shree Dyes & Chemicals")}</b>
        <small data-native-key="tasks-trash-362">
          {ui.text("tasks-trash-363", "L-0389 · Patancheru · Contacted · Dhiraj")}
        </small>
      </td>
      <td data-native-key="tasks-trash-364">
        <span style={{ display: "inline-flex", gap: "6px", alignItems: "center" }} data-native-key="tasks-trash-365">
          <svg
            width={"13"}
            height={"13"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            data-native-key="tasks-trash-366"
          >
            <circle cx={"12"} cy={"12"} r={"9"} data-native-key="tasks-trash-367"></circle>
            <circle cx={"12"} cy={"12"} r={"5"} data-native-key="tasks-trash-368"></circle>
            <circle cx={"12"} cy={"12"} r={"1.5"} data-native-key="tasks-trash-369"></circle>
          </svg>
          {ui.text("tasks-trash-370", "Lead")}
        </span>
      </td>
      <td data-native-key="tasks-trash-371">{ui.text("tasks-trash-372", "Leads")}</td>
      <td data-native-key="tasks-trash-373">
        <span style={{ display: "inline-flex", gap: "7px", alignItems: "center" }} data-native-key="tasks-trash-374">
          <span
            className={ui.className("tasks-trash-375", "avt")}
            title={"Dhiraj"}
            style={{
              background: "#E0574F",
              width: "20px",
              height: "20px",
              fontSize: "8px",
            }}
            data-native-key="tasks-trash-375"
          >
            {ui.text("tasks-trash-376", "D")}
          </span>
          {ui.text("tasks-trash-377", "Dhiraj")}
        </span>
        <small data-native-key="tasks-trash-378">{ui.text("tasks-trash-379", "25 Nov 2026 · 16:20")}</small>
      </td>
      <td data-native-key="tasks-trash-380">
        <span className={ui.className("tasks-trash-381", "due")} data-native-key="tasks-trash-381">
          {ui.text("tasks-trash-382", "22 days")}
        </span>
      </td>
      <td style={{ textAlign: "right", whiteSpace: "nowrap" }} data-native-key="tasks-trash-383">
        <button
          className={ui.className("tasks-trash-384", "btn sm")}
          data-trr={"Lead|L-0389"}
          type={"button"}
          data-native-key="tasks-trash-384"
          onClick={(event) => ui.activate("tasks-trash-384", event)}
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
            data-native-key="tasks-trash-385"
          >
            <path
              d={"M20 11a8 8 0 0 0-14.9-3M4 4v4h4M4 13a8 8 0 0 0 14.9 3M20 20v-4h-4"}
              data-native-key="tasks-trash-386"
            ></path>
          </svg>
          {ui.text("tasks-trash-387", "Restore")}
        </button>
        {ui.text("tasks-trash-388", " ")}
        <button
          className={ui.className("tasks-trash-389", "btn sm")}
          data-trp={"Lead|L-0389"}
          style={{ color: "var(--red)" }}
          type={"button"}
          data-native-key="tasks-trash-389"
          onClick={(event) => ui.activate("tasks-trash-389", event)}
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
            data-native-key="tasks-trash-390"
          >
            <path d={"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"} data-native-key="tasks-trash-391"></path>
          </svg>
          {ui.text("tasks-trash-392", "Delete forever")}
        </button>
      </td>
    </tr>
  )
}

export function renderTrBlock5(ui) {
  return (
    <tr data-native-key="tasks-trash-393" onClick={(event) => ui.activate("tasks-trash-393", event)}>
      <td className={ui.className("tasks-trash-394", "sno")} data-native-key="tasks-trash-394">
        {ui.text("tasks-trash-395", "5")}
      </td>
      <td data-native-key="tasks-trash-396">
        <b data-native-key="tasks-trash-397">{ui.text("tasks-trash-398", "Gas hose 8 mm, 1 m (old SKU)")}</b>
        <small data-native-key="tasks-trash-399">
          {ui.text("tasks-trash-400", "IT-0928 · Cylinders & LPG › Hoses, adaptors & pipes")}
        </small>
      </td>
      <td data-native-key="tasks-trash-401">
        <span style={{ display: "inline-flex", gap: "6px", alignItems: "center" }} data-native-key="tasks-trash-402">
          <svg
            width={"13"}
            height={"13"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            data-native-key="tasks-trash-403"
          >
            <path
              d={"M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"}
              data-native-key="tasks-trash-404"
            ></path>
          </svg>
          {ui.text("tasks-trash-405", "Item")}
        </span>
      </td>
      <td data-native-key="tasks-trash-406">{ui.text("tasks-trash-407", "Items")}</td>
      <td data-native-key="tasks-trash-408">
        <span style={{ display: "inline-flex", gap: "7px", alignItems: "center" }} data-native-key="tasks-trash-409">
          <span
            className={ui.className("tasks-trash-410", "avt")}
            title={"Priya"}
            style={{
              background: "#2F5D8A",
              width: "20px",
              height: "20px",
              fontSize: "8px",
            }}
            data-native-key="tasks-trash-410"
          >
            {ui.text("tasks-trash-411", "P")}
          </span>
          {ui.text("tasks-trash-412", "Priya")}
        </span>
        <small data-native-key="tasks-trash-413">{ui.text("tasks-trash-414", "20 Nov 2026 · 11:05")}</small>
      </td>
      <td data-native-key="tasks-trash-415">
        <span className={ui.className("tasks-trash-416", "due")} data-native-key="tasks-trash-416">
          {ui.text("tasks-trash-417", "17 days")}
        </span>
      </td>
      <td style={{ textAlign: "right", whiteSpace: "nowrap" }} data-native-key="tasks-trash-418">
        <button
          className={ui.className("tasks-trash-419", "btn sm")}
          data-trr={"Item|IT-0928"}
          type={"button"}
          data-native-key="tasks-trash-419"
          onClick={(event) => ui.activate("tasks-trash-419", event)}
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
            data-native-key="tasks-trash-420"
          >
            <path
              d={"M20 11a8 8 0 0 0-14.9-3M4 4v4h4M4 13a8 8 0 0 0 14.9 3M20 20v-4h-4"}
              data-native-key="tasks-trash-421"
            ></path>
          </svg>
          {ui.text("tasks-trash-422", "Restore")}
        </button>
        {ui.text("tasks-trash-423", " ")}
        <button
          className={ui.className("tasks-trash-424", "btn sm")}
          data-trp={"Item|IT-0928"}
          style={{ color: "var(--red)" }}
          type={"button"}
          data-native-key="tasks-trash-424"
          onClick={(event) => ui.activate("tasks-trash-424", event)}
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
            data-native-key="tasks-trash-425"
          >
            <path d={"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"} data-native-key="tasks-trash-426"></path>
          </svg>
          {ui.text("tasks-trash-427", "Delete forever")}
        </button>
      </td>
    </tr>
  )
}

export function renderTrBlock6(ui) {
  return (
    <tr data-native-key="tasks-trash-428" onClick={(event) => ui.activate("tasks-trash-428", event)}>
      <td className={ui.className("tasks-trash-429", "sno")} data-native-key="tasks-trash-429">
        {ui.text("tasks-trash-430", "6")}
      </td>
      <td data-native-key="tasks-trash-431">
        <b data-native-key="tasks-trash-432">
          {ui.text("tasks-trash-433", "Diwali gift hampers – collection schedule")}
        </b>
        <small data-native-key="tasks-trash-434">{ui.text("tasks-trash-435", "ANN-012 · Draft · everyone")}</small>
      </td>
      <td data-native-key="tasks-trash-436">
        <span style={{ display: "inline-flex", gap: "6px", alignItems: "center" }} data-native-key="tasks-trash-437">
          <svg
            width={"13"}
            height={"13"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            data-native-key="tasks-trash-438"
          >
            <path
              d={"M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"}
              data-native-key="tasks-trash-439"
            ></path>
          </svg>
          {ui.text("tasks-trash-440", "Announcement")}
        </span>
      </td>
      <td data-native-key="tasks-trash-441">{ui.text("tasks-trash-442", "Announcements")}</td>
      <td data-native-key="tasks-trash-443">
        <span style={{ display: "inline-flex", gap: "7px", alignItems: "center" }} data-native-key="tasks-trash-444">
          <span
            className={ui.className("tasks-trash-445", "avt")}
            title={"Naveen Kumar S"}
            style={{
              background: "#6B5BD6",
              width: "20px",
              height: "20px",
              fontSize: "8px",
            }}
            data-native-key="tasks-trash-445"
          >
            {ui.text("tasks-trash-446", "NK")}
          </span>
          {ui.text("tasks-trash-447", "Naveen Kumar S")}
        </span>
        <small data-native-key="tasks-trash-448">{ui.text("tasks-trash-449", "18 Nov 2026 · 10:00")}</small>
      </td>
      <td data-native-key="tasks-trash-450">
        <span className={ui.className("tasks-trash-451", "due")} data-native-key="tasks-trash-451">
          {ui.text("tasks-trash-452", "15 days")}
        </span>
      </td>
      <td style={{ textAlign: "right", whiteSpace: "nowrap" }} data-native-key="tasks-trash-453">
        <button
          className={ui.className("tasks-trash-454", "btn sm")}
          data-trr={"Announcement|ANN-012"}
          type={"button"}
          data-native-key="tasks-trash-454"
          onClick={(event) => ui.activate("tasks-trash-454", event)}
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
            data-native-key="tasks-trash-455"
          >
            <path
              d={"M20 11a8 8 0 0 0-14.9-3M4 4v4h4M4 13a8 8 0 0 0 14.9 3M20 20v-4h-4"}
              data-native-key="tasks-trash-456"
            ></path>
          </svg>
          {ui.text("tasks-trash-457", "Restore")}
        </button>
        {ui.text("tasks-trash-458", " ")}
        <button
          className={ui.className("tasks-trash-459", "btn sm")}
          data-trp={"Announcement|ANN-012"}
          style={{ color: "var(--red)" }}
          type={"button"}
          data-native-key="tasks-trash-459"
          onClick={(event) => ui.activate("tasks-trash-459", event)}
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
            data-native-key="tasks-trash-460"
          >
            <path d={"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"} data-native-key="tasks-trash-461"></path>
          </svg>
          {ui.text("tasks-trash-462", "Delete forever")}
        </button>
      </td>
    </tr>
  )
}
