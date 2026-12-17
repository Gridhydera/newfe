import { renderRectItem8 } from "./rows"
import data from "./data.json"

export default function Snav2({ ui }) {
  return (
    <nav className={ui.className("people-org-216", "snav")} data-native-key="people-org-216">
      <a
        href={"#"}
        data-pptab={"dir"}
        data-native-key="people-org-217"
        onClick={(event) => ui.activate("people-org-217", event)}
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
          data-native-key="people-org-218"
        >
          <circle cx={"9"} cy={"8"} r={"3.5"} data-native-key="people-org-219"></circle>
          <path
            d={"M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"}
            data-native-key="people-org-220"
          ></path>
        </svg>
        {ui.text("people-org-221", "Directory")}
      </a>
      <a
        href={"#"}
        data-pptab={"att"}
        data-native-key="people-org-222"
        onClick={(event) => ui.activate("people-org-222", event)}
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
          data-native-key="people-org-223"
        >
          <circle cx={"12"} cy={"12"} r={"9"} data-native-key="people-org-224"></circle>
          <path d={"M12 7v5l3 2"} data-native-key="people-org-225"></path>
        </svg>
        {ui.text("people-org-226", "Attendance")}
      </a>
      <a
        href={"#"}
        data-pptab={"leave"}
        data-native-key="people-org-227"
        onClick={(event) => ui.activate("people-org-227", event)}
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
          data-native-key="people-org-228"
        >
          <rect x={"4"} y={"5"} width={"16"} height={"16"} rx={"2"} data-native-key="people-org-229"></rect>
          <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="people-org-230"></path>
        </svg>
        {ui.text("people-org-231", "Leaves")}
      </a>
      <a
        href={"#"}
        data-pptab={"org"}
        className={ui.className("people-org-232", "on")}
        data-native-key="people-org-232"
        onClick={(event) => ui.activate("people-org-232", event)}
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
          data-native-key="people-org-233"
        >
          {data.rectItem8.map((row) => renderRectItem8[row[0]](ui, row))}
        </svg>
        {ui.text("people-org-238", "Org chart")}
      </a>
      <a
        href={"#"}
        data-pptab={"cal"}
        data-native-key="people-org-239"
        onClick={(event) => ui.activate("people-org-239", event)}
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
          data-native-key="people-org-240"
        >
          <circle cx={"12"} cy={"12"} r={"4"} data-native-key="people-org-241"></circle>
          <path
            d={"M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"}
            data-native-key="people-org-242"
          ></path>
        </svg>
        {ui.text("people-org-243", "Office calendar")}
      </a>
    </nav>
  )
}
