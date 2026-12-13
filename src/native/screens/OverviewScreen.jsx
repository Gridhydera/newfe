// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function OverviewScreen({ ui }) {
  return (
    <div className="native-document native-outer" data-native-screen="overview">
      <section
        className={ui.className("overview-1", "mockup-section active")}
        id={"overview"}
        data-native-key="overview-1"
      >
        {ui.text("overview-2", "\n  \n  ")}
        <div
          className={ui.className("overview-3", "grid2")}
          style={{ alignItems: "start" }}
          data-native-key="overview-3"
        >
          {ui.text("overview-4", "\n    ")}
          <div className={ui.className("overview-5", "stack")} data-native-key="overview-5">
            {ui.text("overview-6", "\n      ")}
            <div className={ui.className("overview-7", "card")} data-native-key="overview-7">
              <h3 data-native-key="overview-8" onClick={(event) => ui.fold("overview-8", event)}>
                {ui.text("overview-9", "What this plan covers")}
              </h3>
              {ui.text("overview-10", "\n        ")}
              <p style={{ margin: "0 0 8px" }} data-native-key="overview-11">
                {ui.text(
                  "overview-12",
                  "Grid's Leads module today is built around retail LPG (cylinders per month, cylinder type, deal value at ₹100 per cylinder). Clear Energy's industrial business — converting asphalt plants, boilers, furnaces and dryers from furnace oil, LDO, HSD or tyre oil to LPG — needs a second lead type with fuel and consumption fields, an estimate of the customer's saving, and a score that sets priority. It also needs the Vendor module raised as ",
                )}
                <span className={ui.className("overview-13", "cr-ref")} data-native-key="overview-13">
                  {ui.text("overview-14", "CR-14")}
                </span>
                {ui.text("overview-15", ".")}
              </p>
              {ui.text("overview-16", "\n        ")}
              <ol
                style={{ margin: "0", paddingLeft: "18px", display: "grid", gap: "4px" }}
                data-native-key="overview-17"
              >
                {ui.text("overview-18", "\n          ")}
                <li data-native-key="overview-19">
                  <b data-native-key="overview-20">
                    <a
                      className={ui.className("overview-21", "v4-x")}
                      href={"#leads"}
                      data-v4tab={"leads"}
                      data-native-key="overview-21"
                      onClick={(event) => ui.activate("overview-21", event)}
                    >
                      {ui.text("overview-22", "Leads grid")}
                    </a>
                  </b>
                  {ui.text(
                    "overview-23",
                    " — industrial list with estimate and score columns, filters, follow-ups due, download / import.",
                  )}
                </li>
                {ui.text("overview-24", "\n          ")}
                <li data-native-key="overview-25">
                  <b data-native-key="overview-26">
                    <a
                      className={ui.className("overview-27", "v4-x")}
                      href={"#lead-form"}
                      data-v4tab={"lead-form"}
                      data-native-key="overview-27"
                      onClick={(event) => ui.activate("overview-27", event)}
                    >
                      {ui.text("overview-28", "Lead form")}
                    </a>
                  </b>
                  {ui.text(
                    "overview-29",
                    " — all capture fields; plant type linked to a main-equipment dropdown; fuel & consumption notes; KL → litres; ranges accepted; live estimate and score.",
                  )}
                </li>
                {ui.text("overview-30", "\n          ")}
                <li data-native-key="overview-31">
                  <b data-native-key="overview-32">
                    <a
                      className={ui.className("overview-33", "v4-x")}
                      href={"#lead-detail"}
                      data-v4tab={"lead-detail"}
                      data-native-key="overview-33"
                      onClick={(event) => ui.activate("overview-33", event)}
                    >
                      {ui.text("overview-34", "Lead page")}
                    </a>
                  </b>
                  {ui.text("overview-35", " — stage stepper, Call / WhatsApp / Email, ")}
                  <b data-native-key="overview-36">
                    {ui.text(
                      "overview-37",
                      "site visit with Google Maps location — check in at the site, log outcome / next step / notes, then check out from anywhere",
                    )}
                  </b>
                  {ui.text("overview-38", ", tasks and timeline, notes.")}
                </li>
                {ui.text("overview-39", "\n          ")}
                <li data-native-key="overview-40">
                  <b data-native-key="overview-41">
                    <a
                      className={ui.className("overview-42", "v4-x")}
                      href={"#vendors"}
                      data-v4tab={"vendors"}
                      data-native-key="overview-42"
                      onClick={(event) => ui.activate("overview-42", event)}
                    >
                      {ui.text("overview-43", "Vendors")}
                    </a>
                  </b>
                  {ui.text(
                    "overview-44",
                    " — new module: list with automatic price comparison, vendor form, and the vendor page (registration, contacts, terms, approvals, performance).",
                  )}
                </li>
                {ui.text("overview-45", "\n          ")}
                <li data-native-key="overview-46">
                  <b data-native-key="overview-47">
                    <a
                      className={ui.className("overview-48", "v4-x")}
                      href={"#items"}
                      data-v4tab={"items"}
                      data-native-key="overview-48"
                      onClick={(event) => ui.activate("overview-48", event)}
                    >
                      {ui.text("overview-49", "Items & Price comparison")}
                    </a>
                  </b>
                  {ui.text(
                    "overview-50",
                    " — the Zoho item master (927 items in 17 categories and 121 sub-categories) inside the Vendor module; every item holds quotes from several vendors shown side by side, plus a comparative statement per BOQ.",
                  )}
                </li>
                {ui.text("overview-51", "\n          ")}
                <li data-native-key="overview-52">
                  <b data-native-key="overview-53">
                    <a
                      className={ui.className("overview-54", "v4-x")}
                      href={"#priority"}
                      data-v4tab={"priority"}
                      data-native-key="overview-54"
                      onClick={(event) => ui.activate("overview-54", event)}
                    >
                      {ui.text("overview-55", "Priority parameters")}
                    </a>
                  </b>
                  {ui.text("overview-56", " — score rubric, price basis, follow-up cadence (Admin).")}
                </li>
                {ui.text("overview-57", "\n          ")}
                <li data-native-key="overview-58">
                  <b data-native-key="overview-59">
                    <a
                      className={ui.className("overview-60", "v4-x")}
                      href={"#reports"}
                      data-v4tab={"reports"}
                      data-native-key="overview-60"
                      onClick={(event) => ui.activate("overview-60", event)}
                    >
                      {ui.text("overview-61", "Reports & analytics")}
                    </a>
                  </b>
                  {ui.text(
                    "overview-62",
                    " — charts for every module (pipeline funnel, lead mix, savings, site visits, vendors, price spread) with one filter row, table views and Excel / PDF download.",
                  )}
                </li>
                {ui.text("overview-63", "\n          ")}
                <li data-native-key="overview-64">
                  <b data-native-key="overview-65">
                    <a
                      className={ui.className("overview-66", "v4-x")}
                      href={"#masters"}
                      data-v4tab={"masters"}
                      data-native-key="overview-66"
                      onClick={(event) => ui.activate("overview-66", event)}
                    >
                      {ui.text("overview-67", "Masters")}
                    </a>
                  </b>
                  {ui.text(
                    "overview-68",
                    " — plant type → main equipment, equipment master with the gas-side change, fuel master.",
                  )}
                </li>
                {ui.text("overview-69", "\n          ")}
                <li data-native-key="overview-70">
                  <b data-native-key="overview-71">
                    <a
                      className={ui.className("overview-72", "v4-x")}
                      href={"#proposal"}
                      data-v4tab={"proposal"}
                      data-native-key="overview-72"
                      onClick={(event) => ui.activate("overview-72", event)}
                    >
                      {ui.text("overview-73", "Proposal builder")}
                    </a>
                  </b>
                  {ui.text(
                    "overview-74",
                    " — the live proposal tool as a Grid screen: filled from the lead (one click from the leads grid or the lead page), equipment lines picked from the Items master at the vendor’s L1 quote, and the installation sized from the plant capacity — manifolds of 2 × 425 kg cylinders, vaporisers and the area to be provided.",
                  )}
                </li>
                {ui.text("overview-75", "\n          ")}
                <li data-native-key="overview-76">
                  <b data-native-key="overview-77">
                    <a
                      className={ui.className("overview-78", "v4-x")}
                      href={"#field-activity"}
                      data-v4tab={"field-activity"}
                      data-native-key="overview-78"
                      onClick={(event) => ui.activate("overview-78", event)}
                    >
                      {ui.text("overview-79", "Field Activity")}
                    </a>
                  </b>
                  {ui.text(
                    "overview-80",
                    " — live map of the field team with each person’s route, customer visits (arrived, left, time on site), travel time and km between stops, unplanned stops and lost signal; today’s check-ins; a day report for any date with Excel / PDF download.",
                  )}
                </li>
                {ui.text("overview-81", "\n        ")}
                <li data-native-key="overview-82">
                  <b data-native-key="overview-83">
                    <a
                      className={ui.className("overview-84", "v4-x")}
                      href={"#system-activity"}
                      data-v4tab={"system-activity"}
                      data-native-key="overview-84"
                      onClick={(event) => ui.activate("overview-84", event)}
                    >
                      {ui.text("overview-85", "System Activity")}
                    </a>
                  </b>
                  {ui.text(
                    "overview-86",
                    " — one central log of every action by members, managers and admins: sign-ins, lead / task / people changes, field check-ins, leave, attendance, exports and settings, with filters, a page for every entry, a full-day page per person and one-click download of all activity.",
                  )}
                </li>
                {ui.text("overview-87", "\n        ")}
                <li data-native-key="overview-88">
                  <b data-native-key="overview-89">
                    <a
                      className={ui.className("overview-90", "v4-x")}
                      href={"#task-filters"}
                      data-v4tab={"task-filters"}
                      data-native-key="overview-90"
                      onClick={(event) => ui.activate("overview-90", event)}
                    >
                      {ui.text("overview-91", "Task filters")}
                    </a>
                  </b>
                  {ui.text("overview-92", " — filter tasks by date, age, member name and priority (CR-28).")}
                </li>
                {ui.text("overview-93", "\n        ")}
                <li data-native-key="overview-94">
                  <b data-native-key="overview-95">
                    <a
                      className={ui.className("overview-96", "v4-x")}
                      href={"#reminders-comments"}
                      data-v4tab={"reminders-comments"}
                      data-native-key="overview-96"
                      onClick={(event) => ui.activate("overview-96", event)}
                    >
                      {ui.text("overview-97", "Reminders")}
                    </a>
                  </b>
                  {ui.text(
                    "overview-98",
                    " — admins and managers remind people about tasks and leads on app, email or WhatsApp; now, scheduled or daily (CR-29).",
                  )}
                </li>
                {ui.text("overview-99", "\n        ")}
                <li data-native-key="overview-100">
                  <b data-native-key="overview-101">
                    <a
                      className={ui.className("overview-102", "v4-x")}
                      href={"#reminders-comments"}
                      data-v4tab={"reminders-comments"}
                      data-native-key="overview-102"
                      onClick={(event) => ui.activate("overview-102", event)}
                    >
                      {ui.text("overview-103", "Next-generation comment box")}
                    </a>
                  </b>
                  {ui.text(
                    "overview-104",
                    " — on leads, tasks and leave: @mentions, attachments, voice notes, reactions, replies, pins and internal notes (CR-30).",
                  )}
                </li>
                {ui.text("overview-105", "\n        ")}
                <li data-native-key="overview-106">
                  <b data-native-key="overview-107">
                    <a
                      className={ui.className("overview-108", "v4-x")}
                      href={"#leave-appeals"}
                      data-v4tab={"leave-appeals"}
                      data-native-key="overview-108"
                      onClick={(event) => ui.activate("overview-108", event)}
                    >
                      {ui.text("overview-109", "Leave appeals")}
                    </a>
                  </b>
                  {ui.text(
                    "overview-110",
                    " — a rejected leave can be appealed and then re-approved (CR-31).",
                  )}
                </li>
                {ui.text("overview-111", "\n        ")}
                <li data-native-key="overview-112">
                  <b data-native-key="overview-113">
                    <a
                      className={ui.className("overview-114", "v4-x")}
                      href={"#announcements"}
                      data-v4tab={"announcements"}
                      data-native-key="overview-114"
                      onClick={(event) => ui.activate("overview-114", event)}
                    >
                      {ui.text("overview-115", "Announcements")}
                    </a>
                  </b>
                  {ui.text(
                    "overview-116",
                    " — admin page that pushes announcements to the app, email and WhatsApp (CR-32).",
                  )}
                </li>
                {ui.text("overview-117", "\n        ")}
                <li data-native-key="overview-118">
                  <b data-native-key="overview-119">
                    <a
                      className={ui.className("overview-120", "v4-x")}
                      href={"#reporting-timings"}
                      data-v4tab={"reporting-timings"}
                      data-native-key="overview-120"
                      onClick={(event) => ui.activate("overview-120", event)}
                    >
                      {ui.text("overview-121", "Reporting timings")}
                    </a>
                  </b>
                  {ui.text(
                    "overview-122",
                    " — reporting time, end time and grace period set for each user by name in Settings (CR-33).",
                  )}
                </li>
                {ui.text("overview-123", "\n        ")}
                <li data-native-key="overview-124">
                  <b data-native-key="overview-125">
                    <a
                      className={ui.className("overview-126", "v4-x")}
                      href={"#today"}
                      data-v4tab={"today"}
                      data-native-key="overview-126"
                      onClick={(event) => ui.activate("overview-126", event)}
                    >
                      {ui.text("overview-127", "Today")}
                    </a>
                  </b>
                  {ui.text("overview-128", " ")}
                  <span
                    className={ui.className("overview-129", "badge new")}
                    style={{ fontSize: "9px", verticalAlign: "1px" }}
                    data-native-key="overview-129"
                  >
                    {ui.text("overview-130", "V5")}
                  </span>
                  {ui.text(
                    "overview-131",
                    " — a personal launchpad: check-in, everything waiting for you, your tasks and follow-ups, the team today and what is coming up.",
                  )}
                </li>
                {ui.text("overview-132", "\n        ")}
                <li data-native-key="overview-133">
                  <b data-native-key="overview-134">
                    <a
                      className={ui.className("overview-135", "v4-x")}
                      href={"#dashboard"}
                      data-v4tab={"dashboard"}
                      data-native-key="overview-135"
                      onClick={(event) => ui.activate("overview-135", event)}
                    >
                      {ui.text("overview-136", "Dashboard")}
                    </a>
                  </b>
                  {ui.text("overview-137", " ")}
                  <span
                    className={ui.className("overview-138", "badge new")}
                    style={{ fontSize: "9px", verticalAlign: "1px" }}
                    data-native-key="overview-138"
                  >
                    {ui.text("overview-139", "V5")}
                  </span>
                  {ui.text(
                    "overview-140",
                    " — sales from the Reports engine above today’s operations, the pipeline, the sales engineers and who is out.",
                  )}
                </li>
                {ui.text("overview-141", "\n        ")}
                <li data-native-key="overview-142">
                  <b data-native-key="overview-143">
                    <a
                      className={ui.className("overview-144", "v4-x")}
                      href={"#people"}
                      data-v4tab={"people"}
                      data-native-key="overview-144"
                      onClick={(event) => ui.activate("overview-144", event)}
                    >
                      {ui.text("overview-145", "People")}
                    </a>
                  </b>
                  {ui.text("overview-146", " ")}
                  <span
                    className={ui.className("overview-147", "badge new")}
                    style={{ fontSize: "9px", verticalAlign: "1px" }}
                    data-native-key="overview-147"
                  >
                    {ui.text("overview-148", "V5")}
                  </span>
                  {ui.text(
                    "overview-149",
                    " — directory, attendance, leaves, org chart and office calendar, with a profile for every person.",
                  )}
                </li>
                {ui.text("overview-150", "\n        ")}
                <li data-native-key="overview-151">
                  <b data-native-key="overview-152">
                    <a
                      className={ui.className("overview-153", "v4-x")}
                      href={"#leads"}
                      data-v4tab={"leads"}
                      data-native-key="overview-153"
                      onClick={(event) => ui.activate("overview-153", event)}
                    >
                      {ui.text("overview-154", "One data store")}
                    </a>
                  </b>
                  {ui.text("overview-155", " ")}
                  <span
                    className={ui.className("overview-156", "badge new")}
                    style={{ fontSize: "9px", verticalAlign: "1px" }}
                    data-native-key="overview-156"
                  >
                    {ui.text("overview-157", "V6")}
                  </span>
                  {ui.text(
                    "overview-158",
                    " — the Leads grid, Lead page, Lead form, Task filters, Lead follow-ups, Today, Dashboard, People, Field Activity and System Activity read and write the same leads, follow-ups, tasks and visits (29 industrial leads and 15 retail accounts in one list). Every open lead has a follow-up task; completing it sets the next follow-up by stage and makes the next task. Changing a stage, owner or follow-up date anywhere moves the task, the grid row and the thread, and every Field Activity check-in is logged on its lead. All screens are dated Thu 03 Dec 2026.",
                  )}
                </li>
                {ui.text("overview-159", "\n        ")}
              </ol>
              {ui.text("overview-160", "\n        ")}
              <p
                className={ui.className("overview-161", "note")}
                style={{ marginTop: "10px" }}
                data-native-key="overview-161"
              >
                {ui.text(
                  "overview-162",
                  'Numbered gold markers on each screen match the "What changes" list below it. Change-request references are to the CR document of 24-Sep-2026. Figures on the screens are computed with the same formula as the customer proposals (SLMI: ₹1,342.88/hr saving, 75,000 kg LPG/month).',
                )}
              </p>
              {ui.text("overview-163", "\n      ")}
            </div>
            {ui.text("overview-164", "\n      ")}
            <div className={ui.className("overview-165", "card")} data-native-key="overview-165">
              <h3 data-native-key="overview-166" onClick={(event) => ui.fold("overview-166", event)}>
                {ui.text("overview-167", "Estimate formula ")}
                <small data-native-key="overview-168">{ui.text("overview-169", "server-side")}</small>
              </h3>
              {ui.text("overview-170", "\n        ")}
              <div
                className={ui.className("overview-171", "kv")}
                style={{ marginTop: "0" }}
                data-native-key="overview-171"
              >
                {ui.text("overview-172", "\n          ")}
                <dt data-native-key="overview-173">{ui.text("overview-174", "Liquid all-in ₹/L")}</dt>
                <dd data-native-key="overview-175">
                  {ui.text(
                    "overview-176",
                    "(price + transport 2.36) × (1 + 1 %) + pre-heat (2 for FO/LDO/tyre oil)",
                  )}
                </dd>
                {ui.text("overview-177", "\n          ")}
                <dt data-native-key="overview-178">{ui.text("overview-179", "LPG ₹ per litre displaced")}</dt>
                <dd data-native-key="overview-180">
                  {ui.text("overview-181", "(HPCL price − net-off) × factor")}
                </dd>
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
          {ui.text("overview-205", "\n    ")}
          <div className={ui.className("overview-206", "stack")} data-native-key="overview-206">
            {ui.text("overview-207", "\n      ")}
            <div className={ui.className("overview-208", "card")} data-native-key="overview-208">
              <h3 data-native-key="overview-209" onClick={(event) => ui.fold("overview-209", event)}>
                {ui.text("overview-210", "Industrial lead — fields")}
              </h3>
              <div
                className={ui.className("overview-211", "tablewrap")}
                style={{ marginTop: "8px" }}
                data-native-key="overview-211"
              >
                <table style={{ minWidth: "0" }} data-native-key="overview-212">
                  <thead data-native-key="overview-213">
                    <tr
                      data-native-key="overview-214"
                      onClick={(event) => ui.activate("overview-214", event)}
                    >
                      <th
                        className={ui.className("overview-215", "gs-h")}
                        tabIndex={"0"}
                        title={"Sort by Field"}
                        aria-sort={"none"}
                        data-native-key="overview-215"
                        onClick={(event) => ui.activate("overview-215", event)}
                      >
                        {ui.text("overview-216", "Field")}
                      </th>
                      <th
                        className={ui.className("overview-217", "gs-h")}
                        tabIndex={"0"}
                        title={"Sort by Type"}
                        aria-sort={"none"}
                        data-native-key="overview-217"
                        onClick={(event) => ui.activate("overview-217", event)}
                      >
                        {ui.text("overview-218", "Type")}
                      </th>
                      <th
                        className={ui.className("overview-219", "gs-h")}
                        tabIndex={"0"}
                        title={"Sort by Req."}
                        aria-sort={"none"}
                        data-native-key="overview-219"
                        onClick={(event) => ui.activate("overview-219", event)}
                      >
                        {ui.text("overview-220", "Req.")}
                      </th>
                      <th
                        className={ui.className("overview-221", "gs-h")}
                        tabIndex={"0"}
                        title={"Sort by Rule / values"}
                        aria-sort={"none"}
                        data-native-key="overview-221"
                        onClick={(event) => ui.activate("overview-221", event)}
                      >
                        {ui.text("overview-222", "Rule / values")}
                      </th>
                    </tr>
                  </thead>
                  <tbody data-native-key="overview-223">
                    {ui.rows(
                      "overview-223",
                      <>
                        {ui.visible("overview-224") && (
                          <tr
                            data-native-key="overview-224"
                            onClick={(event) => ui.activate("overview-224", event)}
                          >
                            <td data-native-key="overview-225">
                              <b data-native-key="overview-226">{ui.text("overview-227", "Lead type")}</b>
                            </td>
                            <td
                              className={ui.className("overview-228", "mono nowrap")}
                              data-native-key="overview-228"
                            >
                              {ui.text("overview-229", "enum")}
                            </td>
                            <td data-native-key="overview-230">{ui.text("overview-231", "yes")}</td>
                            <td data-native-key="overview-232">
                              {ui.text(
                                "overview-233",
                                "Industrial | Retail Business | SAAS / TEaaS — decides which section set the form shows",
                              )}
                            </td>
                          </tr>
                        )}
                        {ui.visible("overview-234") && (
                          <tr
                            data-native-key="overview-234"
                            onClick={(event) => ui.activate("overview-234", event)}
                          >
                            <td data-native-key="overview-235">
                              <b data-native-key="overview-236">{ui.text("overview-237", "Company")}</b>
                            </td>
                            <td
                              className={ui.className("overview-238", "mono nowrap")}
                              data-native-key="overview-238"
                            >
                              {ui.text("overview-239", "text")}
                            </td>
                            <td data-native-key="overview-240">{ui.text("overview-241", "yes")}</td>
                            <td data-native-key="overview-242">
                              {ui.text(
                                "overview-243",
                                "Duplicate check on save (case-insensitive) with 'open existing' link",
                              )}
                            </td>
                          </tr>
                        )}
                        {ui.visible("overview-244") && (
                          <tr
                            data-native-key="overview-244"
                            onClick={(event) => ui.activate("overview-244", event)}
                          >
                            <td data-native-key="overview-245">
                              <b data-native-key="overview-246">
                                {ui.text("overview-247", "GSTIN · PAN · CIN · Udyam")}
                              </b>
                            </td>
                            <td
                              className={ui.className("overview-248", "mono nowrap")}
                              data-native-key="overview-248"
                            >
                              {ui.text("overview-249", "text")}
                            </td>
                            <td data-native-key="overview-250">{ui.text("overview-251", "no")}</td>
                            <td data-native-key="overview-252">
                              {ui.text(
                                "overview-253",
                                "GSTIN validated (15 chars, state code, check digit); shown on the lead page",
                              )}
                            </td>
                          </tr>
                        )}
                        {ui.visible("overview-254") && (
                          <tr
                            data-native-key="overview-254"
                            onClick={(event) => ui.activate("overview-254", event)}
                          >
                            <td data-native-key="overview-255">
                              <b data-native-key="overview-256">
                                {ui.text("overview-257", "Plant type (industry)")}
                              </b>
                            </td>
                            <td
                              className={ui.className("overview-258", "mono nowrap")}
                              data-native-key="overview-258"
                            >
                              {ui.text("overview-259", "enum (searchable)")}
                            </td>
                            <td data-native-key="overview-260">{ui.text("overview-261", "no")}</td>
                            <td data-native-key="overview-262">
                              {ui.text(
                                "overview-263",
                                "Plant-type master — 22 plant types where liquid fuel is burnt (asphalt / hot mix, galvanizing, pharma, food, bakery, dairy, edible oil, textiles, chemicals & paints, powder coating, forging & heat treatment, foundry, re-rolling, aluminium, ceramics, glass, rubber, paper, distillery, hotels & hospitals, agro processing, plastics) + Other (typed) + 37 extended types Admin can enable",
                              )}
                            </td>
                          </tr>
                        )}
                        {ui.visible("overview-264") && (
                          <tr
                            data-native-key="overview-264"
                            onClick={(event) => ui.activate("overview-264", event)}
                          >
                            <td data-native-key="overview-265">
                              <b data-native-key="overview-266">
                                {ui.text("overview-267", "City / Location · State")}
                              </b>
                            </td>
                            <td
                              className={ui.className("overview-268", "mono nowrap")}
                              data-native-key="overview-268"
                            >
                              {ui.text("overview-269", "text")}
                            </td>
                            <td data-native-key="overview-270">{ui.text("overview-271", "no")}</td>
                            <td data-native-key="overview-272">
                              {ui.text("overview-273", "Plant location, not registered office")}
                            </td>
                          </tr>
                        )}
                        {ui.visible("overview-274") && (
                          <tr
                            data-native-key="overview-274"
                            onClick={(event) => ui.activate("overview-274", event)}
                          >
                            <td data-native-key="overview-275">
                              <b data-native-key="overview-276">
                                {ui.text("overview-277", "Site location (lat, long)")}
                              </b>
                            </td>
                            <td
                              className={ui.className("overview-278", "mono nowrap")}
                              data-native-key="overview-278"
                            >
                              {ui.text("overview-279", "map pin")}
                            </td>
                            <td data-native-key="overview-280">{ui.text("overview-281", "no")}</td>
                            <td data-native-key="overview-282">
                              {ui.text(
                                "overview-283",
                                "Set from Google Maps (current location or dragged pin); the reference point for visit check-in — 200 m radius",
                              )}
                            </td>
                          </tr>
                        )}
                        {ui.visible("overview-284") && (
                          <tr
                            data-native-key="overview-284"
                            onClick={(event) => ui.activate("overview-284", event)}
                          >
                            <td data-native-key="overview-285">
                              <b data-native-key="overview-286">
                                {ui.text("overview-287", "Contact · Designation · Phone · Email")}
                              </b>
                            </td>
                            <td
                              className={ui.className("overview-288", "mono nowrap")}
                              data-native-key="overview-288"
                            >
                              {ui.text("overview-289", "text")}
                            </td>
                            <td data-native-key="overview-290">{ui.text("overview-291", "no")}</td>
                            <td data-native-key="overview-292">
                              {ui.text(
                                "overview-293",
                                "Phone enables Call / WhatsApp; designation feeds the contact score",
                              )}
                            </td>
                          </tr>
                        )}
                        {ui.visible("overview-294") && (
                          <tr
                            data-native-key="overview-294"
                            onClick={(event) => ui.activate("overview-294", event)}
                          >
                            <td data-native-key="overview-295">
                              <b data-native-key="overview-296">{ui.text("overview-297", "Owner")}</b>
                            </td>
                            <td
                              className={ui.className("overview-298", "mono nowrap")}
                              data-native-key="overview-298"
                            >
                              {ui.text("overview-299", "user")}
                            </td>
                            <td data-native-key="overview-300">{ui.text("overview-301", "no")}</td>
                            <td data-native-key="overview-302">
                              {ui.text("overview-303", "Assignment; unassigned leads flagged")}
                            </td>
                          </tr>
                        )}
                        {ui.visible("overview-304") && (
                          <tr
                            data-native-key="overview-304"
                            onClick={(event) => ui.activate("overview-304", event)}
                          >
                            <td data-native-key="overview-305">
                              <b data-native-key="overview-306">
                                {ui.text("overview-307", "Site visit — check-in")}
                              </b>
                            </td>
                            <td
                              className={ui.className("overview-308", "mono nowrap")}
                              data-native-key="overview-308"
                            >
                              {ui.text("overview-309", "location (lat, long, accuracy, address)")}
                            </td>
                            <td data-native-key="overview-310">{ui.text("overview-311", "no")}</td>
                            <td data-native-key="overview-312">
                              {ui.text(
                                "overview-313",
                                "Google Maps location read from the device; must be within 200 m of the site pin or a reason is required; time from the server; distance from the pin is stored",
                              )}
                            </td>
                          </tr>
                        )}
                        {ui.visible("overview-314") && (
                          <tr
                            data-native-key="overview-314"
                            onClick={(event) => ui.activate("overview-314", event)}
                          >
                            <td data-native-key="overview-315">
                              <b data-native-key="overview-316">
                                {ui.text("overview-317", "Site visit — outcome")}
                              </b>
                            </td>
                            <td
                              className={ui.className("overview-318", "mono nowrap")}
                              data-native-key="overview-318"
                            >
                              {ui.text("overview-319", "enum + Met / Partly met / Not met")}
                            </td>
                            <td data-native-key="overview-320">
                              {ui.text("overview-321", "yes, to check out")}
                            </td>
                            <td data-native-key="overview-322">
                              {ui.text(
                                "overview-323",
                                "Filled in on the lead page after check-in and before check-out: Positive — technical agreement / Positive — ready for proposal / Neutral / Customer not available / Negative; plus whether the visit objective was met",
                              )}
                            </td>
                          </tr>
                        )}
                        {ui.visible("overview-324") && (
                          <tr
                            data-native-key="overview-324"
                            onClick={(event) => ui.activate("overview-324", event)}
                          >
                            <td data-native-key="overview-325">
                              <b data-native-key="overview-326">
                                {ui.text("overview-327", "Site visit — next step + follow-up date")}
                              </b>
                            </td>
                            <td
                              className={ui.className("overview-328", "mono nowrap")}
                              data-native-key="overview-328"
                            >
                              {ui.text("overview-329", "enum or text + date")}
                            </td>
                            <td data-native-key="overview-330">
                              {ui.text("overview-331", "yes, to check out")}
                            </td>
                            <td data-native-key="overview-332">
                              {ui.text(
                                "overview-333",
                                "Required before check-out; the follow-up date is filled automatically from the stage rule (e.g. Negotiation +2 days, customer not available +1 day, closing = none) and can be edited; it creates the lead's next task and shows in Tasks",
                              )}
                            </td>
                          </tr>
                        )}
                        {ui.visible("overview-334") && (
                          <tr
                            data-native-key="overview-334"
                            onClick={(event) => ui.activate("overview-334", event)}
                          >
                            <td data-native-key="overview-335">
                              <b data-native-key="overview-336">
                                {ui.text("overview-337", "Site visit — notes, photos, voice")}
                              </b>
                            </td>
                            <td
                              className={ui.className("overview-338", "mono nowrap")}
                              data-native-key="overview-338"
                            >
                              {ui.text("overview-339", "text + files + audio")}
                            </td>
                            <td data-native-key="overview-340">{ui.text("overview-341", "no")}</td>
                            <td data-native-key="overview-342">
                              {ui.text(
                                "overview-343",
                                "Written during the visit, before check-out: free-text note, photos (nameplate, gas bank, burner) and a voice note; saved with the visit and shown in the visit log and timeline",
                              )}
                            </td>
                          </tr>
                        )}
                        {ui.visible("overview-344") && (
                          <tr
                            data-native-key="overview-344"
                            onClick={(event) => ui.activate("overview-344", event)}
                          >
                            <td data-native-key="overview-345">
                              <b data-native-key="overview-346">
                                {ui.text("overview-347", "Site visit — check-out")}
                              </b>
                            </td>
                            <td
                              className={ui.className("overview-348", "mono nowrap")}
                              data-native-key="overview-348"
                            >
                              {ui.text("overview-349", "location + time")}
                            </td>
                            <td data-native-key="overview-350">{ui.text("overview-351", "no")}</td>
                            <td data-native-key="overview-352">
                              {ui.text(
                                "overview-353",
                                'Can be done from anywhere — a different place from check-in is fine; no radius check, no reason, no flag; the place and its distance from check-in and from the pin are saved for information; blocked location saves "not captured"',
                              )}
                            </td>
                          </tr>
                        )}
                        {ui.visible("overview-354") && (
                          <tr
                            data-native-key="overview-354"
                            onClick={(event) => ui.activate("overview-354", event)}
                          >
                            <td data-native-key="overview-355">
                              <b data-native-key="overview-356">{ui.text("overview-357", "Fuel")}</b>
                            </td>
                            <td
                              className={ui.className("overview-358", "mono nowrap")}
                              data-native-key="overview-358"
                            >
                              {ui.text("overview-359", "enum (grouped)")}
                            </td>
                            <td data-native-key="overview-360">{ui.text("overview-361", "yes")}</td>
                            <td data-native-key="overview-362">
                              {ui.text(
                                "overview-363",
                                "Fuel master — 32 fuels: 11 liquid (per L), 15 solid (per kg), electricity (per kWh), 5 gaseous (record only); every fuel with a conversion factor gets an estimate",
                              )}
                            </td>
                          </tr>
                        )}
                        {ui.visible("overview-364") && (
                          <tr
                            data-native-key="overview-364"
                            onClick={(event) => ui.activate("overview-364", event)}
                          >
                            <td data-native-key="overview-365">
                              <b data-native-key="overview-366">
                                {ui.text("overview-367", "Equipment · Capacity")}
                              </b>
                            </td>
                            <td
                              className={ui.className("overview-368", "mono nowrap")}
                              data-native-key="overview-368"
                            >
                              {ui.text("overview-369", "dropdown → chips · text")}
                            </td>
                            <td data-native-key="overview-370">{ui.text("overview-371", "no")}</td>
                            <td data-native-key="overview-372">
                              {ui.text(
                                "overview-373",
                                "Dropdown is linked to the plant type and lists the main equipment to be changed for LPG (e.g. galvanizing → zinc kettle furnace, pre-treatment tank heating, drying oven); Other → typed; capacity text per pick",
                              )}
                            </td>
                          </tr>
                        )}
                        {ui.visible("overview-374") && (
                          <tr
                            data-native-key="overview-374"
                            onClick={(event) => ui.activate("overview-374", event)}
                          >
                            <td data-native-key="overview-375">
                              <b data-native-key="overview-376">
                                {ui.text("overview-377", "Daily consumption")}
                              </b>
                            </td>
                            <td
                              className={ui.className("overview-378", "mono nowrap")}
                              data-native-key="overview-378"
                            >
                              {ui.text("overview-379", "number + unit (+ range)")}
                            </td>
                            <td data-native-key="overview-380">{ui.text("overview-381", "no")}</td>
                            <td data-native-key="overview-382">
                              {ui.text(
                                "overview-383",
                                "Unit follows the fuel: litres (KL × 1,000; MT ÷ density), kg (t × 1,000) or kWh (MWh × 1,000); range stored as min–max, midpoint used",
                              )}
                            </td>
                          </tr>
                        )}
                        {ui.visible("overview-384") && (
                          <tr
                            data-native-key="overview-384"
                            onClick={(event) => ui.activate("overview-384", event)}
                          >
                            <td data-native-key="overview-385">
                              <b data-native-key="overview-386">
                                {ui.text("overview-387", "Monthly consumption")}
                              </b>
                            </td>
                            <td
                              className={ui.className("overview-388", "mono nowrap")}
                              data-native-key="overview-388"
                            >
                              {ui.text("overview-389", "number + unit")}
                            </td>
                            <td data-native-key="overview-390">{ui.text("overview-391", "no")}</td>
                            <td data-native-key="overview-392">
                              {ui.text(
                                "overview-393",
                                "Litres; derived from daily × working days when blank",
                              )}
                            </td>
                          </tr>
                        )}
                        {ui.visible("overview-394") && (
                          <tr
                            data-native-key="overview-394"
                            onClick={(event) => ui.activate("overview-394", event)}
                          >
                            <td data-native-key="overview-395">
                              <b data-native-key="overview-396">
                                {ui.text("overview-397", "Hours / day · Working days / month")}
                              </b>
                            </td>
                            <td
                              className={ui.className("overview-398", "mono nowrap")}
                              data-native-key="overview-398"
                            >
                              {ui.text("overview-399", "number")}
                            </td>
                            <td data-native-key="overview-400">{ui.text("overview-401", "no")}</td>
                            <td data-native-key="overview-402">
                              {ui.text("overview-403", "Defaults blank · 30; L/hr = daily ÷ hours")}
                            </td>
                          </tr>
                        )}
                        {ui.visible("overview-404") && (
                          <tr
                            data-native-key="overview-404"
                            onClick={(event) => ui.activate("overview-404", event)}
                          >
                            <td data-native-key="overview-405">
                              <b data-native-key="overview-406">
                                {ui.text("overview-407", "Notes — fuel & consumption")}
                              </b>
                            </td>
                            <td
                              className={ui.className("overview-408", "mono nowrap")}
                              data-native-key="overview-408"
                            >
                              {ui.text("overview-409", "text")}
                            </td>
                            <td data-native-key="overview-410">{ui.text("overview-411", "no")}</td>
                            <td data-native-key="overview-412">
                              {ui.text(
                                "overview-413",
                                "Separate from Notes / Remarks: how the fuel is bought and stored, seasonal swings, who confirmed the figures",
                              )}
                            </td>
                          </tr>
                        )}
                        {ui.visible("overview-414") && (
                          <tr
                            data-native-key="overview-414"
                            onClick={(event) => ui.activate("overview-414", event)}
                          >
                            <td data-native-key="overview-415">
                              <b data-native-key="overview-416">
                                {ui.text("overview-417", "Their fuel price")}
                              </b>
                            </td>
                            <td
                              className={ui.className("overview-418", "mono nowrap")}
                              data-native-key="overview-418"
                            >
                              {ui.text("overview-419", "₹/L")}
                            </td>
                            <td data-native-key="overview-420">{ui.text("overview-421", "no")}</td>
                            <td data-native-key="overview-422">
                              {ui.text("overview-423", "Before GST; blank → benchmark for the fuel")}
                            </td>
                          </tr>
                        )}
                        {ui.visible("overview-424") && (
                          <tr
                            data-native-key="overview-424"
                            onClick={(event) => ui.activate("overview-424", event)}
                          >
                            <td data-native-key="overview-425">
                              <b data-native-key="overview-426">{ui.text("overview-427", "Plant is")}</b>
                            </td>
                            <td
                              className={ui.className("overview-428", "mono nowrap")}
                              data-native-key="overview-428"
                            >
                              {ui.text("overview-429", "enum")}
                            </td>
                            <td data-native-key="overview-430">{ui.text("overview-431", "no")}</td>
                            <td data-native-key="overview-432">
                              {ui.text("overview-433", "Fixed | Mobile — relocation clause flag")}
                            </td>
                          </tr>
                        )}
                        {ui.visible("overview-434") && (
                          <tr
                            data-native-key="overview-434"
                            onClick={(event) => ui.activate("overview-434", event)}
                          >
                            <td data-native-key="overview-435">
                              <b data-native-key="overview-436">{ui.text("overview-437", "Stage")}</b>
                            </td>
                            <td
                              className={ui.className("overview-438", "mono nowrap")}
                              data-native-key="overview-438"
                            >
                              {ui.text("overview-439", "enum")}
                            </td>
                            <td data-native-key="overview-440">{ui.text("overview-441", "yes")}</td>
                            <td data-native-key="overview-442">
                              {ui.text(
                                "overview-443",
                                "New, Contacted, Qualified, Site Survey, Proposal Sent, Negotiation, Won, On Hold, Lost — with stage dates",
                              )}
                            </td>
                          </tr>
                        )}
                        {ui.visible("overview-444") && (
                          <tr
                            data-native-key="overview-444"
                            onClick={(event) => ui.activate("overview-444", event)}
                          >
                            <td data-native-key="overview-445">
                              <b data-native-key="overview-446">
                                {ui.text("overview-447", "Follow-up date")}
                              </b>
                            </td>
                            <td
                              className={ui.className("overview-448", "mono nowrap")}
                              data-native-key="overview-448"
                            >
                              {ui.text("overview-449", "date")}
                            </td>
                            <td data-native-key="overview-450">{ui.text("overview-451", "no")}</td>
                            <td data-native-key="overview-452">
                              {ui.text(
                                "overview-453",
                                "Suggested from cadence; creates / updates the linked Task",
                              )}
                            </td>
                          </tr>
                        )}
                        {ui.visible("overview-454") && (
                          <tr
                            data-native-key="overview-454"
                            onClick={(event) => ui.activate("overview-454", event)}
                          >
                            <td data-native-key="overview-455">
                              <b data-native-key="overview-456">
                                {ui.text("overview-457", "Notes / Remarks")}
                              </b>
                            </td>
                            <td
                              className={ui.className("overview-458", "mono nowrap")}
                              data-native-key="overview-458"
                            >
                              {ui.text("overview-459", "text")}
                            </td>
                            <td data-native-key="overview-460">{ui.text("overview-461", "no")}</td>
                            <td data-native-key="overview-462">
                              {ui.text(
                                "overview-463",
                                "Free text on the lead; separate Notes module for unattached notes",
                              )}
                            </td>
                          </tr>
                        )}
                        {ui.visible("overview-464") && (
                          <tr
                            data-native-key="overview-464"
                            onClick={(event) => ui.activate("overview-464", event)}
                          >
                            <td data-native-key="overview-465">
                              <b data-native-key="overview-466">
                                {ui.text("overview-467", "Estimate (computed)")}
                              </b>
                            </td>
                            <td
                              className={ui.className("overview-468", "mono nowrap")}
                              data-native-key="overview-468"
                            >
                              {ui.text("overview-469", "server")}
                            </td>
                            <td data-native-key="overview-470">{ui.text("overview-471", "—")}</td>
                            <td data-native-key="overview-472">
                              {ui.text(
                                "overview-473",
                                "L/hr, LPG kg/hr·day·month, saving ₹/hr·day·month·year, saving %, CO₂ — from Priority parameters prices; recomputed on price change",
                              )}
                            </td>
                          </tr>
                        )}
                        {ui.visible("overview-474") && (
                          <tr
                            data-native-key="overview-474"
                            onClick={(event) => ui.activate("overview-474", event)}
                          >
                            <td data-native-key="overview-475">
                              <b data-native-key="overview-476">
                                {ui.text("overview-477", "Score · Priority (computed)")}
                              </b>
                            </td>
                            <td
                              className={ui.className("overview-478", "mono nowrap")}
                              data-native-key="overview-478"
                            >
                              {ui.text("overview-479", "server")}
                            </td>
                            <td data-native-key="overview-480">{ui.text("overview-481", "—")}</td>
                            <td data-native-key="overview-482">
                              {ui.text(
                                "overview-483",
                                "0–100 and High / Medium / Low band; stored with breakdown for the page",
                              )}
                            </td>
                          </tr>
                        )}
                        {ui.visible("overview-484") && (
                          <tr
                            data-native-key="overview-484"
                            onClick={(event) => ui.activate("overview-484", event)}
                          >
                            <td data-native-key="overview-485">
                              <b data-native-key="overview-486">{ui.text("overview-487", "Trash")}</b>
                            </td>
                            <td
                              className={ui.className("overview-488", "mono nowrap")}
                              data-native-key="overview-488"
                            >
                              {ui.text("overview-489", "flag")}
                            </td>
                            <td data-native-key="overview-490">{ui.text("overview-491", "—")}</td>
                            <td data-native-key="overview-492">
                              {ui.text(
                                "overview-493",
                                "Soft delete with 30-day retention; restore from Trash bin",
                              )}
                            </td>
                          </tr>
                        )}
                      </>,
                    )}
                  </tbody>
                </table>
              </div>
            </div>
            {ui.text("overview-494", "\n      ")}
            <div className={ui.className("overview-495", "card")} data-native-key="overview-495">
              <h3 data-native-key="overview-496" onClick={(event) => ui.fold("overview-496", event)}>
                {ui.text("overview-497", "Vendor — fields")}
              </h3>
              <div
                className={ui.className("overview-498", "tablewrap")}
                style={{ marginTop: "8px" }}
                data-native-key="overview-498"
              >
                <table style={{ minWidth: "0" }} data-native-key="overview-499">
                  <thead data-native-key="overview-500">
                    <tr
                      data-native-key="overview-501"
                      onClick={(event) => ui.activate("overview-501", event)}
                    >
                      <th
                        className={ui.className("overview-502", "gs-h")}
                        tabIndex={"0"}
                        title={"Sort by Field"}
                        aria-sort={"none"}
                        data-native-key="overview-502"
                        onClick={(event) => ui.activate("overview-502", event)}
                      >
                        {ui.text("overview-503", "Field")}
                      </th>
                      <th
                        className={ui.className("overview-504", "gs-h")}
                        tabIndex={"0"}
                        title={"Sort by Type"}
                        aria-sort={"none"}
                        data-native-key="overview-504"
                        onClick={(event) => ui.activate("overview-504", event)}
                      >
                        {ui.text("overview-505", "Type")}
                      </th>
                      <th
                        className={ui.className("overview-506", "gs-h")}
                        tabIndex={"0"}
                        title={"Sort by Req."}
                        aria-sort={"none"}
                        data-native-key="overview-506"
                        onClick={(event) => ui.activate("overview-506", event)}
                      >
                        {ui.text("overview-507", "Req.")}
                      </th>
                      <th
                        className={ui.className("overview-508", "gs-h")}
                        tabIndex={"0"}
                        title={"Sort by Rule / values"}
                        aria-sort={"none"}
                        data-native-key="overview-508"
                        onClick={(event) => ui.activate("overview-508", event)}
                      >
                        {ui.text("overview-509", "Rule / values")}
                      </th>
                    </tr>
                  </thead>
                  <tbody data-native-key="overview-510">
                    {ui.rows(
                      "overview-510",
                      <>
                        {ui.visible("overview-511") && (
                          <tr
                            data-native-key="overview-511"
                            onClick={(event) => ui.activate("overview-511", event)}
                          >
                            <td data-native-key="overview-512">
                              <b data-native-key="overview-513">
                                {ui.text("overview-514", "Vendor name · Vendor type")}
                              </b>
                            </td>
                            <td
                              className={ui.className("overview-515", "mono nowrap")}
                              data-native-key="overview-515"
                            >
                              {ui.text("overview-516", "text · enum")}
                            </td>
                            <td data-native-key="overview-517">{ui.text("overview-518", "yes")}</td>
                            <td data-native-key="overview-519">
                              {ui.text("overview-520", "OEM, Dealer, Contractor, Service provider")}
                            </td>
                          </tr>
                        )}
                        {ui.visible("overview-521") && (
                          <tr
                            data-native-key="overview-521"
                            onClick={(event) => ui.activate("overview-521", event)}
                          >
                            <td data-native-key="overview-522">
                              <b data-native-key="overview-523">
                                {ui.text("overview-524", "Category (BOQ head)")}
                              </b>
                            </td>
                            <td
                              className={ui.className("overview-525", "mono nowrap")}
                              data-native-key="overview-525"
                            >
                              {ui.text("overview-526", "enum")}
                            </td>
                            <td data-native-key="overview-527">{ui.text("overview-528", "yes")}</td>
                            <td data-native-key="overview-529">
                              {ui.text(
                                "overview-530",
                                "Burner, Vaporiser, Cylinder manifold / LOT, Gas detection, Fire protection, Pipeline & fittings, Valves & instrumentation, Civil & shed, Electrical & cabling, Installation contractor, Scissor lift / equipment, Transport, PESO / consultant",
                              )}
                            </td>
                          </tr>
                        )}
                        {ui.visible("overview-531") && (
                          <tr
                            data-native-key="overview-531"
                            onClick={(event) => ui.activate("overview-531", event)}
                          >
                            <td data-native-key="overview-532">
                              <b data-native-key="overview-533">
                                {ui.text("overview-534", "GSTIN · PAN · Udyam · approvals")}
                              </b>
                            </td>
                            <td
                              className={ui.className("overview-535", "mono nowrap")}
                              data-native-key="overview-535"
                            >
                              {ui.text("overview-536", "text")}
                            </td>
                            <td data-native-key="overview-537">{ui.text("overview-538", "no")}</td>
                            <td data-native-key="overview-539">
                              {ui.text("overview-540", "GSTIN validated; approvals free text")}
                            </td>
                          </tr>
                        )}
                        {ui.visible("overview-541") && (
                          <tr
                            data-native-key="overview-541"
                            onClick={(event) => ui.activate("overview-541", event)}
                          >
                            <td data-native-key="overview-542">
                              <b data-native-key="overview-543">
                                {ui.text("overview-544", "Address · City · State")}
                              </b>
                            </td>
                            <td
                              className={ui.className("overview-545", "mono nowrap")}
                              data-native-key="overview-545"
                            >
                              {ui.text("overview-546", "text")}
                            </td>
                            <td data-native-key="overview-547">{ui.text("overview-548", "no")}</td>
                            <td data-native-key="overview-549"></td>
                          </tr>
                        )}
                        {ui.visible("overview-550") && (
                          <tr
                            data-native-key="overview-550"
                            onClick={(event) => ui.activate("overview-550", event)}
                          >
                            <td data-native-key="overview-551">
                              <b data-native-key="overview-552">
                                {ui.text(
                                  "overview-553",
                                  "Contact · Designation · Phone · Email · Alt · Website",
                                )}
                              </b>
                            </td>
                            <td
                              className={ui.className("overview-554", "mono nowrap")}
                              data-native-key="overview-554"
                            >
                              {ui.text("overview-555", "text")}
                            </td>
                            <td data-native-key="overview-556">{ui.text("overview-557", "no")}</td>
                            <td data-native-key="overview-558">
                              {ui.text("overview-559", "Call / WhatsApp from list and page")}
                            </td>
                          </tr>
                        )}
                        {ui.visible("overview-560") && (
                          <tr
                            data-native-key="overview-560"
                            onClick={(event) => ui.activate("overview-560", event)}
                          >
                            <td data-native-key="overview-561">
                              <b data-native-key="overview-562">
                                {ui.text("overview-563", "Items / services · Lead time · Payment terms")}
                              </b>
                            </td>
                            <td
                              className={ui.className("overview-564", "mono nowrap")}
                              data-native-key="overview-564"
                            >
                              {ui.text("overview-565", "text · text · enum")}
                            </td>
                            <td data-native-key="overview-566">{ui.text("overview-567", "no")}</td>
                            <td data-native-key="overview-568"></td>
                          </tr>
                        )}
                        {ui.visible("overview-569") && (
                          <tr
                            data-native-key="overview-569"
                            onClick={(event) => ui.activate("overview-569", event)}
                          >
                            <td data-native-key="overview-570">
                              <b data-native-key="overview-571">
                                {ui.text("overview-572", "Rating 1–5 · Status")}
                              </b>
                            </td>
                            <td
                              className={ui.className("overview-573", "mono nowrap")}
                              data-native-key="overview-573"
                            >
                              {ui.text("overview-574", "number · enum")}
                            </td>
                            <td data-native-key="overview-575">{ui.text("overview-576", "no")}</td>
                            <td data-native-key="overview-577">
                              {ui.text(
                                "overview-578",
                                "Status Active / On Hold / Blacklisted (reason + Admin)",
                              )}
                            </td>
                          </tr>
                        )}
                        {ui.visible("overview-579") && (
                          <tr
                            data-native-key="overview-579"
                            onClick={(event) => ui.activate("overview-579", event)}
                          >
                            <td data-native-key="overview-580">
                              <b data-native-key="overview-581">{ui.text("overview-582", "Bank details")}</b>
                            </td>
                            <td
                              className={ui.className("overview-583", "mono nowrap")}
                              data-native-key="overview-583"
                            >
                              {ui.text("overview-584", "text")}
                            </td>
                            <td data-native-key="overview-585">{ui.text("overview-586", "no")}</td>
                            <td data-native-key="overview-587">
                              {ui.text("overview-588", "Admin-only visibility")}
                            </td>
                          </tr>
                        )}
                        {ui.visible("overview-589") && (
                          <tr
                            data-native-key="overview-589"
                            onClick={(event) => ui.activate("overview-589", event)}
                          >
                            <td data-native-key="overview-590">
                              <b data-native-key="overview-591">{ui.text("overview-592", "Documents")}</b>
                            </td>
                            <td
                              className={ui.className("overview-593", "mono nowrap")}
                              data-native-key="overview-593"
                            >
                              {ui.text("overview-594", "files")}
                            </td>
                            <td data-native-key="overview-595">{ui.text("overview-596", "no")}</td>
                            <td data-native-key="overview-597">
                              {ui.text(
                                "overview-598",
                                "GST, PAN, cheque, MSME, PESO / test certs, rate contract",
                              )}
                            </td>
                          </tr>
                        )}
                        {ui.visible("overview-599") && (
                          <tr
                            data-native-key="overview-599"
                            onClick={(event) => ui.activate("overview-599", event)}
                          >
                            <td data-native-key="overview-600">
                              <b data-native-key="overview-601">{ui.text("overview-602", "PO history")}</b>
                            </td>
                            <td
                              className={ui.className("overview-603", "mono nowrap")}
                              data-native-key="overview-603"
                            >
                              {ui.text("overview-604", "list")}
                            </td>
                            <td data-native-key="overview-605">{ui.text("overview-606", "—")}</td>
                            <td data-native-key="overview-607">
                              {ui.text(
                                "overview-608",
                                "PO no., project / lead, amount, date, rating; creates delivery task",
                              )}
                            </td>
                          </tr>
                        )}
                        {ui.visible("overview-609") && (
                          <tr
                            data-native-key="overview-609"
                            onClick={(event) => ui.activate("overview-609", event)}
                          >
                            <td data-native-key="overview-610">
                              <b data-native-key="overview-611">
                                {ui.text(
                                  "overview-612",
                                  "Year established · brands / OEM authorisation · delivery area",
                                )}
                              </b>
                            </td>
                            <td
                              className={ui.className("overview-613", "mono nowrap")}
                              data-native-key="overview-613"
                            >
                              {ui.text("overview-614", "text")}
                            </td>
                            <td data-native-key="overview-615">{ui.text("overview-616", "no")}</td>
                            <td data-native-key="overview-617">
                              {ui.text("overview-618", "Who they are and what they are authorised to sell")}
                            </td>
                          </tr>
                        )}
                        {ui.visible("overview-619") && (
                          <tr
                            data-native-key="overview-619"
                            onClick={(event) => ui.activate("overview-619", event)}
                          >
                            <td data-native-key="overview-620">
                              <b data-native-key="overview-621">
                                {ui.text(
                                  "overview-622",
                                  "Credit limit · price validity · MOQ · freight · warranty · after-sales · returns",
                                )}
                              </b>
                            </td>
                            <td
                              className={ui.className("overview-623", "mono nowrap")}
                              data-native-key="overview-623"
                            >
                              {ui.text("overview-624", "text · enum")}
                            </td>
                            <td data-native-key="overview-625">{ui.text("overview-626", "no")}</td>
                            <td data-native-key="overview-627">
                              {ui.text("overview-628", "Commercial terms used on every PO")}
                            </td>
                          </tr>
                        )}
                        {ui.visible("overview-629") && (
                          <tr
                            data-native-key="overview-629"
                            onClick={(event) => ui.activate("overview-629", event)}
                          >
                            <td data-native-key="overview-630">
                              <b data-native-key="overview-631">
                                {ui.text("overview-632", "Approvals with expiry")}
                              </b>
                            </td>
                            <td
                              className={ui.className("overview-633", "mono nowrap")}
                              data-native-key="overview-633"
                            >
                              {ui.text("overview-634", "files + dates")}
                            </td>
                            <td data-native-key="overview-635">{ui.text("overview-636", "no")}</td>
                            <td data-native-key="overview-637">
                              {ui.text(
                                "overview-638",
                                "OEM authorisation, PESO / CCOE, ISO, test certificates, agreement / NDA — expiry raises a task, expired mandatory document blocks POs",
                              )}
                            </td>
                          </tr>
                        )}
                        {ui.visible("overview-639") && (
                          <tr
                            data-native-key="overview-639"
                            onClick={(event) => ui.activate("overview-639", event)}
                          >
                            <td data-native-key="overview-640">
                              <b data-native-key="overview-641">{ui.text("overview-642", "Performance")}</b>
                            </td>
                            <td
                              className={ui.className("overview-643", "mono nowrap")}
                              data-native-key="overview-643"
                            >
                              {ui.text("overview-644", "computed")}
                            </td>
                            <td data-native-key="overview-645">{ui.text("overview-646", "—")}</td>
                            <td data-native-key="overview-647">
                              {ui.text(
                                "overview-648",
                                "Rating, on-time %, rejections, quote response time, L1 share, disputes",
                              )}
                            </td>
                          </tr>
                        )}
                        {ui.visible("overview-649") && (
                          <tr
                            data-native-key="overview-649"
                            onClick={(event) => ui.activate("overview-649", event)}
                          >
                            <td data-native-key="overview-650">
                              <b data-native-key="overview-651">
                                {ui.text("overview-652", "Items supplied · quotes")}
                              </b>
                            </td>
                            <td
                              className={ui.className("overview-653", "mono nowrap")}
                              data-native-key="overview-653"
                            >
                              {ui.text("overview-654", "list")}
                            </td>
                            <td data-native-key="overview-655">{ui.text("overview-656", "—")}</td>
                            <td data-native-key="overview-657">
                              {ui.text(
                                "overview-658",
                                "Items from the Zoho item master this vendor quotes for; each quote = price, GST, MOQ, lead time, validity, terms, file — many vendors per item, compared side by side",
                              )}
                            </td>
                          </tr>
                        )}
                      </>,
                    )}
                  </tbody>
                </table>
              </div>
            </div>
            {ui.text("overview-659", "\n    ")}
          </div>
          {ui.text("overview-660", "\n  ")}
        </div>
        {ui.text("overview-661", "\n")}
      </section>
    </div>
  );
}
