import Quick from "./Quick"
import DetailLayout from "./DetailLayout"

export default function Content({ ui }) {
  return (
    <div className={ui.className("vendor-page-180", "content")} data-native-key="vendor-page-180">
      {ui.text("vendor-page-181", "\n  ")}
      <Quick ui={ui} />
      {ui.text("vendor-page-220", "\n  ")}
      <div className={ui.className("vendor-page-221", "kpis")} data-native-key="vendor-page-221">
        {ui.text("vendor-page-222", "\n    ")}
        <div className={ui.className("vendor-page-223", "kpi")} data-native-key="vendor-page-223">
          <div className={ui.className("vendor-page-224", "v")} data-native-key="vendor-page-224">
            {ui.text("vendor-page-225", "7")}
          </div>
          <div className={ui.className("vendor-page-226", "l")} data-native-key="vendor-page-226">
            {ui.text("vendor-page-227", "Items quoted")}
          </div>
          <div className={ui.className("vendor-page-228", "s")} data-native-key="vendor-page-228">
            {ui.text("vendor-page-229", "4 at L1 today")}
          </div>
        </div>
        {ui.text("vendor-page-230", "\n    ")}
        <div className={ui.className("vendor-page-231", "kpi good")} data-native-key="vendor-page-231">
          <div className={ui.className("vendor-page-232", "v")} data-native-key="vendor-page-232">
            {ui.text("vendor-page-233", "₹9.4 L")}
          </div>
          <div className={ui.className("vendor-page-234", "l")} data-native-key="vendor-page-234">
            {ui.text("vendor-page-235", "Business, 12 months")}
          </div>
          <div className={ui.className("vendor-page-236", "s")} data-native-key="vendor-page-236">
            {ui.text("vendor-page-237", "6 POs · 2 open")}
          </div>
        </div>
        {ui.text("vendor-page-238", "\n    ")}
        <div className={ui.className("vendor-page-239", "kpi good")} data-native-key="vendor-page-239">
          <div className={ui.className("vendor-page-240", "v")} data-native-key="vendor-page-240">
            {ui.text("vendor-page-241", "92 %")}
          </div>
          <div className={ui.className("vendor-page-242", "l")} data-native-key="vendor-page-242">
            {ui.text("vendor-page-243", "On-time delivery")}
          </div>
          <div className={ui.className("vendor-page-244", "s")} data-native-key="vendor-page-244">
            {ui.text("vendor-page-245", "1 late of 12 deliveries")}
            <span className={ui.className("vendor-page-246", "mk")} data-native-key="vendor-page-246">
              {ui.text("vendor-page-247", "6")}
            </span>
          </div>
        </div>
        {ui.text("vendor-page-248", "\n    ")}
        <div className={ui.className("vendor-page-249", "kpi")} data-native-key="vendor-page-249">
          <div className={ui.className("vendor-page-250", "v")} data-native-key="vendor-page-250">
            {ui.text("vendor-page-251", "0")}
          </div>
          <div className={ui.className("vendor-page-252", "l")} data-native-key="vendor-page-252">
            {ui.text("vendor-page-253", "Quality rejections")}
          </div>
          <div className={ui.className("vendor-page-254", "s")} data-native-key="vendor-page-254">
            {ui.text("vendor-page-255", "last 12 months")}
          </div>
        </div>
        {ui.text("vendor-page-256", "\n    ")}
        <div className={ui.className("vendor-page-257", "kpi alert")} data-native-key="vendor-page-257">
          <div className={ui.className("vendor-page-258", "v")} data-native-key="vendor-page-258">
            {ui.text("vendor-page-259", "2")}
          </div>
          <div className={ui.className("vendor-page-260", "l")} data-native-key="vendor-page-260">
            {ui.text("vendor-page-261", "Documents expiring")}
          </div>
          <div className={ui.className("vendor-page-262", "s")} data-native-key="vendor-page-262">
            {ui.text("vendor-page-263", "PESO cert · authorisation letter")}
            <span className={ui.className("vendor-page-264", "mk")} data-native-key="vendor-page-264">
              {ui.text("vendor-page-265", "4")}
            </span>
          </div>
        </div>
        {ui.text("vendor-page-266", "\n  ")}
      </div>
      {ui.text("vendor-page-267", "\n  ")}
      <DetailLayout ui={ui} />
      {ui.text("vendor-page-776", "\n")}
    </div>
  )
}
