import V4pa from "./V4pa"

export default function V4ph({ ui }) {
  return (
    <div className={ui.className("people-detail-176", "v4ph")} data-native-key="people-detail-176">
      <span
        className={ui.className("people-detail-177", "avt")}
        title={ui.heading("people-detail-181", "")}
        style={{ background: ui.peopleDetailAvatarColor ? ui.peopleDetailAvatarColor() : "#3B82F6", width: "64px", height: "64px", fontSize: "24px" }}
        data-native-key="people-detail-177"
      >
        {ui.text("people-detail-178", "—")}
      </span>
      <div data-native-key="people-detail-179">
        <h1 data-native-key="people-detail-180">{ui.heading("people-detail-181", "Sneha Verma")}</h1>
        <div className={ui.className("people-detail-182", "sub")} data-native-key="people-detail-182">
          {ui.text("people-detail-183", "Field Sales Engineer · ")}
          <span className={ui.className("people-detail-184", "role Member")} data-native-key="people-detail-184">
            {ui.text("people-detail-185", "Member")}
          </span>
          {ui.text("people-detail-186", " · Head office · LB Nagar · Hyderabad, Telangana")}
        </div>
        <div className={ui.className("people-detail-187", "sub")} data-native-key="people-detail-187">
          {ui.text("people-detail-188", "Reports to ")}
          <b data-native-key="people-detail-189">{ui.text("people-detail-190", "Priya")}</b>
          {ui.text("people-detail-191", " · joined 06 Mar 2023 · today ")}
          <span className={ui.className("people-detail-192", "v4att g")} data-native-key="people-detail-192">
            {ui.text("people-detail-193", "Present")}
          </span>
        </div>
      </div>
      <V4pa ui={ui} />
    </div>
  )
}
