export default function SvgBlock({ ui }) {
  return (
    <svg
      viewBox={"0 0 540 190"}
      width={"100%"}
      role={"img"}
      style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
      data-native-key="report-13-2665"
      onClick={(event) => ui.activate("report-13-2665", event)}
    >
      <path
        className={ui.className("report-13-2666", "dd")}
        data-dd={"0"}
        data-cat={"Monthly"}
        d={"M92.00 12.00 A80 80 0 1 1 29.45 42.12 L52.91 60.83 A50 50 0 1 0 92.00 42.00 Z"}
        fill={"#1B5E3F"}
        stroke={"#fff"}
        strokeWidth={"2"}
        data-native-key="report-13-2666"
        onClick={(event) => ui.activate("report-13-2666", event)}
      ></path>
      <path
        className={ui.className("report-13-2668", "dd")}
        data-dd={"0"}
        data-cat={"Admin change"}
        d={"M29.45 42.12 A80 80 0 0 1 92.00 12.00 L92.00 42.00 A50 50 0 0 0 52.91 60.83 Z"}
        fill={"#C08A1E"}
        stroke={"#fff"}
        strokeWidth={"2"}
        data-native-key="report-13-2668"
        onClick={(event) => ui.activate("report-13-2668", event)}
      ></path>
      <text
        x={"92"}
        y={"90"}
        fontSize={"20"}
        fill={"#1F2421"}
        textAnchor={"middle"}
        fontWeight={"700"}
        data-native-key="report-13-2670"
      >
        {ui.text("report-13-2671", "7")}
      </text>
      <text
        x={"92"}
        y={"108"}
        fontSize={"10.5"}
        fill={"#5E6A63"}
        textAnchor={"middle"}
        data-native-key="report-13-2672"
      >
        {ui.text("report-13-2673", "total")}
      </text>
      <g
        className={ui.className("report-13-2674", "dd")}
        data-dd={"0"}
        data-cat={"Monthly"}
        data-native-key="report-13-2674"
        onClick={(event) => ui.activate("report-13-2674", event)}
      >
        <rect
          x={"204"}
          y={"7"}
          width={"322"}
          height={"21"}
          fill={"transparent"}
          data-native-key="report-13-2675"
        ></rect>
        <rect
          x={"210"}
          y={"12"}
          width={"12"}
          height={"12"}
          rx={"3"}
          fill={"#1B5E3F"}
          data-native-key="report-13-2676"
        ></rect>
        <text
          x={"230"}
          y={"22"}
          fontSize={"11.5"}
          fill={"#1F2421"}
          textAnchor={"start"}
          data-native-key="report-13-2677"
        >
          {ui.text("report-13-2678", "Monthly")}
        </text>
        <text
          x={"520"}
          y={"22"}
          fontSize={"11.5"}
          fill={"#1F2421"}
          textAnchor={"end"}
          fontWeight={"600"}
          data-native-key="report-13-2679"
        >
          {ui.text("report-13-2680", "6  ·  86%")}
        </text>
      </g>
      <g
        className={ui.className("report-13-2681", "dd")}
        data-dd={"0"}
        data-cat={"Admin change"}
        data-native-key="report-13-2681"
        onClick={(event) => ui.activate("report-13-2681", event)}
      >
        <rect
          x={"204"}
          y={"29"}
          width={"322"}
          height={"21"}
          fill={"transparent"}
          data-native-key="report-13-2682"
        ></rect>
        <rect
          x={"210"}
          y={"34"}
          width={"12"}
          height={"12"}
          rx={"3"}
          fill={"#C08A1E"}
          data-native-key="report-13-2683"
        ></rect>
        <text
          x={"230"}
          y={"44"}
          fontSize={"11.5"}
          fill={"#1F2421"}
          textAnchor={"start"}
          data-native-key="report-13-2684"
        >
          {ui.text("report-13-2685", "Admin change")}
        </text>
        <text
          x={"520"}
          y={"44"}
          fontSize={"11.5"}
          fill={"#1F2421"}
          textAnchor={"end"}
          fontWeight={"600"}
          data-native-key="report-13-2686"
        >
          {ui.text("report-13-2687", "1  ·  14%")}
        </text>
      </g>
    </svg>
  )
}
