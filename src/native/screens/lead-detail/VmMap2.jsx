import { renderPathItem6 } from "./rows"
import data from "./data.json"

export default function VmMap2({ ui }) {
  return (
    <svg
      id={"vmMap"}
      viewBox={"0 0 420 230"}
      width={"100%"}
      style={{ display: "block", borderRadius: "10px", background: "#EAF1E4" }}
      data-native-key="lead-detail-406"
    >
      {ui.text("lead-detail-407", "\n  ")}
      <rect width={"420"} height={"230"} fill={"#EDF2E6"} data-native-key="lead-detail-408"></rect>
      {ui.text("lead-detail-409", "\n  ")}
      <path
        d={"M0 150 C90 130 150 170 230 120 S360 70 420 90"}
        stroke={"#fff"}
        strokeWidth={"14"}
        fill={"none"}
        data-native-key="lead-detail-410"
      ></path>
      <path
        d={"M0 150 C90 130 150 170 230 120 S360 70 420 90"}
        stroke={"#F4D58A"}
        strokeWidth={"9"}
        fill={"none"}
        data-native-key="lead-detail-411"
      ></path>
      {ui.text("lead-detail-412", "\n  ")}
      {data.pathItem6.map((row) => renderPathItem6[row[0]](ui, row))}
      {ui.text("lead-detail-417", "\n  ")}
      <rect
        x={"140"}
        y={"20"}
        width={"70"}
        height={"40"}
        rx={"6"}
        fill={"#D5E3C6"}
        data-native-key="lead-detail-418"
      ></rect>
      <rect
        x={"320"}
        y={"150"}
        width={"70"}
        height={"50"}
        rx={"6"}
        fill={"#D5E3C6"}
        data-native-key="lead-detail-419"
      ></rect>
      <rect
        x={"20"}
        y={"170"}
        width={"60"}
        height={"40"}
        rx={"6"}
        fill={"#DCE8CF"}
        data-native-key="lead-detail-420"
      ></rect>
      {ui.text("lead-detail-421", "\n  ")}
      <text
        x={"300"}
        y={"82"}
        fontSize={"9"}
        fill={"#7a7a6e"}
        fontFamily={"Inter,sans-serif"}
        transform={"rotate(-8 300 82)"}
        data-native-key="lead-detail-422"
      >
        {ui.text("lead-detail-423", "NH-565 · Nalgonda bypass")}
      </text>
      {ui.text("lead-detail-424", "\n  ")}
      <circle
        id={"vmFence"}
        cx={"205"}
        cy={"118"}
        r={"34"}
        fill={"rgba(27,94,63,.12)"}
        stroke={"#1B5E3F"}
        strokeWidth={"1.5"}
        strokeDasharray={"5 4"}
        data-native-key="lead-detail-425"
      ></circle>
      {ui.text("lead-detail-426", "\n  ")}
      <g id={"vmSite"} transform={"translate(205 118)"} data-native-key="lead-detail-427">
        <path
          d={"M0 0 C-10 -14 -10 -26 0 -26 C10 -26 10 -14 0 0Z"}
          transform={"translate(0 6)"}
          fill={"#C8183A"}
          data-native-key="lead-detail-428"
        ></path>
        <circle cx={"0"} cy={"-14"} r={"4"} fill={"#fff"} data-native-key="lead-detail-429"></circle>
      </g>
      {ui.text("lead-detail-430", "\n  ")}
      <line
        id={"vmLine"}
        x1={"205"}
        y1={"118"}
        x2={"205"}
        y2={"118"}
        stroke={"#B3261E"}
        strokeWidth={"1.5"}
        strokeDasharray={"4 3"}
        opacity={"0"}
        data-native-key="lead-detail-431"
      ></line>
      {ui.text("lead-detail-432", "\n  ")}
      <g id={"vmMe"} style={{ opacity: "0" }} data-native-key="lead-detail-433">
        <circle id={"vmAcc"} r={"16"} fill={"rgba(47,93,138,.18)"} data-native-key="lead-detail-434"></circle>
        <circle r={"6"} fill={"#2F5D8A"} stroke={"#fff"} strokeWidth={"2"} data-native-key="lead-detail-435"></circle>
      </g>
      {ui.text("lead-detail-436", "\n")}
    </svg>
  )
}
