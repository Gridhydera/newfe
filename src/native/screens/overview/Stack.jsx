import Card from "./Card"

export default function Stack({ ui }) {
  return (
    <div className={ui.className("overview-5", "stack")} data-native-key="overview-5">
      {ui.text("overview-6", "\n      ")}
      <Card ui={ui} />
      {ui.text("overview-164", "\n      ")}
      <div className={ui.className("overview-165", "card")} data-native-key="overview-165">
        <h3 data-native-key="overview-166" onClick={(event) => ui.fold("overview-166", event)}>
          {ui.text("overview-167", "Estimate formula ")}
          <small data-native-key="overview-168">{ui.text("overview-169", "server-side")}</small>
        </h3>
        {ui.text("overview-170", "\n        ")}
        <div className={ui.className("overview-171", "kv")} style={{ marginTop: "0" }} data-native-key="overview-171">
          {ui.text("overview-172", "\n          ")}
          <dt data-native-key="overview-173">{ui.text("overview-174", "Liquid all-in ₹/L")}</dt>
          <dd data-native-key="overview-175">
            {ui.text("overview-176", "(price + transport 2.36) × (1 + 1 %) + pre-heat (2 for FO/LDO/tyre oil)")}
          </dd>
          {ui.text("overview-177", "\n          ")}
          <dt data-native-key="overview-178">{ui.text("overview-179", "LPG ₹ per litre displaced")}</dt>
          <dd data-native-key="overview-180">{ui.text("overview-181", "(HPCL price − net-off) × factor")}</dd>
          {ui.text("overview-182", "\n          ")}
          <dt data-native-key="overview-183">{ui.text("overview-184", "Factor kg LPG / unit")}</dt>
          <dd data-native-key="overview-185">
            {ui.text(
              "overview-186",
              "proposal fuels as used today (tyre oil 0.50 · FO 0.60 · LDO 0.68 · HSD/SKO 0.65); other fuels derived = NCV × efficiency ÷ (11,300 × 95 %)",
            )}
          </dd>
          {ui.text("overview-187", "\n          ")}
          <dt data-native-key="overview-188">{ui.text("overview-189", "Saving")}</dt>
          <dd data-native-key="overview-190">
            {ui.text("overview-191", "(liquid − LPG) × L/hr · L/day · L/month · × 12")}
          </dd>
          {ui.text("overview-192", "\n          ")}
          <dt data-native-key="overview-193">{ui.text("overview-194", "CO₂ avoided")}</dt>
          <dd data-native-key="overview-195">
            {ui.text("overview-196", "L/month × fuel factor − kg LPG/month × 2.9816")}
          </dd>
          {ui.text("overview-197", "\n          ")}
          <dt data-native-key="overview-198">{ui.text("overview-199", "Score")}</dt>
          <dd data-native-key="overview-200">
            {ui.text("overview-201", "volume 30 + saving 20 + fuel fit 15 + contact 15 + stage 20")}
          </dd>
          {ui.text("overview-202", "\n        ")}
        </div>
        {ui.text("overview-203", "\n      ")}
      </div>
      {ui.text("overview-204", "\n    ")}
    </div>
  )
}
