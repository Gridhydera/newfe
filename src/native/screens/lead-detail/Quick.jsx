export default function Quick({ ui }) {
  const visitActionText = ui.text("lead-detail-246", "📍 Check in")
  return (
    <div className={ui.className("lead-detail-214", "quick")} data-native-key="lead-detail-214">
      {ui.text("lead-detail-215", "\n    ")}
      <a
        className={ui.className("lead-detail-216", "btn")}
        href={ui.leadContactLink("tel")}
        title={`Call ${ui.text("lead-detail-303", "contact")} · ${ui.text("lead-detail-308", "—")}`}
        data-native-key="lead-detail-216"
        onClick={(event) => ui.activate("lead-detail-216", event)}
      >
        <svg
          width={"16"}
          height={"16"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key="lead-detail-217"
        >
          <path
            d={
              "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
            }
            data-native-key="lead-detail-218"
          ></path>
        </svg>
        {ui.text("lead-detail-219", " Call")}
      </a>
      <a
        className={ui.className("lead-detail-220", "btn")}
        href={ui.leadContactLink("whatsapp")}
        style={{ color: "#1E8E3E" }}
        title={`WhatsApp ${ui.text("lead-detail-308", "—")}`}
        target={"_blank"}
        rel={"noopener"}
        data-native-key="lead-detail-220"
        onClick={(event) => ui.activate("lead-detail-220", event)}
      >
        <svg width={"13"} height={"13"} viewBox={"0 0 24 24"} fill={"currentColor"} data-native-key="lead-detail-221">
          <path
            d={
              "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
            }
            data-native-key="lead-detail-222"
          ></path>
        </svg>
        {ui.text("lead-detail-223", " WhatsApp")}
      </a>
      <a
        className={ui.className("lead-detail-224", "btn")}
        href={ui.leadContactLink("email")}
        title={`Email ${ui.text("lead-detail-303", "contact")}`}
        data-native-key="lead-detail-224"
        onClick={(event) => ui.activate("lead-detail-224", event)}
      >
        <svg
          width={"16"}
          height={"16"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key="lead-detail-225"
        >
          <rect x={"3"} y={"5"} width={"18"} height={"14"} rx={"2"} data-native-key="lead-detail-226"></rect>
          <path d={"M3 7l9 6 9-6"} data-native-key="lead-detail-227"></path>
        </svg>
        {ui.text("lead-detail-228", " Email")}
      </a>
      <span className={ui.className("lead-detail-229", "mk")} hidden={ui.hasLiveLead} data-native-key="lead-detail-229">
        {ui.text("lead-detail-230", "2")}
      </span>
      {ui.text("lead-detail-231", "\n    ")}
      <button
        className={ui.className("lead-detail-232", "btn")}
        type={"button"}
        data-native-key="lead-detail-232"
        onClick={(event) => ui.activate("lead-detail-232", event)}
      >
        <svg
          width={"16"}
          height={"16"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key="lead-detail-233"
        >
          <rect x={"3"} y={"3"} width={"18"} height={"18"} rx={"2"} data-native-key="lead-detail-234"></rect>
          <path d={"M9 11l2 2 4-4"} data-native-key="lead-detail-235"></path>
        </svg>
        {ui.text("lead-detail-236", " Create task")}
      </button>
      <button
        className={ui.className("lead-detail-237", "btn pb-gen")}
        type={"button"}
        disabled={ui.leadSegment && ui.leadSegment !== "ind"}
        title={ui.leadSegment && ui.leadSegment !== "ind" ? "Proposal Builder supports Industrial LPG conversion leads only" : "Generate proposal for this lead"}
        data-native-key="lead-detail-237"
        onClick={(event) => {
          event.preventDefault()
          if (ui.leadSegment && ui.leadSegment !== "ind") {
            ui.toast?.("Proposal Builder is currently available for Industrial LPG conversion leads only.")
            return
          }
          const match = typeof window !== 'undefined' ? window.location.pathname.match(/^\/lead\/([^/]+)/) : null
          const leadId = ui.leadId || (match ? decodeURIComponent(match[1]) : '')
          if (leadId && leadId !== 'new') {
            window.location.assign(`/lead/${encodeURIComponent(String(leadId))}/proposal/new`)
            return
          }
          ui.activate("lead-detail-237", event)
        }}
      >
        <svg
          width={"16"}
          height={"16"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key="lead-detail-238"
        >
          <path d={"M6 2h8l6 6v14H6z"} data-native-key="lead-detail-239"></path>
          <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="lead-detail-240"></path>
        </svg>
        {ui.text("lead-detail-241", " Generate proposal")}
      </button>
      <span className={ui.className("lead-detail-242", "mk")} hidden={ui.hasLiveLead} data-native-key="lead-detail-242">
        {ui.text("lead-detail-243", "3")}
      </span>
      {ui.text("lead-detail-244", "\n    ")}
      <button
        className={ui.className("lead-detail-245", "btn")}
        id={"qVisit"}
        style={{ borderColor: "var(--primary)", background: visitActionText.includes("Check out") ? "var(--primary)" : undefined, color: visitActionText.includes("Check out") ? "#fff" : "var(--primary)", fontWeight: "700" }}
        type={"button"}
        data-native-key="lead-detail-245"
        onClick={(event) => ui.activate("lead-detail-245", event)}
      >
        {visitActionText}
      </button>
      <span className={ui.className("lead-detail-247", "mk")} hidden={ui.hasLiveLead} data-native-key="lead-detail-247">
        {ui.text("lead-detail-248", "7")}
      </span>
      {ui.text("lead-detail-249", "\n    ")}
      <button
        className={ui.className("lead-detail-250", "btn")}
        type={"button"}
        data-native-key="lead-detail-250"
        onClick={(event) => ui.activate("lead-detail-250", event)}
      >
        <svg
          width={"16"}
          height={"16"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key="lead-detail-251"
        >
          <path d={"M12 3v12M6 11l6 6 6-6M4 21h16"} data-native-key="lead-detail-252"></path>
        </svg>
        {ui.text("lead-detail-253", " Download estimate")}
      </button>
      {ui.text("lead-detail-254", "\n    ")}
      {["admin", "manager"].includes(String(ui.currentUser?.roleCode || "").toLowerCase()) && ui.hasLiveLead && (
        <button
          className="btn"
          type="button"
          onClick={() => ui.openLeadReminder?.()}
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0" />
          </svg>
          {" Send reminder"}
        </button>
      )}
      <span style={{ flex: "1" }} data-native-key="lead-detail-255"></span>
      <button
        className={ui.className("lead-detail-256", "btn")}
        type={"button"}
        data-native-key="lead-detail-256"
        onClick={(event) => ui.activate("lead-detail-256", event)}
      >
        <svg
          width={"16"}
          height={"16"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key="lead-detail-257"
        >
          <path d={"M4 20h4l10-10-4-4L4 16z"} data-native-key="lead-detail-258"></path>
        </svg>
        {ui.text("lead-detail-259", " Edit")}
      </button>
      <button
        className={ui.className("lead-detail-260", "btn danger")}
        type={"button"}
        data-native-key="lead-detail-260"
        onClick={(event) => ui.activate("lead-detail-260", event)}
      >
        <svg
          width={"16"}
          height={"16"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key="lead-detail-261"
        >
          <path d={"M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"} data-native-key="lead-detail-262"></path>
        </svg>
        {ui.text("lead-detail-263", " Trash")}
      </button>
      {ui.text("lead-detail-264", "\n  ")}
    </div>
  )
}
