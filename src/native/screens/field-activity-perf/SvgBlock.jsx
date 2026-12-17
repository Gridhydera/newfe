import { renderPathItem6, renderTextItem7 } from "./rows"
import data from "./data.json"

export default function SvgBlock({ ui }) {
  return (
    <svg
      viewBox={"0 0 1000 640"}
      aria-hidden={"true"}
      style={{
        position: "absolute",
        inset: "0",
        width: "100%",
        height: "100%",
        display: "block",
      }}
      data-native-key="field-activity-perf-485"
    >
      {ui.text("field-activity-perf-486", "\n  ")}
      <rect width={"1000"} height={"640"} fill={"#F3EEE2"} data-native-key="field-activity-perf-487"></rect>
      {ui.text("field-activity-perf-488", "\n  ")}
      <rect
        x={"760"}
        y={"190"}
        width={"150"}
        height={"90"}
        rx={"14"}
        fill={"#E3ECDC"}
        data-native-key="field-activity-perf-489"
      ></rect>
      <rect
        x={"60"}
        y={"360"}
        width={"100"}
        height={"70"}
        rx={"12"}
        fill={"#E3ECDC"}
        data-native-key="field-activity-perf-490"
      ></rect>
      <rect
        x={"760"}
        y={"470"}
        width={"120"}
        height={"70"}
        rx={"12"}
        fill={"#E3ECDC"}
        data-native-key="field-activity-perf-491"
      ></rect>
      {ui.text("field-activity-perf-492", "\n  ")}
      <ellipse
        cx={"300"}
        cy={"575"}
        rx={"78"}
        ry={"36"}
        fill={"#D5E5EC"}
        data-native-key="field-activity-perf-493"
      ></ellipse>
      {ui.text("field-activity-perf-494", "\n  ")}
      <path
        d={"M0 150 C 160 118, 300 196, 460 152 S 760 108, 1000 138"}
        fill={"none"}
        stroke={"#D5E5EC"}
        strokeWidth={"22"}
        strokeLinecap={"round"}
        data-native-key="field-activity-perf-495"
      ></path>
      {ui.text("field-activity-perf-496", "\n  ")}
      <g fill={"none"} strokeLinecap={"round"} strokeLinejoin={"round"} data-native-key="field-activity-perf-497">
        {data.pathItem6.map((row) => renderPathItem6[row[0]](ui, row))}
        {ui.text("field-activity-perf-532", "\n  ")}
        <path
          d={"M0 300 L180 300 L330 290 L470 350 L700 410 L820 395 L900 380 L1000 370"}
          stroke={"#E2CB8A"}
          strokeWidth={"18"}
          data-native-key="field-activity-perf-533"
        ></path>
        <path
          d={"M0 300 L180 300 L330 290 L470 350 L700 410 L820 395 L900 380 L1000 370"}
          stroke={"#F8E8B8"}
          strokeWidth={"12"}
          data-native-key="field-activity-perf-534"
        ></path>
      </g>
      {ui.text("field-activity-perf-535", "\n  ")}
      <polyline
        id={"mBase"}
        fill={"none"}
        stroke={"#fff"}
        strokeWidth={"11"}
        strokeLinecap={"round"}
        strokeLinejoin={"round"}
        points={"560,430 700,420 690,330 680,300 560,200 520,280 470,350 400,320 330,290"}
        data-native-key="field-activity-perf-536"
      ></polyline>
      {ui.text("field-activity-perf-537", "\n  ")}
      <polyline
        id={"mGhost"}
        fill={"none"}
        stroke={"#A9C7B8"}
        strokeWidth={"5"}
        strokeLinecap={"round"}
        strokeLinejoin={"round"}
        points={""}
        data-native-key="field-activity-perf-538"
      ></polyline>
      {ui.text("field-activity-perf-539", "\n  ")}
      <polyline
        id={"mProg"}
        fill={"none"}
        stroke={"#1B5E3F"}
        strokeWidth={"5"}
        strokeLinecap={"round"}
        strokeLinejoin={"round"}
        points={"560,430 700,420 690,330 680,300 560,200 520,280 470,350 400,320 330,290"}
        data-native-key="field-activity-perf-540"
      ></polyline>
      {ui.text("field-activity-perf-541", "\n  ")}
      <g
        fontFamily={"Inter, sans-serif"}
        fontSize={"12"}
        fontWeight={"600"}
        letterSpacing={"1.6"}
        fill={"#6B655D"}
        textAnchor={"middle"}
        data-native-key="field-activity-perf-542"
      >
        {data.textItem7.map((row) => renderTextItem7[row[0]](ui, row))}
      </g>
      {ui.text("field-activity-perf-563", "\n  ")}
      <g
        fontFamily={"Inter, sans-serif"}
        fontSize={"11"}
        fontStyle={"italic"}
        fill={"#46687A"}
        textAnchor={"middle"}
        data-native-key="field-activity-perf-564"
      >
        <text x={"250"} y={"140"} data-native-key="field-activity-perf-565">
          {ui.text("field-activity-perf-566", "Musi River")}
        </text>
        <text x={"300"} y={"580"} data-native-key="field-activity-perf-567">
          {ui.text("field-activity-perf-568", "Saroornagar Lake")}
        </text>
      </g>
      {ui.text("field-activity-perf-569", "\n  ")}
      <text
        x={"612"}
        y={"372"}
        fontFamily={"Inter, sans-serif"}
        fontSize={"11"}
        fontWeight={"700"}
        fill={"#7A5F14"}
        textAnchor={"middle"}
        data-native-key="field-activity-perf-570"
      >
        {ui.text("field-activity-perf-571", "NH 65")}
      </text>
      {ui.text("field-activity-perf-572", "\n  ")}
      <g id={"mDot"} style={{ display: "none" }} data-native-key="field-activity-perf-573">
        <circle r={"16"} fill={"rgba(27,94,63,.18)"} data-native-key="field-activity-perf-574"></circle>
        <circle
          r={"9"}
          fill={"#1B5E3F"}
          stroke={"#fff"}
          strokeWidth={"3"}
          data-native-key="field-activity-perf-575"
        ></circle>
      </g>
      {ui.text("field-activity-perf-576", "\n")}
    </svg>
  )
}
