export default function SvgBlock({ ui }) {
  return (
    <svg
      viewBox={"0 0 540 190"}
      width={"100%"}
      role={"img"}
      style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
      data-native-key="report-3-2943"
      onClick={(event) => ui.activate("report-3-2943", event)}
    >
      <path
        className={ui.className("report-3-2944", "dd")}
        data-dd={"3"}
        data-cat={"Follow-up (auto)"}
        d={"M92.00 12.00 A80 80 0 1 1 12.00 92.00 L42.00 92.00 A50 50 0 1 0 92.00 42.00 Z"}
        fill={"#1B5E3F"}
        stroke={"#fff"}
        strokeWidth={"2"}
        data-native-key="report-3-2944"
        onClick={(event) => ui.activate("report-3-2944", event)}
      ></path>
      <path
        className={ui.className("report-3-2946", "dd")}
        data-dd={"3"}
        data-cat={"Manual"}
        d={"M12.00 92.00 A80 80 0 0 1 92.00 12.00 L92.00 42.00 A50 50 0 0 0 42.00 92.00 Z"}
        fill={"#C08A1E"}
        stroke={"#fff"}
        strokeWidth={"2"}
        data-native-key="report-3-2946"
        onClick={(event) => ui.activate("report-3-2946", event)}
      ></path>
      <text
        x={"92"}
        y={"90"}
        fontSize={"20"}
        fill={"#1F2421"}
        textAnchor={"middle"}
        fontWeight={"700"}
        data-native-key="report-3-2948"
      >
        {ui.text("report-3-2949", "56")}
      </text>
      <text x={"92"} y={"108"} fontSize={"10.5"} fill={"#5E6A63"} textAnchor={"middle"} data-native-key="report-3-2950">
        {ui.text("report-3-2951", "total")}
      </text>
      <g
        className={ui.className("report-3-2952", "dd")}
        data-dd={"3"}
        data-cat={"Follow-up (auto)"}
        data-native-key="report-3-2952"
        onClick={(event) => ui.activate("report-3-2952", event)}
      >
        <rect x={"204"} y={"7"} width={"322"} height={"21"} fill={"transparent"} data-native-key="report-3-2953"></rect>
        <rect
          x={"210"}
          y={"12"}
          width={"12"}
          height={"12"}
          rx={"3"}
          fill={"#1B5E3F"}
          data-native-key="report-3-2954"
        ></rect>
        <text
          x={"230"}
          y={"22"}
          fontSize={"11.5"}
          fill={"#1F2421"}
          textAnchor={"start"}
          data-native-key="report-3-2955"
        >
          {ui.text("report-3-2956", "Follow-up (auto)")}
        </text>
        <text
          x={"520"}
          y={"22"}
          fontSize={"11.5"}
          fill={"#1F2421"}
          textAnchor={"end"}
          fontWeight={"600"}
          data-native-key="report-3-2957"
        >
          {ui.text("report-3-2958", "42  ·  75%")}
        </text>
      </g>
      <g
        className={ui.className("report-3-2959", "dd")}
        data-dd={"3"}
        data-cat={"Manual"}
        data-native-key="report-3-2959"
        onClick={(event) => ui.activate("report-3-2959", event)}
      >
        <rect
          x={"204"}
          y={"29"}
          width={"322"}
          height={"21"}
          fill={"transparent"}
          data-native-key="report-3-2960"
        ></rect>
        <rect
          x={"210"}
          y={"34"}
          width={"12"}
          height={"12"}
          rx={"3"}
          fill={"#C08A1E"}
          data-native-key="report-3-2961"
        ></rect>
        <text
          x={"230"}
          y={"44"}
          fontSize={"11.5"}
          fill={"#1F2421"}
          textAnchor={"start"}
          data-native-key="report-3-2962"
        >
          {ui.text("report-3-2963", "Manual")}
        </text>
        <text
          x={"520"}
          y={"44"}
          fontSize={"11.5"}
          fill={"#1F2421"}
          textAnchor={"end"}
          fontWeight={"600"}
          data-native-key="report-3-2964"
        >
          {ui.text("report-3-2965", "14  ·  25%")}
        </text>
      </g>
    </svg>
  )
}
