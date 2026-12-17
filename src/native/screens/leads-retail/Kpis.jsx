export default function Kpis({ ui }) {
  return (
    <div
      className={ui.className("leads-retail-186", "kpis")}
      style={{ display: "none" }}
      data-native-key="leads-retail-186"
    >
      {ui.text("leads-retail-187", "\n    ")}
      <div className={ui.className("leads-retail-188", "kpi")} data-native-key="leads-retail-188">
        <div className={ui.className("leads-retail-189", "v")} id={"kOpen"} data-native-key="leads-retail-189">
          {ui.text("leads-retail-190", "26")}
        </div>
        <div className={ui.className("leads-retail-191", "l")} data-native-key="leads-retail-191">
          {ui.text("leads-retail-192", "Open leads")}
        </div>
        <div className={ui.className("leads-retail-193", "s")} data-native-key="leads-retail-193">
          <span id={"kOpenS"} data-native-key="leads-retail-194">
            {ui.text("leads-retail-195", "29 total · 3 won")}
          </span>
          <span className={ui.className("leads-retail-196", "mk")} data-native-key="leads-retail-196">
            {ui.text("leads-retail-197", "2")}
          </span>
        </div>
      </div>
      {ui.text("leads-retail-198", "\n    ")}
      <div className={ui.className("leads-retail-199", "kpi good")} data-native-key="leads-retail-199">
        <div className={ui.className("leads-retail-200", "v")} id={"kHigh"} data-native-key="leads-retail-200">
          {ui.text("leads-retail-201", "13")}
        </div>
        <div className={ui.className("leads-retail-202", "l")} data-native-key="leads-retail-202">
          {ui.text("leads-retail-203", "High priority")}
        </div>
        <div className={ui.className("leads-retail-204", "s")} id={"kHighS"} data-native-key="leads-retail-204">
          {ui.text("leads-retail-205", "score ≥ 70 · 8 medium · 5 low")}
        </div>
      </div>
      {ui.text("leads-retail-206", "\n    ")}
      <div
        className={ui.className("leads-retail-207", "kpi alert v4-card")}
        data-v4tab={"lead-followups"}
        title={"Opens web tab 17 · Lead follow-ups"}
        data-native-key="leads-retail-207"
        onClick={(event) => ui.activate("leads-retail-207", event)}
      >
        <div className={ui.className("leads-retail-208", "v")} id={"kDue"} data-native-key="leads-retail-208">
          {ui.text("leads-retail-209", "9")}
        </div>
        <div className={ui.className("leads-retail-210", "l")} data-native-key="leads-retail-210">
          {ui.text("leads-retail-211", "Follow-ups due")}
        </div>
        <div className={ui.className("leads-retail-212", "s")} id={"kDueS"} data-native-key="leads-retail-212">
          {ui.text("leads-retail-213", "6 overdue · 3 today")}
        </div>
        <span className={ui.className("leads-retail-214", "v4-kl")} data-native-key="leads-retail-214">
          {ui.text("leads-retail-215", "Follow-up reminders →")}
        </span>
      </div>
      {ui.text("leads-retail-216", "\n    ")}
      <div className={ui.className("leads-retail-217", "kpi")} data-native-key="leads-retail-217">
        <div className={ui.className("leads-retail-218", "v")} id={"kKg"} data-native-key="leads-retail-218">
          {ui.text("leads-retail-219", "1,013 t")}
        </div>
        <div className={ui.className("leads-retail-220", "l")} data-native-key="leads-retail-220">
          {ui.text("leads-retail-221", "Pipeline · LPG / month")}
        </div>
        <div className={ui.className("leads-retail-222", "s")} id={"kKgS"} data-native-key="leads-retail-222">
          {ui.text("leads-retail-223", "≈ 79 × 425 kg cylinders a day")}
        </div>
      </div>
      {ui.text("leads-retail-224", "\n    ")}
      <div className={ui.className("leads-retail-225", "kpi good")} data-native-key="leads-retail-225">
        <div className={ui.className("leads-retail-226", "v")} id={"kSav"} data-native-key="leads-retail-226">
          {ui.text("leads-retail-227", "₹3.14 Cr")}
        </div>
        <div className={ui.className("leads-retail-228", "l")} data-native-key="leads-retail-228">
          {ui.text("leads-retail-229", "Customer savings / month")}
        </div>
        <div className={ui.className("leads-retail-230", "s")} data-native-key="leads-retail-230">
          {ui.text("leads-retail-231", "open leads at Dec-2026 prices")}
        </div>
      </div>
      {ui.text("leads-retail-232", "\n    ")}
      <div className={ui.className("leads-retail-233", "kpi")} data-native-key="leads-retail-233">
        <div className={ui.className("leads-retail-234", "v")} id={"kWon"} data-native-key="leads-retail-234">
          {ui.text("leads-retail-235", "290 t")}
        </div>
        <div className={ui.className("leads-retail-236", "l")} data-native-key="leads-retail-236">
          {ui.text("leads-retail-237", "Won · LPG / month")}
        </div>
        <div className={ui.className("leads-retail-238", "s")} id={"kWonS"} data-native-key="leads-retail-238">
          {ui.text("leads-retail-239", "3 plants supplied")}
        </div>
      </div>
      {ui.text("leads-retail-240", "\n  ")}
    </div>
  )
}
