export default function Kpis({ ui }) {
  return (
    <div className={ui.className("leads-186", "kpis")} data-native-key="leads-186">
      {ui.text("leads-187", "\n    ")}
      <div className={ui.className("leads-188", "kpi")} data-native-key="leads-188">
        <div className={ui.className("leads-189", "v")} id={"kOpen"} data-native-key="leads-189">
          {ui.text("leads-190", "26")}
        </div>
        <div className={ui.className("leads-191", "l")} data-native-key="leads-191">
          {ui.text("leads-192", "Open leads")}
        </div>
        <div className={ui.className("leads-193", "s")} data-native-key="leads-193">
          <span id={"kOpenS"} data-native-key="leads-194">
            {ui.text("leads-195", "29 total · 3 won")}
          </span>
        </div>
      </div>
      {ui.text("leads-198", "\n    ")}
      <div className={ui.className("leads-199", "kpi good")} data-native-key="leads-199">
        <div className={ui.className("leads-200", "v")} id={"kHigh"} data-native-key="leads-200">
          {ui.text("leads-201", "13")}
        </div>
        <div className={ui.className("leads-202", "l")} data-native-key="leads-202">
          {ui.text("leads-203", "High priority")}
        </div>
        <div className={ui.className("leads-204", "s")} id={"kHighS"} data-native-key="leads-204">
          {ui.text("leads-205", "score ≥ 70 · 8 medium · 5 low")}
        </div>
      </div>
      {ui.text("leads-206", "\n    ")}
      <div
        className={ui.className("leads-207", "kpi alert v4-card")}
        data-v4tab={"lead-followups"}
        title={"Opens web tab 17 · Lead follow-ups"}
        data-native-key="leads-207"
        onClick={(event) => ui.activate("leads-207", event)}
      >
        <div className={ui.className("leads-208", "v")} id={"kDue"} data-native-key="leads-208">
          {ui.text("leads-209", "9")}
        </div>
        <div className={ui.className("leads-210", "l")} data-native-key="leads-210">
          {ui.text("leads-211", "Follow-ups due")}
        </div>
        <div className={ui.className("leads-212", "s")} id={"kDueS"} data-native-key="leads-212">
          {ui.text("leads-213", "6 overdue · 3 today")}
        </div>
        <span className={ui.className("leads-214", "v4-kl")} data-native-key="leads-214">
          {ui.text("leads-215", "Follow-up reminders →")}
        </span>
      </div>
      {ui.text("leads-216", "\n    ")}
      <div className={ui.className("leads-217", "kpi")} data-native-key="leads-217">
        <div className={ui.className("leads-218", "v")} id={"kKg"} data-native-key="leads-218">
          {ui.text("leads-219", "1,013 t")}
        </div>
        <div className={ui.className("leads-220", "l")} data-native-key="leads-220">
          {ui.text("leads-221", "Pipeline · LPG / month")}
        </div>
        <div className={ui.className("leads-222", "s")} id={"kKgS"} data-native-key="leads-222">
          {ui.text("leads-223", "≈ 79 × 425 kg cylinders a day")}
        </div>
      </div>
      {ui.text("leads-224", "\n    ")}
      <div className={ui.className("leads-225", "kpi good")} data-native-key="leads-225">
        <div className={ui.className("leads-226", "v")} id={"kSav"} data-native-key="leads-226">
          {ui.text("leads-227", "₹3.14 Cr")}
        </div>
        <div className={ui.className("leads-228", "l")} data-native-key="leads-228">
          {ui.text("leads-229", "Customer savings / month")}
        </div>
        <div className={ui.className("leads-230", "s")} data-native-key="leads-230">
          {ui.text("leads-231", "open leads at Dec-2026 prices")}
        </div>
      </div>
      {ui.text("leads-232", "\n    ")}
      <div className={ui.className("leads-233", "kpi")} data-native-key="leads-233">
        <div className={ui.className("leads-234", "v")} id={"kWon"} data-native-key="leads-234">
          {ui.text("leads-235", "290 t")}
        </div>
        <div className={ui.className("leads-236", "l")} data-native-key="leads-236">
          {ui.text("leads-237", "Won · LPG / month")}
        </div>
        <div className={ui.className("leads-238", "s")} id={"kWonS"} data-native-key="leads-238">
          {ui.text("leads-239", "3 plants supplied")}
        </div>
      </div>
      {ui.text("leads-240", "\n  ")}
    </div>
  )
}
