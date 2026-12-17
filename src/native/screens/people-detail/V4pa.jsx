export default function V4pa({ ui }) {
  const telHref = ui.peopleContact?.("tel") || ""
  const waHref = ui.peopleContact?.("wa") || ""
  const mailHref = ui.peopleContact?.("mailto") || ""
  return (
    <div className={ui.className("people-detail-194", "v4pa")} data-native-key="people-detail-194">
      {telHref ? (
        <a
          className={ui.className("people-detail-195", "btn")}
          href={telHref}
          data-native-key="people-detail-195"
        >
          <svg
            width={"13"}
            height={"13"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            data-native-key="people-detail-196"
          >
            <path
              d={
                "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"
              }
              data-native-key="people-detail-197"
            ></path>
          </svg>
          {ui.text("people-detail-198", "Call")}
        </a>
      ) : (
        <button type="button" className="btn" disabled title="No phone number">
          Call
        </button>
      )}
      {waHref ? (
        <a
          className={ui.className("people-detail-199", "btn")}
          href={waHref}
          target={"_blank"}
          rel={"noopener noreferrer"}
          data-native-key="people-detail-199"
        >
          <svg
            width={"13"}
            height={"13"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            data-native-key="people-detail-200"
          >
            <path d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"} data-native-key="people-detail-201"></path>
            <path
              d={"M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"}
              data-native-key="people-detail-202"
            ></path>
          </svg>
          {ui.text("people-detail-203", "WhatsApp")}
        </a>
      ) : (
        <button type="button" className="btn" disabled title="No WhatsApp number">
          WhatsApp
        </button>
      )}
      {mailHref ? (
        <a
          className={ui.className("people-detail-204", "btn")}
          href={mailHref}
          data-native-key="people-detail-204"
        >
          <svg
            width={"13"}
            height={"13"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            data-native-key="people-detail-205"
          >
            <rect x={"3"} y={"5"} width={"18"} height={"14"} rx={"2"} data-native-key="people-detail-206"></rect>
            <path d={"m3 7 9 6 9-6"} data-native-key="people-detail-207"></path>
          </svg>
          {ui.text("people-detail-208", "Email")}
        </a>
      ) : (
        <button type="button" className="btn" disabled title="No email address">
          Email
        </button>
      )}
      <button
        className={ui.className("people-detail-209", "btn")}
        id={"pfedit"}
        type={"button"}
        data-native-key="people-detail-209"
        onClick={(event) => ui.activate("people-detail-209", event)}
      >
        <svg
          width={"13"}
          height={"13"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key="people-detail-210"
        >
          <path d={"M4 20h4L19 9l-4-4L4 16z"} data-native-key="people-detail-211"></path>
        </svg>
        {ui.text("people-detail-212", "Edit details")}
      </button>
      <button
        className={ui.className("people-detail-213", "btn")}
        data-pfopen={"reporting-timings:roles"}
        type={"button"}
        data-native-key="people-detail-213"
        onClick={(event) => ui.activate("people-detail-213", event)}
      >
        <svg
          width={"13"}
          height={"13"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key="people-detail-214"
        >
          <path d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"} data-native-key="people-detail-215"></path>
        </svg>
        {ui.text("people-detail-216", "Role")}
      </button>
      <button
        className={ui.className("people-detail-217", "btn")}
        data-pfopen={"reporting-timings:timings"}
        type={"button"}
        data-native-key="people-detail-217"
        onClick={(event) => ui.activate("people-detail-217", event)}
      >
        <svg
          width={"13"}
          height={"13"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key="people-detail-218"
        >
          <circle cx={"12"} cy={"12"} r={"9"} data-native-key="people-detail-219"></circle>
          <path d={"M12 7v5l3 2"} data-native-key="people-detail-220"></path>
        </svg>
        {ui.text("people-detail-221", "Reporting timing")}
      </button>
    </div>
  )
}
