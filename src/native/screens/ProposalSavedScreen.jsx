// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function ProposalSavedScreen({ ui }) {
  return (
    <div className="native-document native-proposal" data-native-screen="proposal-saved">
      <div
        className={ui.className("proposal-saved-1", "app-shell")}
        id={"shell"}
        data-native-key="proposal-saved-1"
      >
        {ui.text("proposal-saved-2", "\n  ")}
        <aside
          className={ui.className("proposal-saved-3", "app-side")}
          aria-label={"Grid"}
          data-native-key="proposal-saved-3"
        >
          {ui.text("proposal-saved-4", "\n    ")}
          <span className={ui.className("proposal-saved-5", "brand")} data-native-key="proposal-saved-5">
            <span
              className={ui.className("proposal-saved-6", "brand-logo")}
              role={"img"}
              aria-label={"Clear Energy"}
              data-native-key="proposal-saved-6"
              onClick={(event) => ui.activate("proposal-saved-6", event)}
            ></span>
          </span>
          {ui.text("proposal-saved-7", "\n    ")}
          <nav
            className={ui.className("proposal-saved-8", "app-nav")}
            aria-label={"Proposal builder"}
            data-native-key="proposal-saved-8"
          >
            {ui.text("proposal-saved-9", "\n      ")}
            <div
              className={ui.className("proposal-saved-10", "nav-group")}
              data-native-key="proposal-saved-10"
            >
              <h6 data-native-key="proposal-saved-11">{ui.text("proposal-saved-12", "Proposals")}</h6>
              {ui.text("proposal-saved-13", "\n        ")}
              <button
                className={ui.className("proposal-saved-14", "nav-item")}
                type={"button"}
                data-tab={"new"}
                aria-selected={"false"}
                data-native-key="proposal-saved-14"
                onClick={(event) => ui.activate("proposal-saved-14", event)}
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
                  data-native-key="proposal-saved-15"
                >
                  <path d={"M6 2h8l6 6v14H6z"} data-native-key="proposal-saved-16"></path>
                  <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="proposal-saved-17"></path>
                </svg>
                {ui.text("proposal-saved-18", "New proposal")}
              </button>
              {ui.text("proposal-saved-19", "\n        ")}
              <button
                className={ui.className("proposal-saved-20", "nav-item")}
                type={"button"}
                data-tab={"saved"}
                aria-selected={"true"}
                data-native-key="proposal-saved-20"
                onClick={(event) => ui.activate("proposal-saved-20", event)}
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
                  data-native-key="proposal-saved-21"
                >
                  <path
                    d={"M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"}
                    data-native-key="proposal-saved-22"
                  ></path>
                </svg>
                {ui.text("proposal-saved-23", "Saved proposals")}
                <span
                  className={ui.className("proposal-saved-24", "cnt")}
                  data-saved-count={""}
                  data-native-key="proposal-saved-24"
                  onClick={(event) => ui.activate("proposal-saved-24", event)}
                >
                  {ui.text("proposal-saved-25", "0")}
                </span>
              </button>
              {ui.text("proposal-saved-26", "\n      ")}
            </div>
            {ui.text("proposal-saved-27", "\n      ")}
            <div
              className={ui.className("proposal-saved-28", "nav-group")}
              data-native-key="proposal-saved-28"
            >
              <h6 data-native-key="proposal-saved-29">{ui.text("proposal-saved-30", "Admin")}</h6>
              {ui.text("proposal-saved-31", "\n        ")}
              <button
                className={ui.className("proposal-saved-32", "nav-item")}
                type={"button"}
                data-tab={"prices"}
                aria-selected={"false"}
                data-native-key="proposal-saved-32"
                onClick={(event) => ui.activate("proposal-saved-32", event)}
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
                  data-native-key="proposal-saved-33"
                >
                  <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="proposal-saved-34"></path>
                </svg>
                {ui.text("proposal-saved-35", "Monthly prices")}
              </button>
              {ui.text("proposal-saved-36", "\n      ")}
            </div>
            {ui.text("proposal-saved-37", "\n    ")}
          </nav>
          {ui.text("proposal-saved-38", "\n    ")}
          <div className={ui.className("proposal-saved-39", "side-foot")} data-native-key="proposal-saved-39">
            {ui.text("proposal-saved-40", "Clear Energy · Proposal builder")}
          </div>
          {ui.text("proposal-saved-41", "\n  ")}
        </aside>
        {ui.text("proposal-saved-42", "\n\n  ")}
        <div className={ui.className("proposal-saved-43", "app-main")} data-native-key="proposal-saved-43">
          {ui.text("proposal-saved-44", "\n    ")}
          <header className={ui.className("proposal-saved-45", "topbar")} data-native-key="proposal-saved-45">
            {ui.text("proposal-saved-46", "\n      ")}
            <span
              className={ui.className("proposal-saved-47", "brand-mark")}
              role={"img"}
              aria-label={"Clear Energy"}
              id={"topMark"}
              hidden={true}
              data-native-key="proposal-saved-47"
              onClick={(event) => ui.activate("proposal-saved-47", event)}
            ></span>
            {ui.text("proposal-saved-48", "\n      ")}
            <div data-native-key="proposal-saved-49">
              <div
                className={ui.className("proposal-saved-50", "crumb")}
                id={"crumb"}
                data-native-key="proposal-saved-50"
              >
                {ui.text("proposal-saved-51", "Workspace › ")}
                <b data-native-key="proposal-saved-52">{ui.text("proposal-saved-53", "Proposals")}</b>
              </div>
              <h1 id={"pageTitle"} data-native-key="proposal-saved-54">
                {ui.heading("proposal-saved-55", "Proposal builder")}
              </h1>
            </div>
            {ui.text("proposal-saved-56", "\n      ")}
            <div className={ui.className("proposal-saved-57", "t-right")} data-native-key="proposal-saved-57">
              {ui.text("proposal-saved-58", "\n        ")}
              <div
                className={ui.className("proposal-saved-59", "seg")}
                role={"tablist"}
                aria-label={"Sections"}
                id={"topTabs"}
                hidden={true}
                data-native-key="proposal-saved-59"
                onClick={(event) => ui.activate("proposal-saved-59", event)}
              >
                {ui.text("proposal-saved-60", "\n          ")}
                <button
                  role={"tab"}
                  type={"button"}
                  data-tab={"new"}
                  aria-selected={"false"}
                  data-native-key="proposal-saved-61"
                  onClick={(event) => ui.activate("proposal-saved-61", event)}
                >
                  {ui.text("proposal-saved-62", "New proposal")}
                </button>
                {ui.text("proposal-saved-63", "\n          ")}
                <button
                  role={"tab"}
                  type={"button"}
                  data-tab={"saved"}
                  aria-selected={"true"}
                  data-native-key="proposal-saved-64"
                  onClick={(event) => ui.activate("proposal-saved-64", event)}
                >
                  {ui.text("proposal-saved-65", "Saved ")}
                  <span
                    className={ui.className("proposal-saved-66", "cnt")}
                    data-saved-count={""}
                    data-native-key="proposal-saved-66"
                    onClick={(event) => ui.activate("proposal-saved-66", event)}
                  >
                    {ui.text("proposal-saved-67", "0")}
                  </span>
                </button>
                {ui.text("proposal-saved-68", "\n          ")}
                <button
                  role={"tab"}
                  type={"button"}
                  data-tab={"prices"}
                  aria-selected={"false"}
                  data-native-key="proposal-saved-69"
                  onClick={(event) => ui.activate("proposal-saved-69", event)}
                >
                  {ui.text("proposal-saved-70", "Monthly prices")}
                </button>
                {ui.text("proposal-saved-71", "\n        ")}
              </div>
              {ui.text("proposal-saved-72", "\n      ")}
            </div>
            {ui.text("proposal-saved-73", "\n    ")}
          </header>
          {ui.text("proposal-saved-74", "\n\n    ")}
          <div className={ui.className("proposal-saved-75", "content")} data-native-key="proposal-saved-75">
            {ui.text("proposal-saved-76", "\n      ")}
            {ui.text("proposal-saved-78", "\n      ")}
            <section
              id={"view-new"}
              role={"tabpanel"}
              hidden={true}
              data-native-key="proposal-saved-79"
              onClick={(event) => ui.activate("proposal-saved-79", event)}
            >
              {ui.text("proposal-saved-80", "\n        ")}
              <div
                className={ui.className("proposal-saved-81", "callout info")}
                id={"leadBar"}
                hidden={true}
                style={{ marginBottom: "14px" }}
                data-native-key="proposal-saved-81"
              >
                <span id={"leadBarText"} data-native-key="proposal-saved-82"></span>
                <button
                  className={ui.className("proposal-saved-83", "btn small")}
                  id={"leadBarClose"}
                  type={"button"}
                  data-native-key="proposal-saved-83"
                  onClick={(event) => ui.activate("proposal-saved-83", event)}
                >
                  {ui.text("proposal-saved-84", "Dismiss")}
                </button>
              </div>
              {ui.text("proposal-saved-85", "\n        ")}
              <div
                className={ui.className("proposal-saved-86", "callout")}
                id={"exampleBar"}
                style={{ marginBottom: "14px" }}
                data-native-key="proposal-saved-86"
              >
                <span id={"exampleText"} data-native-key="proposal-saved-87">
                  {ui.text(
                    "proposal-saved-88",
                    "Example filled in: KNR Constructions Limited. Replace with your customer’s details.",
                  )}
                </span>
                <button
                  className={ui.className("proposal-saved-89", "btn small")}
                  id={"clearForm"}
                  type={"button"}
                  data-native-key="proposal-saved-89"
                  onClick={(event) => ui.activate("proposal-saved-89", event)}
                >
                  {ui.text("proposal-saved-90", "Start blank")}
                </button>
              </div>
              {ui.text("proposal-saved-91", "\n        ")}
              <div className={ui.className("proposal-saved-92", "grid")} data-native-key="proposal-saved-92">
                {ui.text("proposal-saved-93", "\n          ")}
                <form
                  id={"form"}
                  autoComplete={"off"}
                  noValidate={true}
                  data-native-key="proposal-saved-94"
                  onSubmit={(event) => ui.submit("proposal-saved-94", event)}
                >
                  {ui.text("proposal-saved-95", "\n            ")}
                  <fieldset
                    className={ui.className("proposal-saved-96", "card v11box")}
                    data-native-key="proposal-saved-96"
                  >
                    {ui.text("proposal-saved-97", "\n              ")}
                    <legend
                      className={ui.className("proposal-saved-98", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="proposal-saved-98"
                    >
                      <b data-native-key="proposal-saved-99">{ui.text("proposal-saved-100", "Customer")}</b>
                      <small data-native-key="proposal-saved-101">
                        {ui.text("proposal-saved-102", "shown on the cover and throughout")}
                      </small>
                      <button
                        type={"button"}
                        className={ui.className("proposal-saved-103", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="proposal-saved-103"
                        onClick={(event) => ui.activate("proposal-saved-103", event)}
                      ></button>
                    </legend>
                    {ui.text("proposal-saved-104", "\n              ")}
                    <div
                      className={ui.className("proposal-saved-105", "row")}
                      data-native-key="proposal-saved-105"
                    >
                      {ui.text("proposal-saved-106", "\n                ")}
                      <label
                        className={ui.className("proposal-saved-107", "f span2")}
                        data-native-key="proposal-saved-107"
                      >
                        <span data-native-key="proposal-saved-108">
                          {ui.text("proposal-saved-109", "Company name")}
                        </span>
                        <input
                          type={"text"}
                          id={"company"}
                          placeholder={"e.g. KNR Constructions Limited"}
                          data-native-key="proposal-saved-110"
                          value={ui.value("proposal-saved-110", "")}
                          onChange={(event) => ui.change("proposal-saved-110", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-saved-111", "\n                ")}
                      <label
                        className={ui.className("proposal-saved-112", "f")}
                        data-native-key="proposal-saved-112"
                      >
                        <span data-native-key="proposal-saved-113">
                          {ui.text("proposal-saved-114", "Short name used in the text")}
                        </span>
                        <input
                          type={"text"}
                          id={"shortName"}
                          placeholder={"e.g. KNR"}
                          data-native-key="proposal-saved-115"
                          value={ui.value("proposal-saved-115", "")}
                          onChange={(event) => ui.change("proposal-saved-115", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-saved-116", "\n                ")}
                      <label
                        className={ui.className("proposal-saved-117", "f")}
                        data-native-key="proposal-saved-117"
                      >
                        <span data-native-key="proposal-saved-118">
                          {ui.text("proposal-saved-119", "Kind attention ")}
                          <i data-native-key="proposal-saved-120">
                            {ui.text("proposal-saved-121", "(name, designation)")}
                          </i>
                        </span>
                        <input
                          type={"text"}
                          id={"attention"}
                          placeholder={"Mr. A. Sridhar Reddy, DGM – Mechanical"}
                          data-native-key="proposal-saved-122"
                          value={ui.value("proposal-saved-122", "")}
                          onChange={(event) => ui.change("proposal-saved-122", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-saved-123", "\n                ")}
                      <label
                        className={ui.className("proposal-saved-124", "f span2")}
                        data-native-key="proposal-saved-124"
                      >
                        <span data-native-key="proposal-saved-125">
                          {ui.text("proposal-saved-126", "Address")}
                        </span>
                        <input
                          type={"text"}
                          id={"address"}
                          placeholder={"Plot No., area, city PIN, state"}
                          data-native-key="proposal-saved-127"
                          value={ui.value("proposal-saved-127", "")}
                          onChange={(event) => ui.change("proposal-saved-127", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-saved-128", "\n              ")}
                    </div>
                    {ui.text("proposal-saved-129", "\n              ")}
                    <div
                      className={ui.className("proposal-saved-130", "row")}
                      data-native-key="proposal-saved-130"
                    >
                      {ui.text("proposal-saved-131", "\n                ")}
                      <div
                        className={ui.className("proposal-saved-132", "f span2")}
                        data-native-key="proposal-saved-132"
                      >
                        <span data-native-key="proposal-saved-133">
                          {ui.text("proposal-saved-134", "Customer logo ")}
                          <i data-native-key="proposal-saved-135">
                            {ui.text("proposal-saved-136", "(PNG or JPG, optional)")}
                          </i>
                        </span>
                        {ui.text("proposal-saved-137", "\n                  ")}
                        <div
                          className={ui.className("proposal-saved-138", "logo-drop")}
                          data-native-key="proposal-saved-138"
                        >
                          {ui.text("proposal-saved-139", "\n                    ")}
                          <div
                            className={ui.className("proposal-saved-140", "logo-box")}
                            id={"logoBox"}
                            data-native-key="proposal-saved-140"
                          >
                            <em data-native-key="proposal-saved-141">
                              {ui.text("proposal-saved-142", "No logo")}
                            </em>
                          </div>
                          {ui.text("proposal-saved-143", "\n                    ")}
                          <label
                            className={ui.className("proposal-saved-144", "btn small")}
                            htmlFor={"logoFile"}
                            data-native-key="proposal-saved-144"
                          >
                            {ui.text("proposal-saved-145", "Upload logo")}
                          </label>
                          {ui.text("proposal-saved-146", "\n                    ")}
                          <input
                            type={"file"}
                            id={"logoFile"}
                            accept={"image/png,image/jpeg,image/webp"}
                            hidden={true}
                            data-native-key="proposal-saved-147"
                            onChange={(event) => ui.file("proposal-saved-147", event.target.files)}
                          />
                          {ui.text("proposal-saved-148", "\n                    ")}
                          <button
                            className={ui.className("proposal-saved-149", "btn small ghost")}
                            type={"button"}
                            id={"logoRemove"}
                            hidden={true}
                            data-native-key="proposal-saved-149"
                            onClick={(event) => ui.activate("proposal-saved-149", event)}
                          >
                            {ui.text("proposal-saved-150", "Remove")}
                          </button>
                          {ui.text("proposal-saved-151", "\n                  ")}
                        </div>
                        {ui.text("proposal-saved-152", "\n                ")}
                      </div>
                      {ui.text("proposal-saved-153", "\n              ")}
                    </div>
                    {ui.text("proposal-saved-154", "\n            ")}
                  </fieldset>
                  {ui.text("proposal-saved-155", "\n\n            ")}
                  <fieldset
                    className={ui.className("proposal-saved-156", "card v11box")}
                    data-native-key="proposal-saved-156"
                  >
                    {ui.text("proposal-saved-157", "\n              ")}
                    <legend
                      className={ui.className("proposal-saved-158", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="proposal-saved-158"
                    >
                      <b data-native-key="proposal-saved-159">{ui.text("proposal-saved-160", "Plant")}</b>
                      <small data-native-key="proposal-saved-161">
                        {ui.text("proposal-saved-162", "industry sets the wording · equipment optional")}
                      </small>
                      <button
                        type={"button"}
                        className={ui.className("proposal-saved-163", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="proposal-saved-163"
                        onClick={(event) => ui.activate("proposal-saved-163", event)}
                      ></button>
                    </legend>
                    {ui.text("proposal-saved-164", "\n              ")}
                    <div
                      className={ui.className("proposal-saved-165", "row")}
                      data-native-key="proposal-saved-165"
                    >
                      {ui.text("proposal-saved-166", "\n                ")}
                      <label
                        className={ui.className("proposal-saved-167", "f")}
                        data-native-key="proposal-saved-167"
                      >
                        <span data-native-key="proposal-saved-168">
                          {ui.text("proposal-saved-169", "Industry (plant type)")}
                        </span>
                        <select
                          id={"industry"}
                          data-native-key="proposal-saved-170"
                          value={ui.value("proposal-saved-170", "asphalt")}
                          onChange={(event) => ui.change("proposal-saved-170", event.target.value, event)}
                        >
                          <option data-native-key="proposal-saved-171">
                            {ui.text("proposal-saved-172", "Asphalt / hot mix plant")}
                          </option>
                          <option data-native-key="proposal-saved-173">
                            {ui.text("proposal-saved-174", "Hot-dip galvanizing")}
                          </option>
                          <option data-native-key="proposal-saved-175">
                            {ui.text("proposal-saved-176", "Pharmaceuticals & bulk drugs")}
                          </option>
                          <option data-native-key="proposal-saved-177">
                            {ui.text("proposal-saved-178", "Food processing")}
                          </option>
                          <option data-native-key="proposal-saved-179">
                            {ui.text("proposal-saved-180", "Bakery & biscuits")}
                          </option>
                          <option data-native-key="proposal-saved-181">
                            {ui.text("proposal-saved-182", "Dairy")}
                          </option>
                          <option data-native-key="proposal-saved-183">
                            {ui.text("proposal-saved-184", "Edible oil refinery / solvent extraction")}
                          </option>
                          <option data-native-key="proposal-saved-185">
                            {ui.text("proposal-saved-186", "Textiles, dyeing & processing")}
                          </option>
                          <option data-native-key="proposal-saved-187">
                            {ui.text("proposal-saved-188", "Chemicals, dyes & paints")}
                          </option>
                          <option data-native-key="proposal-saved-189">
                            {ui.text("proposal-saved-190", "Powder coating & paint shops")}
                          </option>
                          <option data-native-key="proposal-saved-191">
                            {ui.text("proposal-saved-192", "Forging & heat treatment")}
                          </option>
                          <option data-native-key="proposal-saved-193">
                            {ui.text("proposal-saved-194", "Foundry")}
                          </option>
                          <option data-native-key="proposal-saved-195">
                            {ui.text("proposal-saved-196", "Steel re-rolling mill")}
                          </option>
                          <option data-native-key="proposal-saved-197">
                            {ui.text("proposal-saved-198", "Aluminium & non-ferrous")}
                          </option>
                          <option data-native-key="proposal-saved-199">
                            {ui.text("proposal-saved-200", "Ceramics, tiles & sanitaryware")}
                          </option>
                          <option data-native-key="proposal-saved-201">
                            {ui.text("proposal-saved-202", "Glass")}
                          </option>
                          <option data-native-key="proposal-saved-203">
                            {ui.text("proposal-saved-204", "Rubber & tyre")}
                          </option>
                          <option data-native-key="proposal-saved-205">
                            {ui.text("proposal-saved-206", "Paper & corrugated packaging")}
                          </option>
                          <option data-native-key="proposal-saved-207">
                            {ui.text("proposal-saved-208", "Distillery & brewery")}
                          </option>
                          <option data-native-key="proposal-saved-209">
                            {ui.text("proposal-saved-210", "Hotels, hospitals & laundries")}
                          </option>
                          <option data-native-key="proposal-saved-211">
                            {ui.text("proposal-saved-212", "Agro processing (rice, spices, tea, seeds)")}
                          </option>
                          <option data-native-key="proposal-saved-213">
                            {ui.text("proposal-saved-214", "Plastics & PVC")}
                          </option>
                          <option data-native-key="proposal-saved-215">
                            {ui.text("proposal-saved-216", "Other industry (type it)")}
                          </option>
                        </select>
                      </label>
                      {ui.text("proposal-saved-217", "\n                ")}
                      <label
                        className={ui.className("proposal-saved-218", "f")}
                        id={"industryOtherWrap"}
                        hidden={true}
                        data-native-key="proposal-saved-218"
                      >
                        <span data-native-key="proposal-saved-219">
                          {ui.text("proposal-saved-220", "Industry name ")}
                          <i data-native-key="proposal-saved-221">
                            {ui.text("proposal-saved-222", "(optional)")}
                          </i>
                        </span>
                        <input
                          type={"text"}
                          id={"industryOther"}
                          placeholder={"e.g. Asbestos sheet manufacturing"}
                          data-native-key="proposal-saved-223"
                          value={ui.value("proposal-saved-223", "")}
                          onChange={(event) => ui.change("proposal-saved-223", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-saved-224", "\n                ")}
                      <label
                        className={ui.className("proposal-saved-225", "f")}
                        id={"plantTypeWrap"}
                        data-native-key="proposal-saved-225"
                      >
                        <span data-native-key="proposal-saved-226">
                          {ui.text("proposal-saved-227", "Plant type ")}
                          <i data-native-key="proposal-saved-228">
                            {ui.text("proposal-saved-229", "(optional)")}
                          </i>
                        </span>
                        <select
                          id={"plantType"}
                          data-native-key="proposal-saved-230"
                          value={ui.value("proposal-saved-230", "")}
                          onChange={(event) => ui.change("proposal-saved-230", event.target.value, event)}
                        >
                          <option data-native-key="proposal-saved-231">
                            {ui.text("proposal-saved-232", "Not specified")}
                          </option>
                          <option data-native-key="proposal-saved-233">
                            {ui.text("proposal-saved-234", "Batch Mix")}
                          </option>
                          <option data-native-key="proposal-saved-235">
                            {ui.text("proposal-saved-236", "Drum Mix")}
                          </option>
                        </select>
                      </label>
                      {ui.text("proposal-saved-237", "\n              ")}
                    </div>
                    {ui.text("proposal-saved-238", "\n              ")}
                    <div
                      className={ui.className("proposal-saved-239", "f")}
                      style={{ marginTop: "12px" }}
                      data-native-key="proposal-saved-239"
                    >
                      <span data-native-key="proposal-saved-240">
                        {ui.text("proposal-saved-241", "Fuel the plant runs on today")}
                      </span>
                      {ui.text("proposal-saved-242", "\n                ")}
                      <div
                        className={ui.className("proposal-saved-243", "segs")}
                        id={"fuelSegs"}
                        data-native-key="proposal-saved-243"
                      >
                        {ui.text("proposal-saved-244", "\n                  ")}
                        <label
                          className={ui.className("proposal-saved-245", "seg")}
                          data-native-key="proposal-saved-245"
                        >
                          <input
                            type={"radio"}
                            name={"fuel"}
                            data-native-key="proposal-saved-246"
                            checked={ui.checked("proposal-saved-246", false)}
                            onChange={(event) => ui.change("proposal-saved-246", event.target.checked, event)}
                          />
                          {ui.text("proposal-saved-247", "Furnace oil ")}
                          <small data-native-key="proposal-saved-248">
                            {ui.text("proposal-saved-249", "FO")}
                          </small>
                        </label>
                        {ui.text("proposal-saved-250", "\n                  ")}
                        <label
                          className={ui.className("proposal-saved-251", "seg")}
                          data-native-key="proposal-saved-251"
                        >
                          <input
                            type={"radio"}
                            name={"fuel"}
                            data-native-key="proposal-saved-252"
                            checked={ui.checked("proposal-saved-252", false)}
                            onChange={(event) => ui.change("proposal-saved-252", event.target.checked, event)}
                          />
                          {ui.text("proposal-saved-253", "Light diesel oil ")}
                          <small data-native-key="proposal-saved-254">
                            {ui.text("proposal-saved-255", "LDO")}
                          </small>
                        </label>
                        {ui.text("proposal-saved-256", "\n                  ")}
                        <label
                          className={ui.className("proposal-saved-257", "seg")}
                          data-native-key="proposal-saved-257"
                        >
                          <input
                            type={"radio"}
                            name={"fuel"}
                            data-native-key="proposal-saved-258"
                            checked={ui.checked("proposal-saved-258", false)}
                            onChange={(event) => ui.change("proposal-saved-258", event.target.checked, event)}
                          />
                          {ui.text("proposal-saved-259", "High speed diesel ")}
                          <small data-native-key="proposal-saved-260">
                            {ui.text("proposal-saved-261", "HSD")}
                          </small>
                        </label>
                        {ui.text("proposal-saved-262", "\n                  ")}
                        <label
                          className={ui.className("proposal-saved-263", "seg")}
                          data-native-key="proposal-saved-263"
                        >
                          <input
                            type={"radio"}
                            name={"fuel"}
                            data-native-key="proposal-saved-264"
                            checked={ui.checked("proposal-saved-264", false)}
                            onChange={(event) => ui.change("proposal-saved-264", event.target.checked, event)}
                          />
                          {ui.text("proposal-saved-265", "Tyre oil ")}
                          <small data-native-key="proposal-saved-266">
                            {ui.text("proposal-saved-267", "sold as LDO")}
                          </small>
                        </label>
                        {ui.text("proposal-saved-268", "\n                ")}
                      </div>
                      {ui.text("proposal-saved-269", "\n              ")}
                    </div>
                    {ui.text("proposal-saved-270", "\n              ")}
                    <div
                      className={ui.className("proposal-saved-271", "f")}
                      style={{ marginTop: "14px" }}
                      data-native-key="proposal-saved-271"
                    >
                      <span data-native-key="proposal-saved-272">
                        {ui.text("proposal-saved-273", "Equipment being converted ")}
                        <i data-native-key="proposal-saved-274">
                          {ui.text(
                            "proposal-saved-275",
                            "(none listed → the proposal says “process heating equipment”)",
                          )}
                        </i>
                      </span>
                      {ui.text("proposal-saved-276", "\n                ")}
                      <div
                        className={ui.className("proposal-saved-277", "tablewrap")}
                        data-native-key="proposal-saved-277"
                      >
                        {ui.text("proposal-saved-278", "\n                  ")}
                        <table
                          className={ui.className("proposal-saved-279", "grid-t eqt")}
                          id={"eqTable"}
                          data-native-key="proposal-saved-279"
                        >
                          {ui.text("proposal-saved-280", "\n                    ")}
                          <thead data-native-key="proposal-saved-281">
                            <tr
                              data-native-key="proposal-saved-282"
                              onClick={(event) => ui.activate("proposal-saved-282", event)}
                            >
                              <th
                                data-native-key="proposal-saved-283"
                                onClick={(event) => ui.activate("proposal-saved-283", event)}
                              >
                                {ui.text("proposal-saved-284", "Equipment")}
                              </th>
                              <th
                                style={{ width: "62px" }}
                                data-native-key="proposal-saved-285"
                                onClick={(event) => ui.activate("proposal-saved-285", event)}
                              >
                                {ui.text("proposal-saved-286", "Qty")}
                              </th>
                              <th
                                style={{ width: "92px" }}
                                data-native-key="proposal-saved-287"
                                onClick={(event) => ui.activate("proposal-saved-287", event)}
                              >
                                {ui.text("proposal-saved-288", "Capacity")}
                              </th>
                              <th
                                style={{ width: "116px" }}
                                data-native-key="proposal-saved-289"
                                onClick={(event) => ui.activate("proposal-saved-289", event)}
                              >
                                {ui.text("proposal-saved-290", "Unit")}
                              </th>
                              <th
                                style={{ width: "118px" }}
                                data-native-key="proposal-saved-291"
                                onClick={(event) => ui.activate("proposal-saved-291", event)}
                              >
                                {ui.text("proposal-saved-292", "Make")}
                              </th>
                              <th
                                style={{ width: "100px" }}
                                data-native-key="proposal-saved-293"
                                onClick={(event) => ui.activate("proposal-saved-293", event)}
                              >
                                {ui.text("proposal-saved-294", "Fuel L/day")}
                              </th>
                              <th
                                style={{ width: "40px" }}
                                data-native-key="proposal-saved-295"
                                onClick={(event) => ui.activate("proposal-saved-295", event)}
                              ></th>
                            </tr>
                          </thead>
                          {ui.text("proposal-saved-296", "\n                    ")}
                          <tbody data-native-key="proposal-saved-297">
                            {ui.rows(
                              "proposal-saved-297",
                              <>
                                {ui.visible("proposal-saved-298") && (
                                  <tr
                                    data-i={"0"}
                                    data-native-key="proposal-saved-298"
                                    onClick={(event) => ui.activate("proposal-saved-298", event)}
                                  >
                                    <td data-native-key="proposal-saved-299">
                                      <select
                                        data-k={"eq"}
                                        aria-label={"Equipment 1"}
                                        data-native-key="proposal-saved-300"
                                        value={ui.value("proposal-saved-300", "dryerdrum")}
                                        onChange={(event) =>
                                          ui.change("proposal-saved-300", event.target.value, event)
                                        }
                                      >
                                        <optgroup
                                          label={"Typical for asphalt / hot mix plant"}
                                          data-native-key="proposal-saved-301"
                                        >
                                          <option data-native-key="proposal-saved-302">
                                            {ui.text("proposal-saved-303", "Asphalt dryer drum burner")}
                                          </option>
                                          <option data-native-key="proposal-saved-304">
                                            {ui.text("proposal-saved-305", "Thermic fluid heater")}
                                          </option>
                                          <option data-native-key="proposal-saved-306">
                                            {ui.text("proposal-saved-307", "Bitumen heater / decanter")}
                                          </option>
                                        </optgroup>
                                        <optgroup
                                          label={"Steam and heat transfer"}
                                          data-native-key="proposal-saved-308"
                                        >
                                          <option data-native-key="proposal-saved-309">
                                            {ui.text("proposal-saved-310", "Steam boiler (fire-tube)")}
                                          </option>
                                          <option data-native-key="proposal-saved-311">
                                            {ui.text("proposal-saved-312", "Water-tube boiler")}
                                          </option>
                                          <option data-native-key="proposal-saved-313">
                                            {ui.text("proposal-saved-314", "Coil-type steam generator")}
                                          </option>
                                          <option data-native-key="proposal-saved-315">
                                            {ui.text("proposal-saved-316", "Hot water generator")}
                                          </option>
                                          <option data-native-key="proposal-saved-317">
                                            {ui.text("proposal-saved-318", "Hot air generator")}
                                          </option>
                                        </optgroup>
                                        <optgroup
                                          label={"Furnaces and metal heating"}
                                          data-native-key="proposal-saved-319"
                                        >
                                          <option data-native-key="proposal-saved-320">
                                            {ui.text("proposal-saved-321", "Reheating furnace")}
                                          </option>
                                          <option data-native-key="proposal-saved-322">
                                            {ui.text("proposal-saved-323", "Forging furnace")}
                                          </option>
                                          <option data-native-key="proposal-saved-324">
                                            {ui.text(
                                              "proposal-saved-325",
                                              "Heat-treatment furnace (hardening, annealing, tempering)",
                                            )}
                                          </option>
                                          <option data-native-key="proposal-saved-326">
                                            {ui.text("proposal-saved-327", "Bogie hearth furnace")}
                                          </option>
                                          <option data-native-key="proposal-saved-328">
                                            {ui.text("proposal-saved-329", "Melting furnace")}
                                          </option>
                                          <option data-native-key="proposal-saved-330">
                                            {ui.text("proposal-saved-331", "Crucible furnace")}
                                          </option>
                                          <option data-native-key="proposal-saved-332">
                                            {ui.text("proposal-saved-333", "Rotary furnace")}
                                          </option>
                                          <option data-native-key="proposal-saved-334">
                                            {ui.text("proposal-saved-335", "Holding furnace")}
                                          </option>
                                          <option data-native-key="proposal-saved-336">
                                            {ui.text("proposal-saved-337", "Zinc kettle furnace")}
                                          </option>
                                          <option data-native-key="proposal-saved-338">
                                            {ui.text("proposal-saved-339", "Ladle preheater")}
                                          </option>
                                          <option data-native-key="proposal-saved-340">
                                            {ui.text("proposal-saved-341", "Billet heater")}
                                          </option>
                                        </optgroup>
                                        <optgroup
                                          label={"Kilns, dryers and glass"}
                                          data-native-key="proposal-saved-342"
                                        >
                                          <option data-native-key="proposal-saved-343">
                                            {ui.text(
                                              "proposal-saved-344",
                                              "Kiln (tunnel, roller or shuttle)",
                                            )}
                                          </option>
                                          <option data-native-key="proposal-saved-345">
                                            {ui.text("proposal-saved-346", "Rotary kiln")}
                                          </option>
                                          <option data-native-key="proposal-saved-347">
                                            {ui.text("proposal-saved-348", "Dryer (tray, tunnel or belt)")}
                                          </option>
                                          <option data-native-key="proposal-saved-349">
                                            {ui.text("proposal-saved-350", "Rotary dryer")}
                                          </option>
                                          <option data-native-key="proposal-saved-351">
                                            {ui.text("proposal-saved-352", "Spray dryer")}
                                          </option>
                                          <option data-native-key="proposal-saved-353">
                                            {ui.text("proposal-saved-354", "Glass melting furnace")}
                                          </option>
                                          <option data-native-key="proposal-saved-355">
                                            {ui.text("proposal-saved-356", "Annealing lehr")}
                                          </option>
                                        </optgroup>
                                        <optgroup
                                          label={"Ovens and process heating"}
                                          data-native-key="proposal-saved-357"
                                        >
                                          <option data-native-key="proposal-saved-358">
                                            {ui.text("proposal-saved-359", "Batch oven")}
                                          </option>
                                          <option data-native-key="proposal-saved-360">
                                            {ui.text("proposal-saved-361", "Tunnel oven")}
                                          </option>
                                          <option data-native-key="proposal-saved-362">
                                            {ui.text("proposal-saved-363", "Curing / paint baking oven")}
                                          </option>
                                          <option data-native-key="proposal-saved-364">
                                            {ui.text("proposal-saved-365", "Drying oven")}
                                          </option>
                                          <option data-native-key="proposal-saved-366">
                                            {ui.text("proposal-saved-367", "Continuous fryer")}
                                          </option>
                                          <option data-native-key="proposal-saved-368">
                                            {ui.text("proposal-saved-369", "Stenter")}
                                          </option>
                                          <option data-native-key="proposal-saved-370">
                                            {ui.text("proposal-saved-371", "Singeing machine")}
                                          </option>
                                          <option data-native-key="proposal-saved-372">
                                            {ui.text("proposal-saved-373", "Reactor heating")}
                                          </option>
                                          <option data-native-key="proposal-saved-374">
                                            {ui.text("proposal-saved-375", "Pre-treatment tank heating")}
                                          </option>
                                          <option data-native-key="proposal-saved-376">
                                            {ui.text("proposal-saved-377", "Tank / bath heating")}
                                          </option>
                                          <option data-native-key="proposal-saved-378">
                                            {ui.text("proposal-saved-379", "Incinerator / thermal oxidiser")}
                                          </option>
                                        </optgroup>
                                        <optgroup
                                          label={"Not in the list"}
                                          data-native-key="proposal-saved-380"
                                        >
                                          <option data-native-key="proposal-saved-381">
                                            {ui.text("proposal-saved-382", "Other equipment (type it)")}
                                          </option>
                                        </optgroup>
                                      </select>
                                      <input
                                        type={"text"}
                                        data-k={"other"}
                                        placeholder={"Name the equipment"}
                                        aria-label={"Equipment name 1"}
                                        hidden={true}
                                        data-native-key="proposal-saved-383"
                                        value={ui.value("proposal-saved-383", "")}
                                        onChange={(event) =>
                                          ui.change("proposal-saved-383", event.target.value, event)
                                        }
                                      />
                                    </td>
                                    <td data-native-key="proposal-saved-384">
                                      <input
                                        type={"number"}
                                        data-k={"qty"}
                                        placeholder={"1"}
                                        min={"0"}
                                        step={"any"}
                                        inputMode={"decimal"}
                                        aria-label={"Quantity 1"}
                                        data-native-key="proposal-saved-385"
                                        value={ui.value("proposal-saved-385", "")}
                                        onChange={(event) =>
                                          ui.change("proposal-saved-385", event.target.value, event)
                                        }
                                      />
                                    </td>
                                    <td data-native-key="proposal-saved-386">
                                      <input
                                        type={"number"}
                                        data-k={"cap"}
                                        placeholder={"optional"}
                                        min={"0"}
                                        step={"any"}
                                        inputMode={"decimal"}
                                        aria-label={"Capacity 1"}
                                        data-native-key="proposal-saved-387"
                                        value={ui.value("proposal-saved-387", "")}
                                        onChange={(event) =>
                                          ui.change("proposal-saved-387", event.target.value, event)
                                        }
                                      />
                                    </td>
                                    <td data-native-key="proposal-saved-388">
                                      <input
                                        type={"text"}
                                        data-k={"unit"}
                                        placeholder={"TPH"}
                                        aria-label={"Unit 1"}
                                        list={"unitList"}
                                        data-native-key="proposal-saved-389"
                                        value={ui.value("proposal-saved-389", "")}
                                        onChange={(event) =>
                                          ui.change("proposal-saved-389", event.target.value, event)
                                        }
                                      />
                                    </td>
                                    <td data-native-key="proposal-saved-390">
                                      <input
                                        type={"text"}
                                        data-k={"make"}
                                        placeholder={"optional"}
                                        aria-label={"Make 1"}
                                        data-native-key="proposal-saved-391"
                                        value={ui.value("proposal-saved-391", "")}
                                        onChange={(event) =>
                                          ui.change("proposal-saved-391", event.target.value, event)
                                        }
                                      />
                                    </td>
                                    <td data-native-key="proposal-saved-392">
                                      <input
                                        type={"number"}
                                        data-k={"lpd"}
                                        placeholder={"optional"}
                                        min={"0"}
                                        step={"any"}
                                        inputMode={"decimal"}
                                        aria-label={"Fuel use litres per day 1"}
                                        data-native-key="proposal-saved-393"
                                        value={ui.value("proposal-saved-393", "")}
                                        onChange={(event) =>
                                          ui.change("proposal-saved-393", event.target.value, event)
                                        }
                                      />
                                    </td>
                                    <td data-native-key="proposal-saved-394">
                                      <button
                                        type={"button"}
                                        className={ui.className(
                                          "proposal-saved-395",
                                          "btn small ghost danger",
                                        )}
                                        title={"Remove equipment"}
                                        data-rmeq={"0"}
                                        aria-label={"Remove equipment 1"}
                                        data-native-key="proposal-saved-395"
                                        onClick={(event) => ui.activate("proposal-saved-395", event)}
                                      >
                                        {ui.text("proposal-saved-396", "✕")}
                                      </button>
                                    </td>
                                  </tr>
                                )}
                              </>,
                            )}
                          </tbody>
                          {ui.text("proposal-saved-397", "\n                  ")}
                        </table>
                        {ui.text("proposal-saved-398", "\n                ")}
                      </div>
                      {ui.text("proposal-saved-399", "\n                ")}
                      <div
                        className={ui.className("proposal-saved-400", "actions")}
                        style={{ marginTop: "8px" }}
                        data-native-key="proposal-saved-400"
                      >
                        <button
                          className={ui.className("proposal-saved-401", "btn small")}
                          type={"button"}
                          id={"eqAdd"}
                          data-native-key="proposal-saved-401"
                          onClick={(event) => ui.activate("proposal-saved-401", event)}
                        >
                          {ui.text("proposal-saved-402", "Add equipment")}
                        </button>
                        <span
                          className={ui.className("proposal-saved-403", "hint")}
                          id={"eqHint"}
                          data-native-key="proposal-saved-403"
                        ></span>
                      </div>
                      {ui.text("proposal-saved-404", "\n              ")}
                    </div>
                    {ui.text("proposal-saved-405", "\n              ")}
                    <datalist id={"unitList"} data-native-key="proposal-saved-406">
                      <option data-native-key="proposal-saved-407"></option>
                      <option data-native-key="proposal-saved-408"></option>
                      <option data-native-key="proposal-saved-409"></option>
                      <option data-native-key="proposal-saved-410"></option>
                      <option data-native-key="proposal-saved-411"></option>
                      <option data-native-key="proposal-saved-412"></option>
                      <option data-native-key="proposal-saved-413"></option>
                      <option data-native-key="proposal-saved-414"></option>
                    </datalist>
                    {ui.text("proposal-saved-415", "\n              ")}
                    <div
                      className={ui.className("proposal-saved-416", "row")}
                      id={"mobileWrap"}
                      style={{ marginTop: "10px" }}
                      data-native-key="proposal-saved-416"
                    >
                      <label
                        className={ui.className("proposal-saved-417", "check f span2")}
                        data-native-key="proposal-saved-417"
                      >
                        <input
                          type={"checkbox"}
                          id={"mobile"}
                          data-native-key="proposal-saved-418"
                          checked={ui.checked("proposal-saved-418", false)}
                          onChange={(event) => ui.change("proposal-saved-418", event.target.checked, event)}
                        />
                        {ui.text("proposal-saved-419", " ")}
                        <span data-native-key="proposal-saved-420">
                          {ui.text("proposal-saved-421", "Plant moves between project sites ")}
                          <span
                            className={ui.className("proposal-saved-422", "muted")}
                            data-native-key="proposal-saved-422"
                          >
                            {ui.text("proposal-saved-423", "(adds the relocation clause; zero capex only)")}
                          </span>
                        </span>
                      </label>
                    </div>
                    {ui.text("proposal-saved-424", "\n            ")}
                  </fieldset>
                  {ui.text("proposal-saved-425", "\n\n            ")}
                  <fieldset
                    className={ui.className("proposal-saved-426", "card v11box")}
                    data-native-key="proposal-saved-426"
                  >
                    {ui.text("proposal-saved-427", "\n              ")}
                    <legend
                      className={ui.className("proposal-saved-428", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="proposal-saved-428"
                    >
                      <b data-native-key="proposal-saved-429">{ui.text("proposal-saved-430", "Operation")}</b>
                      <small data-native-key="proposal-saved-431">
                        {ui.text("proposal-saved-432", "litres of the present fuel")}
                      </small>
                      <button
                        type={"button"}
                        className={ui.className("proposal-saved-433", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="proposal-saved-433"
                        onClick={(event) => ui.activate("proposal-saved-433", event)}
                      ></button>
                    </legend>
                    {ui.text("proposal-saved-434", "\n              ")}
                    <div
                      className={ui.className("proposal-saved-435", "row three")}
                      data-native-key="proposal-saved-435"
                    >
                      {ui.text("proposal-saved-436", "\n                ")}
                      <label
                        className={ui.className("proposal-saved-437", "f")}
                        data-native-key="proposal-saved-437"
                      >
                        <span data-native-key="proposal-saved-438">
                          {ui.text("proposal-saved-439", "Operating hours per day")}
                        </span>
                        <input
                          type={"number"}
                          id={"hours"}
                          min={"1"}
                          max={"24"}
                          step={"0.5"}
                          inputMode={"decimal"}
                          data-native-key="proposal-saved-440"
                          value={ui.value("proposal-saved-440", "")}
                          onChange={(event) => ui.change("proposal-saved-440", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-saved-441", "\n                ")}
                      <label
                        className={ui.className("proposal-saved-442", "f")}
                        data-native-key="proposal-saved-442"
                      >
                        <span data-native-key="proposal-saved-443">
                          {ui.text("proposal-saved-444", "Daily consumption (litres)")}
                        </span>
                        <input
                          type={"number"}
                          id={"dailyL"}
                          min={"1"}
                          step={"1"}
                          inputMode={"decimal"}
                          data-native-key="proposal-saved-445"
                          value={ui.value("proposal-saved-445", "")}
                          onChange={(event) => ui.change("proposal-saved-445", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-saved-446", "\n                ")}
                      <label
                        className={ui.className("proposal-saved-447", "f")}
                        data-native-key="proposal-saved-447"
                      >
                        <span data-native-key="proposal-saved-448">
                          {ui.text("proposal-saved-449", "Monthly consumption (litres)")}
                        </span>
                        <input
                          type={"number"}
                          id={"monthlyL"}
                          min={"1"}
                          step={"1"}
                          inputMode={"decimal"}
                          data-native-key="proposal-saved-450"
                          value={ui.value("proposal-saved-450", "")}
                          onChange={(event) => ui.change("proposal-saved-450", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-saved-451", "\n              ")}
                    </div>
                    {ui.text("proposal-saved-452", "\n              ")}
                    <div
                      className={ui.className("proposal-saved-453", "derived")}
                      id={"derived"}
                      data-native-key="proposal-saved-453"
                    >
                      <b data-native-key="proposal-saved-454">{ui.text("proposal-saved-455", "700")}</b>
                      {ui.text("proposal-saved-456", " L/hr  ·  ")}
                      <b data-native-key="proposal-saved-457">{ui.text("proposal-saved-458", "30")}</b>
                      {ui.text("proposal-saved-459", " days a month  ·  LPG ")}
                      <b data-native-key="proposal-saved-460">{ui.text("proposal-saved-461", "476")}</b>
                      {ui.text("proposal-saved-462", " kg/hr at 0.68 kg per litre")}
                    </div>
                    {ui.text("proposal-saved-463", "\n            ")}
                  </fieldset>
                  {ui.text("proposal-saved-464", "\n\n            ")}
                  <fieldset
                    className={ui.className("proposal-saved-465", "card v11box")}
                    data-native-key="proposal-saved-465"
                  >
                    {ui.text("proposal-saved-466", "\n              ")}
                    <legend
                      className={ui.className("proposal-saved-467", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="proposal-saved-467"
                    >
                      <b data-native-key="proposal-saved-468">
                        {ui.text("proposal-saved-469", "Commercial")}
                      </b>
                      <button
                        type={"button"}
                        className={ui.className("proposal-saved-470", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="proposal-saved-470"
                        onClick={(event) => ui.activate("proposal-saved-470", event)}
                      ></button>
                    </legend>
                    {ui.text("proposal-saved-471", "\n              ")}
                    <div
                      className={ui.className("proposal-saved-472", "f")}
                      data-native-key="proposal-saved-472"
                    >
                      <span data-native-key="proposal-saved-473">
                        {ui.text("proposal-saved-474", "Commercial model")}
                      </span>
                      {ui.text("proposal-saved-475", "\n                ")}
                      <div
                        className={ui.className("proposal-saved-476", "segs")}
                        id={"modelSegs"}
                        data-native-key="proposal-saved-476"
                      >
                        {ui.text("proposal-saved-477", "\n                  ")}
                        <label
                          className={ui.className("proposal-saved-478", "seg")}
                          data-native-key="proposal-saved-478"
                        >
                          <input
                            type={"radio"}
                            name={"model"}
                            data-native-key="proposal-saved-479"
                            checked={ui.checked("proposal-saved-479", true)}
                            onChange={(event) => ui.change("proposal-saved-479", event.target.checked, event)}
                          />
                          {ui.text("proposal-saved-480", "Zero capex ")}
                          <small data-native-key="proposal-saved-481">
                            {ui.text("proposal-saved-482", "Clear Energy funds, 7-year LPG offtake")}
                          </small>
                        </label>
                        {ui.text("proposal-saved-483", "\n                  ")}
                        <label
                          className={ui.className("proposal-saved-484", "seg")}
                          data-native-key="proposal-saved-484"
                        >
                          <input
                            type={"radio"}
                            name={"model"}
                            data-native-key="proposal-saved-485"
                            checked={ui.checked("proposal-saved-485", false)}
                            onChange={(event) => ui.change("proposal-saved-485", event.target.checked, event)}
                          />
                          {ui.text("proposal-saved-486", "Customer pays ")}
                          <small data-native-key="proposal-saved-487">
                            {ui.text("proposal-saved-488", "EPC project price")}
                          </small>
                        </label>
                        {ui.text("proposal-saved-489", "\n                ")}
                      </div>
                      {ui.text("proposal-saved-490", "\n              ")}
                    </div>
                    {ui.text("proposal-saved-491", "\n              ")}
                    <div
                      className={ui.className("proposal-saved-492", "row three")}
                      style={{ marginTop: "12px" }}
                      data-native-key="proposal-saved-492"
                    >
                      {ui.text("proposal-saved-493", "\n                ")}
                      <label
                        className={ui.className("proposal-saved-494", "f")}
                        data-native-key="proposal-saved-494"
                      >
                        <span data-native-key="proposal-saved-495">
                          {ui.text("proposal-saved-496", "Customer’s fuel price, ₹/L ")}
                          <i data-native-key="proposal-saved-497">
                            {ui.text("proposal-saved-498", "(optional)")}
                          </i>
                        </span>
                        <input
                          type={"number"}
                          id={"customerPrice"}
                          min={"0"}
                          step={"0.01"}
                          inputMode={"decimal"}
                          placeholder={"e.g. 58"}
                          data-native-key="proposal-saved-499"
                          value={ui.value("proposal-saved-499", "")}
                          onChange={(event) => ui.change("proposal-saved-499", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-saved-500", "\n                ")}
                      <label
                        className={ui.className("proposal-saved-501", "f")}
                        data-native-key="proposal-saved-501"
                      >
                        <span data-native-key="proposal-saved-502">
                          {ui.text("proposal-saved-503", "LPG discount, ₹/kg ")}
                          <i data-native-key="proposal-saved-504">
                            {ui.text("proposal-saved-505", "(calculation only)")}
                          </i>
                        </span>
                        <input
                          type={"number"}
                          id={"discount"}
                          min={"0"}
                          step={"0.01"}
                          inputMode={"decimal"}
                          data-native-key="proposal-saved-506"
                          value={ui.value("proposal-saved-506", "")}
                          onChange={(event) => ui.change("proposal-saved-506", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-saved-507", "\n                ")}
                      <label
                        className={ui.className("proposal-saved-508", "f")}
                        data-native-key="proposal-saved-508"
                      >
                        <span data-native-key="proposal-saved-509">
                          {ui.text("proposal-saved-510", "Installation, working days")}
                        </span>
                        <input
                          type={"number"}
                          id={"installDays"}
                          min={"1"}
                          step={"1"}
                          inputMode={"numeric"}
                          data-native-key="proposal-saved-511"
                          value={ui.value("proposal-saved-511", "")}
                          onChange={(event) => ui.change("proposal-saved-511", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-saved-512", "\n              ")}
                    </div>
                    {ui.text("proposal-saved-513", "\n              ")}
                    <div
                      className={ui.className("proposal-saved-514", "row")}
                      id={"epcWrap"}
                      hidden={true}
                      data-native-key="proposal-saved-514"
                    >
                      {ui.text("proposal-saved-515", "\n                ")}
                      <label
                        className={ui.className("proposal-saved-516", "f span2")}
                        data-native-key="proposal-saved-516"
                      >
                        <span data-native-key="proposal-saved-517">
                          {ui.text("proposal-saved-518", "Payment terms ")}
                          <i data-native-key="proposal-saved-519">
                            {ui.text(
                              "proposal-saved-520",
                              "(blank = “to be agreed with the purchase order”)",
                            )}
                          </i>
                        </span>
                        <input
                          type={"text"}
                          id={"payTerms"}
                          placeholder={"e.g. 40% advance with PO, 50% on delivery, 10% on commissioning"}
                          data-native-key="proposal-saved-521"
                          value={ui.value("proposal-saved-521", "")}
                          onChange={(event) => ui.change("proposal-saved-521", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-saved-522", "\n                ")}
                      <label
                        className={ui.className("proposal-saved-523", "f")}
                        data-native-key="proposal-saved-523"
                      >
                        <span data-native-key="proposal-saved-524">
                          {ui.text("proposal-saved-525", "Warranty ")}
                          <i data-native-key="proposal-saved-526">
                            {ui.text("proposal-saved-527", "(optional)")}
                          </i>
                        </span>
                        <input
                          type={"text"}
                          id={"warranty"}
                          placeholder={"e.g. 12 months from commissioning"}
                          data-native-key="proposal-saved-528"
                          value={ui.value("proposal-saved-528", "")}
                          onChange={(event) => ui.change("proposal-saved-528", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-saved-529", "\n                ")}
                      <label
                        className={ui.className("proposal-saved-530", "f")}
                        data-native-key="proposal-saved-530"
                      >
                        <span data-native-key="proposal-saved-531">
                          {ui.text("proposal-saved-532", "Validity of offer ")}
                          <i data-native-key="proposal-saved-533">
                            {ui.text("proposal-saved-534", "(optional)")}
                          </i>
                        </span>
                        <input
                          type={"text"}
                          id={"validity"}
                          placeholder={"e.g. 30 days"}
                          data-native-key="proposal-saved-535"
                          value={ui.value("proposal-saved-535", "")}
                          onChange={(event) => ui.change("proposal-saved-535", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-saved-536", "\n              ")}
                    </div>
                    {ui.text("proposal-saved-537", "\n              ")}
                    <p
                      className={ui.className("proposal-saved-538", "hint")}
                      style={{ margin: "8px 0 0" }}
                      data-native-key="proposal-saved-538"
                    >
                      {ui.text(
                        "proposal-saved-539",
                        "The discount lowers the LPG price used in every saving. The files show only the resulting LPG price: no discount column, no “less ₹12”, no HPCL figure beside it.",
                      )}
                    </p>
                    {ui.text("proposal-saved-540", "\n            ")}
                  </fieldset>
                  {ui.text("proposal-saved-541", "\n\n            ")}
                  <fieldset
                    className={ui.className("proposal-saved-542", "card v11box")}
                    data-native-key="proposal-saved-542"
                  >
                    {ui.text("proposal-saved-543", "\n              ")}
                    <legend
                      className={ui.className("proposal-saved-544", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="proposal-saved-544"
                    >
                      <b data-native-key="proposal-saved-545">
                        {ui.text("proposal-saved-546", "Equipment & cost")}
                      </b>
                      <small data-native-key="proposal-saved-547">
                        {ui.text("proposal-saved-548", "scope, section 7 table, project value")}
                      </small>
                      <button
                        type={"button"}
                        className={ui.className("proposal-saved-549", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="proposal-saved-549"
                        onClick={(event) => ui.activate("proposal-saved-549", event)}
                      ></button>
                    </legend>
                    {ui.text("proposal-saved-550", "\n              ")}
                    <div
                      className={ui.className("proposal-saved-551", "row three")}
                      data-native-key="proposal-saved-551"
                    >
                      {ui.text("proposal-saved-552", "\n                ")}
                      <label
                        className={ui.className("proposal-saved-553", "f")}
                        data-native-key="proposal-saved-553"
                      >
                        <span data-native-key="proposal-saved-554">
                          {ui.text("proposal-saved-555", "Cylinders in the gas bank ")}
                          <i data-native-key="proposal-saved-556">
                            {ui.text("proposal-saved-557", "(425 kg · blank = from capacity)")}
                          </i>
                        </span>
                        <input
                          type={"number"}
                          id={"cylinders"}
                          min={"1"}
                          max={"40"}
                          step={"1"}
                          inputMode={"numeric"}
                          placeholder={"18"}
                          data-native-key="proposal-saved-558"
                          value={ui.value("proposal-saved-558", "")}
                          onChange={(event) => ui.change("proposal-saved-558", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-saved-559", "\n                ")}
                      <label
                        className={ui.className("proposal-saved-560", "f")}
                        data-native-key="proposal-saved-560"
                      >
                        <span data-native-key="proposal-saved-561">
                          {ui.text("proposal-saved-562", "Vaporisers ")}
                          <i data-native-key="proposal-saved-563">
                            {ui.text("proposal-saved-564", "(250 kg/hr each · blank = from capacity)")}
                          </i>
                        </span>
                        <input
                          type={"number"}
                          id={"vaporisers"}
                          min={"0"}
                          max={"12"}
                          step={"1"}
                          inputMode={"numeric"}
                          placeholder={"3"}
                          data-native-key="proposal-saved-565"
                          value={ui.value("proposal-saved-565", "")}
                          onChange={(event) => ui.change("proposal-saved-565", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-saved-566", "\n                ")}
                      <label
                        className={ui.className("proposal-saved-567", "f")}
                        data-native-key="proposal-saved-567"
                      >
                        <span data-native-key="proposal-saved-568">
                          {ui.text("proposal-saved-569", "Area to be provided ")}
                          <i data-native-key="proposal-saved-570">
                            {ui.text("proposal-saved-571", "(blank = from capacity)")}
                          </i>
                        </span>
                        <input
                          type={"text"}
                          id={"area"}
                          placeholder={"25 m × 6 m"}
                          data-native-key="proposal-saved-572"
                          value={ui.value("proposal-saved-572", "")}
                          onChange={(event) => ui.change("proposal-saved-572", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-saved-573", "\n                ")}
                      <label
                        className={ui.className("proposal-saved-574", "f span2")}
                        style={{ gridColumn: "1/-1" }}
                        data-native-key="proposal-saved-574"
                      >
                        <span data-native-key="proposal-saved-575">
                          {ui.text("proposal-saved-576", "Burner description for the scope ")}
                          <i data-native-key="proposal-saved-577">
                            {ui.text("proposal-saved-578", "(blank = standard text)")}
                          </i>
                        </span>
                        <textarea
                          id={"burnerText"}
                          rows={"2"}
                          placeholder={
                            "TBR FGR 16 A.C.250 with flue gas recirculation… (standard asphalt text)"
                          }
                          data-native-key="proposal-saved-579"
                          value={ui.value("proposal-saved-579", "")}
                          onChange={(event) => ui.change("proposal-saved-579", event.target.value, event)}
                        ></textarea>
                      </label>
                      {ui.text("proposal-saved-580", "\n              ")}
                    </div>
                    {ui.text("proposal-saved-581", "\n              ")}
                    <p
                      className={ui.className("proposal-saved-582", "hint")}
                      id={"kitHint"}
                      style={{ margin: "6px 0 10px" }}
                      data-native-key="proposal-saved-582"
                    >
                      {ui.text(
                        "proposal-saved-583",
                        "Blank uses the sizing below: 18 cylinders in 9 manifolds and 3 vaporisers. The list below starts from these; fill in the amounts marked in amber.",
                      )}
                    </p>
                    {ui.text("proposal-saved-584", "\n              ")}
                    <div
                      className={ui.className("proposal-saved-585", "sizing v11box")}
                      id={"sizing"}
                      aria-live={"polite"}
                      data-native-key="proposal-saved-585"
                    >
                      {ui.text("proposal-saved-586", "\n                ")}
                      <div
                        className={ui.className("proposal-saved-587", "sz-head v11h")}
                        aria-expanded={"true"}
                        tabIndex={"0"}
                        data-native-key="proposal-saved-587"
                      >
                        <b data-native-key="proposal-saved-588">
                          {ui.text("proposal-saved-589", "Installation sizing from plant capacity")}
                        </b>
                        <span
                          className={ui.className("proposal-saved-590", "hint")}
                          id={"szBasis"}
                          data-native-key="proposal-saved-590"
                        >
                          {ui.text(
                            "proposal-saved-591",
                            "From the consumption entered: 476 kg/hr of LPG over 10 hours a day. Cylinders capped at 18 to stay under 8,000 kg connected storage (no explosives licence).",
                          )}
                        </span>
                        <button
                          className={ui.className("proposal-saved-592", "btn small")}
                          type={"button"}
                          id={"szUse"}
                          data-native-key="proposal-saved-592"
                          onClick={(event) => ui.activate("proposal-saved-592", event)}
                        >
                          {ui.text("proposal-saved-593", "Use these numbers")}
                        </button>
                        <button
                          type={"button"}
                          className={ui.className("proposal-saved-594", "v11chev")}
                          aria-label={"Fold or open this box"}
                          tabIndex={"-1"}
                          data-native-key="proposal-saved-594"
                          onClick={(event) => ui.activate("proposal-saved-594", event)}
                        ></button>
                      </div>
                      {ui.text("proposal-saved-595", "\n                ")}
                      <div
                        className={ui.className("proposal-saved-596", "sz-tiles")}
                        id={"szTiles"}
                        data-native-key="proposal-saved-596"
                      >
                        <div
                          className={ui.className("proposal-saved-597", "sz-tile")}
                          data-native-key="proposal-saved-597"
                        >
                          <b data-native-key="proposal-saved-598">
                            {ui.text("proposal-saved-599", "160 TPH")}
                          </b>
                          <span data-native-key="proposal-saved-600">
                            {ui.text("proposal-saved-601", "plant capacity")}
                          </span>
                        </div>
                        <div
                          className={ui.className("proposal-saved-602", "sz-tile")}
                          data-native-key="proposal-saved-602"
                        >
                          <b data-native-key="proposal-saved-603">
                            {ui.text("proposal-saved-604", "476 kg/hr")}
                          </b>
                          <span data-native-key="proposal-saved-605">
                            {ui.text("proposal-saved-606", "LPG draw")}
                          </span>
                        </div>
                        <div
                          className={ui.className("proposal-saved-607", "sz-tile")}
                          data-native-key="proposal-saved-607"
                        >
                          <b data-native-key="proposal-saved-608">{ui.text("proposal-saved-609", "9")}</b>
                          <span data-native-key="proposal-saved-610">
                            {ui.text("proposal-saved-611", "manifolds · 2 × 425 kg each")}
                          </span>
                        </div>
                        <div
                          className={ui.className("proposal-saved-612", "sz-tile")}
                          data-native-key="proposal-saved-612"
                        >
                          <b data-native-key="proposal-saved-613">{ui.text("proposal-saved-614", "18")}</b>
                          <span data-native-key="proposal-saved-615">
                            {ui.text("proposal-saved-616", "cylinders · 7,650 kg storage · 2 days basis")}
                          </span>
                        </div>
                        <div
                          className={ui.className("proposal-saved-617", "sz-tile")}
                          data-native-key="proposal-saved-617"
                        >
                          <b data-native-key="proposal-saved-618">{ui.text("proposal-saved-619", "3")}</b>
                          <span data-native-key="proposal-saved-620">
                            {ui.text("proposal-saved-621", "vaporisers · 2 duty + 1 standby")}
                          </span>
                        </div>
                        <div
                          className={ui.className("proposal-saved-622", "sz-tile")}
                          data-native-key="proposal-saved-622"
                        >
                          <b data-native-key="proposal-saved-623">
                            {ui.text("proposal-saved-624", "13 m × 6 m")}
                          </b>
                          <span data-native-key="proposal-saved-625">
                            {ui.text("proposal-saved-626", "gas bank footprint · 78 sqm")}
                          </span>
                        </div>
                        <div
                          className={ui.className("proposal-saved-627", "sz-tile")}
                          data-native-key="proposal-saved-627"
                        >
                          <b data-native-key="proposal-saved-628">
                            {ui.text("proposal-saved-629", "25 m × 6 m")}
                          </b>
                          <span data-native-key="proposal-saved-630">
                            {ui.text("proposal-saved-631", "area to be provided · 150 sqm")}
                          </span>
                        </div>
                        <div
                          className={ui.className("proposal-saved-632", "sz-tile")}
                          data-native-key="proposal-saved-632"
                        >
                          <b data-native-key="proposal-saved-633">
                            {ui.text("proposal-saved-634", "1.6 days")}
                          </b>
                          <span data-native-key="proposal-saved-635">
                            {ui.text("proposal-saved-636", "LPG in the bank at full draw")}
                          </span>
                        </div>
                      </div>
                      {ui.text("proposal-saved-637", "\n              ")}
                    </div>
                    {ui.text("proposal-saved-638", "\n              ")}
                    <div
                      className={ui.className("proposal-saved-639", "tablewrap")}
                      data-native-key="proposal-saved-639"
                    >
                      {ui.text("proposal-saved-640", "\n                ")}
                      <table
                        className={ui.className("proposal-saved-641", "grid-t boq")}
                        id={"boqTable"}
                        data-native-key="proposal-saved-641"
                      >
                        {ui.text("proposal-saved-642", "\n                  ")}
                        <thead data-native-key="proposal-saved-643">
                          <tr
                            data-native-key="proposal-saved-644"
                            onClick={(event) => ui.activate("proposal-saved-644", event)}
                          >
                            <th
                              data-native-key="proposal-saved-645"
                              onClick={(event) => ui.activate("proposal-saved-645", event)}
                            >
                              {ui.text("proposal-saved-646", "Item and description")}
                            </th>
                            <th
                              style={{ width: "96px" }}
                              data-native-key="proposal-saved-647"
                              onClick={(event) => ui.activate("proposal-saved-647", event)}
                            >
                              {ui.text("proposal-saved-648", "Quantity")}
                            </th>
                            <th
                              style={{ width: "128px" }}
                              data-native-key="proposal-saved-649"
                              onClick={(event) => ui.activate("proposal-saved-649", event)}
                            >
                              {ui.text("proposal-saved-650", "Amount ₹ ")}
                              <span
                                style={{ textTransform: "none", letterSpacing: "0" }}
                                data-native-key="proposal-saved-651"
                              >
                                {ui.text("proposal-saved-652", "(before GST)")}
                              </span>
                            </th>
                            <th
                              style={{ width: "78px" }}
                              data-native-key="proposal-saved-653"
                              onClick={(event) => ui.activate("proposal-saved-653", event)}
                            >
                              {ui.text("proposal-saved-654", "GST")}
                            </th>
                            <th
                              style={{ width: "40px" }}
                              data-native-key="proposal-saved-655"
                              onClick={(event) => ui.activate("proposal-saved-655", event)}
                            ></th>
                          </tr>
                        </thead>
                        {ui.text("proposal-saved-656", "\n                  ")}
                        <tbody data-native-key="proposal-saved-657">
                          {ui.rows(
                            "proposal-saved-657",
                            <>
                              {ui.visible("proposal-saved-658") && (
                                <tr
                                  className={ui.className("proposal-saved-658", "")}
                                  data-native-key="proposal-saved-658"
                                  onClick={(event) => ui.activate("proposal-saved-658", event)}
                                >
                                  <td data-native-key="proposal-saved-659">
                                    <textarea
                                      data-k={"item"}
                                      rows={"1"}
                                      aria-label={"Item 1"}
                                      style={{ height: "34px" }}
                                      data-native-key="proposal-saved-660"
                                      value={ui.value("proposal-saved-660", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-660", event.target.value, event)
                                      }
                                    ></textarea>
                                  </td>
                                  <td data-native-key="proposal-saved-661">
                                    <input
                                      type={"text"}
                                      data-k={"qty"}
                                      aria-label={"Quantity 1"}
                                      data-native-key="proposal-saved-662"
                                      value={ui.value("proposal-saved-662", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-662", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-saved-663">
                                    <input
                                      type={"number"}
                                      step={"0.01"}
                                      min={"0"}
                                      inputMode={"decimal"}
                                      placeholder={"0"}
                                      data-k={"amount"}
                                      aria-label={"Amount 1"}
                                      data-native-key="proposal-saved-664"
                                      value={ui.value("proposal-saved-664", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-664", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-saved-665">
                                    <select
                                      data-k={"gst"}
                                      aria-label={"GST 1"}
                                      data-native-key="proposal-saved-666"
                                      value={ui.value("proposal-saved-666", "18")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-666", event.target.value, event)
                                      }
                                    >
                                      <option data-native-key="proposal-saved-667">
                                        {ui.text("proposal-saved-668", "18%")}
                                      </option>
                                      <option data-native-key="proposal-saved-669">
                                        {ui.text("proposal-saved-670", "5%")}
                                      </option>
                                    </select>
                                  </td>
                                  <td data-native-key="proposal-saved-671">
                                    <button
                                      type={"button"}
                                      className={ui.className("proposal-saved-672", "btn small ghost danger")}
                                      title={"Remove line"}
                                      aria-label={"Remove line 1"}
                                      data-rm={"0"}
                                      data-native-key="proposal-saved-672"
                                      onClick={(event) => ui.activate("proposal-saved-672", event)}
                                    >
                                      {ui.text("proposal-saved-673", "✕")}
                                    </button>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("proposal-saved-674") && (
                                <tr
                                  className={ui.className("proposal-saved-674", "")}
                                  data-native-key="proposal-saved-674"
                                  onClick={(event) => ui.activate("proposal-saved-674", event)}
                                >
                                  <td data-native-key="proposal-saved-675">
                                    <textarea
                                      data-k={"item"}
                                      rows={"1"}
                                      aria-label={"Item 2"}
                                      style={{ height: "34px" }}
                                      data-native-key="proposal-saved-676"
                                      value={ui.value("proposal-saved-676", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-676", event.target.value, event)
                                      }
                                    ></textarea>
                                  </td>
                                  <td data-native-key="proposal-saved-677">
                                    <input
                                      type={"text"}
                                      data-k={"qty"}
                                      aria-label={"Quantity 2"}
                                      data-native-key="proposal-saved-678"
                                      value={ui.value("proposal-saved-678", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-678", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-saved-679">
                                    <input
                                      type={"number"}
                                      step={"0.01"}
                                      min={"0"}
                                      inputMode={"decimal"}
                                      placeholder={"0"}
                                      data-k={"amount"}
                                      aria-label={"Amount 2"}
                                      data-native-key="proposal-saved-680"
                                      value={ui.value("proposal-saved-680", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-680", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-saved-681">
                                    <select
                                      data-k={"gst"}
                                      aria-label={"GST 2"}
                                      data-native-key="proposal-saved-682"
                                      value={ui.value("proposal-saved-682", "18")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-682", event.target.value, event)
                                      }
                                    >
                                      <option data-native-key="proposal-saved-683">
                                        {ui.text("proposal-saved-684", "18%")}
                                      </option>
                                      <option data-native-key="proposal-saved-685">
                                        {ui.text("proposal-saved-686", "5%")}
                                      </option>
                                    </select>
                                  </td>
                                  <td data-native-key="proposal-saved-687">
                                    <button
                                      type={"button"}
                                      className={ui.className("proposal-saved-688", "btn small ghost danger")}
                                      title={"Remove line"}
                                      aria-label={"Remove line 2"}
                                      data-rm={"1"}
                                      data-native-key="proposal-saved-688"
                                      onClick={(event) => ui.activate("proposal-saved-688", event)}
                                    >
                                      {ui.text("proposal-saved-689", "✕")}
                                    </button>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("proposal-saved-690") && (
                                <tr
                                  className={ui.className("proposal-saved-690", "")}
                                  data-native-key="proposal-saved-690"
                                  onClick={(event) => ui.activate("proposal-saved-690", event)}
                                >
                                  <td data-native-key="proposal-saved-691">
                                    <textarea
                                      data-k={"item"}
                                      rows={"1"}
                                      aria-label={"Item 3"}
                                      style={{ height: "34px" }}
                                      data-native-key="proposal-saved-692"
                                      value={ui.value("proposal-saved-692", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-692", event.target.value, event)
                                      }
                                    ></textarea>
                                  </td>
                                  <td data-native-key="proposal-saved-693">
                                    <input
                                      type={"text"}
                                      data-k={"qty"}
                                      aria-label={"Quantity 3"}
                                      data-native-key="proposal-saved-694"
                                      value={ui.value("proposal-saved-694", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-694", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-saved-695">
                                    <input
                                      type={"number"}
                                      step={"0.01"}
                                      min={"0"}
                                      inputMode={"decimal"}
                                      placeholder={"0"}
                                      data-k={"amount"}
                                      aria-label={"Amount 3"}
                                      data-native-key="proposal-saved-696"
                                      value={ui.value("proposal-saved-696", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-696", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-saved-697">
                                    <select
                                      data-k={"gst"}
                                      aria-label={"GST 3"}
                                      data-native-key="proposal-saved-698"
                                      value={ui.value("proposal-saved-698", "18")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-698", event.target.value, event)
                                      }
                                    >
                                      <option data-native-key="proposal-saved-699">
                                        {ui.text("proposal-saved-700", "18%")}
                                      </option>
                                      <option data-native-key="proposal-saved-701">
                                        {ui.text("proposal-saved-702", "5%")}
                                      </option>
                                    </select>
                                  </td>
                                  <td data-native-key="proposal-saved-703">
                                    <button
                                      type={"button"}
                                      className={ui.className("proposal-saved-704", "btn small ghost danger")}
                                      title={"Remove line"}
                                      aria-label={"Remove line 3"}
                                      data-rm={"2"}
                                      data-native-key="proposal-saved-704"
                                      onClick={(event) => ui.activate("proposal-saved-704", event)}
                                    >
                                      {ui.text("proposal-saved-705", "✕")}
                                    </button>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("proposal-saved-706") && (
                                <tr
                                  className={ui.className("proposal-saved-706", "")}
                                  data-native-key="proposal-saved-706"
                                  onClick={(event) => ui.activate("proposal-saved-706", event)}
                                >
                                  <td data-native-key="proposal-saved-707">
                                    <textarea
                                      data-k={"item"}
                                      rows={"1"}
                                      aria-label={"Item 4"}
                                      style={{ height: "34px" }}
                                      data-native-key="proposal-saved-708"
                                      value={ui.value("proposal-saved-708", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-708", event.target.value, event)
                                      }
                                    ></textarea>
                                  </td>
                                  <td data-native-key="proposal-saved-709">
                                    <input
                                      type={"text"}
                                      data-k={"qty"}
                                      aria-label={"Quantity 4"}
                                      data-native-key="proposal-saved-710"
                                      value={ui.value("proposal-saved-710", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-710", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-saved-711">
                                    <input
                                      type={"number"}
                                      step={"0.01"}
                                      min={"0"}
                                      inputMode={"decimal"}
                                      placeholder={"0"}
                                      data-k={"amount"}
                                      aria-label={"Amount 4"}
                                      data-native-key="proposal-saved-712"
                                      value={ui.value("proposal-saved-712", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-712", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-saved-713">
                                    <select
                                      data-k={"gst"}
                                      aria-label={"GST 4"}
                                      data-native-key="proposal-saved-714"
                                      value={ui.value("proposal-saved-714", "18")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-714", event.target.value, event)
                                      }
                                    >
                                      <option data-native-key="proposal-saved-715">
                                        {ui.text("proposal-saved-716", "18%")}
                                      </option>
                                      <option data-native-key="proposal-saved-717">
                                        {ui.text("proposal-saved-718", "5%")}
                                      </option>
                                    </select>
                                  </td>
                                  <td data-native-key="proposal-saved-719">
                                    <button
                                      type={"button"}
                                      className={ui.className("proposal-saved-720", "btn small ghost danger")}
                                      title={"Remove line"}
                                      aria-label={"Remove line 4"}
                                      data-rm={"3"}
                                      data-native-key="proposal-saved-720"
                                      onClick={(event) => ui.activate("proposal-saved-720", event)}
                                    >
                                      {ui.text("proposal-saved-721", "✕")}
                                    </button>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("proposal-saved-722") && (
                                <tr
                                  className={ui.className("proposal-saved-722", "")}
                                  data-native-key="proposal-saved-722"
                                  onClick={(event) => ui.activate("proposal-saved-722", event)}
                                >
                                  <td data-native-key="proposal-saved-723">
                                    <textarea
                                      data-k={"item"}
                                      rows={"1"}
                                      aria-label={"Item 5"}
                                      style={{ height: "34px" }}
                                      data-native-key="proposal-saved-724"
                                      value={ui.value("proposal-saved-724", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-724", event.target.value, event)
                                      }
                                    ></textarea>
                                  </td>
                                  <td data-native-key="proposal-saved-725">
                                    <input
                                      type={"text"}
                                      data-k={"qty"}
                                      aria-label={"Quantity 5"}
                                      data-native-key="proposal-saved-726"
                                      value={ui.value("proposal-saved-726", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-726", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-saved-727">
                                    <input
                                      type={"number"}
                                      step={"0.01"}
                                      min={"0"}
                                      inputMode={"decimal"}
                                      placeholder={"0"}
                                      data-k={"amount"}
                                      aria-label={"Amount 5"}
                                      data-native-key="proposal-saved-728"
                                      value={ui.value("proposal-saved-728", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-728", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-saved-729">
                                    <select
                                      data-k={"gst"}
                                      aria-label={"GST 5"}
                                      data-native-key="proposal-saved-730"
                                      value={ui.value("proposal-saved-730", "18")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-730", event.target.value, event)
                                      }
                                    >
                                      <option data-native-key="proposal-saved-731">
                                        {ui.text("proposal-saved-732", "18%")}
                                      </option>
                                      <option data-native-key="proposal-saved-733">
                                        {ui.text("proposal-saved-734", "5%")}
                                      </option>
                                    </select>
                                  </td>
                                  <td data-native-key="proposal-saved-735">
                                    <button
                                      type={"button"}
                                      className={ui.className("proposal-saved-736", "btn small ghost danger")}
                                      title={"Remove line"}
                                      aria-label={"Remove line 5"}
                                      data-rm={"4"}
                                      data-native-key="proposal-saved-736"
                                      onClick={(event) => ui.activate("proposal-saved-736", event)}
                                    >
                                      {ui.text("proposal-saved-737", "✕")}
                                    </button>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("proposal-saved-738") && (
                                <tr
                                  className={ui.className("proposal-saved-738", "")}
                                  data-native-key="proposal-saved-738"
                                  onClick={(event) => ui.activate("proposal-saved-738", event)}
                                >
                                  <td data-native-key="proposal-saved-739">
                                    <textarea
                                      data-k={"item"}
                                      rows={"1"}
                                      aria-label={"Item 6"}
                                      style={{ height: "34px" }}
                                      data-native-key="proposal-saved-740"
                                      value={ui.value("proposal-saved-740", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-740", event.target.value, event)
                                      }
                                    ></textarea>
                                  </td>
                                  <td data-native-key="proposal-saved-741">
                                    <input
                                      type={"text"}
                                      data-k={"qty"}
                                      aria-label={"Quantity 6"}
                                      data-native-key="proposal-saved-742"
                                      value={ui.value("proposal-saved-742", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-742", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-saved-743">
                                    <input
                                      type={"number"}
                                      step={"0.01"}
                                      min={"0"}
                                      inputMode={"decimal"}
                                      placeholder={"0"}
                                      data-k={"amount"}
                                      aria-label={"Amount 6"}
                                      data-native-key="proposal-saved-744"
                                      value={ui.value("proposal-saved-744", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-744", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-saved-745">
                                    <select
                                      data-k={"gst"}
                                      aria-label={"GST 6"}
                                      data-native-key="proposal-saved-746"
                                      value={ui.value("proposal-saved-746", "18")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-746", event.target.value, event)
                                      }
                                    >
                                      <option data-native-key="proposal-saved-747">
                                        {ui.text("proposal-saved-748", "18%")}
                                      </option>
                                      <option data-native-key="proposal-saved-749">
                                        {ui.text("proposal-saved-750", "5%")}
                                      </option>
                                    </select>
                                  </td>
                                  <td data-native-key="proposal-saved-751">
                                    <button
                                      type={"button"}
                                      className={ui.className("proposal-saved-752", "btn small ghost danger")}
                                      title={"Remove line"}
                                      aria-label={"Remove line 6"}
                                      data-rm={"5"}
                                      data-native-key="proposal-saved-752"
                                      onClick={(event) => ui.activate("proposal-saved-752", event)}
                                    >
                                      {ui.text("proposal-saved-753", "✕")}
                                    </button>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("proposal-saved-754") && (
                                <tr
                                  className={ui.className("proposal-saved-754", "")}
                                  data-native-key="proposal-saved-754"
                                  onClick={(event) => ui.activate("proposal-saved-754", event)}
                                >
                                  <td data-native-key="proposal-saved-755">
                                    <textarea
                                      data-k={"item"}
                                      rows={"1"}
                                      aria-label={"Item 7"}
                                      style={{ height: "34px" }}
                                      data-native-key="proposal-saved-756"
                                      value={ui.value("proposal-saved-756", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-756", event.target.value, event)
                                      }
                                    ></textarea>
                                  </td>
                                  <td data-native-key="proposal-saved-757">
                                    <input
                                      type={"text"}
                                      data-k={"qty"}
                                      aria-label={"Quantity 7"}
                                      data-native-key="proposal-saved-758"
                                      value={ui.value("proposal-saved-758", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-758", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-saved-759">
                                    <input
                                      type={"number"}
                                      step={"0.01"}
                                      min={"0"}
                                      inputMode={"decimal"}
                                      placeholder={"0"}
                                      data-k={"amount"}
                                      aria-label={"Amount 7"}
                                      data-native-key="proposal-saved-760"
                                      value={ui.value("proposal-saved-760", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-760", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-saved-761">
                                    <select
                                      data-k={"gst"}
                                      aria-label={"GST 7"}
                                      data-native-key="proposal-saved-762"
                                      value={ui.value("proposal-saved-762", "18")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-762", event.target.value, event)
                                      }
                                    >
                                      <option data-native-key="proposal-saved-763">
                                        {ui.text("proposal-saved-764", "18%")}
                                      </option>
                                      <option data-native-key="proposal-saved-765">
                                        {ui.text("proposal-saved-766", "5%")}
                                      </option>
                                    </select>
                                  </td>
                                  <td data-native-key="proposal-saved-767">
                                    <button
                                      type={"button"}
                                      className={ui.className("proposal-saved-768", "btn small ghost danger")}
                                      title={"Remove line"}
                                      aria-label={"Remove line 7"}
                                      data-rm={"6"}
                                      data-native-key="proposal-saved-768"
                                      onClick={(event) => ui.activate("proposal-saved-768", event)}
                                    >
                                      {ui.text("proposal-saved-769", "✕")}
                                    </button>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("proposal-saved-770") && (
                                <tr
                                  className={ui.className("proposal-saved-770", "")}
                                  data-native-key="proposal-saved-770"
                                  onClick={(event) => ui.activate("proposal-saved-770", event)}
                                >
                                  <td data-native-key="proposal-saved-771">
                                    <textarea
                                      data-k={"item"}
                                      rows={"1"}
                                      aria-label={"Item 8"}
                                      style={{ height: "34px" }}
                                      data-native-key="proposal-saved-772"
                                      value={ui.value("proposal-saved-772", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-772", event.target.value, event)
                                      }
                                    ></textarea>
                                  </td>
                                  <td data-native-key="proposal-saved-773">
                                    <input
                                      type={"text"}
                                      data-k={"qty"}
                                      aria-label={"Quantity 8"}
                                      data-native-key="proposal-saved-774"
                                      value={ui.value("proposal-saved-774", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-774", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-saved-775">
                                    <input
                                      type={"number"}
                                      step={"0.01"}
                                      min={"0"}
                                      inputMode={"decimal"}
                                      placeholder={"0"}
                                      data-k={"amount"}
                                      aria-label={"Amount 8"}
                                      data-native-key="proposal-saved-776"
                                      value={ui.value("proposal-saved-776", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-776", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-saved-777">
                                    <select
                                      data-k={"gst"}
                                      aria-label={"GST 8"}
                                      data-native-key="proposal-saved-778"
                                      value={ui.value("proposal-saved-778", "18")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-778", event.target.value, event)
                                      }
                                    >
                                      <option data-native-key="proposal-saved-779">
                                        {ui.text("proposal-saved-780", "18%")}
                                      </option>
                                      <option data-native-key="proposal-saved-781">
                                        {ui.text("proposal-saved-782", "5%")}
                                      </option>
                                    </select>
                                  </td>
                                  <td data-native-key="proposal-saved-783">
                                    <button
                                      type={"button"}
                                      className={ui.className("proposal-saved-784", "btn small ghost danger")}
                                      title={"Remove line"}
                                      aria-label={"Remove line 8"}
                                      data-rm={"7"}
                                      data-native-key="proposal-saved-784"
                                      onClick={(event) => ui.activate("proposal-saved-784", event)}
                                    >
                                      {ui.text("proposal-saved-785", "✕")}
                                    </button>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("proposal-saved-786") && (
                                <tr
                                  className={ui.className("proposal-saved-786", "")}
                                  data-native-key="proposal-saved-786"
                                  onClick={(event) => ui.activate("proposal-saved-786", event)}
                                >
                                  <td data-native-key="proposal-saved-787">
                                    <textarea
                                      data-k={"item"}
                                      rows={"1"}
                                      aria-label={"Item 9"}
                                      style={{ height: "34px" }}
                                      data-native-key="proposal-saved-788"
                                      value={ui.value("proposal-saved-788", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-788", event.target.value, event)
                                      }
                                    ></textarea>
                                  </td>
                                  <td data-native-key="proposal-saved-789">
                                    <input
                                      type={"text"}
                                      data-k={"qty"}
                                      aria-label={"Quantity 9"}
                                      data-native-key="proposal-saved-790"
                                      value={ui.value("proposal-saved-790", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-790", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-saved-791">
                                    <input
                                      type={"number"}
                                      step={"0.01"}
                                      min={"0"}
                                      inputMode={"decimal"}
                                      placeholder={"0"}
                                      data-k={"amount"}
                                      aria-label={"Amount 9"}
                                      data-native-key="proposal-saved-792"
                                      value={ui.value("proposal-saved-792", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-792", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-saved-793">
                                    <select
                                      data-k={"gst"}
                                      aria-label={"GST 9"}
                                      data-native-key="proposal-saved-794"
                                      value={ui.value("proposal-saved-794", "18")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-794", event.target.value, event)
                                      }
                                    >
                                      <option data-native-key="proposal-saved-795">
                                        {ui.text("proposal-saved-796", "18%")}
                                      </option>
                                      <option data-native-key="proposal-saved-797">
                                        {ui.text("proposal-saved-798", "5%")}
                                      </option>
                                    </select>
                                  </td>
                                  <td data-native-key="proposal-saved-799">
                                    <button
                                      type={"button"}
                                      className={ui.className("proposal-saved-800", "btn small ghost danger")}
                                      title={"Remove line"}
                                      aria-label={"Remove line 9"}
                                      data-rm={"8"}
                                      data-native-key="proposal-saved-800"
                                      onClick={(event) => ui.activate("proposal-saved-800", event)}
                                    >
                                      {ui.text("proposal-saved-801", "✕")}
                                    </button>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("proposal-saved-802") && (
                                <tr
                                  className={ui.className("proposal-saved-802", "")}
                                  data-native-key="proposal-saved-802"
                                  onClick={(event) => ui.activate("proposal-saved-802", event)}
                                >
                                  <td data-native-key="proposal-saved-803">
                                    <textarea
                                      data-k={"item"}
                                      rows={"1"}
                                      aria-label={"Item 10"}
                                      style={{ height: "34px" }}
                                      data-native-key="proposal-saved-804"
                                      value={ui.value("proposal-saved-804", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-804", event.target.value, event)
                                      }
                                    ></textarea>
                                  </td>
                                  <td data-native-key="proposal-saved-805">
                                    <input
                                      type={"text"}
                                      data-k={"qty"}
                                      aria-label={"Quantity 10"}
                                      data-native-key="proposal-saved-806"
                                      value={ui.value("proposal-saved-806", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-806", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-saved-807">
                                    <input
                                      type={"number"}
                                      step={"0.01"}
                                      min={"0"}
                                      inputMode={"decimal"}
                                      placeholder={"0"}
                                      data-k={"amount"}
                                      aria-label={"Amount 10"}
                                      data-native-key="proposal-saved-808"
                                      value={ui.value("proposal-saved-808", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-808", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-saved-809">
                                    <select
                                      data-k={"gst"}
                                      aria-label={"GST 10"}
                                      data-native-key="proposal-saved-810"
                                      value={ui.value("proposal-saved-810", "18")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-810", event.target.value, event)
                                      }
                                    >
                                      <option data-native-key="proposal-saved-811">
                                        {ui.text("proposal-saved-812", "18%")}
                                      </option>
                                      <option data-native-key="proposal-saved-813">
                                        {ui.text("proposal-saved-814", "5%")}
                                      </option>
                                    </select>
                                  </td>
                                  <td data-native-key="proposal-saved-815">
                                    <button
                                      type={"button"}
                                      className={ui.className("proposal-saved-816", "btn small ghost danger")}
                                      title={"Remove line"}
                                      aria-label={"Remove line 10"}
                                      data-rm={"9"}
                                      data-native-key="proposal-saved-816"
                                      onClick={(event) => ui.activate("proposal-saved-816", event)}
                                    >
                                      {ui.text("proposal-saved-817", "✕")}
                                    </button>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("proposal-saved-818") && (
                                <tr
                                  className={ui.className("proposal-saved-818", "")}
                                  data-native-key="proposal-saved-818"
                                  onClick={(event) => ui.activate("proposal-saved-818", event)}
                                >
                                  <td data-native-key="proposal-saved-819">
                                    <textarea
                                      data-k={"item"}
                                      rows={"1"}
                                      aria-label={"Item 11"}
                                      style={{ height: "34px" }}
                                      data-native-key="proposal-saved-820"
                                      value={ui.value("proposal-saved-820", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-820", event.target.value, event)
                                      }
                                    ></textarea>
                                  </td>
                                  <td data-native-key="proposal-saved-821">
                                    <input
                                      type={"text"}
                                      data-k={"qty"}
                                      aria-label={"Quantity 11"}
                                      data-native-key="proposal-saved-822"
                                      value={ui.value("proposal-saved-822", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-822", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-saved-823">
                                    <input
                                      type={"number"}
                                      step={"0.01"}
                                      min={"0"}
                                      inputMode={"decimal"}
                                      placeholder={"0"}
                                      data-k={"amount"}
                                      aria-label={"Amount 11"}
                                      data-native-key="proposal-saved-824"
                                      value={ui.value("proposal-saved-824", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-824", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-saved-825">
                                    <select
                                      data-k={"gst"}
                                      aria-label={"GST 11"}
                                      data-native-key="proposal-saved-826"
                                      value={ui.value("proposal-saved-826", "18")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-826", event.target.value, event)
                                      }
                                    >
                                      <option data-native-key="proposal-saved-827">
                                        {ui.text("proposal-saved-828", "18%")}
                                      </option>
                                      <option data-native-key="proposal-saved-829">
                                        {ui.text("proposal-saved-830", "5%")}
                                      </option>
                                    </select>
                                  </td>
                                  <td data-native-key="proposal-saved-831">
                                    <button
                                      type={"button"}
                                      className={ui.className("proposal-saved-832", "btn small ghost danger")}
                                      title={"Remove line"}
                                      aria-label={"Remove line 11"}
                                      data-rm={"10"}
                                      data-native-key="proposal-saved-832"
                                      onClick={(event) => ui.activate("proposal-saved-832", event)}
                                    >
                                      {ui.text("proposal-saved-833", "✕")}
                                    </button>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("proposal-saved-834") && (
                                <tr
                                  className={ui.className("proposal-saved-834", "")}
                                  data-native-key="proposal-saved-834"
                                  onClick={(event) => ui.activate("proposal-saved-834", event)}
                                >
                                  <td data-native-key="proposal-saved-835">
                                    <textarea
                                      data-k={"item"}
                                      rows={"1"}
                                      aria-label={"Item 12"}
                                      style={{ height: "34px" }}
                                      data-native-key="proposal-saved-836"
                                      value={ui.value("proposal-saved-836", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-836", event.target.value, event)
                                      }
                                    ></textarea>
                                  </td>
                                  <td data-native-key="proposal-saved-837">
                                    <input
                                      type={"text"}
                                      data-k={"qty"}
                                      aria-label={"Quantity 12"}
                                      data-native-key="proposal-saved-838"
                                      value={ui.value("proposal-saved-838", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-838", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-saved-839">
                                    <input
                                      type={"number"}
                                      step={"0.01"}
                                      min={"0"}
                                      inputMode={"decimal"}
                                      placeholder={"0"}
                                      data-k={"amount"}
                                      aria-label={"Amount 12"}
                                      data-native-key="proposal-saved-840"
                                      value={ui.value("proposal-saved-840", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-840", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-saved-841">
                                    <select
                                      data-k={"gst"}
                                      aria-label={"GST 12"}
                                      data-native-key="proposal-saved-842"
                                      value={ui.value("proposal-saved-842", "18")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-842", event.target.value, event)
                                      }
                                    >
                                      <option data-native-key="proposal-saved-843">
                                        {ui.text("proposal-saved-844", "18%")}
                                      </option>
                                      <option data-native-key="proposal-saved-845">
                                        {ui.text("proposal-saved-846", "5%")}
                                      </option>
                                    </select>
                                  </td>
                                  <td data-native-key="proposal-saved-847">
                                    <button
                                      type={"button"}
                                      className={ui.className("proposal-saved-848", "btn small ghost danger")}
                                      title={"Remove line"}
                                      aria-label={"Remove line 12"}
                                      data-rm={"11"}
                                      data-native-key="proposal-saved-848"
                                      onClick={(event) => ui.activate("proposal-saved-848", event)}
                                    >
                                      {ui.text("proposal-saved-849", "✕")}
                                    </button>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("proposal-saved-850") && (
                                <tr
                                  className={ui.className("proposal-saved-850", "")}
                                  data-native-key="proposal-saved-850"
                                  onClick={(event) => ui.activate("proposal-saved-850", event)}
                                >
                                  <td data-native-key="proposal-saved-851">
                                    <textarea
                                      data-k={"item"}
                                      rows={"1"}
                                      aria-label={"Item 13"}
                                      style={{ height: "34px" }}
                                      data-native-key="proposal-saved-852"
                                      value={ui.value("proposal-saved-852", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-852", event.target.value, event)
                                      }
                                    ></textarea>
                                  </td>
                                  <td data-native-key="proposal-saved-853">
                                    <input
                                      type={"text"}
                                      data-k={"qty"}
                                      aria-label={"Quantity 13"}
                                      data-native-key="proposal-saved-854"
                                      value={ui.value("proposal-saved-854", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-854", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-saved-855">
                                    <input
                                      type={"number"}
                                      step={"0.01"}
                                      min={"0"}
                                      inputMode={"decimal"}
                                      placeholder={"0"}
                                      data-k={"amount"}
                                      aria-label={"Amount 13"}
                                      data-native-key="proposal-saved-856"
                                      value={ui.value("proposal-saved-856", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-856", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-saved-857">
                                    <select
                                      data-k={"gst"}
                                      aria-label={"GST 13"}
                                      data-native-key="proposal-saved-858"
                                      value={ui.value("proposal-saved-858", "18")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-858", event.target.value, event)
                                      }
                                    >
                                      <option data-native-key="proposal-saved-859">
                                        {ui.text("proposal-saved-860", "18%")}
                                      </option>
                                      <option data-native-key="proposal-saved-861">
                                        {ui.text("proposal-saved-862", "5%")}
                                      </option>
                                    </select>
                                  </td>
                                  <td data-native-key="proposal-saved-863">
                                    <button
                                      type={"button"}
                                      className={ui.className("proposal-saved-864", "btn small ghost danger")}
                                      title={"Remove line"}
                                      aria-label={"Remove line 13"}
                                      data-rm={"12"}
                                      data-native-key="proposal-saved-864"
                                      onClick={(event) => ui.activate("proposal-saved-864", event)}
                                    >
                                      {ui.text("proposal-saved-865", "✕")}
                                    </button>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("proposal-saved-866") && (
                                <tr
                                  className={ui.className("proposal-saved-866", "")}
                                  data-native-key="proposal-saved-866"
                                  onClick={(event) => ui.activate("proposal-saved-866", event)}
                                >
                                  <td data-native-key="proposal-saved-867">
                                    <textarea
                                      data-k={"item"}
                                      rows={"1"}
                                      aria-label={"Item 14"}
                                      style={{ height: "34px" }}
                                      data-native-key="proposal-saved-868"
                                      value={ui.value("proposal-saved-868", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-868", event.target.value, event)
                                      }
                                    ></textarea>
                                  </td>
                                  <td data-native-key="proposal-saved-869">
                                    <input
                                      type={"text"}
                                      data-k={"qty"}
                                      aria-label={"Quantity 14"}
                                      data-native-key="proposal-saved-870"
                                      value={ui.value("proposal-saved-870", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-870", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-saved-871">
                                    <input
                                      type={"number"}
                                      step={"0.01"}
                                      min={"0"}
                                      inputMode={"decimal"}
                                      placeholder={"0"}
                                      data-k={"amount"}
                                      aria-label={"Amount 14"}
                                      data-native-key="proposal-saved-872"
                                      value={ui.value("proposal-saved-872", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-872", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-saved-873">
                                    <select
                                      data-k={"gst"}
                                      aria-label={"GST 14"}
                                      data-native-key="proposal-saved-874"
                                      value={ui.value("proposal-saved-874", "18")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-874", event.target.value, event)
                                      }
                                    >
                                      <option data-native-key="proposal-saved-875">
                                        {ui.text("proposal-saved-876", "18%")}
                                      </option>
                                      <option data-native-key="proposal-saved-877">
                                        {ui.text("proposal-saved-878", "5%")}
                                      </option>
                                    </select>
                                  </td>
                                  <td data-native-key="proposal-saved-879">
                                    <button
                                      type={"button"}
                                      className={ui.className("proposal-saved-880", "btn small ghost danger")}
                                      title={"Remove line"}
                                      aria-label={"Remove line 14"}
                                      data-rm={"13"}
                                      data-native-key="proposal-saved-880"
                                      onClick={(event) => ui.activate("proposal-saved-880", event)}
                                    >
                                      {ui.text("proposal-saved-881", "✕")}
                                    </button>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("proposal-saved-882") && (
                                <tr
                                  className={ui.className("proposal-saved-882", "")}
                                  data-native-key="proposal-saved-882"
                                  onClick={(event) => ui.activate("proposal-saved-882", event)}
                                >
                                  <td data-native-key="proposal-saved-883">
                                    <textarea
                                      data-k={"item"}
                                      rows={"1"}
                                      aria-label={"Item 15"}
                                      style={{ height: "34px" }}
                                      data-native-key="proposal-saved-884"
                                      value={ui.value("proposal-saved-884", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-884", event.target.value, event)
                                      }
                                    ></textarea>
                                  </td>
                                  <td data-native-key="proposal-saved-885">
                                    <input
                                      type={"text"}
                                      data-k={"qty"}
                                      aria-label={"Quantity 15"}
                                      data-native-key="proposal-saved-886"
                                      value={ui.value("proposal-saved-886", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-886", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-saved-887">
                                    <input
                                      type={"number"}
                                      step={"0.01"}
                                      min={"0"}
                                      inputMode={"decimal"}
                                      placeholder={"0"}
                                      data-k={"amount"}
                                      aria-label={"Amount 15"}
                                      data-native-key="proposal-saved-888"
                                      value={ui.value("proposal-saved-888", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-888", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-saved-889">
                                    <select
                                      data-k={"gst"}
                                      aria-label={"GST 15"}
                                      data-native-key="proposal-saved-890"
                                      value={ui.value("proposal-saved-890", "18")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-890", event.target.value, event)
                                      }
                                    >
                                      <option data-native-key="proposal-saved-891">
                                        {ui.text("proposal-saved-892", "18%")}
                                      </option>
                                      <option data-native-key="proposal-saved-893">
                                        {ui.text("proposal-saved-894", "5%")}
                                      </option>
                                    </select>
                                  </td>
                                  <td data-native-key="proposal-saved-895">
                                    <button
                                      type={"button"}
                                      className={ui.className("proposal-saved-896", "btn small ghost danger")}
                                      title={"Remove line"}
                                      aria-label={"Remove line 15"}
                                      data-rm={"14"}
                                      data-native-key="proposal-saved-896"
                                      onClick={(event) => ui.activate("proposal-saved-896", event)}
                                    >
                                      {ui.text("proposal-saved-897", "✕")}
                                    </button>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("proposal-saved-898") && (
                                <tr
                                  className={ui.className("proposal-saved-898", "")}
                                  data-native-key="proposal-saved-898"
                                  onClick={(event) => ui.activate("proposal-saved-898", event)}
                                >
                                  <td data-native-key="proposal-saved-899">
                                    <textarea
                                      data-k={"item"}
                                      rows={"1"}
                                      aria-label={"Item 16"}
                                      style={{ height: "34px" }}
                                      data-native-key="proposal-saved-900"
                                      value={ui.value("proposal-saved-900", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-900", event.target.value, event)
                                      }
                                    ></textarea>
                                  </td>
                                  <td data-native-key="proposal-saved-901">
                                    <input
                                      type={"text"}
                                      data-k={"qty"}
                                      aria-label={"Quantity 16"}
                                      data-native-key="proposal-saved-902"
                                      value={ui.value("proposal-saved-902", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-902", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-saved-903">
                                    <input
                                      type={"number"}
                                      step={"0.01"}
                                      min={"0"}
                                      inputMode={"decimal"}
                                      placeholder={"0"}
                                      data-k={"amount"}
                                      aria-label={"Amount 16"}
                                      data-native-key="proposal-saved-904"
                                      value={ui.value("proposal-saved-904", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-904", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-saved-905">
                                    <select
                                      data-k={"gst"}
                                      aria-label={"GST 16"}
                                      data-native-key="proposal-saved-906"
                                      value={ui.value("proposal-saved-906", "18")}
                                      onChange={(event) =>
                                        ui.change("proposal-saved-906", event.target.value, event)
                                      }
                                    >
                                      <option data-native-key="proposal-saved-907">
                                        {ui.text("proposal-saved-908", "18%")}
                                      </option>
                                      <option data-native-key="proposal-saved-909">
                                        {ui.text("proposal-saved-910", "5%")}
                                      </option>
                                    </select>
                                  </td>
                                  <td data-native-key="proposal-saved-911">
                                    <button
                                      type={"button"}
                                      className={ui.className("proposal-saved-912", "btn small ghost danger")}
                                      title={"Remove line"}
                                      aria-label={"Remove line 16"}
                                      data-rm={"15"}
                                      data-native-key="proposal-saved-912"
                                      onClick={(event) => ui.activate("proposal-saved-912", event)}
                                    >
                                      {ui.text("proposal-saved-913", "✕")}
                                    </button>
                                  </td>
                                </tr>
                              )}
                            </>,
                          )}
                        </tbody>
                        {ui.text("proposal-saved-914", "\n                ")}
                      </table>
                      {ui.text("proposal-saved-915", "\n              ")}
                    </div>
                    {ui.text("proposal-saved-916", "\n              ")}
                    <div
                      className={ui.className("proposal-saved-917", "boq-foot")}
                      data-native-key="proposal-saved-917"
                    >
                      {ui.text("proposal-saved-918", "\n                ")}
                      <div
                        className={ui.className("proposal-saved-919", "actions")}
                        data-native-key="proposal-saved-919"
                      >
                        <button
                          className={ui.className("proposal-saved-920", "btn small")}
                          type={"button"}
                          id={"boqAdd"}
                          data-native-key="proposal-saved-920"
                          onClick={(event) => ui.activate("proposal-saved-920", event)}
                        >
                          {ui.text("proposal-saved-921", "Add line")}
                        </button>
                        <button
                          className={ui.className("proposal-saved-922", "btn small")}
                          type={"button"}
                          id={"boqPick"}
                          data-native-key="proposal-saved-922"
                          onClick={(event) => ui.activate("proposal-saved-922", event)}
                        >
                          {ui.text("proposal-saved-923", "Add from Items master")}
                        </button>
                        <button
                          className={ui.className("proposal-saved-924", "btn small ghost")}
                          type={"button"}
                          id={"boqReset"}
                          data-native-key="proposal-saved-924"
                          onClick={(event) => ui.activate("proposal-saved-924", event)}
                        >
                          {ui.text("proposal-saved-925", "Reset to standard list")}
                        </button>
                      </div>
                      {ui.text("proposal-saved-926", "\n                ")}
                      <div
                        className={ui.className("proposal-saved-927", "boq-total")}
                        id={"boqTotal"}
                        data-native-key="proposal-saved-927"
                      >
                        <span data-native-key="proposal-saved-928">
                          {ui.text("proposal-saved-929", "Sub total ₹76,15,298.00 · GST ₹13,69,236.54 · ")}
                          <b data-native-key="proposal-saved-930">
                            {ui.text("proposal-saved-931", "Total ₹89,84,534.54")}
                          </b>
                          {ui.text("proposal-saved-932", " (₹89.85 lakh)")}
                        </span>
                      </div>
                      {ui.text("proposal-saved-933", "\n              ")}
                    </div>
                    {ui.text("proposal-saved-934", "\n            ")}
                  </fieldset>
                  {ui.text("proposal-saved-935", "\n\n            ")}
                  <fieldset
                    className={ui.className("proposal-saved-936", "card v11box")}
                    data-native-key="proposal-saved-936"
                  >
                    {ui.text("proposal-saved-937", "\n              ")}
                    <legend
                      className={ui.className("proposal-saved-938", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="proposal-saved-938"
                    >
                      <b data-native-key="proposal-saved-939">{ui.text("proposal-saved-940", "Document")}</b>
                      <button
                        type={"button"}
                        className={ui.className("proposal-saved-941", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="proposal-saved-941"
                        onClick={(event) => ui.activate("proposal-saved-941", event)}
                      ></button>
                    </legend>
                    {ui.text("proposal-saved-942", "\n              ")}
                    <div
                      className={ui.className("proposal-saved-943", "row")}
                      data-native-key="proposal-saved-943"
                    >
                      {ui.text("proposal-saved-944", "\n                ")}
                      <label
                        className={ui.className("proposal-saved-945", "f")}
                        data-native-key="proposal-saved-945"
                      >
                        <span data-native-key="proposal-saved-946">
                          {ui.text("proposal-saved-947", "Reference number")}
                        </span>
                        <input
                          type={"text"}
                          id={"ref"}
                          placeholder={"CE/KNR/LPG/2026-01"}
                          data-native-key="proposal-saved-948"
                          value={ui.value("proposal-saved-948", "")}
                          onChange={(event) => ui.change("proposal-saved-948", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-saved-949", "\n                ")}
                      <label
                        className={ui.className("proposal-saved-950", "f")}
                        data-native-key="proposal-saved-950"
                      >
                        <span data-native-key="proposal-saved-951">
                          {ui.text("proposal-saved-952", "Date on the cover")}
                        </span>
                        <input
                          type={"date"}
                          id={"date"}
                          data-native-key="proposal-saved-953"
                          value={ui.value("proposal-saved-953", "")}
                          onChange={(event) => ui.change("proposal-saved-953", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-saved-954", "\n                ")}
                      <label
                        className={ui.className("proposal-saved-955", "f span2")}
                        data-native-key="proposal-saved-955"
                      >
                        <span data-native-key="proposal-saved-956">
                          {ui.text("proposal-saved-957", "Site note for the Introduction ")}
                          <i data-native-key="proposal-saved-958">
                            {ui.text("proposal-saved-959", "(optional paragraph)")}
                          </i>
                        </span>
                        <textarea
                          id={"siteNote"}
                          placeholder={"e.g. The plant reports soot on the kettle walls with furnace oil."}
                          data-native-key="proposal-saved-960"
                          value={ui.value("proposal-saved-960", "")}
                          onChange={(event) => ui.change("proposal-saved-960", event.target.value, event)}
                        ></textarea>
                      </label>
                      {ui.text("proposal-saved-961", "\n              ")}
                    </div>
                    {ui.text("proposal-saved-962", "\n            ")}
                  </fieldset>
                  {ui.text("proposal-saved-963", "\n\n            ")}
                  <div
                    className={ui.className("proposal-saved-964", "actions")}
                    data-native-key="proposal-saved-964"
                  >
                    {ui.text("proposal-saved-965", "\n              ")}
                    <button
                      className={ui.className("proposal-saved-966", "btn")}
                      type={"button"}
                      id={"saveProposal"}
                      data-native-key="proposal-saved-966"
                      onClick={(event) => ui.activate("proposal-saved-966", event)}
                    >
                      {ui.text("proposal-saved-967", "Save proposal")}
                    </button>
                    {ui.text("proposal-saved-968", "\n              ")}
                    <select
                      id={"exampleSel"}
                      aria-label={"Load an example"}
                      style={{ width: "auto" }}
                      data-native-key="proposal-saved-969"
                      value={ui.value("proposal-saved-969", "")}
                      onChange={(event) => ui.change("proposal-saved-969", event.target.value, event)}
                    >
                      <option data-native-key="proposal-saved-970">
                        {ui.text("proposal-saved-971", "Load an example…")}
                      </option>
                      <option data-native-key="proposal-saved-972">
                        {ui.text("proposal-saved-973", "KNR Constructions (LDO)")}
                      </option>
                      <option data-native-key="proposal-saved-974">
                        {ui.text("proposal-saved-975", "SLMI Infra (tyre oil)")}
                      </option>
                    </select>
                    {ui.text("proposal-saved-976", "\n            ")}
                  </div>
                  {ui.text("proposal-saved-977", "\n          ")}
                </form>
                {ui.text("proposal-saved-978", "\n\n          ")}
                <aside
                  className={ui.className("proposal-saved-979", "panel")}
                  aria-label={"Summary and download"}
                  data-native-key="proposal-saved-979"
                >
                  {ui.text("proposal-saved-980", "\n            ")}
                  <div
                    className={ui.className("proposal-saved-981", "card v11box")}
                    data-native-key="proposal-saved-981"
                  >
                    {ui.text("proposal-saved-982", "\n              ")}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "10px",
                      }}
                      className={ui.className("proposal-saved-983", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="proposal-saved-983"
                    >
                      <h2
                        data-native-key="proposal-saved-984"
                        onClick={(event) => ui.fold("proposal-saved-984", event)}
                      >
                        {ui.text("proposal-saved-985", "Proposal summary")}
                      </h2>
                      <span
                        className={ui.className("proposal-saved-986", "chip ok")}
                        id={"readyChip"}
                        style={{ cursor: "pointer" }}
                        role={"button"}
                        tabIndex={"0"}
                        title={"Show what needs fixing, or the downloads"}
                        data-native-key="proposal-saved-986"
                        onClick={(event) => ui.activate("proposal-saved-986", event)}
                      >
                        {ui.text("proposal-saved-987", "Ready")}
                      </span>
                      <button
                        type={"button"}
                        className={ui.className("proposal-saved-988", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="proposal-saved-988"
                        onClick={(event) => ui.activate("proposal-saved-988", event)}
                      ></button>
                    </div>
                    {ui.text("proposal-saved-989", "\n              ")}
                    <p
                      className={ui.className("proposal-saved-990", "sub")}
                      id={"sumSub"}
                      data-native-key="proposal-saved-990"
                    >
                      {ui.text(
                        "proposal-saved-991",
                        "Asphalt plant · Light Diesel Oil → LPG · zero capex · March 2025 to September 2026",
                      )}
                    </p>
                    {ui.text("proposal-saved-992", "\n              ")}
                    <div
                      className={ui.className("proposal-saved-993", "kpis")}
                      id={"kpis"}
                      data-native-key="proposal-saved-993"
                    >
                      <div
                        className={ui.className("proposal-saved-994", "kpi")}
                        data-native-key="proposal-saved-994"
                      >
                        <b data-native-key="proposal-saved-995">
                          {ui.text("proposal-saved-996", "₹42.56 L")}
                        </b>
                        <span data-native-key="proposal-saved-997">
                          {ui.text("proposal-saved-998", "saved a month, 19-month average")}
                        </span>
                      </div>
                      <div
                        className={ui.className("proposal-saved-999", "kpi")}
                        data-native-key="proposal-saved-999"
                      >
                        <b data-native-key="proposal-saved-1000">
                          {ui.text("proposal-saved-1001", "₹8.09 Cr")}
                        </b>
                        <span data-native-key="proposal-saved-1002">
                          {ui.text("proposal-saved-1003", "saved over 19 months")}
                        </span>
                      </div>
                      <div
                        className={ui.className("proposal-saved-1004", "kpi")}
                        data-native-key="proposal-saved-1004"
                      >
                        <b data-native-key="proposal-saved-1005">
                          {ui.text("proposal-saved-1006", "₹5.11 Cr")}
                        </b>
                        <span data-native-key="proposal-saved-1007">
                          {ui.text("proposal-saved-1008", "saved a year, annualised")}
                        </span>
                      </div>
                      <div
                        className={ui.className("proposal-saved-1009", "kpi")}
                        data-native-key="proposal-saved-1009"
                      >
                        <b data-native-key="proposal-saved-1010">
                          {ui.text("proposal-saved-1011", "1,635 t")}
                        </b>
                        <span data-native-key="proposal-saved-1012">
                          {ui.text("proposal-saved-1013", "CO₂ avoided a year (−24.2%)")}
                        </span>
                      </div>
                      <div
                        className={ui.className("proposal-saved-1014", "kpi")}
                        data-native-key="proposal-saved-1014"
                      >
                        <b data-native-key="proposal-saved-1015">
                          {ui.text("proposal-saved-1016", "₹0.19 Cr")}
                        </b>
                        <span data-native-key="proposal-saved-1017">
                          {ui.text("proposal-saved-1018", "vs furnace oil over 19 months (Annexure II)")}
                        </span>
                      </div>
                      <div
                        className={ui.className("proposal-saved-1019", "kpi")}
                        data-native-key="proposal-saved-1019"
                      >
                        <b data-native-key="proposal-saved-1020">
                          {ui.text("proposal-saved-1021", "₹89.85 L")}
                        </b>
                        <span data-native-key="proposal-saved-1022">
                          {ui.text("proposal-saved-1023", "funded by Clear Energy (zero capex)")}
                        </span>
                      </div>
                      <div
                        className={ui.className("proposal-saved-1024", "kpi")}
                        data-native-key="proposal-saved-1024"
                      >
                        <b data-native-key="proposal-saved-1025">
                          {ui.text("proposal-saved-1026", "476 kg/hr")}
                        </b>
                        <span data-native-key="proposal-saved-1027">
                          {ui.text("proposal-saved-1028", "LPG draw vs 750 kg/hr of vaporisers")}
                        </span>
                      </div>
                      <div
                        className={ui.className("proposal-saved-1029", "kpi")}
                        data-native-key="proposal-saved-1029"
                      >
                        <b data-native-key="proposal-saved-1030">{ui.text("proposal-saved-1031", "9 × 2")}</b>
                        <span data-native-key="proposal-saved-1032">
                          {ui.text(
                            "proposal-saved-1033",
                            "manifolds · 18 cylinders of 425 kg · 3 vaporisers",
                          )}
                        </span>
                      </div>
                      <div
                        className={ui.className("proposal-saved-1034", "kpi")}
                        data-native-key="proposal-saved-1034"
                      >
                        <b data-native-key="proposal-saved-1035">
                          {ui.text("proposal-saved-1036", "25 m × 6 m")}
                        </b>
                        <span data-native-key="proposal-saved-1037">
                          {ui.text("proposal-saved-1038", "area to be provided at site")}
                        </span>
                      </div>
                    </div>
                    {ui.text("proposal-saved-1039", "\n              ")}
                    <div
                      className={ui.className("proposal-saved-1040", "bars")}
                      id={"bars"}
                      data-native-key="proposal-saved-1040"
                    >
                      <svg
                        viewBox={"0 0 320 84"}
                        role={"img"}
                        aria-label={"Monthly saving, March 2025 to September 2026"}
                        data-native-key="proposal-saved-1041"
                        onClick={(event) => ui.activate("proposal-saved-1041", event)}
                      >
                        <line
                          x1={"0"}
                          x2={"320"}
                          y1={"43.4"}
                          y2={"43.4"}
                          stroke={"var(--line)"}
                          strokeWidth={"1"}
                          data-native-key="proposal-saved-1042"
                        ></line>
                        <rect
                          x={"1.5"}
                          y={"38.2"}
                          width={"13.8"}
                          height={"5.2"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-saved-1043"
                        ></rect>
                        <rect
                          x={"18.3"}
                          y={"39.3"}
                          width={"13.8"}
                          height={"4.1"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-saved-1044"
                        ></rect>
                        <rect
                          x={"35.2"}
                          y={"40.0"}
                          width={"13.8"}
                          height={"3.4"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-saved-1045"
                        ></rect>
                        <rect
                          x={"52.0"}
                          y={"39.7"}
                          width={"13.8"}
                          height={"3.7"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-saved-1046"
                        ></rect>
                        <rect
                          x={"68.9"}
                          y={"36.9"}
                          width={"13.8"}
                          height={"6.5"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-saved-1047"
                        ></rect>
                        <rect
                          x={"85.7"}
                          y={"36.5"}
                          width={"13.8"}
                          height={"6.9"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-saved-1048"
                        ></rect>
                        <rect
                          x={"102.6"}
                          y={"37.2"}
                          width={"13.8"}
                          height={"6.2"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-saved-1049"
                        ></rect>
                        <rect
                          x={"119.4"}
                          y={"36.0"}
                          width={"13.8"}
                          height={"7.4"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-saved-1050"
                        ></rect>
                        <rect
                          x={"136.2"}
                          y={"35.8"}
                          width={"13.8"}
                          height={"7.6"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-saved-1051"
                        ></rect>
                        <rect
                          x={"153.1"}
                          y={"36.2"}
                          width={"13.8"}
                          height={"7.2"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-saved-1052"
                        ></rect>
                        <rect
                          x={"169.9"}
                          y={"39.5"}
                          width={"13.8"}
                          height={"3.9"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-saved-1053"
                        ></rect>
                        <rect
                          x={"186.8"}
                          y={"39.0"}
                          width={"13.8"}
                          height={"4.4"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-saved-1054"
                        ></rect>
                        <rect
                          x={"203.6"}
                          y={"33.0"}
                          width={"13.8"}
                          height={"10.4"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-saved-1055"
                        ></rect>
                        <rect
                          x={"220.4"}
                          y={"4.0"}
                          width={"13.8"}
                          height={"39.4"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-saved-1056"
                        ></rect>
                        <rect
                          x={"237.3"}
                          y={"32.6"}
                          width={"13.8"}
                          height={"10.8"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-saved-1057"
                        ></rect>
                        <rect
                          x={"254.1"}
                          y={"37.3"}
                          width={"13.8"}
                          height={"6.1"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-saved-1058"
                        ></rect>
                        <rect
                          x={"271.0"}
                          y={"43.4"}
                          width={"13.8"}
                          height={"1.0"}
                          rx={"1.5"}
                          fill={"var(--red)"}
                          data-native-key="proposal-saved-1059"
                        ></rect>
                        <rect
                          x={"287.8"}
                          y={"31.9"}
                          width={"13.8"}
                          height={"11.5"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-saved-1060"
                        ></rect>
                        <rect
                          x={"304.7"}
                          y={"31.3"}
                          width={"13.8"}
                          height={"12.1"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-saved-1061"
                        ></rect>
                        <text
                          x={"0"}
                          y={"82"}
                          fontSize={"10"}
                          fill={"var(--faint)"}
                          data-native-key="proposal-saved-1062"
                        >
                          {ui.text("proposal-saved-1063", "Mar-25")}
                        </text>
                        <text
                          x={"320"}
                          y={"82"}
                          fontSize={"10"}
                          fill={"var(--faint)"}
                          textAnchor={"end"}
                          data-native-key="proposal-saved-1064"
                        >
                          {ui.text("proposal-saved-1065", "Sep-26")}
                        </text>
                      </svg>
                      <p data-native-key="proposal-saved-1066">
                        {ui.text("proposal-saved-1067", "Monthly saving with LPG; red = LPG dearer (Jul-26)")}
                      </p>
                    </div>
                    {ui.text("proposal-saved-1068", "\n              ")}
                    <ul
                      className={ui.className("proposal-saved-1069", "msgs")}
                      id={"msgs"}
                      data-native-key="proposal-saved-1069"
                    ></ul>
                    {ui.text("proposal-saved-1070", "\n              ")}
                    <div
                      className={ui.className("proposal-saved-1071", "gen")}
                      data-native-key="proposal-saved-1071"
                    >
                      {ui.text("proposal-saved-1072", "\n                ")}
                      <button
                        className={ui.className("proposal-saved-1073", "btn primary wide")}
                        type={"button"}
                        id={"genZip"}
                        data-native-key="proposal-saved-1073"
                        onClick={(event) => ui.activate("proposal-saved-1073", event)}
                      >
                        {ui.text("proposal-saved-1074", "Download all three (.zip)")}
                      </button>
                      {ui.text("proposal-saved-1075", "\n                ")}
                      <button
                        className={ui.className("proposal-saved-1076", "btn")}
                        type={"button"}
                        id={"genDocx"}
                        data-native-key="proposal-saved-1076"
                        onClick={(event) => ui.activate("proposal-saved-1076", event)}
                      >
                        {ui.text("proposal-saved-1077", "Word")}
                      </button>
                      {ui.text("proposal-saved-1078", "\n                ")}
                      <button
                        className={ui.className("proposal-saved-1079", "btn")}
                        type={"button"}
                        id={"genPdf"}
                        data-native-key="proposal-saved-1079"
                        onClick={(event) => ui.activate("proposal-saved-1079", event)}
                      >
                        {ui.text("proposal-saved-1080", "PDF")}
                      </button>
                      {ui.text("proposal-saved-1081", "\n                ")}
                      <button
                        className={ui.className("proposal-saved-1082", "btn wide")}
                        type={"button"}
                        id={"genXlsx"}
                        data-native-key="proposal-saved-1082"
                        onClick={(event) => ui.activate("proposal-saved-1082", event)}
                      >
                        {ui.text("proposal-saved-1083", "Excel comparison sheet")}
                      </button>
                      {ui.text("proposal-saved-1084", "\n              ")}
                    </div>
                    {ui.text("proposal-saved-1085", "\n              ")}
                    <div
                      className={ui.className("proposal-saved-1086", "status")}
                      id={"status"}
                      role={"status"}
                      aria-live={"polite"}
                      data-native-key="proposal-saved-1086"
                      onClick={(event) => ui.activate("proposal-saved-1086", event)}
                    ></div>
                    {ui.text("proposal-saved-1087", "\n              ")}
                    <div
                      className={ui.className("proposal-saved-1088", "meta")}
                      id={"meta"}
                      data-native-key="proposal-saved-1088"
                    >
                      {ui.text(
                        "proposal-saved-1089",
                        "Using prices built into the Proposal Builder, latest month September 2026. Update them under Monthly prices.",
                      )}
                    </div>
                    {ui.text("proposal-saved-1090", "\n            ")}
                  </div>
                  {ui.text("proposal-saved-1091", "\n          ")}
                </aside>
                {ui.text("proposal-saved-1092", "\n        ")}
              </div>
              {ui.text("proposal-saved-1093", "\n      ")}
            </section>
            {ui.text("proposal-saved-1094", "\n\n      ")}
            {ui.text("proposal-saved-1096", "\n      ")}
            <section
              id={"view-saved"}
              role={"tabpanel"}
              data-native-key="proposal-saved-1097"
              onClick={(event) => ui.activate("proposal-saved-1097", event)}
            >
              {ui.text("proposal-saved-1098", "\n        ")}
              <div
                className={ui.className("proposal-saved-1099", "section-head")}
                style={{ marginBottom: "12px" }}
                data-native-key="proposal-saved-1099"
              >
                <div data-native-key="proposal-saved-1100">
                  <h2
                    data-native-key="proposal-saved-1101"
                    onClick={(event) => ui.fold("proposal-saved-1101", event)}
                  >
                    {ui.text("proposal-saved-1102", "Saved proposals")}
                  </h2>
                  <p id={"savedNote"} data-native-key="proposal-saved-1103">
                    {ui.text(
                      "proposal-saved-1104",
                      "Saved on this device. Open one to make it again with this month’s prices, or copy it for a new customer.",
                    )}
                  </p>
                </div>
              </div>
              {ui.text("proposal-saved-1105", "\n        ")}
              <div
                className={ui.className("proposal-saved-1106", "saved")}
                id={"savedList"}
                data-native-key="proposal-saved-1106"
              >
                <div
                  className={ui.className("proposal-saved-1107", "card empty")}
                  data-native-key="proposal-saved-1107"
                >
                  {ui.text(
                    "proposal-saved-1108",
                    "No saved proposals yet. Use Save proposal on the New proposal tab.",
                  )}
                </div>
              </div>
              {ui.text("proposal-saved-1109", "\n      ")}
            </section>
            {ui.text("proposal-saved-1110", "\n\n      ")}
            {ui.text("proposal-saved-1112", "\n      ")}
            <section
              id={"view-prices"}
              role={"tabpanel"}
              hidden={true}
              data-native-key="proposal-saved-1113"
              onClick={(event) => ui.activate("proposal-saved-1113", event)}
            >
              {ui.text("proposal-saved-1114", "\n        ")}
              <div
                className={ui.className("proposal-saved-1115", "section-head")}
                style={{ marginBottom: "12px" }}
                data-native-key="proposal-saved-1115"
              >
                {ui.text("proposal-saved-1116", "\n          ")}
                <div data-native-key="proposal-saved-1117">
                  <h2
                    data-native-key="proposal-saved-1118"
                    onClick={(event) => ui.fold("proposal-saved-1118", event)}
                  >
                    {ui.text("proposal-saved-1119", "Monthly prices")}
                  </h2>
                  <p data-native-key="proposal-saved-1120">
                    {ui.text(
                      "proposal-saved-1121",
                      "HPCL prices before GST, with the date each price took effect. Every proposal uses the latest months here, so add the new month when HPCL notifies it.",
                    )}
                  </p>
                </div>
                {ui.text("proposal-saved-1122", "\n          ")}
                <div
                  className={ui.className("proposal-saved-1123", "actions")}
                  data-native-key="proposal-saved-1123"
                >
                  <button
                    className={ui.className("proposal-saved-1124", "btn")}
                    type={"button"}
                    id={"addMonth"}
                    data-native-key="proposal-saved-1124"
                    onClick={(event) => ui.activate("proposal-saved-1124", event)}
                  >
                    {ui.text("proposal-saved-1125", "Add next month")}
                  </button>
                  <button
                    className={ui.className("proposal-saved-1126", "btn primary")}
                    type={"button"}
                    id={"savePrices"}
                    data-native-key="proposal-saved-1126"
                    onClick={(event) => ui.activate("proposal-saved-1126", event)}
                  >
                    {ui.text("proposal-saved-1127", "Save prices")}
                  </button>
                </div>
                {ui.text("proposal-saved-1128", "\n        ")}
              </div>
              {ui.text("proposal-saved-1129", "\n        ")}
              <div
                className={ui.className("proposal-saved-1130", "tablewrap")}
                data-native-key="proposal-saved-1130"
              >
                {ui.text("proposal-saved-1131", "\n          ")}
                <table
                  className={ui.className("proposal-saved-1132", "grid-t")}
                  id={"priceTable"}
                  data-native-key="proposal-saved-1132"
                >
                  {ui.text("proposal-saved-1133", "\n            ")}
                  <thead data-native-key="proposal-saved-1134">
                    <tr
                      data-native-key="proposal-saved-1135"
                      onClick={(event) => ui.activate("proposal-saved-1135", event)}
                    >
                      <th
                        style={{ width: "170px" }}
                        data-native-key="proposal-saved-1136"
                        onClick={(event) => ui.activate("proposal-saved-1136", event)}
                      >
                        {ui.text("proposal-saved-1137", "Month")}
                      </th>
                      <th
                        style={{ width: "170px" }}
                        data-native-key="proposal-saved-1138"
                        onClick={(event) => ui.activate("proposal-saved-1138", event)}
                      >
                        {ui.text("proposal-saved-1139", "Price date")}
                      </th>
                      <th
                        data-native-key="proposal-saved-1140"
                        onClick={(event) => ui.activate("proposal-saved-1140", event)}
                      >
                        {ui.text("proposal-saved-1141", "Furnace oil ₹/L")}
                      </th>
                      <th
                        data-native-key="proposal-saved-1142"
                        onClick={(event) => ui.activate("proposal-saved-1142", event)}
                      >
                        {ui.text("proposal-saved-1143", "LDO ₹/L")}
                      </th>
                      <th
                        data-native-key="proposal-saved-1144"
                        onClick={(event) => ui.activate("proposal-saved-1144", event)}
                      >
                        {ui.text("proposal-saved-1145", "HSD ₹/L")}
                      </th>
                      <th
                        data-native-key="proposal-saved-1146"
                        onClick={(event) => ui.activate("proposal-saved-1146", event)}
                      >
                        {ui.text("proposal-saved-1147", "LPG ₹/kg (HPCL)")}
                      </th>
                      <th
                        style={{ width: "70px" }}
                        data-native-key="proposal-saved-1148"
                        onClick={(event) => ui.activate("proposal-saved-1148", event)}
                      ></th>
                    </tr>
                  </thead>
                  {ui.text("proposal-saved-1149", "\n            ")}
                  <tbody data-native-key="proposal-saved-1150">
                    {ui.rows(
                      "proposal-saved-1150",
                      <>
                        {ui.visible("proposal-saved-1151") && (
                          <tr
                            data-month={"2026-09"}
                            data-native-key="proposal-saved-1151"
                            onClick={(event) => ui.activate("proposal-saved-1151", event)}
                          >
                            <td data-native-key="proposal-saved-1152">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-saved-1153"
                                value={ui.value("proposal-saved-1153", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1153", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1154">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date September 2026"}
                                data-native-key="proposal-saved-1155"
                                value={ui.value("proposal-saved-1155", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1155", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1156">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price September 2026"}
                                data-native-key="proposal-saved-1157"
                                value={ui.value("proposal-saved-1157", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1157", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1158">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price September 2026"}
                                data-native-key="proposal-saved-1159"
                                value={ui.value("proposal-saved-1159", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1159", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1160">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price September 2026"}
                                className={ui.className("proposal-saved-1161", "missing")}
                                data-native-key="proposal-saved-1161"
                                value={ui.value("proposal-saved-1161", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1161", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1162">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price September 2026"}
                                data-native-key="proposal-saved-1163"
                                value={ui.value("proposal-saved-1163", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1163", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1164">
                              <button
                                type={"button"}
                                className={ui.className("proposal-saved-1165", "btn small ghost danger")}
                                data-del={"2026-09"}
                                data-native-key="proposal-saved-1165"
                                onClick={(event) => ui.activate("proposal-saved-1165", event)}
                              >
                                {ui.text("proposal-saved-1166", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-saved-1167") && (
                          <tr
                            data-month={"2026-08"}
                            data-native-key="proposal-saved-1167"
                            onClick={(event) => ui.activate("proposal-saved-1167", event)}
                          >
                            <td data-native-key="proposal-saved-1168">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-saved-1169"
                                value={ui.value("proposal-saved-1169", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1169", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1170">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date August 2026"}
                                data-native-key="proposal-saved-1171"
                                value={ui.value("proposal-saved-1171", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1171", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1172">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price August 2026"}
                                data-native-key="proposal-saved-1173"
                                value={ui.value("proposal-saved-1173", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1173", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1174">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price August 2026"}
                                data-native-key="proposal-saved-1175"
                                value={ui.value("proposal-saved-1175", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1175", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1176">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price August 2026"}
                                className={ui.className("proposal-saved-1177", "missing")}
                                data-native-key="proposal-saved-1177"
                                value={ui.value("proposal-saved-1177", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1177", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1178">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price August 2026"}
                                data-native-key="proposal-saved-1179"
                                value={ui.value("proposal-saved-1179", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1179", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1180">
                              <button
                                type={"button"}
                                className={ui.className("proposal-saved-1181", "btn small ghost danger")}
                                data-del={"2026-08"}
                                data-native-key="proposal-saved-1181"
                                onClick={(event) => ui.activate("proposal-saved-1181", event)}
                              >
                                {ui.text("proposal-saved-1182", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-saved-1183") && (
                          <tr
                            data-month={"2026-07"}
                            data-native-key="proposal-saved-1183"
                            onClick={(event) => ui.activate("proposal-saved-1183", event)}
                          >
                            <td data-native-key="proposal-saved-1184">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-saved-1185"
                                value={ui.value("proposal-saved-1185", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1185", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1186">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date July 2026"}
                                data-native-key="proposal-saved-1187"
                                value={ui.value("proposal-saved-1187", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1187", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1188">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price July 2026"}
                                data-native-key="proposal-saved-1189"
                                value={ui.value("proposal-saved-1189", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1189", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1190">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price July 2026"}
                                data-native-key="proposal-saved-1191"
                                value={ui.value("proposal-saved-1191", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1191", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1192">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price July 2026"}
                                className={ui.className("proposal-saved-1193", "missing")}
                                data-native-key="proposal-saved-1193"
                                value={ui.value("proposal-saved-1193", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1193", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1194">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price July 2026"}
                                data-native-key="proposal-saved-1195"
                                value={ui.value("proposal-saved-1195", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1195", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1196">
                              <button
                                type={"button"}
                                className={ui.className("proposal-saved-1197", "btn small ghost danger")}
                                data-del={"2026-07"}
                                data-native-key="proposal-saved-1197"
                                onClick={(event) => ui.activate("proposal-saved-1197", event)}
                              >
                                {ui.text("proposal-saved-1198", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-saved-1199") && (
                          <tr
                            data-month={"2026-06"}
                            data-native-key="proposal-saved-1199"
                            onClick={(event) => ui.activate("proposal-saved-1199", event)}
                          >
                            <td data-native-key="proposal-saved-1200">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-saved-1201"
                                value={ui.value("proposal-saved-1201", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1201", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1202">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date June 2026"}
                                data-native-key="proposal-saved-1203"
                                value={ui.value("proposal-saved-1203", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1203", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1204">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price June 2026"}
                                data-native-key="proposal-saved-1205"
                                value={ui.value("proposal-saved-1205", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1205", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1206">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price June 2026"}
                                data-native-key="proposal-saved-1207"
                                value={ui.value("proposal-saved-1207", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1207", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1208">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price June 2026"}
                                className={ui.className("proposal-saved-1209", "missing")}
                                data-native-key="proposal-saved-1209"
                                value={ui.value("proposal-saved-1209", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1209", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1210">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price June 2026"}
                                data-native-key="proposal-saved-1211"
                                value={ui.value("proposal-saved-1211", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1211", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1212">
                              <button
                                type={"button"}
                                className={ui.className("proposal-saved-1213", "btn small ghost danger")}
                                data-del={"2026-06"}
                                data-native-key="proposal-saved-1213"
                                onClick={(event) => ui.activate("proposal-saved-1213", event)}
                              >
                                {ui.text("proposal-saved-1214", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-saved-1215") && (
                          <tr
                            data-month={"2026-05"}
                            data-native-key="proposal-saved-1215"
                            onClick={(event) => ui.activate("proposal-saved-1215", event)}
                          >
                            <td data-native-key="proposal-saved-1216">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-saved-1217"
                                value={ui.value("proposal-saved-1217", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1217", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1218">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date May 2026"}
                                data-native-key="proposal-saved-1219"
                                value={ui.value("proposal-saved-1219", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1219", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1220">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price May 2026"}
                                data-native-key="proposal-saved-1221"
                                value={ui.value("proposal-saved-1221", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1221", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1222">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price May 2026"}
                                data-native-key="proposal-saved-1223"
                                value={ui.value("proposal-saved-1223", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1223", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1224">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price May 2026"}
                                className={ui.className("proposal-saved-1225", "missing")}
                                data-native-key="proposal-saved-1225"
                                value={ui.value("proposal-saved-1225", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1225", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1226">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price May 2026"}
                                data-native-key="proposal-saved-1227"
                                value={ui.value("proposal-saved-1227", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1227", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1228">
                              <button
                                type={"button"}
                                className={ui.className("proposal-saved-1229", "btn small ghost danger")}
                                data-del={"2026-05"}
                                data-native-key="proposal-saved-1229"
                                onClick={(event) => ui.activate("proposal-saved-1229", event)}
                              >
                                {ui.text("proposal-saved-1230", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-saved-1231") && (
                          <tr
                            data-month={"2026-04"}
                            data-native-key="proposal-saved-1231"
                            onClick={(event) => ui.activate("proposal-saved-1231", event)}
                          >
                            <td data-native-key="proposal-saved-1232">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-saved-1233"
                                value={ui.value("proposal-saved-1233", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1233", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1234">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date April 2026"}
                                data-native-key="proposal-saved-1235"
                                value={ui.value("proposal-saved-1235", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1235", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1236">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price April 2026"}
                                data-native-key="proposal-saved-1237"
                                value={ui.value("proposal-saved-1237", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1237", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1238">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price April 2026"}
                                data-native-key="proposal-saved-1239"
                                value={ui.value("proposal-saved-1239", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1239", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1240">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price April 2026"}
                                className={ui.className("proposal-saved-1241", "missing")}
                                data-native-key="proposal-saved-1241"
                                value={ui.value("proposal-saved-1241", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1241", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1242">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price April 2026"}
                                data-native-key="proposal-saved-1243"
                                value={ui.value("proposal-saved-1243", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1243", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1244">
                              <button
                                type={"button"}
                                className={ui.className("proposal-saved-1245", "btn small ghost danger")}
                                data-del={"2026-04"}
                                data-native-key="proposal-saved-1245"
                                onClick={(event) => ui.activate("proposal-saved-1245", event)}
                              >
                                {ui.text("proposal-saved-1246", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-saved-1247") && (
                          <tr
                            data-month={"2026-03"}
                            data-native-key="proposal-saved-1247"
                            onClick={(event) => ui.activate("proposal-saved-1247", event)}
                          >
                            <td data-native-key="proposal-saved-1248">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-saved-1249"
                                value={ui.value("proposal-saved-1249", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1249", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1250">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date March 2026"}
                                data-native-key="proposal-saved-1251"
                                value={ui.value("proposal-saved-1251", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1251", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1252">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price March 2026"}
                                data-native-key="proposal-saved-1253"
                                value={ui.value("proposal-saved-1253", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1253", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1254">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price March 2026"}
                                data-native-key="proposal-saved-1255"
                                value={ui.value("proposal-saved-1255", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1255", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1256">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price March 2026"}
                                className={ui.className("proposal-saved-1257", "missing")}
                                data-native-key="proposal-saved-1257"
                                value={ui.value("proposal-saved-1257", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1257", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1258">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price March 2026"}
                                data-native-key="proposal-saved-1259"
                                value={ui.value("proposal-saved-1259", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1259", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1260">
                              <button
                                type={"button"}
                                className={ui.className("proposal-saved-1261", "btn small ghost danger")}
                                data-del={"2026-03"}
                                data-native-key="proposal-saved-1261"
                                onClick={(event) => ui.activate("proposal-saved-1261", event)}
                              >
                                {ui.text("proposal-saved-1262", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-saved-1263") && (
                          <tr
                            data-month={"2026-02"}
                            data-native-key="proposal-saved-1263"
                            onClick={(event) => ui.activate("proposal-saved-1263", event)}
                          >
                            <td data-native-key="proposal-saved-1264">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-saved-1265"
                                value={ui.value("proposal-saved-1265", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1265", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1266">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date February 2026"}
                                data-native-key="proposal-saved-1267"
                                value={ui.value("proposal-saved-1267", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1267", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1268">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price February 2026"}
                                data-native-key="proposal-saved-1269"
                                value={ui.value("proposal-saved-1269", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1269", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1270">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price February 2026"}
                                data-native-key="proposal-saved-1271"
                                value={ui.value("proposal-saved-1271", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1271", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1272">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price February 2026"}
                                className={ui.className("proposal-saved-1273", "missing")}
                                data-native-key="proposal-saved-1273"
                                value={ui.value("proposal-saved-1273", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1273", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1274">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price February 2026"}
                                data-native-key="proposal-saved-1275"
                                value={ui.value("proposal-saved-1275", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1275", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1276">
                              <button
                                type={"button"}
                                className={ui.className("proposal-saved-1277", "btn small ghost danger")}
                                data-del={"2026-02"}
                                data-native-key="proposal-saved-1277"
                                onClick={(event) => ui.activate("proposal-saved-1277", event)}
                              >
                                {ui.text("proposal-saved-1278", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-saved-1279") && (
                          <tr
                            data-month={"2026-01"}
                            data-native-key="proposal-saved-1279"
                            onClick={(event) => ui.activate("proposal-saved-1279", event)}
                          >
                            <td data-native-key="proposal-saved-1280">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-saved-1281"
                                value={ui.value("proposal-saved-1281", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1281", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1282">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date January 2026"}
                                data-native-key="proposal-saved-1283"
                                value={ui.value("proposal-saved-1283", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1283", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1284">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price January 2026"}
                                data-native-key="proposal-saved-1285"
                                value={ui.value("proposal-saved-1285", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1285", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1286">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price January 2026"}
                                data-native-key="proposal-saved-1287"
                                value={ui.value("proposal-saved-1287", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1287", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1288">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price January 2026"}
                                className={ui.className("proposal-saved-1289", "missing")}
                                data-native-key="proposal-saved-1289"
                                value={ui.value("proposal-saved-1289", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1289", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1290">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price January 2026"}
                                data-native-key="proposal-saved-1291"
                                value={ui.value("proposal-saved-1291", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1291", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1292">
                              <button
                                type={"button"}
                                className={ui.className("proposal-saved-1293", "btn small ghost danger")}
                                data-del={"2026-01"}
                                data-native-key="proposal-saved-1293"
                                onClick={(event) => ui.activate("proposal-saved-1293", event)}
                              >
                                {ui.text("proposal-saved-1294", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-saved-1295") && (
                          <tr
                            data-month={"2025-12"}
                            data-native-key="proposal-saved-1295"
                            onClick={(event) => ui.activate("proposal-saved-1295", event)}
                          >
                            <td data-native-key="proposal-saved-1296">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-saved-1297"
                                value={ui.value("proposal-saved-1297", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1297", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1298">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date December 2025"}
                                data-native-key="proposal-saved-1299"
                                value={ui.value("proposal-saved-1299", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1299", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1300">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price December 2025"}
                                data-native-key="proposal-saved-1301"
                                value={ui.value("proposal-saved-1301", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1301", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1302">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price December 2025"}
                                data-native-key="proposal-saved-1303"
                                value={ui.value("proposal-saved-1303", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1303", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1304">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price December 2025"}
                                className={ui.className("proposal-saved-1305", "missing")}
                                data-native-key="proposal-saved-1305"
                                value={ui.value("proposal-saved-1305", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1305", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1306">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price December 2025"}
                                data-native-key="proposal-saved-1307"
                                value={ui.value("proposal-saved-1307", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1307", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1308">
                              <button
                                type={"button"}
                                className={ui.className("proposal-saved-1309", "btn small ghost danger")}
                                data-del={"2025-12"}
                                data-native-key="proposal-saved-1309"
                                onClick={(event) => ui.activate("proposal-saved-1309", event)}
                              >
                                {ui.text("proposal-saved-1310", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-saved-1311") && (
                          <tr
                            data-month={"2025-11"}
                            data-native-key="proposal-saved-1311"
                            onClick={(event) => ui.activate("proposal-saved-1311", event)}
                          >
                            <td data-native-key="proposal-saved-1312">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-saved-1313"
                                value={ui.value("proposal-saved-1313", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1313", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1314">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date November 2025"}
                                data-native-key="proposal-saved-1315"
                                value={ui.value("proposal-saved-1315", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1315", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1316">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price November 2025"}
                                data-native-key="proposal-saved-1317"
                                value={ui.value("proposal-saved-1317", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1317", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1318">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price November 2025"}
                                data-native-key="proposal-saved-1319"
                                value={ui.value("proposal-saved-1319", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1319", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1320">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price November 2025"}
                                className={ui.className("proposal-saved-1321", "missing")}
                                data-native-key="proposal-saved-1321"
                                value={ui.value("proposal-saved-1321", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1321", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1322">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price November 2025"}
                                data-native-key="proposal-saved-1323"
                                value={ui.value("proposal-saved-1323", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1323", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1324">
                              <button
                                type={"button"}
                                className={ui.className("proposal-saved-1325", "btn small ghost danger")}
                                data-del={"2025-11"}
                                data-native-key="proposal-saved-1325"
                                onClick={(event) => ui.activate("proposal-saved-1325", event)}
                              >
                                {ui.text("proposal-saved-1326", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-saved-1327") && (
                          <tr
                            data-month={"2025-10"}
                            data-native-key="proposal-saved-1327"
                            onClick={(event) => ui.activate("proposal-saved-1327", event)}
                          >
                            <td data-native-key="proposal-saved-1328">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-saved-1329"
                                value={ui.value("proposal-saved-1329", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1329", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1330">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date October 2025"}
                                data-native-key="proposal-saved-1331"
                                value={ui.value("proposal-saved-1331", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1331", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1332">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price October 2025"}
                                data-native-key="proposal-saved-1333"
                                value={ui.value("proposal-saved-1333", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1333", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1334">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price October 2025"}
                                data-native-key="proposal-saved-1335"
                                value={ui.value("proposal-saved-1335", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1335", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1336">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price October 2025"}
                                className={ui.className("proposal-saved-1337", "missing")}
                                data-native-key="proposal-saved-1337"
                                value={ui.value("proposal-saved-1337", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1337", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1338">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price October 2025"}
                                data-native-key="proposal-saved-1339"
                                value={ui.value("proposal-saved-1339", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1339", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1340">
                              <button
                                type={"button"}
                                className={ui.className("proposal-saved-1341", "btn small ghost danger")}
                                data-del={"2025-10"}
                                data-native-key="proposal-saved-1341"
                                onClick={(event) => ui.activate("proposal-saved-1341", event)}
                              >
                                {ui.text("proposal-saved-1342", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-saved-1343") && (
                          <tr
                            data-month={"2025-09"}
                            data-native-key="proposal-saved-1343"
                            onClick={(event) => ui.activate("proposal-saved-1343", event)}
                          >
                            <td data-native-key="proposal-saved-1344">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-saved-1345"
                                value={ui.value("proposal-saved-1345", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1345", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1346">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date September 2025"}
                                data-native-key="proposal-saved-1347"
                                value={ui.value("proposal-saved-1347", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1347", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1348">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price September 2025"}
                                data-native-key="proposal-saved-1349"
                                value={ui.value("proposal-saved-1349", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1349", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1350">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price September 2025"}
                                data-native-key="proposal-saved-1351"
                                value={ui.value("proposal-saved-1351", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1351", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1352">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price September 2025"}
                                className={ui.className("proposal-saved-1353", "missing")}
                                data-native-key="proposal-saved-1353"
                                value={ui.value("proposal-saved-1353", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1353", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1354">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price September 2025"}
                                data-native-key="proposal-saved-1355"
                                value={ui.value("proposal-saved-1355", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1355", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1356">
                              <button
                                type={"button"}
                                className={ui.className("proposal-saved-1357", "btn small ghost danger")}
                                data-del={"2025-09"}
                                data-native-key="proposal-saved-1357"
                                onClick={(event) => ui.activate("proposal-saved-1357", event)}
                              >
                                {ui.text("proposal-saved-1358", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-saved-1359") && (
                          <tr
                            data-month={"2025-08"}
                            data-native-key="proposal-saved-1359"
                            onClick={(event) => ui.activate("proposal-saved-1359", event)}
                          >
                            <td data-native-key="proposal-saved-1360">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-saved-1361"
                                value={ui.value("proposal-saved-1361", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1361", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1362">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date August 2025"}
                                data-native-key="proposal-saved-1363"
                                value={ui.value("proposal-saved-1363", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1363", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1364">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price August 2025"}
                                data-native-key="proposal-saved-1365"
                                value={ui.value("proposal-saved-1365", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1365", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1366">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price August 2025"}
                                data-native-key="proposal-saved-1367"
                                value={ui.value("proposal-saved-1367", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1367", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1368">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price August 2025"}
                                className={ui.className("proposal-saved-1369", "missing")}
                                data-native-key="proposal-saved-1369"
                                value={ui.value("proposal-saved-1369", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1369", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1370">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price August 2025"}
                                data-native-key="proposal-saved-1371"
                                value={ui.value("proposal-saved-1371", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1371", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1372">
                              <button
                                type={"button"}
                                className={ui.className("proposal-saved-1373", "btn small ghost danger")}
                                data-del={"2025-08"}
                                data-native-key="proposal-saved-1373"
                                onClick={(event) => ui.activate("proposal-saved-1373", event)}
                              >
                                {ui.text("proposal-saved-1374", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-saved-1375") && (
                          <tr
                            data-month={"2025-07"}
                            data-native-key="proposal-saved-1375"
                            onClick={(event) => ui.activate("proposal-saved-1375", event)}
                          >
                            <td data-native-key="proposal-saved-1376">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-saved-1377"
                                value={ui.value("proposal-saved-1377", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1377", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1378">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date July 2025"}
                                data-native-key="proposal-saved-1379"
                                value={ui.value("proposal-saved-1379", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1379", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1380">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price July 2025"}
                                data-native-key="proposal-saved-1381"
                                value={ui.value("proposal-saved-1381", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1381", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1382">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price July 2025"}
                                data-native-key="proposal-saved-1383"
                                value={ui.value("proposal-saved-1383", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1383", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1384">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price July 2025"}
                                className={ui.className("proposal-saved-1385", "missing")}
                                data-native-key="proposal-saved-1385"
                                value={ui.value("proposal-saved-1385", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1385", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1386">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price July 2025"}
                                data-native-key="proposal-saved-1387"
                                value={ui.value("proposal-saved-1387", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1387", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1388">
                              <button
                                type={"button"}
                                className={ui.className("proposal-saved-1389", "btn small ghost danger")}
                                data-del={"2025-07"}
                                data-native-key="proposal-saved-1389"
                                onClick={(event) => ui.activate("proposal-saved-1389", event)}
                              >
                                {ui.text("proposal-saved-1390", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-saved-1391") && (
                          <tr
                            data-month={"2025-06"}
                            data-native-key="proposal-saved-1391"
                            onClick={(event) => ui.activate("proposal-saved-1391", event)}
                          >
                            <td data-native-key="proposal-saved-1392">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-saved-1393"
                                value={ui.value("proposal-saved-1393", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1393", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1394">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date June 2025"}
                                data-native-key="proposal-saved-1395"
                                value={ui.value("proposal-saved-1395", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1395", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1396">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price June 2025"}
                                data-native-key="proposal-saved-1397"
                                value={ui.value("proposal-saved-1397", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1397", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1398">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price June 2025"}
                                data-native-key="proposal-saved-1399"
                                value={ui.value("proposal-saved-1399", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1399", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1400">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price June 2025"}
                                className={ui.className("proposal-saved-1401", "missing")}
                                data-native-key="proposal-saved-1401"
                                value={ui.value("proposal-saved-1401", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1401", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1402">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price June 2025"}
                                data-native-key="proposal-saved-1403"
                                value={ui.value("proposal-saved-1403", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1403", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1404">
                              <button
                                type={"button"}
                                className={ui.className("proposal-saved-1405", "btn small ghost danger")}
                                data-del={"2025-06"}
                                data-native-key="proposal-saved-1405"
                                onClick={(event) => ui.activate("proposal-saved-1405", event)}
                              >
                                {ui.text("proposal-saved-1406", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-saved-1407") && (
                          <tr
                            data-month={"2025-05"}
                            data-native-key="proposal-saved-1407"
                            onClick={(event) => ui.activate("proposal-saved-1407", event)}
                          >
                            <td data-native-key="proposal-saved-1408">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-saved-1409"
                                value={ui.value("proposal-saved-1409", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1409", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1410">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date May 2025"}
                                data-native-key="proposal-saved-1411"
                                value={ui.value("proposal-saved-1411", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1411", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1412">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price May 2025"}
                                data-native-key="proposal-saved-1413"
                                value={ui.value("proposal-saved-1413", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1413", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1414">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price May 2025"}
                                data-native-key="proposal-saved-1415"
                                value={ui.value("proposal-saved-1415", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1415", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1416">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price May 2025"}
                                className={ui.className("proposal-saved-1417", "missing")}
                                data-native-key="proposal-saved-1417"
                                value={ui.value("proposal-saved-1417", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1417", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1418">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price May 2025"}
                                data-native-key="proposal-saved-1419"
                                value={ui.value("proposal-saved-1419", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1419", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1420">
                              <button
                                type={"button"}
                                className={ui.className("proposal-saved-1421", "btn small ghost danger")}
                                data-del={"2025-05"}
                                data-native-key="proposal-saved-1421"
                                onClick={(event) => ui.activate("proposal-saved-1421", event)}
                              >
                                {ui.text("proposal-saved-1422", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-saved-1423") && (
                          <tr
                            data-month={"2025-04"}
                            data-native-key="proposal-saved-1423"
                            onClick={(event) => ui.activate("proposal-saved-1423", event)}
                          >
                            <td data-native-key="proposal-saved-1424">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-saved-1425"
                                value={ui.value("proposal-saved-1425", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1425", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1426">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date April 2025"}
                                data-native-key="proposal-saved-1427"
                                value={ui.value("proposal-saved-1427", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1427", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1428">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price April 2025"}
                                data-native-key="proposal-saved-1429"
                                value={ui.value("proposal-saved-1429", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1429", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1430">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price April 2025"}
                                data-native-key="proposal-saved-1431"
                                value={ui.value("proposal-saved-1431", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1431", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1432">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price April 2025"}
                                className={ui.className("proposal-saved-1433", "missing")}
                                data-native-key="proposal-saved-1433"
                                value={ui.value("proposal-saved-1433", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1433", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1434">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price April 2025"}
                                data-native-key="proposal-saved-1435"
                                value={ui.value("proposal-saved-1435", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1435", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1436">
                              <button
                                type={"button"}
                                className={ui.className("proposal-saved-1437", "btn small ghost danger")}
                                data-del={"2025-04"}
                                data-native-key="proposal-saved-1437"
                                onClick={(event) => ui.activate("proposal-saved-1437", event)}
                              >
                                {ui.text("proposal-saved-1438", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-saved-1439") && (
                          <tr
                            data-month={"2025-03"}
                            data-native-key="proposal-saved-1439"
                            onClick={(event) => ui.activate("proposal-saved-1439", event)}
                          >
                            <td data-native-key="proposal-saved-1440">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-saved-1441"
                                value={ui.value("proposal-saved-1441", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1441", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1442">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date March 2025"}
                                data-native-key="proposal-saved-1443"
                                value={ui.value("proposal-saved-1443", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1443", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1444">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price March 2025"}
                                data-native-key="proposal-saved-1445"
                                value={ui.value("proposal-saved-1445", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1445", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1446">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price March 2025"}
                                data-native-key="proposal-saved-1447"
                                value={ui.value("proposal-saved-1447", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1447", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1448">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price March 2025"}
                                className={ui.className("proposal-saved-1449", "missing")}
                                data-native-key="proposal-saved-1449"
                                value={ui.value("proposal-saved-1449", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1449", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1450">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price March 2025"}
                                data-native-key="proposal-saved-1451"
                                value={ui.value("proposal-saved-1451", "")}
                                onChange={(event) =>
                                  ui.change("proposal-saved-1451", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-saved-1452">
                              <button
                                type={"button"}
                                className={ui.className("proposal-saved-1453", "btn small ghost danger")}
                                data-del={"2025-03"}
                                data-native-key="proposal-saved-1453"
                                onClick={(event) => ui.activate("proposal-saved-1453", event)}
                              >
                                {ui.text("proposal-saved-1454", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                      </>,
                    )}
                  </tbody>
                  {ui.text("proposal-saved-1455", "\n          ")}
                </table>
                {ui.text("proposal-saved-1456", "\n        ")}
              </div>
              {ui.text("proposal-saved-1457", "\n        ")}
              <p
                className={ui.className("proposal-saved-1458", "hint")}
                id={"priceNote"}
                style={{ margin: "8px 2px 0" }}
                data-native-key="proposal-saved-1458"
              >
                {ui.text(
                  "proposal-saved-1459",
                  "Built-in prices (Mar-25 to Sep-26). Save after editing to keep your changes.",
                )}
              </p>
              {ui.text("proposal-saved-1460", "\n        ")}
              <div
                className={ui.className("proposal-saved-1461", "section-head")}
                style={{ margin: "26px 0 12px" }}
                data-native-key="proposal-saved-1461"
              >
                {ui.text("proposal-saved-1462", "\n          ")}
                <div data-native-key="proposal-saved-1463">
                  <h2
                    data-native-key="proposal-saved-1464"
                    onClick={(event) => ui.fold("proposal-saved-1464", event)}
                  >
                    {ui.text("proposal-saved-1465", "Calculation settings")}
                  </h2>
                  <p data-native-key="proposal-saved-1466">
                    {ui.text(
                      "proposal-saved-1467",
                      "Used by every proposal. Conversion factor = kg of LPG that replaces one litre of the fuel.",
                    )}
                  </p>
                </div>
                {ui.text("proposal-saved-1468", "\n          ")}
                <div
                  className={ui.className("proposal-saved-1469", "actions")}
                  data-native-key="proposal-saved-1469"
                >
                  <button
                    className={ui.className("proposal-saved-1470", "btn")}
                    type={"button"}
                    id={"resetSettings"}
                    data-native-key="proposal-saved-1470"
                    onClick={(event) => ui.activate("proposal-saved-1470", event)}
                  >
                    {ui.text("proposal-saved-1471", "Reset to defaults")}
                  </button>
                  <button
                    className={ui.className("proposal-saved-1472", "btn primary")}
                    type={"button"}
                    id={"saveSettings"}
                    data-native-key="proposal-saved-1472"
                    onClick={(event) => ui.activate("proposal-saved-1472", event)}
                  >
                    {ui.text("proposal-saved-1473", "Save settings")}
                  </button>
                </div>
                {ui.text("proposal-saved-1474", "\n        ")}
              </div>
              {ui.text("proposal-saved-1475", "\n        ")}
              <div
                className={ui.className("proposal-saved-1476", "card")}
                style={{ padding: "16px 18px" }}
                data-native-key="proposal-saved-1476"
              >
                <div
                  className={ui.className("proposal-saved-1477", "settings")}
                  id={"settingsGrid"}
                  data-native-key="proposal-saved-1477"
                >
                  <label
                    className={ui.className("proposal-saved-1478", "f")}
                    data-native-key="proposal-saved-1478"
                  >
                    <span data-native-key="proposal-saved-1479">
                      {ui.text("proposal-saved-1480", "Factor, furnace oil")}
                    </span>
                    <input
                      type={"number"}
                      step={"any"}
                      data-key={"factor.FO"}
                      id={"set-factor-FO"}
                      data-native-key="proposal-saved-1481"
                      value={ui.value("proposal-saved-1481", "")}
                      onChange={(event) => ui.change("proposal-saved-1481", event.target.value, event)}
                    />
                  </label>
                  <label
                    className={ui.className("proposal-saved-1482", "f")}
                    data-native-key="proposal-saved-1482"
                  >
                    <span data-native-key="proposal-saved-1483">
                      {ui.text("proposal-saved-1484", "Factor, LDO")}
                    </span>
                    <input
                      type={"number"}
                      step={"any"}
                      data-key={"factor.LDO"}
                      id={"set-factor-LDO"}
                      data-native-key="proposal-saved-1485"
                      value={ui.value("proposal-saved-1485", "")}
                      onChange={(event) => ui.change("proposal-saved-1485", event.target.value, event)}
                    />
                  </label>
                  <label
                    className={ui.className("proposal-saved-1486", "f")}
                    data-native-key="proposal-saved-1486"
                  >
                    <span data-native-key="proposal-saved-1487">
                      {ui.text("proposal-saved-1488", "Factor, HSD")}
                    </span>
                    <input
                      type={"number"}
                      step={"any"}
                      data-key={"factor.HSD"}
                      id={"set-factor-HSD"}
                      data-native-key="proposal-saved-1489"
                      value={ui.value("proposal-saved-1489", "")}
                      onChange={(event) => ui.change("proposal-saved-1489", event.target.value, event)}
                    />
                  </label>
                  <label
                    className={ui.className("proposal-saved-1490", "f")}
                    data-native-key="proposal-saved-1490"
                  >
                    <span data-native-key="proposal-saved-1491">
                      {ui.text("proposal-saved-1492", "Factor, tyre oil")}
                    </span>
                    <input
                      type={"number"}
                      step={"any"}
                      data-key={"factor.TYRE"}
                      id={"set-factor-TYRE"}
                      data-native-key="proposal-saved-1493"
                      value={ui.value("proposal-saved-1493", "")}
                      onChange={(event) => ui.change("proposal-saved-1493", event.target.value, event)}
                    />
                  </label>
                  <label
                    className={ui.className("proposal-saved-1494", "f")}
                    data-native-key="proposal-saved-1494"
                  >
                    <span data-native-key="proposal-saved-1495">
                      {ui.text("proposal-saved-1496", "Pre-heating FO, ₹/L")}
                    </span>
                    <input
                      type={"number"}
                      step={"any"}
                      data-key={"preheat.FO"}
                      id={"set-preheat-FO"}
                      data-native-key="proposal-saved-1497"
                      value={ui.value("proposal-saved-1497", "")}
                      onChange={(event) => ui.change("proposal-saved-1497", event.target.value, event)}
                    />
                  </label>
                  <label
                    className={ui.className("proposal-saved-1498", "f")}
                    data-native-key="proposal-saved-1498"
                  >
                    <span data-native-key="proposal-saved-1499">
                      {ui.text("proposal-saved-1500", "Pre-heating LDO, ₹/L")}
                    </span>
                    <input
                      type={"number"}
                      step={"any"}
                      data-key={"preheat.LDO"}
                      id={"set-preheat-LDO"}
                      data-native-key="proposal-saved-1501"
                      value={ui.value("proposal-saved-1501", "")}
                      onChange={(event) => ui.change("proposal-saved-1501", event.target.value, event)}
                    />
                  </label>
                  <label
                    className={ui.className("proposal-saved-1502", "f")}
                    data-native-key="proposal-saved-1502"
                  >
                    <span data-native-key="proposal-saved-1503">
                      {ui.text("proposal-saved-1504", "Pre-heating HSD, ₹/L")}
                    </span>
                    <input
                      type={"number"}
                      step={"any"}
                      data-key={"preheat.HSD"}
                      id={"set-preheat-HSD"}
                      data-native-key="proposal-saved-1505"
                      value={ui.value("proposal-saved-1505", "")}
                      onChange={(event) => ui.change("proposal-saved-1505", event.target.value, event)}
                    />
                  </label>
                  <label
                    className={ui.className("proposal-saved-1506", "f")}
                    data-native-key="proposal-saved-1506"
                  >
                    <span data-native-key="proposal-saved-1507">
                      {ui.text("proposal-saved-1508", "Pre-heating tyre oil, ₹/L")}
                    </span>
                    <input
                      type={"number"}
                      step={"any"}
                      data-key={"preheat.TYRE"}
                      id={"set-preheat-TYRE"}
                      data-native-key="proposal-saved-1509"
                      value={ui.value("proposal-saved-1509", "")}
                      onChange={(event) => ui.change("proposal-saved-1509", event.target.value, event)}
                    />
                  </label>
                  <label
                    className={ui.className("proposal-saved-1510", "f")}
                    data-native-key="proposal-saved-1510"
                  >
                    <span data-native-key="proposal-saved-1511">
                      {ui.text("proposal-saved-1512", "Liquid-fuel transport, ₹/L")}
                    </span>
                    <input
                      type={"number"}
                      step={"any"}
                      data-key={"transport"}
                      id={"set-transport"}
                      data-native-key="proposal-saved-1513"
                      value={ui.value("proposal-saved-1513", "")}
                      onChange={(event) => ui.change("proposal-saved-1513", event.target.value, event)}
                    />
                  </label>
                  <label
                    className={ui.className("proposal-saved-1514", "f")}
                    data-native-key="proposal-saved-1514"
                  >
                    <span data-native-key="proposal-saved-1515">
                      {ui.text("proposal-saved-1516", "Maintenance loading, %")}
                    </span>
                    <input
                      type={"number"}
                      step={"any"}
                      data-key={"maintPct"}
                      id={"set-maintPct"}
                      data-native-key="proposal-saved-1517"
                      value={ui.value("proposal-saved-1517", "")}
                      onChange={(event) => ui.change("proposal-saved-1517", event.target.value, event)}
                    />
                  </label>
                  <label
                    className={ui.className("proposal-saved-1518", "f")}
                    data-native-key="proposal-saved-1518"
                  >
                    <span data-native-key="proposal-saved-1519">
                      {ui.text("proposal-saved-1520", "Months in comparison")}
                    </span>
                    <input
                      type={"number"}
                      step={"any"}
                      data-key={"months"}
                      id={"set-months"}
                      data-native-key="proposal-saved-1521"
                      value={ui.value("proposal-saved-1521", "")}
                      onChange={(event) => ui.change("proposal-saved-1521", event.target.value, event)}
                    />
                  </label>
                  <label
                    className={ui.className("proposal-saved-1522", "f")}
                    data-native-key="proposal-saved-1522"
                  >
                    <span data-native-key="proposal-saved-1523">
                      {ui.text("proposal-saved-1524", "Months at customer price")}
                    </span>
                    <input
                      type={"number"}
                      step={"any"}
                      data-key={"customerPriceMonths"}
                      id={"set-customerPriceMonths"}
                      data-native-key="proposal-saved-1525"
                      value={ui.value("proposal-saved-1525", "")}
                      onChange={(event) => ui.change("proposal-saved-1525", event.target.value, event)}
                    />
                  </label>
                  <label
                    className={ui.className("proposal-saved-1526", "f")}
                    data-native-key="proposal-saved-1526"
                  >
                    <span data-native-key="proposal-saved-1527">
                      {ui.text("proposal-saved-1528", "Default LPG discount, ₹/kg")}
                    </span>
                    <input
                      type={"number"}
                      step={"any"}
                      data-key={"discount"}
                      id={"set-discount"}
                      data-native-key="proposal-saved-1529"
                      value={ui.value("proposal-saved-1529", "")}
                      onChange={(event) => ui.change("proposal-saved-1529", event.target.value, event)}
                    />
                  </label>
                  <label
                    className={ui.className("proposal-saved-1530", "f")}
                    data-native-key="proposal-saved-1530"
                  >
                    <span data-native-key="proposal-saved-1531">
                      {ui.text("proposal-saved-1532", "Default installation days")}
                    </span>
                    <input
                      type={"number"}
                      step={"any"}
                      data-key={"installDays"}
                      id={"set-installDays"}
                      data-native-key="proposal-saved-1533"
                      value={ui.value("proposal-saved-1533", "")}
                      onChange={(event) => ui.change("proposal-saved-1533", event.target.value, event)}
                    />
                  </label>
                </div>
              </div>
              {ui.text("proposal-saved-1534", "\n      ")}
            </section>
            {ui.text("proposal-saved-1535", "\n    ")}
          </div>
          {ui.text("proposal-saved-1536", "\n  ")}
        </div>
        {ui.text("proposal-saved-1537", "\n")}
      </div>
      {ui.text("proposal-saved-1538", "\n")}
      <div
        className={ui.className("proposal-saved-1539", "pick-wrap")}
        id={"itemPick"}
        hidden={true}
        data-native-key="proposal-saved-1539"
      >
        {ui.text("proposal-saved-1540", "\n  ")}
        <div
          className={ui.className("proposal-saved-1541", "pick")}
          role={"dialog"}
          aria-label={"Items master"}
          data-native-key="proposal-saved-1541"
          onClick={(event) => ui.activate("proposal-saved-1541", event)}
        >
          {ui.text("proposal-saved-1542", "\n    ")}
          <div
            className={ui.className("proposal-saved-1543", "pick-head")}
            data-native-key="proposal-saved-1543"
          >
            <div data-native-key="proposal-saved-1544">
              <b data-native-key="proposal-saved-1545">{ui.text("proposal-saved-1546", "Items master")}</b>
              <span
                className={ui.className("proposal-saved-1547", "hint")}
                id={"pickMeta"}
                data-native-key="proposal-saved-1547"
              >
                {ui.text(
                  "proposal-saved-1548",
                  "Zoho item master with vendor quotes, from Grid › Vendors › Items",
                )}
              </span>
            </div>
            <button
              className={ui.className("proposal-saved-1549", "btn small ghost")}
              type={"button"}
              id={"pickClose"}
              data-native-key="proposal-saved-1549"
              onClick={(event) => ui.activate("proposal-saved-1549", event)}
            >
              {ui.text("proposal-saved-1550", "✕")}
            </button>
          </div>
          {ui.text("proposal-saved-1551", "\n    ")}
          <input
            type={"search"}
            id={"pickQ"}
            placeholder={"Search item, SKU, category or vendor…"}
            autoComplete={"off"}
            data-native-key="proposal-saved-1552"
            value={ui.value("proposal-saved-1552", "")}
            onChange={(event) => ui.change("proposal-saved-1552", event.target.value, event)}
          />
          {ui.text("proposal-saved-1553", "\n    ")}
          <div
            className={ui.className("proposal-saved-1554", "pick-list")}
            id={"pickList"}
            data-native-key="proposal-saved-1554"
          ></div>
          {ui.text("proposal-saved-1555", "\n    ")}
          <p
            className={ui.className("proposal-saved-1556", "hint")}
            style={{ margin: "8px 0 0" }}
            data-native-key="proposal-saved-1556"
          >
            {ui.text(
              "proposal-saved-1557",
              "Picking an item adds a line to the equipment list at the vendor's L1 quote. Vendor names stay inside Grid — the customer's proposal shows only the item and the amount.",
            )}
          </p>
          {ui.text("proposal-saved-1558", "\n  ")}
        </div>
        {ui.text("proposal-saved-1559", "\n")}
      </div>
      {ui.text("proposal-saved-1560", "\n")}
      <div
        className={ui.className("proposal-saved-1561", "toast")}
        id={"toast"}
        hidden={true}
        data-native-key="proposal-saved-1561"
      ></div>
      {ui.text("proposal-saved-1562", "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n")}
    </div>
  );
}
