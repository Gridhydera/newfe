export default function V4chips({ ui }) {
  return (
    <div className={ui.className("leave-new-217", "v4chips")} data-native-key="leave-new-217">
      <button
        className={ui.className("leave-new-218", "chip on")}
        data-nlty={"Casual"}
        type={"button"}
        data-native-key="leave-new-218"
        onClick={(event) => ui.activate("leave-new-218", event)}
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
          data-native-key="leave-new-219"
        >
          <rect x={"4"} y={"5"} width={"16"} height={"16"} rx={"2"} data-native-key="leave-new-220"></rect>
          <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="leave-new-221"></path>
        </svg>
        {ui.text("leave-new-222", " Casual Leave")}
      </button>
      <button
        className={ui.className("leave-new-223", "chip")}
        data-nlty={"Sick"}
        type={"button"}
        data-native-key="leave-new-223"
        onClick={(event) => ui.activate("leave-new-223", event)}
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
          data-native-key="leave-new-224"
        >
          <path
            d={"M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"}
            data-native-key="leave-new-225"
          ></path>
        </svg>
        {ui.text("leave-new-226", " Sick Leave")}
      </button>
      <button
        className={ui.className("leave-new-227", "chip")}
        data-nlty={"Earned"}
        type={"button"}
        data-native-key="leave-new-227"
        onClick={(event) => ui.activate("leave-new-227", event)}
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
          data-native-key="leave-new-228"
        >
          <rect x={"3"} y={"7"} width={"18"} height={"13"} rx={"2"} data-native-key="leave-new-229"></rect>
          <path d={"M9 7V5h6v2"} data-native-key="leave-new-230"></path>
        </svg>
        {ui.text("leave-new-231", " Earned Leave")}
      </button>
      <button
        className={ui.className("leave-new-232", "chip")}
        data-nlty={"WFH"}
        type={"button"}
        data-native-key="leave-new-232"
        onClick={(event) => ui.activate("leave-new-232", event)}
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
          data-native-key="leave-new-233"
        >
          <path d={"M4 11 12 4l8 7v9H4z"} data-native-key="leave-new-234"></path>
          <path d={"M10 20v-5h4v5"} data-native-key="leave-new-235"></path>
        </svg>
        {ui.text("leave-new-236", " Work From Home")}
      </button>
      <button
        className={ui.className("leave-new-237", "chip")}
        data-nlty={"Emergency"}
        type={"button"}
        data-native-key="leave-new-237"
        onClick={(event) => ui.activate("leave-new-237", event)}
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
          data-native-key="leave-new-238"
        >
          <path d={"M12 3 2 21h20zM12 10v5M12 18v.5"} data-native-key="leave-new-239"></path>
        </svg>
        {ui.text("leave-new-240", " Emergency")}
      </button>
      <button
        className={ui.className("leave-new-241", "chip")}
        data-nlty={"CompOff"}
        type={"button"}
        data-native-key="leave-new-241"
        onClick={(event) => ui.activate("leave-new-241", event)}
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
          data-native-key="leave-new-242"
        >
          <path
            d={"M20 11a8 8 0 0 0-14.9-3M4 4v4h4M4 13a8 8 0 0 0 14.9 3M20 20v-4h-4"}
            data-native-key="leave-new-243"
          ></path>
        </svg>
        {ui.text("leave-new-244", " Comp-off")}
      </button>
    </div>
  )
}
