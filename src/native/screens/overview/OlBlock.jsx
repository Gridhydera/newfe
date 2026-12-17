export default function OlBlock({ ui }) {
  return (
    <ol style={{ margin: "0", paddingLeft: "18px", display: "grid", gap: "4px" }} data-native-key="overview-17">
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
        {ui.text("overview-110", " — a rejected leave can be appealed and then re-approved (CR-31).")}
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
        {ui.text("overview-116", " — admin page that pushes announcements to the app, email and WhatsApp (CR-32).")}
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
  )
}
