export default function Snav({ ui }) {
  return (
    <nav className={ui.className("people-216", "snav")} data-native-key="people-216">
      <a
        href={"#"}
        data-pptab={"dir"}
        className={ui.className("people-217", "on")}
        data-native-key="people-217"
        onClick={(event) => ui.activate("people-217", event)}
      >
        <svg
          width={"15"}
          height={"15"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key="people-218"
        >
          <circle cx={"9"} cy={"8"} r={"3.5"} data-native-key="people-219"></circle>
          <path
            d={"M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"}
            data-native-key="people-220"
          ></path>
        </svg>
        {ui.text("people-221", "Directory")}
      </a>
      <a
        href={"#"}
        data-pptab={"att"}
        data-native-key="people-222"
        onClick={(event) => ui.activate("people-222", event)}
      >
        <svg
          width={"15"}
          height={"15"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key="people-223"
        >
          <circle cx={"12"} cy={"12"} r={"9"} data-native-key="people-224"></circle>
          <path d={"M12 7v5l3 2"} data-native-key="people-225"></path>
        </svg>
        {ui.text("people-226", "Attendance")}
      </a>
      <a
        href={"#"}
        data-pptab={"leave"}
        data-native-key="people-227"
        onClick={(event) => ui.activate("people-227", event)}
      >
        <svg
          width={"15"}
          height={"15"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key="people-228"
        >
          <rect x={"4"} y={"5"} width={"16"} height={"16"} rx={"2"} data-native-key="people-229"></rect>
          <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="people-230"></path>
        </svg>
        {ui.text("people-231", "Leaves")}
      </a>
      <a
        href={"#"}
        data-pptab={"org"}
        data-native-key="people-232"
        onClick={(event) => ui.activate("people-232", event)}
      >
        <svg
          width={"15"}
          height={"15"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key="people-233"
        >
          <rect x={"9"} y={"2"} width={"6"} height={"5"} rx={"1"} data-native-key="people-234"></rect>
          <rect x={"2"} y={"16"} width={"6"} height={"5"} rx={"1"} data-native-key="people-235"></rect>
          <rect x={"16"} y={"16"} width={"6"} height={"5"} rx={"1"} data-native-key="people-236"></rect>
          <path d={"M12 7v4M5 16v-3h14v3"} data-native-key="people-237"></path>
        </svg>
        {ui.text("people-238", "Org chart")}
      </a>
      <a
        href={"#"}
        data-pptab={"cal"}
        data-native-key="people-239"
        onClick={(event) => ui.activate("people-239", event)}
      >
        <svg
          width={"15"}
          height={"15"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key="people-240"
        >
          <circle cx={"12"} cy={"12"} r={"4"} data-native-key="people-241"></circle>
          <path
            d={"M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"}
            data-native-key="people-242"
          ></path>
        </svg>
        {ui.text("people-243", "Office calendar")}
      </a>
    </nav>
  )
}
