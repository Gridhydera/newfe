export default function V4tiles({ ui }) {
  return (
    <div className={ui.className("today-181", "v4tiles")} data-native-key="today-181">
      <a
        href={"#td-inbox"}
        className={ui.className("today-182", "v4tile")}
        data-tdjump={"#td-inbox"}
        data-native-key="today-182"
        onClick={(event) => ui.activate("today-182", event)}
      >
        <b data-native-key="today-183">{ui.text("today-184", "9")}</b>
        <span data-native-key="today-185">
          <svg
            width={"12"}
            height={"12"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            data-native-key="today-186"
          >
            <path
              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
              data-native-key="today-187"
            ></path>
          </svg>
          {ui.text("today-188", "Need you →")}
        </span>
      </a>
      <a
        href={"#td-tasks"}
        className={ui.className("today-189", "v4tile")}
        data-tdjump={"#td-tasks"}
        data-native-key="today-189"
        onClick={(event) => ui.activate("today-189", event)}
      >
        <b data-native-key="today-190">{ui.text("today-191", "0")}</b>
        <span data-native-key="today-192">
          <svg
            width={"12"}
            height={"12"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            data-native-key="today-193"
          >
            <rect x={"4"} y={"4"} width={"16"} height={"16"} rx={"2"} data-native-key="today-194"></rect>
            <path d={"m8 12 3 3 5-6"} data-native-key="today-195"></path>
          </svg>
          {ui.text("today-196", "My tasks due →")}
        </span>
      </a>
      <a
        href={"#td-follow"}
        className={ui.className("today-197", "v4tile")}
        data-tdjump={"#td-follow"}
        data-native-key="today-197"
        onClick={(event) => ui.activate("today-197", event)}
      >
        <b data-native-key="today-198">{ui.text("today-199", "11")}</b>
        <span data-native-key="today-200">
          <svg
            width={"12"}
            height={"12"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            data-native-key="today-201"
          >
            <circle cx={"12"} cy={"12"} r={"9"} data-native-key="today-202"></circle>
            <circle cx={"12"} cy={"12"} r={"5"} data-native-key="today-203"></circle>
            <circle cx={"12"} cy={"12"} r={"1.5"} data-native-key="today-204"></circle>
          </svg>
          {ui.text("today-205", "Team follow-ups due →")}
        </span>
      </a>
      <a
        href={"#td-team"}
        className={ui.className("today-206", "v4tile")}
        data-tdjump={"#td-team"}
        data-native-key="today-206"
        onClick={(event) => ui.activate("today-206", event)}
      >
        <b data-native-key="today-207">{ui.text("today-208", "10 / 12")}</b>
        <span data-native-key="today-209">
          <svg
            width={"12"}
            height={"12"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            data-native-key="today-210"
          >
            <circle cx={"9"} cy={"8"} r={"3.5"} data-native-key="today-211"></circle>
            <path
              d={"M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"}
              data-native-key="today-212"
            ></path>
          </svg>
          {ui.text("today-213", "Team checked in →")}
        </span>
      </a>
    </div>
  )
}
