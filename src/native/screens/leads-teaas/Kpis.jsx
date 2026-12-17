export default function Kpis({ ui }) {
  return (
    <div
      className={ui.className("leads-teaas-186", "kpis")}
      style={{ display: "none" }}
      data-native-key="leads-teaas-186"
    >
      {ui.text("leads-teaas-187", "\n    ")}
      <div className={ui.className("leads-teaas-188", "kpi")} data-native-key="leads-teaas-188">
        <div className={ui.className("leads-teaas-189", "v")} id={"kOpen"} data-native-key="leads-teaas-189">
          {ui.text("leads-teaas-190", "26")}
        </div>
        <div className={ui.className("leads-teaas-191", "l")} data-native-key="leads-teaas-191">
          {ui.text("leads-teaas-192", "Open leads")}
        </div>
        <div className={ui.className("leads-teaas-193", "s")} data-native-key="leads-teaas-193">
          <span id={"kOpenS"} data-native-key="leads-teaas-194">
            {ui.text("leads-teaas-195", "29 total · 3 won")}
          </span>
          <span className={ui.className("leads-teaas-196", "mk")} data-native-key="leads-teaas-196">
            {ui.text("leads-teaas-197", "2")}
          </span>
        </div>
      </div>
      {ui.text("leads-teaas-198", "\n    ")}
      <div className={ui.className("leads-teaas-199", "kpi good")} data-native-key="leads-teaas-199">
        <div className={ui.className("leads-teaas-200", "v")} id={"kHigh"} data-native-key="leads-teaas-200">
          {ui.text("leads-teaas-201", "13")}
        </div>
        <div className={ui.className("leads-teaas-202", "l")} data-native-key="leads-teaas-202">
          {ui.text("leads-teaas-203", "High priority")}
        </div>
        <div className={ui.className("leads-teaas-204", "s")} id={"kHighS"} data-native-key="leads-teaas-204">
          {ui.text("leads-teaas-205", "score ≥ 70 · 8 medium · 5 low")}
        </div>
      </div>
      {ui.text("leads-teaas-206", "\n    ")}
      <div
        className={ui.className("leads-teaas-207", "kpi alert v4-card")}
        data-v4tab={"lead-followups"}
        title={"Opens web tab 17 · Lead follow-ups"}
        data-native-key="leads-teaas-207"
        onClick={(event) => ui.activate("leads-teaas-207", event)}
      >
        <div className={ui.className("leads-teaas-208", "v")} id={"kDue"} data-native-key="leads-teaas-208">
          {ui.text("leads-teaas-209", "9")}
        </div>
        <div className={ui.className("leads-teaas-210", "l")} data-native-key="leads-teaas-210">
          {ui.text("leads-teaas-211", "Follow-ups due")}
        </div>
        <div className={ui.className("leads-teaas-212", "s")} id={"kDueS"} data-native-key="leads-teaas-212">
          {ui.text("leads-teaas-213", "6 overdue · 3 today")}
        </div>
        <span className={ui.className("leads-teaas-214", "v4-kl")} data-native-key="leads-teaas-214">
          {ui.text("leads-teaas-215", "Follow-up reminders →")}
        </span>
      </div>
      {ui.text("leads-teaas-216", "\n    ")}
      <div className={ui.className("leads-teaas-217", "kpi")} data-native-key="leads-teaas-217">
        <div className={ui.className("leads-teaas-218", "v")} id={"kKg"} data-native-key="leads-teaas-218">
          {ui.text("leads-teaas-219", "1,013 t")}
        </div>
        <div className={ui.className("leads-teaas-220", "l")} data-native-key="leads-teaas-220">
          {ui.text("leads-teaas-221", "Pipeline · LPG / month")}
        </div>
        <div className={ui.className("leads-teaas-222", "s")} id={"kKgS"} data-native-key="leads-teaas-222">
          {ui.text("leads-teaas-223", "≈ 79 × 425 kg cylinders a day")}
        </div>
      </div>
      {ui.text("leads-teaas-224", "\n    ")}
      <div className={ui.className("leads-teaas-225", "kpi good")} data-native-key="leads-teaas-225">
        <div className={ui.className("leads-teaas-226", "v")} id={"kSav"} data-native-key="leads-teaas-226">
          {ui.text("leads-teaas-227", "₹3.14 Cr")}
        </div>
        <div className={ui.className("leads-teaas-228", "l")} data-native-key="leads-teaas-228">
          {ui.text("leads-teaas-229", "Customer savings / month")}
        </div>
        <div className={ui.className("leads-teaas-230", "s")} data-native-key="leads-teaas-230">
          {ui.text("leads-teaas-231", "open leads at Dec-2026 prices")}
        </div>
      </div>
      {ui.text("leads-teaas-232", "\n    ")}
      <div className={ui.className("leads-teaas-233", "kpi")} data-native-key="leads-teaas-233">
        <div className={ui.className("leads-teaas-234", "v")} id={"kWon"} data-native-key="leads-teaas-234">
          {ui.text("leads-teaas-235", "290 t")}
        </div>
        <div className={ui.className("leads-teaas-236", "l")} data-native-key="leads-teaas-236">
          {ui.text("leads-teaas-237", "Won · LPG / month")}
        </div>
        <div className={ui.className("leads-teaas-238", "s")} id={"kWonS"} data-native-key="leads-teaas-238">
          {ui.text("leads-teaas-239", "3 plants supplied")}
        </div>
      </div>
      {ui.text("leads-teaas-240", "\n  ")}
    </div>
  )
}
