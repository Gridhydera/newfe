// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function ProposalPricesScreen({ ui }) {
  return (
    <div className="native-document native-proposal" data-native-screen="proposal-prices">
      <div
        className={ui.className("proposal-prices-1", "app-shell")}
        id={"shell"}
        data-native-key="proposal-prices-1"
      >
        {ui.text("proposal-prices-2", "\n  ")}
        <aside
          className={ui.className("proposal-prices-3", "app-side")}
          aria-label={"Grid"}
          data-native-key="proposal-prices-3"
        >
          {ui.text("proposal-prices-4", "\n    ")}
          <span className={ui.className("proposal-prices-5", "brand")} data-native-key="proposal-prices-5">
            <span
              className={ui.className("proposal-prices-6", "brand-logo")}
              role={"img"}
              aria-label={"Clear Energy"}
              data-native-key="proposal-prices-6"
              onClick={(event) => ui.activate("proposal-prices-6", event)}
            ></span>
          </span>
          {ui.text("proposal-prices-7", "\n    ")}
          <nav
            className={ui.className("proposal-prices-8", "app-nav")}
            aria-label={"Proposal builder"}
            data-native-key="proposal-prices-8"
          >
            {ui.text("proposal-prices-9", "\n      ")}
            <div
              className={ui.className("proposal-prices-10", "nav-group")}
              data-native-key="proposal-prices-10"
            >
              <h6 data-native-key="proposal-prices-11">{ui.text("proposal-prices-12", "Proposals")}</h6>
              {ui.text("proposal-prices-13", "\n        ")}
              <button
                className={ui.className("proposal-prices-14", "nav-item")}
                type={"button"}
                data-tab={"new"}
                aria-selected={"false"}
                data-native-key="proposal-prices-14"
                onClick={(event) => ui.activate("proposal-prices-14", event)}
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
                  data-native-key="proposal-prices-15"
                >
                  <path d={"M6 2h8l6 6v14H6z"} data-native-key="proposal-prices-16"></path>
                  <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="proposal-prices-17"></path>
                </svg>
                {ui.text("proposal-prices-18", "New proposal")}
              </button>
              {ui.text("proposal-prices-19", "\n        ")}
              <button
                className={ui.className("proposal-prices-20", "nav-item")}
                type={"button"}
                data-tab={"saved"}
                aria-selected={"false"}
                data-native-key="proposal-prices-20"
                onClick={(event) => ui.activate("proposal-prices-20", event)}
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
                  data-native-key="proposal-prices-21"
                >
                  <path
                    d={"M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"}
                    data-native-key="proposal-prices-22"
                  ></path>
                </svg>
                {ui.text("proposal-prices-23", "Saved proposals")}
                <span
                  className={ui.className("proposal-prices-24", "cnt")}
                  data-saved-count={""}
                  data-native-key="proposal-prices-24"
                  onClick={(event) => ui.activate("proposal-prices-24", event)}
                >
                  {ui.text("proposal-prices-25", "0")}
                </span>
              </button>
              {ui.text("proposal-prices-26", "\n      ")}
            </div>
            {ui.text("proposal-prices-27", "\n      ")}
            <div
              className={ui.className("proposal-prices-28", "nav-group")}
              data-native-key="proposal-prices-28"
            >
              <h6 data-native-key="proposal-prices-29">{ui.text("proposal-prices-30", "Admin")}</h6>
              {ui.text("proposal-prices-31", "\n        ")}
              <button
                className={ui.className("proposal-prices-32", "nav-item")}
                type={"button"}
                data-tab={"prices"}
                aria-selected={"true"}
                data-native-key="proposal-prices-32"
                onClick={(event) => ui.activate("proposal-prices-32", event)}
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
                  data-native-key="proposal-prices-33"
                >
                  <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="proposal-prices-34"></path>
                </svg>
                {ui.text("proposal-prices-35", "Monthly prices")}
              </button>
              {ui.text("proposal-prices-36", "\n      ")}
            </div>
            {ui.text("proposal-prices-37", "\n    ")}
          </nav>
          {ui.text("proposal-prices-38", "\n    ")}
          <div
            className={ui.className("proposal-prices-39", "side-foot")}
            data-native-key="proposal-prices-39"
          >
            {ui.text("proposal-prices-40", "Clear Energy · Proposal builder")}
          </div>
          {ui.text("proposal-prices-41", "\n  ")}
        </aside>
        {ui.text("proposal-prices-42", "\n\n  ")}
        <div className={ui.className("proposal-prices-43", "app-main")} data-native-key="proposal-prices-43">
          {ui.text("proposal-prices-44", "\n    ")}
          <header
            className={ui.className("proposal-prices-45", "topbar")}
            data-native-key="proposal-prices-45"
          >
            {ui.text("proposal-prices-46", "\n      ")}
            <span
              className={ui.className("proposal-prices-47", "brand-mark")}
              role={"img"}
              aria-label={"Clear Energy"}
              id={"topMark"}
              hidden={true}
              data-native-key="proposal-prices-47"
              onClick={(event) => ui.activate("proposal-prices-47", event)}
            ></span>
            {ui.text("proposal-prices-48", "\n      ")}
            <div data-native-key="proposal-prices-49">
              <div
                className={ui.className("proposal-prices-50", "crumb")}
                id={"crumb"}
                data-native-key="proposal-prices-50"
              >
                {ui.text("proposal-prices-51", "Workspace › ")}
                <b data-native-key="proposal-prices-52">{ui.text("proposal-prices-53", "Proposals")}</b>
              </div>
              <h1 id={"pageTitle"} data-native-key="proposal-prices-54">
                {ui.heading("proposal-prices-55", "Proposal builder")}
              </h1>
            </div>
            {ui.text("proposal-prices-56", "\n      ")}
            <div
              className={ui.className("proposal-prices-57", "t-right")}
              data-native-key="proposal-prices-57"
            >
              {ui.text("proposal-prices-58", "\n        ")}
              <div
                className={ui.className("proposal-prices-59", "seg")}
                role={"tablist"}
                aria-label={"Sections"}
                id={"topTabs"}
                hidden={true}
                data-native-key="proposal-prices-59"
                onClick={(event) => ui.activate("proposal-prices-59", event)}
              >
                {ui.text("proposal-prices-60", "\n          ")}
                <button
                  role={"tab"}
                  type={"button"}
                  data-tab={"new"}
                  aria-selected={"false"}
                  data-native-key="proposal-prices-61"
                  onClick={(event) => ui.activate("proposal-prices-61", event)}
                >
                  {ui.text("proposal-prices-62", "New proposal")}
                </button>
                {ui.text("proposal-prices-63", "\n          ")}
                <button
                  role={"tab"}
                  type={"button"}
                  data-tab={"saved"}
                  aria-selected={"false"}
                  data-native-key="proposal-prices-64"
                  onClick={(event) => ui.activate("proposal-prices-64", event)}
                >
                  {ui.text("proposal-prices-65", "Saved ")}
                  <span
                    className={ui.className("proposal-prices-66", "cnt")}
                    data-saved-count={""}
                    data-native-key="proposal-prices-66"
                    onClick={(event) => ui.activate("proposal-prices-66", event)}
                  >
                    {ui.text("proposal-prices-67", "0")}
                  </span>
                </button>
                {ui.text("proposal-prices-68", "\n          ")}
                <button
                  role={"tab"}
                  type={"button"}
                  data-tab={"prices"}
                  aria-selected={"true"}
                  data-native-key="proposal-prices-69"
                  onClick={(event) => ui.activate("proposal-prices-69", event)}
                >
                  {ui.text("proposal-prices-70", "Monthly prices")}
                </button>
                {ui.text("proposal-prices-71", "\n        ")}
              </div>
              {ui.text("proposal-prices-72", "\n      ")}
            </div>
            {ui.text("proposal-prices-73", "\n    ")}
          </header>
          {ui.text("proposal-prices-74", "\n\n    ")}
          <div className={ui.className("proposal-prices-75", "content")} data-native-key="proposal-prices-75">
            {ui.text("proposal-prices-76", "\n      ")}
            {ui.text("proposal-prices-78", "\n      ")}
            <section
              id={"view-new"}
              role={"tabpanel"}
              hidden={true}
              data-native-key="proposal-prices-79"
              onClick={(event) => ui.activate("proposal-prices-79", event)}
            >
              {ui.text("proposal-prices-80", "\n        ")}
              <div
                className={ui.className("proposal-prices-81", "callout info")}
                id={"leadBar"}
                hidden={true}
                style={{ marginBottom: "14px" }}
                data-native-key="proposal-prices-81"
              >
                <span id={"leadBarText"} data-native-key="proposal-prices-82"></span>
                <button
                  className={ui.className("proposal-prices-83", "btn small")}
                  id={"leadBarClose"}
                  type={"button"}
                  data-native-key="proposal-prices-83"
                  onClick={(event) => ui.activate("proposal-prices-83", event)}
                >
                  {ui.text("proposal-prices-84", "Dismiss")}
                </button>
              </div>
              {ui.text("proposal-prices-85", "\n        ")}
              <div
                className={ui.className("proposal-prices-86", "callout")}
                id={"exampleBar"}
                style={{ marginBottom: "14px" }}
                data-native-key="proposal-prices-86"
              >
                <span id={"exampleText"} data-native-key="proposal-prices-87">
                  {ui.text(
                    "proposal-prices-88",
                    "Example filled in: KNR Constructions Limited. Replace with your customer’s details.",
                  )}
                </span>
                <button
                  className={ui.className("proposal-prices-89", "btn small")}
                  id={"clearForm"}
                  type={"button"}
                  data-native-key="proposal-prices-89"
                  onClick={(event) => ui.activate("proposal-prices-89", event)}
                >
                  {ui.text("proposal-prices-90", "Start blank")}
                </button>
              </div>
              {ui.text("proposal-prices-91", "\n        ")}
              <div
                className={ui.className("proposal-prices-92", "grid")}
                data-native-key="proposal-prices-92"
              >
                {ui.text("proposal-prices-93", "\n          ")}
                <form
                  id={"form"}
                  autoComplete={"off"}
                  noValidate={true}
                  data-native-key="proposal-prices-94"
                  onSubmit={(event) => ui.submit("proposal-prices-94", event)}
                >
                  {ui.text("proposal-prices-95", "\n            ")}
                  <fieldset
                    className={ui.className("proposal-prices-96", "card v11box")}
                    data-native-key="proposal-prices-96"
                  >
                    {ui.text("proposal-prices-97", "\n              ")}
                    <legend
                      className={ui.className("proposal-prices-98", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="proposal-prices-98"
                    >
                      <b data-native-key="proposal-prices-99">{ui.text("proposal-prices-100", "Customer")}</b>
                      <small data-native-key="proposal-prices-101">
                        {ui.text("proposal-prices-102", "shown on the cover and throughout")}
                      </small>
                      <button
                        type={"button"}
                        className={ui.className("proposal-prices-103", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="proposal-prices-103"
                        onClick={(event) => ui.activate("proposal-prices-103", event)}
                      ></button>
                    </legend>
                    {ui.text("proposal-prices-104", "\n              ")}
                    <div
                      className={ui.className("proposal-prices-105", "row")}
                      data-native-key="proposal-prices-105"
                    >
                      {ui.text("proposal-prices-106", "\n                ")}
                      <label
                        className={ui.className("proposal-prices-107", "f span2")}
                        data-native-key="proposal-prices-107"
                      >
                        <span data-native-key="proposal-prices-108">
                          {ui.text("proposal-prices-109", "Company name")}
                        </span>
                        <input
                          type={"text"}
                          id={"company"}
                          placeholder={"e.g. KNR Constructions Limited"}
                          data-native-key="proposal-prices-110"
                          value={ui.value("proposal-prices-110", "")}
                          onChange={(event) => ui.change("proposal-prices-110", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-prices-111", "\n                ")}
                      <label
                        className={ui.className("proposal-prices-112", "f")}
                        data-native-key="proposal-prices-112"
                      >
                        <span data-native-key="proposal-prices-113">
                          {ui.text("proposal-prices-114", "Short name used in the text")}
                        </span>
                        <input
                          type={"text"}
                          id={"shortName"}
                          placeholder={"e.g. KNR"}
                          data-native-key="proposal-prices-115"
                          value={ui.value("proposal-prices-115", "")}
                          onChange={(event) => ui.change("proposal-prices-115", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-prices-116", "\n                ")}
                      <label
                        className={ui.className("proposal-prices-117", "f")}
                        data-native-key="proposal-prices-117"
                      >
                        <span data-native-key="proposal-prices-118">
                          {ui.text("proposal-prices-119", "Kind attention ")}
                          <i data-native-key="proposal-prices-120">
                            {ui.text("proposal-prices-121", "(name, designation)")}
                          </i>
                        </span>
                        <input
                          type={"text"}
                          id={"attention"}
                          placeholder={"Mr. A. Sridhar Reddy, DGM – Mechanical"}
                          data-native-key="proposal-prices-122"
                          value={ui.value("proposal-prices-122", "")}
                          onChange={(event) => ui.change("proposal-prices-122", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-prices-123", "\n                ")}
                      <label
                        className={ui.className("proposal-prices-124", "f span2")}
                        data-native-key="proposal-prices-124"
                      >
                        <span data-native-key="proposal-prices-125">
                          {ui.text("proposal-prices-126", "Address")}
                        </span>
                        <input
                          type={"text"}
                          id={"address"}
                          placeholder={"Plot No., area, city PIN, state"}
                          data-native-key="proposal-prices-127"
                          value={ui.value("proposal-prices-127", "")}
                          onChange={(event) => ui.change("proposal-prices-127", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-prices-128", "\n              ")}
                    </div>
                    {ui.text("proposal-prices-129", "\n              ")}
                    <div
                      className={ui.className("proposal-prices-130", "row")}
                      data-native-key="proposal-prices-130"
                    >
                      {ui.text("proposal-prices-131", "\n                ")}
                      <div
                        className={ui.className("proposal-prices-132", "f span2")}
                        data-native-key="proposal-prices-132"
                      >
                        <span data-native-key="proposal-prices-133">
                          {ui.text("proposal-prices-134", "Customer logo ")}
                          <i data-native-key="proposal-prices-135">
                            {ui.text("proposal-prices-136", "(PNG or JPG, optional)")}
                          </i>
                        </span>
                        {ui.text("proposal-prices-137", "\n                  ")}
                        <div
                          className={ui.className("proposal-prices-138", "logo-drop")}
                          data-native-key="proposal-prices-138"
                        >
                          {ui.text("proposal-prices-139", "\n                    ")}
                          <div
                            className={ui.className("proposal-prices-140", "logo-box")}
                            id={"logoBox"}
                            data-native-key="proposal-prices-140"
                          >
                            <em data-native-key="proposal-prices-141">
                              {ui.text("proposal-prices-142", "No logo")}
                            </em>
                          </div>
                          {ui.text("proposal-prices-143", "\n                    ")}
                          <label
                            className={ui.className("proposal-prices-144", "btn small")}
                            htmlFor={"logoFile"}
                            data-native-key="proposal-prices-144"
                          >
                            {ui.text("proposal-prices-145", "Upload logo")}
                          </label>
                          {ui.text("proposal-prices-146", "\n                    ")}
                          <input
                            type={"file"}
                            id={"logoFile"}
                            accept={"image/png,image/jpeg,image/webp"}
                            hidden={true}
                            data-native-key="proposal-prices-147"
                            onChange={(event) => ui.file("proposal-prices-147", event.target.files)}
                          />
                          {ui.text("proposal-prices-148", "\n                    ")}
                          <button
                            className={ui.className("proposal-prices-149", "btn small ghost")}
                            type={"button"}
                            id={"logoRemove"}
                            hidden={true}
                            data-native-key="proposal-prices-149"
                            onClick={(event) => ui.activate("proposal-prices-149", event)}
                          >
                            {ui.text("proposal-prices-150", "Remove")}
                          </button>
                          {ui.text("proposal-prices-151", "\n                  ")}
                        </div>
                        {ui.text("proposal-prices-152", "\n                ")}
                      </div>
                      {ui.text("proposal-prices-153", "\n              ")}
                    </div>
                    {ui.text("proposal-prices-154", "\n            ")}
                  </fieldset>
                  {ui.text("proposal-prices-155", "\n\n            ")}
                  <fieldset
                    className={ui.className("proposal-prices-156", "card v11box")}
                    data-native-key="proposal-prices-156"
                  >
                    {ui.text("proposal-prices-157", "\n              ")}
                    <legend
                      className={ui.className("proposal-prices-158", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="proposal-prices-158"
                    >
                      <b data-native-key="proposal-prices-159">{ui.text("proposal-prices-160", "Plant")}</b>
                      <small data-native-key="proposal-prices-161">
                        {ui.text("proposal-prices-162", "industry sets the wording · equipment optional")}
                      </small>
                      <button
                        type={"button"}
                        className={ui.className("proposal-prices-163", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="proposal-prices-163"
                        onClick={(event) => ui.activate("proposal-prices-163", event)}
                      ></button>
                    </legend>
                    {ui.text("proposal-prices-164", "\n              ")}
                    <div
                      className={ui.className("proposal-prices-165", "row")}
                      data-native-key="proposal-prices-165"
                    >
                      {ui.text("proposal-prices-166", "\n                ")}
                      <label
                        className={ui.className("proposal-prices-167", "f")}
                        data-native-key="proposal-prices-167"
                      >
                        <span data-native-key="proposal-prices-168">
                          {ui.text("proposal-prices-169", "Industry (plant type)")}
                        </span>
                        <select
                          id={"industry"}
                          data-native-key="proposal-prices-170"
                          value={ui.value("proposal-prices-170", "asphalt")}
                          onChange={(event) => ui.change("proposal-prices-170", event.target.value, event)}
                        >
                          <option data-native-key="proposal-prices-171">
                            {ui.text("proposal-prices-172", "Asphalt / hot mix plant")}
                          </option>
                          <option data-native-key="proposal-prices-173">
                            {ui.text("proposal-prices-174", "Hot-dip galvanizing")}
                          </option>
                          <option data-native-key="proposal-prices-175">
                            {ui.text("proposal-prices-176", "Pharmaceuticals & bulk drugs")}
                          </option>
                          <option data-native-key="proposal-prices-177">
                            {ui.text("proposal-prices-178", "Food processing")}
                          </option>
                          <option data-native-key="proposal-prices-179">
                            {ui.text("proposal-prices-180", "Bakery & biscuits")}
                          </option>
                          <option data-native-key="proposal-prices-181">
                            {ui.text("proposal-prices-182", "Dairy")}
                          </option>
                          <option data-native-key="proposal-prices-183">
                            {ui.text("proposal-prices-184", "Edible oil refinery / solvent extraction")}
                          </option>
                          <option data-native-key="proposal-prices-185">
                            {ui.text("proposal-prices-186", "Textiles, dyeing & processing")}
                          </option>
                          <option data-native-key="proposal-prices-187">
                            {ui.text("proposal-prices-188", "Chemicals, dyes & paints")}
                          </option>
                          <option data-native-key="proposal-prices-189">
                            {ui.text("proposal-prices-190", "Powder coating & paint shops")}
                          </option>
                          <option data-native-key="proposal-prices-191">
                            {ui.text("proposal-prices-192", "Forging & heat treatment")}
                          </option>
                          <option data-native-key="proposal-prices-193">
                            {ui.text("proposal-prices-194", "Foundry")}
                          </option>
                          <option data-native-key="proposal-prices-195">
                            {ui.text("proposal-prices-196", "Steel re-rolling mill")}
                          </option>
                          <option data-native-key="proposal-prices-197">
                            {ui.text("proposal-prices-198", "Aluminium & non-ferrous")}
                          </option>
                          <option data-native-key="proposal-prices-199">
                            {ui.text("proposal-prices-200", "Ceramics, tiles & sanitaryware")}
                          </option>
                          <option data-native-key="proposal-prices-201">
                            {ui.text("proposal-prices-202", "Glass")}
                          </option>
                          <option data-native-key="proposal-prices-203">
                            {ui.text("proposal-prices-204", "Rubber & tyre")}
                          </option>
                          <option data-native-key="proposal-prices-205">
                            {ui.text("proposal-prices-206", "Paper & corrugated packaging")}
                          </option>
                          <option data-native-key="proposal-prices-207">
                            {ui.text("proposal-prices-208", "Distillery & brewery")}
                          </option>
                          <option data-native-key="proposal-prices-209">
                            {ui.text("proposal-prices-210", "Hotels, hospitals & laundries")}
                          </option>
                          <option data-native-key="proposal-prices-211">
                            {ui.text("proposal-prices-212", "Agro processing (rice, spices, tea, seeds)")}
                          </option>
                          <option data-native-key="proposal-prices-213">
                            {ui.text("proposal-prices-214", "Plastics & PVC")}
                          </option>
                          <option data-native-key="proposal-prices-215">
                            {ui.text("proposal-prices-216", "Other industry (type it)")}
                          </option>
                        </select>
                      </label>
                      {ui.text("proposal-prices-217", "\n                ")}
                      <label
                        className={ui.className("proposal-prices-218", "f")}
                        id={"industryOtherWrap"}
                        hidden={true}
                        data-native-key="proposal-prices-218"
                      >
                        <span data-native-key="proposal-prices-219">
                          {ui.text("proposal-prices-220", "Industry name ")}
                          <i data-native-key="proposal-prices-221">
                            {ui.text("proposal-prices-222", "(optional)")}
                          </i>
                        </span>
                        <input
                          type={"text"}
                          id={"industryOther"}
                          placeholder={"e.g. Asbestos sheet manufacturing"}
                          data-native-key="proposal-prices-223"
                          value={ui.value("proposal-prices-223", "")}
                          onChange={(event) => ui.change("proposal-prices-223", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-prices-224", "\n                ")}
                      <label
                        className={ui.className("proposal-prices-225", "f")}
                        id={"plantTypeWrap"}
                        data-native-key="proposal-prices-225"
                      >
                        <span data-native-key="proposal-prices-226">
                          {ui.text("proposal-prices-227", "Plant type ")}
                          <i data-native-key="proposal-prices-228">
                            {ui.text("proposal-prices-229", "(optional)")}
                          </i>
                        </span>
                        <select
                          id={"plantType"}
                          data-native-key="proposal-prices-230"
                          value={ui.value("proposal-prices-230", "")}
                          onChange={(event) => ui.change("proposal-prices-230", event.target.value, event)}
                        >
                          <option data-native-key="proposal-prices-231">
                            {ui.text("proposal-prices-232", "Not specified")}
                          </option>
                          <option data-native-key="proposal-prices-233">
                            {ui.text("proposal-prices-234", "Batch Mix")}
                          </option>
                          <option data-native-key="proposal-prices-235">
                            {ui.text("proposal-prices-236", "Drum Mix")}
                          </option>
                        </select>
                      </label>
                      {ui.text("proposal-prices-237", "\n              ")}
                    </div>
                    {ui.text("proposal-prices-238", "\n              ")}
                    <div
                      className={ui.className("proposal-prices-239", "f")}
                      style={{ marginTop: "12px" }}
                      data-native-key="proposal-prices-239"
                    >
                      <span data-native-key="proposal-prices-240">
                        {ui.text("proposal-prices-241", "Fuel the plant runs on today")}
                      </span>
                      {ui.text("proposal-prices-242", "\n                ")}
                      <div
                        className={ui.className("proposal-prices-243", "segs")}
                        id={"fuelSegs"}
                        data-native-key="proposal-prices-243"
                      >
                        {ui.text("proposal-prices-244", "\n                  ")}
                        <label
                          className={ui.className("proposal-prices-245", "seg")}
                          data-native-key="proposal-prices-245"
                        >
                          <input
                            type={"radio"}
                            name={"fuel"}
                            data-native-key="proposal-prices-246"
                            checked={ui.checked("proposal-prices-246", false)}
                            onChange={(event) =>
                              ui.change("proposal-prices-246", event.target.checked, event)
                            }
                          />
                          {ui.text("proposal-prices-247", "Furnace oil ")}
                          <small data-native-key="proposal-prices-248">
                            {ui.text("proposal-prices-249", "FO")}
                          </small>
                        </label>
                        {ui.text("proposal-prices-250", "\n                  ")}
                        <label
                          className={ui.className("proposal-prices-251", "seg")}
                          data-native-key="proposal-prices-251"
                        >
                          <input
                            type={"radio"}
                            name={"fuel"}
                            data-native-key="proposal-prices-252"
                            checked={ui.checked("proposal-prices-252", false)}
                            onChange={(event) =>
                              ui.change("proposal-prices-252", event.target.checked, event)
                            }
                          />
                          {ui.text("proposal-prices-253", "Light diesel oil ")}
                          <small data-native-key="proposal-prices-254">
                            {ui.text("proposal-prices-255", "LDO")}
                          </small>
                        </label>
                        {ui.text("proposal-prices-256", "\n                  ")}
                        <label
                          className={ui.className("proposal-prices-257", "seg")}
                          data-native-key="proposal-prices-257"
                        >
                          <input
                            type={"radio"}
                            name={"fuel"}
                            data-native-key="proposal-prices-258"
                            checked={ui.checked("proposal-prices-258", false)}
                            onChange={(event) =>
                              ui.change("proposal-prices-258", event.target.checked, event)
                            }
                          />
                          {ui.text("proposal-prices-259", "High speed diesel ")}
                          <small data-native-key="proposal-prices-260">
                            {ui.text("proposal-prices-261", "HSD")}
                          </small>
                        </label>
                        {ui.text("proposal-prices-262", "\n                  ")}
                        <label
                          className={ui.className("proposal-prices-263", "seg")}
                          data-native-key="proposal-prices-263"
                        >
                          <input
                            type={"radio"}
                            name={"fuel"}
                            data-native-key="proposal-prices-264"
                            checked={ui.checked("proposal-prices-264", false)}
                            onChange={(event) =>
                              ui.change("proposal-prices-264", event.target.checked, event)
                            }
                          />
                          {ui.text("proposal-prices-265", "Tyre oil ")}
                          <small data-native-key="proposal-prices-266">
                            {ui.text("proposal-prices-267", "sold as LDO")}
                          </small>
                        </label>
                        {ui.text("proposal-prices-268", "\n                ")}
                      </div>
                      {ui.text("proposal-prices-269", "\n              ")}
                    </div>
                    {ui.text("proposal-prices-270", "\n              ")}
                    <div
                      className={ui.className("proposal-prices-271", "f")}
                      style={{ marginTop: "14px" }}
                      data-native-key="proposal-prices-271"
                    >
                      <span data-native-key="proposal-prices-272">
                        {ui.text("proposal-prices-273", "Equipment being converted ")}
                        <i data-native-key="proposal-prices-274">
                          {ui.text(
                            "proposal-prices-275",
                            "(none listed → the proposal says “process heating equipment”)",
                          )}
                        </i>
                      </span>
                      {ui.text("proposal-prices-276", "\n                ")}
                      <div
                        className={ui.className("proposal-prices-277", "tablewrap")}
                        data-native-key="proposal-prices-277"
                      >
                        {ui.text("proposal-prices-278", "\n                  ")}
                        <table
                          className={ui.className("proposal-prices-279", "grid-t eqt")}
                          id={"eqTable"}
                          data-native-key="proposal-prices-279"
                        >
                          {ui.text("proposal-prices-280", "\n                    ")}
                          <thead data-native-key="proposal-prices-281">
                            <tr
                              data-native-key="proposal-prices-282"
                              onClick={(event) => ui.activate("proposal-prices-282", event)}
                            >
                              <th
                                data-native-key="proposal-prices-283"
                                onClick={(event) => ui.activate("proposal-prices-283", event)}
                              >
                                {ui.text("proposal-prices-284", "Equipment")}
                              </th>
                              <th
                                style={{ width: "62px" }}
                                data-native-key="proposal-prices-285"
                                onClick={(event) => ui.activate("proposal-prices-285", event)}
                              >
                                {ui.text("proposal-prices-286", "Qty")}
                              </th>
                              <th
                                style={{ width: "92px" }}
                                data-native-key="proposal-prices-287"
                                onClick={(event) => ui.activate("proposal-prices-287", event)}
                              >
                                {ui.text("proposal-prices-288", "Capacity")}
                              </th>
                              <th
                                style={{ width: "116px" }}
                                data-native-key="proposal-prices-289"
                                onClick={(event) => ui.activate("proposal-prices-289", event)}
                              >
                                {ui.text("proposal-prices-290", "Unit")}
                              </th>
                              <th
                                style={{ width: "118px" }}
                                data-native-key="proposal-prices-291"
                                onClick={(event) => ui.activate("proposal-prices-291", event)}
                              >
                                {ui.text("proposal-prices-292", "Make")}
                              </th>
                              <th
                                style={{ width: "100px" }}
                                data-native-key="proposal-prices-293"
                                onClick={(event) => ui.activate("proposal-prices-293", event)}
                              >
                                {ui.text("proposal-prices-294", "Fuel L/day")}
                              </th>
                              <th
                                style={{ width: "40px" }}
                                data-native-key="proposal-prices-295"
                                onClick={(event) => ui.activate("proposal-prices-295", event)}
                              ></th>
                            </tr>
                          </thead>
                          {ui.text("proposal-prices-296", "\n                    ")}
                          <tbody data-native-key="proposal-prices-297">
                            {ui.rows(
                              "proposal-prices-297",
                              <>
                                {ui.visible("proposal-prices-298") && (
                                  <tr
                                    data-i={"0"}
                                    data-native-key="proposal-prices-298"
                                    onClick={(event) => ui.activate("proposal-prices-298", event)}
                                  >
                                    <td data-native-key="proposal-prices-299">
                                      <select
                                        data-k={"eq"}
                                        aria-label={"Equipment 1"}
                                        data-native-key="proposal-prices-300"
                                        value={ui.value("proposal-prices-300", "dryerdrum")}
                                        onChange={(event) =>
                                          ui.change("proposal-prices-300", event.target.value, event)
                                        }
                                      >
                                        <optgroup
                                          label={"Typical for asphalt / hot mix plant"}
                                          data-native-key="proposal-prices-301"
                                        >
                                          <option data-native-key="proposal-prices-302">
                                            {ui.text("proposal-prices-303", "Asphalt dryer drum burner")}
                                          </option>
                                          <option data-native-key="proposal-prices-304">
                                            {ui.text("proposal-prices-305", "Thermic fluid heater")}
                                          </option>
                                          <option data-native-key="proposal-prices-306">
                                            {ui.text("proposal-prices-307", "Bitumen heater / decanter")}
                                          </option>
                                        </optgroup>
                                        <optgroup
                                          label={"Steam and heat transfer"}
                                          data-native-key="proposal-prices-308"
                                        >
                                          <option data-native-key="proposal-prices-309">
                                            {ui.text("proposal-prices-310", "Steam boiler (fire-tube)")}
                                          </option>
                                          <option data-native-key="proposal-prices-311">
                                            {ui.text("proposal-prices-312", "Water-tube boiler")}
                                          </option>
                                          <option data-native-key="proposal-prices-313">
                                            {ui.text("proposal-prices-314", "Coil-type steam generator")}
                                          </option>
                                          <option data-native-key="proposal-prices-315">
                                            {ui.text("proposal-prices-316", "Hot water generator")}
                                          </option>
                                          <option data-native-key="proposal-prices-317">
                                            {ui.text("proposal-prices-318", "Hot air generator")}
                                          </option>
                                        </optgroup>
                                        <optgroup
                                          label={"Furnaces and metal heating"}
                                          data-native-key="proposal-prices-319"
                                        >
                                          <option data-native-key="proposal-prices-320">
                                            {ui.text("proposal-prices-321", "Reheating furnace")}
                                          </option>
                                          <option data-native-key="proposal-prices-322">
                                            {ui.text("proposal-prices-323", "Forging furnace")}
                                          </option>
                                          <option data-native-key="proposal-prices-324">
                                            {ui.text(
                                              "proposal-prices-325",
                                              "Heat-treatment furnace (hardening, annealing, tempering)",
                                            )}
                                          </option>
                                          <option data-native-key="proposal-prices-326">
                                            {ui.text("proposal-prices-327", "Bogie hearth furnace")}
                                          </option>
                                          <option data-native-key="proposal-prices-328">
                                            {ui.text("proposal-prices-329", "Melting furnace")}
                                          </option>
                                          <option data-native-key="proposal-prices-330">
                                            {ui.text("proposal-prices-331", "Crucible furnace")}
                                          </option>
                                          <option data-native-key="proposal-prices-332">
                                            {ui.text("proposal-prices-333", "Rotary furnace")}
                                          </option>
                                          <option data-native-key="proposal-prices-334">
                                            {ui.text("proposal-prices-335", "Holding furnace")}
                                          </option>
                                          <option data-native-key="proposal-prices-336">
                                            {ui.text("proposal-prices-337", "Zinc kettle furnace")}
                                          </option>
                                          <option data-native-key="proposal-prices-338">
                                            {ui.text("proposal-prices-339", "Ladle preheater")}
                                          </option>
                                          <option data-native-key="proposal-prices-340">
                                            {ui.text("proposal-prices-341", "Billet heater")}
                                          </option>
                                        </optgroup>
                                        <optgroup
                                          label={"Kilns, dryers and glass"}
                                          data-native-key="proposal-prices-342"
                                        >
                                          <option data-native-key="proposal-prices-343">
                                            {ui.text(
                                              "proposal-prices-344",
                                              "Kiln (tunnel, roller or shuttle)",
                                            )}
                                          </option>
                                          <option data-native-key="proposal-prices-345">
                                            {ui.text("proposal-prices-346", "Rotary kiln")}
                                          </option>
                                          <option data-native-key="proposal-prices-347">
                                            {ui.text("proposal-prices-348", "Dryer (tray, tunnel or belt)")}
                                          </option>
                                          <option data-native-key="proposal-prices-349">
                                            {ui.text("proposal-prices-350", "Rotary dryer")}
                                          </option>
                                          <option data-native-key="proposal-prices-351">
                                            {ui.text("proposal-prices-352", "Spray dryer")}
                                          </option>
                                          <option data-native-key="proposal-prices-353">
                                            {ui.text("proposal-prices-354", "Glass melting furnace")}
                                          </option>
                                          <option data-native-key="proposal-prices-355">
                                            {ui.text("proposal-prices-356", "Annealing lehr")}
                                          </option>
                                        </optgroup>
                                        <optgroup
                                          label={"Ovens and process heating"}
                                          data-native-key="proposal-prices-357"
                                        >
                                          <option data-native-key="proposal-prices-358">
                                            {ui.text("proposal-prices-359", "Batch oven")}
                                          </option>
                                          <option data-native-key="proposal-prices-360">
                                            {ui.text("proposal-prices-361", "Tunnel oven")}
                                          </option>
                                          <option data-native-key="proposal-prices-362">
                                            {ui.text("proposal-prices-363", "Curing / paint baking oven")}
                                          </option>
                                          <option data-native-key="proposal-prices-364">
                                            {ui.text("proposal-prices-365", "Drying oven")}
                                          </option>
                                          <option data-native-key="proposal-prices-366">
                                            {ui.text("proposal-prices-367", "Continuous fryer")}
                                          </option>
                                          <option data-native-key="proposal-prices-368">
                                            {ui.text("proposal-prices-369", "Stenter")}
                                          </option>
                                          <option data-native-key="proposal-prices-370">
                                            {ui.text("proposal-prices-371", "Singeing machine")}
                                          </option>
                                          <option data-native-key="proposal-prices-372">
                                            {ui.text("proposal-prices-373", "Reactor heating")}
                                          </option>
                                          <option data-native-key="proposal-prices-374">
                                            {ui.text("proposal-prices-375", "Pre-treatment tank heating")}
                                          </option>
                                          <option data-native-key="proposal-prices-376">
                                            {ui.text("proposal-prices-377", "Tank / bath heating")}
                                          </option>
                                          <option data-native-key="proposal-prices-378">
                                            {ui.text("proposal-prices-379", "Incinerator / thermal oxidiser")}
                                          </option>
                                        </optgroup>
                                        <optgroup
                                          label={"Not in the list"}
                                          data-native-key="proposal-prices-380"
                                        >
                                          <option data-native-key="proposal-prices-381">
                                            {ui.text("proposal-prices-382", "Other equipment (type it)")}
                                          </option>
                                        </optgroup>
                                      </select>
                                      <input
                                        type={"text"}
                                        data-k={"other"}
                                        placeholder={"Name the equipment"}
                                        aria-label={"Equipment name 1"}
                                        hidden={true}
                                        data-native-key="proposal-prices-383"
                                        value={ui.value("proposal-prices-383", "")}
                                        onChange={(event) =>
                                          ui.change("proposal-prices-383", event.target.value, event)
                                        }
                                      />
                                    </td>
                                    <td data-native-key="proposal-prices-384">
                                      <input
                                        type={"number"}
                                        data-k={"qty"}
                                        placeholder={"1"}
                                        min={"0"}
                                        step={"any"}
                                        inputMode={"decimal"}
                                        aria-label={"Quantity 1"}
                                        data-native-key="proposal-prices-385"
                                        value={ui.value("proposal-prices-385", "")}
                                        onChange={(event) =>
                                          ui.change("proposal-prices-385", event.target.value, event)
                                        }
                                      />
                                    </td>
                                    <td data-native-key="proposal-prices-386">
                                      <input
                                        type={"number"}
                                        data-k={"cap"}
                                        placeholder={"optional"}
                                        min={"0"}
                                        step={"any"}
                                        inputMode={"decimal"}
                                        aria-label={"Capacity 1"}
                                        data-native-key="proposal-prices-387"
                                        value={ui.value("proposal-prices-387", "")}
                                        onChange={(event) =>
                                          ui.change("proposal-prices-387", event.target.value, event)
                                        }
                                      />
                                    </td>
                                    <td data-native-key="proposal-prices-388">
                                      <input
                                        type={"text"}
                                        data-k={"unit"}
                                        placeholder={"TPH"}
                                        aria-label={"Unit 1"}
                                        list={"unitList"}
                                        data-native-key="proposal-prices-389"
                                        value={ui.value("proposal-prices-389", "")}
                                        onChange={(event) =>
                                          ui.change("proposal-prices-389", event.target.value, event)
                                        }
                                      />
                                    </td>
                                    <td data-native-key="proposal-prices-390">
                                      <input
                                        type={"text"}
                                        data-k={"make"}
                                        placeholder={"optional"}
                                        aria-label={"Make 1"}
                                        data-native-key="proposal-prices-391"
                                        value={ui.value("proposal-prices-391", "")}
                                        onChange={(event) =>
                                          ui.change("proposal-prices-391", event.target.value, event)
                                        }
                                      />
                                    </td>
                                    <td data-native-key="proposal-prices-392">
                                      <input
                                        type={"number"}
                                        data-k={"lpd"}
                                        placeholder={"optional"}
                                        min={"0"}
                                        step={"any"}
                                        inputMode={"decimal"}
                                        aria-label={"Fuel use litres per day 1"}
                                        data-native-key="proposal-prices-393"
                                        value={ui.value("proposal-prices-393", "")}
                                        onChange={(event) =>
                                          ui.change("proposal-prices-393", event.target.value, event)
                                        }
                                      />
                                    </td>
                                    <td data-native-key="proposal-prices-394">
                                      <button
                                        type={"button"}
                                        className={ui.className(
                                          "proposal-prices-395",
                                          "btn small ghost danger",
                                        )}
                                        title={"Remove equipment"}
                                        data-rmeq={"0"}
                                        aria-label={"Remove equipment 1"}
                                        data-native-key="proposal-prices-395"
                                        onClick={(event) => ui.activate("proposal-prices-395", event)}
                                      >
                                        {ui.text("proposal-prices-396", "✕")}
                                      </button>
                                    </td>
                                  </tr>
                                )}
                              </>,
                            )}
                          </tbody>
                          {ui.text("proposal-prices-397", "\n                  ")}
                        </table>
                        {ui.text("proposal-prices-398", "\n                ")}
                      </div>
                      {ui.text("proposal-prices-399", "\n                ")}
                      <div
                        className={ui.className("proposal-prices-400", "actions")}
                        style={{ marginTop: "8px" }}
                        data-native-key="proposal-prices-400"
                      >
                        <button
                          className={ui.className("proposal-prices-401", "btn small")}
                          type={"button"}
                          id={"eqAdd"}
                          data-native-key="proposal-prices-401"
                          onClick={(event) => ui.activate("proposal-prices-401", event)}
                        >
                          {ui.text("proposal-prices-402", "Add equipment")}
                        </button>
                        <span
                          className={ui.className("proposal-prices-403", "hint")}
                          id={"eqHint"}
                          data-native-key="proposal-prices-403"
                        ></span>
                      </div>
                      {ui.text("proposal-prices-404", "\n              ")}
                    </div>
                    {ui.text("proposal-prices-405", "\n              ")}
                    <datalist id={"unitList"} data-native-key="proposal-prices-406">
                      <option data-native-key="proposal-prices-407"></option>
                      <option data-native-key="proposal-prices-408"></option>
                      <option data-native-key="proposal-prices-409"></option>
                      <option data-native-key="proposal-prices-410"></option>
                      <option data-native-key="proposal-prices-411"></option>
                      <option data-native-key="proposal-prices-412"></option>
                      <option data-native-key="proposal-prices-413"></option>
                      <option data-native-key="proposal-prices-414"></option>
                    </datalist>
                    {ui.text("proposal-prices-415", "\n              ")}
                    <div
                      className={ui.className("proposal-prices-416", "row")}
                      id={"mobileWrap"}
                      style={{ marginTop: "10px" }}
                      data-native-key="proposal-prices-416"
                    >
                      <label
                        className={ui.className("proposal-prices-417", "check f span2")}
                        data-native-key="proposal-prices-417"
                      >
                        <input
                          type={"checkbox"}
                          id={"mobile"}
                          data-native-key="proposal-prices-418"
                          checked={ui.checked("proposal-prices-418", false)}
                          onChange={(event) => ui.change("proposal-prices-418", event.target.checked, event)}
                        />
                        {ui.text("proposal-prices-419", " ")}
                        <span data-native-key="proposal-prices-420">
                          {ui.text("proposal-prices-421", "Plant moves between project sites ")}
                          <span
                            className={ui.className("proposal-prices-422", "muted")}
                            data-native-key="proposal-prices-422"
                          >
                            {ui.text("proposal-prices-423", "(adds the relocation clause; zero capex only)")}
                          </span>
                        </span>
                      </label>
                    </div>
                    {ui.text("proposal-prices-424", "\n            ")}
                  </fieldset>
                  {ui.text("proposal-prices-425", "\n\n            ")}
                  <fieldset
                    className={ui.className("proposal-prices-426", "card v11box")}
                    data-native-key="proposal-prices-426"
                  >
                    {ui.text("proposal-prices-427", "\n              ")}
                    <legend
                      className={ui.className("proposal-prices-428", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="proposal-prices-428"
                    >
                      <b data-native-key="proposal-prices-429">
                        {ui.text("proposal-prices-430", "Operation")}
                      </b>
                      <small data-native-key="proposal-prices-431">
                        {ui.text("proposal-prices-432", "litres of the present fuel")}
                      </small>
                      <button
                        type={"button"}
                        className={ui.className("proposal-prices-433", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="proposal-prices-433"
                        onClick={(event) => ui.activate("proposal-prices-433", event)}
                      ></button>
                    </legend>
                    {ui.text("proposal-prices-434", "\n              ")}
                    <div
                      className={ui.className("proposal-prices-435", "row three")}
                      data-native-key="proposal-prices-435"
                    >
                      {ui.text("proposal-prices-436", "\n                ")}
                      <label
                        className={ui.className("proposal-prices-437", "f")}
                        data-native-key="proposal-prices-437"
                      >
                        <span data-native-key="proposal-prices-438">
                          {ui.text("proposal-prices-439", "Operating hours per day")}
                        </span>
                        <input
                          type={"number"}
                          id={"hours"}
                          min={"1"}
                          max={"24"}
                          step={"0.5"}
                          inputMode={"decimal"}
                          data-native-key="proposal-prices-440"
                          value={ui.value("proposal-prices-440", "")}
                          onChange={(event) => ui.change("proposal-prices-440", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-prices-441", "\n                ")}
                      <label
                        className={ui.className("proposal-prices-442", "f")}
                        data-native-key="proposal-prices-442"
                      >
                        <span data-native-key="proposal-prices-443">
                          {ui.text("proposal-prices-444", "Daily consumption (litres)")}
                        </span>
                        <input
                          type={"number"}
                          id={"dailyL"}
                          min={"1"}
                          step={"1"}
                          inputMode={"decimal"}
                          data-native-key="proposal-prices-445"
                          value={ui.value("proposal-prices-445", "")}
                          onChange={(event) => ui.change("proposal-prices-445", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-prices-446", "\n                ")}
                      <label
                        className={ui.className("proposal-prices-447", "f")}
                        data-native-key="proposal-prices-447"
                      >
                        <span data-native-key="proposal-prices-448">
                          {ui.text("proposal-prices-449", "Monthly consumption (litres)")}
                        </span>
                        <input
                          type={"number"}
                          id={"monthlyL"}
                          min={"1"}
                          step={"1"}
                          inputMode={"decimal"}
                          data-native-key="proposal-prices-450"
                          value={ui.value("proposal-prices-450", "")}
                          onChange={(event) => ui.change("proposal-prices-450", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-prices-451", "\n              ")}
                    </div>
                    {ui.text("proposal-prices-452", "\n              ")}
                    <div
                      className={ui.className("proposal-prices-453", "derived")}
                      id={"derived"}
                      data-native-key="proposal-prices-453"
                    >
                      <b data-native-key="proposal-prices-454">{ui.text("proposal-prices-455", "700")}</b>
                      {ui.text("proposal-prices-456", " L/hr  ·  ")}
                      <b data-native-key="proposal-prices-457">{ui.text("proposal-prices-458", "30")}</b>
                      {ui.text("proposal-prices-459", " days a month  ·  LPG ")}
                      <b data-native-key="proposal-prices-460">{ui.text("proposal-prices-461", "476")}</b>
                      {ui.text("proposal-prices-462", " kg/hr at 0.68 kg per litre")}
                    </div>
                    {ui.text("proposal-prices-463", "\n            ")}
                  </fieldset>
                  {ui.text("proposal-prices-464", "\n\n            ")}
                  <fieldset
                    className={ui.className("proposal-prices-465", "card v11box")}
                    data-native-key="proposal-prices-465"
                  >
                    {ui.text("proposal-prices-466", "\n              ")}
                    <legend
                      className={ui.className("proposal-prices-467", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="proposal-prices-467"
                    >
                      <b data-native-key="proposal-prices-468">
                        {ui.text("proposal-prices-469", "Commercial")}
                      </b>
                      <button
                        type={"button"}
                        className={ui.className("proposal-prices-470", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="proposal-prices-470"
                        onClick={(event) => ui.activate("proposal-prices-470", event)}
                      ></button>
                    </legend>
                    {ui.text("proposal-prices-471", "\n              ")}
                    <div
                      className={ui.className("proposal-prices-472", "f")}
                      data-native-key="proposal-prices-472"
                    >
                      <span data-native-key="proposal-prices-473">
                        {ui.text("proposal-prices-474", "Commercial model")}
                      </span>
                      {ui.text("proposal-prices-475", "\n                ")}
                      <div
                        className={ui.className("proposal-prices-476", "segs")}
                        id={"modelSegs"}
                        data-native-key="proposal-prices-476"
                      >
                        {ui.text("proposal-prices-477", "\n                  ")}
                        <label
                          className={ui.className("proposal-prices-478", "seg")}
                          data-native-key="proposal-prices-478"
                        >
                          <input
                            type={"radio"}
                            name={"model"}
                            data-native-key="proposal-prices-479"
                            checked={ui.checked("proposal-prices-479", true)}
                            onChange={(event) =>
                              ui.change("proposal-prices-479", event.target.checked, event)
                            }
                          />
                          {ui.text("proposal-prices-480", "Zero capex ")}
                          <small data-native-key="proposal-prices-481">
                            {ui.text("proposal-prices-482", "Clear Energy funds, 7-year LPG offtake")}
                          </small>
                        </label>
                        {ui.text("proposal-prices-483", "\n                  ")}
                        <label
                          className={ui.className("proposal-prices-484", "seg")}
                          data-native-key="proposal-prices-484"
                        >
                          <input
                            type={"radio"}
                            name={"model"}
                            data-native-key="proposal-prices-485"
                            checked={ui.checked("proposal-prices-485", false)}
                            onChange={(event) =>
                              ui.change("proposal-prices-485", event.target.checked, event)
                            }
                          />
                          {ui.text("proposal-prices-486", "Customer pays ")}
                          <small data-native-key="proposal-prices-487">
                            {ui.text("proposal-prices-488", "EPC project price")}
                          </small>
                        </label>
                        {ui.text("proposal-prices-489", "\n                ")}
                      </div>
                      {ui.text("proposal-prices-490", "\n              ")}
                    </div>
                    {ui.text("proposal-prices-491", "\n              ")}
                    <div
                      className={ui.className("proposal-prices-492", "row three")}
                      style={{ marginTop: "12px" }}
                      data-native-key="proposal-prices-492"
                    >
                      {ui.text("proposal-prices-493", "\n                ")}
                      <label
                        className={ui.className("proposal-prices-494", "f")}
                        data-native-key="proposal-prices-494"
                      >
                        <span data-native-key="proposal-prices-495">
                          {ui.text("proposal-prices-496", "Customer’s fuel price, ₹/L ")}
                          <i data-native-key="proposal-prices-497">
                            {ui.text("proposal-prices-498", "(optional)")}
                          </i>
                        </span>
                        <input
                          type={"number"}
                          id={"customerPrice"}
                          min={"0"}
                          step={"0.01"}
                          inputMode={"decimal"}
                          placeholder={"e.g. 58"}
                          data-native-key="proposal-prices-499"
                          value={ui.value("proposal-prices-499", "")}
                          onChange={(event) => ui.change("proposal-prices-499", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-prices-500", "\n                ")}
                      <label
                        className={ui.className("proposal-prices-501", "f")}
                        data-native-key="proposal-prices-501"
                      >
                        <span data-native-key="proposal-prices-502">
                          {ui.text("proposal-prices-503", "LPG discount, ₹/kg ")}
                          <i data-native-key="proposal-prices-504">
                            {ui.text("proposal-prices-505", "(calculation only)")}
                          </i>
                        </span>
                        <input
                          type={"number"}
                          id={"discount"}
                          min={"0"}
                          step={"0.01"}
                          inputMode={"decimal"}
                          data-native-key="proposal-prices-506"
                          value={ui.value("proposal-prices-506", "")}
                          onChange={(event) => ui.change("proposal-prices-506", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-prices-507", "\n                ")}
                      <label
                        className={ui.className("proposal-prices-508", "f")}
                        data-native-key="proposal-prices-508"
                      >
                        <span data-native-key="proposal-prices-509">
                          {ui.text("proposal-prices-510", "Installation, working days")}
                        </span>
                        <input
                          type={"number"}
                          id={"installDays"}
                          min={"1"}
                          step={"1"}
                          inputMode={"numeric"}
                          data-native-key="proposal-prices-511"
                          value={ui.value("proposal-prices-511", "")}
                          onChange={(event) => ui.change("proposal-prices-511", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-prices-512", "\n              ")}
                    </div>
                    {ui.text("proposal-prices-513", "\n              ")}
                    <div
                      className={ui.className("proposal-prices-514", "row")}
                      id={"epcWrap"}
                      hidden={true}
                      data-native-key="proposal-prices-514"
                    >
                      {ui.text("proposal-prices-515", "\n                ")}
                      <label
                        className={ui.className("proposal-prices-516", "f span2")}
                        data-native-key="proposal-prices-516"
                      >
                        <span data-native-key="proposal-prices-517">
                          {ui.text("proposal-prices-518", "Payment terms ")}
                          <i data-native-key="proposal-prices-519">
                            {ui.text(
                              "proposal-prices-520",
                              "(blank = “to be agreed with the purchase order”)",
                            )}
                          </i>
                        </span>
                        <input
                          type={"text"}
                          id={"payTerms"}
                          placeholder={"e.g. 40% advance with PO, 50% on delivery, 10% on commissioning"}
                          data-native-key="proposal-prices-521"
                          value={ui.value("proposal-prices-521", "")}
                          onChange={(event) => ui.change("proposal-prices-521", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-prices-522", "\n                ")}
                      <label
                        className={ui.className("proposal-prices-523", "f")}
                        data-native-key="proposal-prices-523"
                      >
                        <span data-native-key="proposal-prices-524">
                          {ui.text("proposal-prices-525", "Warranty ")}
                          <i data-native-key="proposal-prices-526">
                            {ui.text("proposal-prices-527", "(optional)")}
                          </i>
                        </span>
                        <input
                          type={"text"}
                          id={"warranty"}
                          placeholder={"e.g. 12 months from commissioning"}
                          data-native-key="proposal-prices-528"
                          value={ui.value("proposal-prices-528", "")}
                          onChange={(event) => ui.change("proposal-prices-528", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-prices-529", "\n                ")}
                      <label
                        className={ui.className("proposal-prices-530", "f")}
                        data-native-key="proposal-prices-530"
                      >
                        <span data-native-key="proposal-prices-531">
                          {ui.text("proposal-prices-532", "Validity of offer ")}
                          <i data-native-key="proposal-prices-533">
                            {ui.text("proposal-prices-534", "(optional)")}
                          </i>
                        </span>
                        <input
                          type={"text"}
                          id={"validity"}
                          placeholder={"e.g. 30 days"}
                          data-native-key="proposal-prices-535"
                          value={ui.value("proposal-prices-535", "")}
                          onChange={(event) => ui.change("proposal-prices-535", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-prices-536", "\n              ")}
                    </div>
                    {ui.text("proposal-prices-537", "\n              ")}
                    <p
                      className={ui.className("proposal-prices-538", "hint")}
                      style={{ margin: "8px 0 0" }}
                      data-native-key="proposal-prices-538"
                    >
                      {ui.text(
                        "proposal-prices-539",
                        "The discount lowers the LPG price used in every saving. The files show only the resulting LPG price: no discount column, no “less ₹12”, no HPCL figure beside it.",
                      )}
                    </p>
                    {ui.text("proposal-prices-540", "\n            ")}
                  </fieldset>
                  {ui.text("proposal-prices-541", "\n\n            ")}
                  <fieldset
                    className={ui.className("proposal-prices-542", "card v11box")}
                    data-native-key="proposal-prices-542"
                  >
                    {ui.text("proposal-prices-543", "\n              ")}
                    <legend
                      className={ui.className("proposal-prices-544", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="proposal-prices-544"
                    >
                      <b data-native-key="proposal-prices-545">
                        {ui.text("proposal-prices-546", "Equipment & cost")}
                      </b>
                      <small data-native-key="proposal-prices-547">
                        {ui.text("proposal-prices-548", "scope, section 7 table, project value")}
                      </small>
                      <button
                        type={"button"}
                        className={ui.className("proposal-prices-549", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="proposal-prices-549"
                        onClick={(event) => ui.activate("proposal-prices-549", event)}
                      ></button>
                    </legend>
                    {ui.text("proposal-prices-550", "\n              ")}
                    <div
                      className={ui.className("proposal-prices-551", "row three")}
                      data-native-key="proposal-prices-551"
                    >
                      {ui.text("proposal-prices-552", "\n                ")}
                      <label
                        className={ui.className("proposal-prices-553", "f")}
                        data-native-key="proposal-prices-553"
                      >
                        <span data-native-key="proposal-prices-554">
                          {ui.text("proposal-prices-555", "Cylinders in the gas bank ")}
                          <i data-native-key="proposal-prices-556">
                            {ui.text("proposal-prices-557", "(425 kg · blank = from capacity)")}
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
                          data-native-key="proposal-prices-558"
                          value={ui.value("proposal-prices-558", "")}
                          onChange={(event) => ui.change("proposal-prices-558", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-prices-559", "\n                ")}
                      <label
                        className={ui.className("proposal-prices-560", "f")}
                        data-native-key="proposal-prices-560"
                      >
                        <span data-native-key="proposal-prices-561">
                          {ui.text("proposal-prices-562", "Vaporisers ")}
                          <i data-native-key="proposal-prices-563">
                            {ui.text("proposal-prices-564", "(250 kg/hr each · blank = from capacity)")}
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
                          data-native-key="proposal-prices-565"
                          value={ui.value("proposal-prices-565", "")}
                          onChange={(event) => ui.change("proposal-prices-565", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-prices-566", "\n                ")}
                      <label
                        className={ui.className("proposal-prices-567", "f")}
                        data-native-key="proposal-prices-567"
                      >
                        <span data-native-key="proposal-prices-568">
                          {ui.text("proposal-prices-569", "Area to be provided ")}
                          <i data-native-key="proposal-prices-570">
                            {ui.text("proposal-prices-571", "(blank = from capacity)")}
                          </i>
                        </span>
                        <input
                          type={"text"}
                          id={"area"}
                          placeholder={"25 m × 6 m"}
                          data-native-key="proposal-prices-572"
                          value={ui.value("proposal-prices-572", "")}
                          onChange={(event) => ui.change("proposal-prices-572", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-prices-573", "\n                ")}
                      <label
                        className={ui.className("proposal-prices-574", "f span2")}
                        style={{ gridColumn: "1/-1" }}
                        data-native-key="proposal-prices-574"
                      >
                        <span data-native-key="proposal-prices-575">
                          {ui.text("proposal-prices-576", "Burner description for the scope ")}
                          <i data-native-key="proposal-prices-577">
                            {ui.text("proposal-prices-578", "(blank = standard text)")}
                          </i>
                        </span>
                        <textarea
                          id={"burnerText"}
                          rows={"2"}
                          placeholder={
                            "TBR FGR 16 A.C.250 with flue gas recirculation… (standard asphalt text)"
                          }
                          data-native-key="proposal-prices-579"
                          value={ui.value("proposal-prices-579", "")}
                          onChange={(event) => ui.change("proposal-prices-579", event.target.value, event)}
                        ></textarea>
                      </label>
                      {ui.text("proposal-prices-580", "\n              ")}
                    </div>
                    {ui.text("proposal-prices-581", "\n              ")}
                    <p
                      className={ui.className("proposal-prices-582", "hint")}
                      id={"kitHint"}
                      style={{ margin: "6px 0 10px" }}
                      data-native-key="proposal-prices-582"
                    >
                      {ui.text(
                        "proposal-prices-583",
                        "Blank uses the sizing below: 18 cylinders in 9 manifolds and 3 vaporisers. The list below starts from these; fill in the amounts marked in amber.",
                      )}
                    </p>
                    {ui.text("proposal-prices-584", "\n              ")}
                    <div
                      className={ui.className("proposal-prices-585", "sizing v11box")}
                      id={"sizing"}
                      aria-live={"polite"}
                      data-native-key="proposal-prices-585"
                    >
                      {ui.text("proposal-prices-586", "\n                ")}
                      <div
                        className={ui.className("proposal-prices-587", "sz-head v11h")}
                        aria-expanded={"true"}
                        tabIndex={"0"}
                        data-native-key="proposal-prices-587"
                      >
                        <b data-native-key="proposal-prices-588">
                          {ui.text("proposal-prices-589", "Installation sizing from plant capacity")}
                        </b>
                        <span
                          className={ui.className("proposal-prices-590", "hint")}
                          id={"szBasis"}
                          data-native-key="proposal-prices-590"
                        >
                          {ui.text(
                            "proposal-prices-591",
                            "From the consumption entered: 476 kg/hr of LPG over 10 hours a day. Cylinders capped at 18 to stay under 8,000 kg connected storage (no explosives licence).",
                          )}
                        </span>
                        <button
                          className={ui.className("proposal-prices-592", "btn small")}
                          type={"button"}
                          id={"szUse"}
                          data-native-key="proposal-prices-592"
                          onClick={(event) => ui.activate("proposal-prices-592", event)}
                        >
                          {ui.text("proposal-prices-593", "Use these numbers")}
                        </button>
                        <button
                          type={"button"}
                          className={ui.className("proposal-prices-594", "v11chev")}
                          aria-label={"Fold or open this box"}
                          tabIndex={"-1"}
                          data-native-key="proposal-prices-594"
                          onClick={(event) => ui.activate("proposal-prices-594", event)}
                        ></button>
                      </div>
                      {ui.text("proposal-prices-595", "\n                ")}
                      <div
                        className={ui.className("proposal-prices-596", "sz-tiles")}
                        id={"szTiles"}
                        data-native-key="proposal-prices-596"
                      >
                        <div
                          className={ui.className("proposal-prices-597", "sz-tile")}
                          data-native-key="proposal-prices-597"
                        >
                          <b data-native-key="proposal-prices-598">
                            {ui.text("proposal-prices-599", "160 TPH")}
                          </b>
                          <span data-native-key="proposal-prices-600">
                            {ui.text("proposal-prices-601", "plant capacity")}
                          </span>
                        </div>
                        <div
                          className={ui.className("proposal-prices-602", "sz-tile")}
                          data-native-key="proposal-prices-602"
                        >
                          <b data-native-key="proposal-prices-603">
                            {ui.text("proposal-prices-604", "476 kg/hr")}
                          </b>
                          <span data-native-key="proposal-prices-605">
                            {ui.text("proposal-prices-606", "LPG draw")}
                          </span>
                        </div>
                        <div
                          className={ui.className("proposal-prices-607", "sz-tile")}
                          data-native-key="proposal-prices-607"
                        >
                          <b data-native-key="proposal-prices-608">{ui.text("proposal-prices-609", "9")}</b>
                          <span data-native-key="proposal-prices-610">
                            {ui.text("proposal-prices-611", "manifolds · 2 × 425 kg each")}
                          </span>
                        </div>
                        <div
                          className={ui.className("proposal-prices-612", "sz-tile")}
                          data-native-key="proposal-prices-612"
                        >
                          <b data-native-key="proposal-prices-613">{ui.text("proposal-prices-614", "18")}</b>
                          <span data-native-key="proposal-prices-615">
                            {ui.text("proposal-prices-616", "cylinders · 7,650 kg storage · 2 days basis")}
                          </span>
                        </div>
                        <div
                          className={ui.className("proposal-prices-617", "sz-tile")}
                          data-native-key="proposal-prices-617"
                        >
                          <b data-native-key="proposal-prices-618">{ui.text("proposal-prices-619", "3")}</b>
                          <span data-native-key="proposal-prices-620">
                            {ui.text("proposal-prices-621", "vaporisers · 2 duty + 1 standby")}
                          </span>
                        </div>
                        <div
                          className={ui.className("proposal-prices-622", "sz-tile")}
                          data-native-key="proposal-prices-622"
                        >
                          <b data-native-key="proposal-prices-623">
                            {ui.text("proposal-prices-624", "13 m × 6 m")}
                          </b>
                          <span data-native-key="proposal-prices-625">
                            {ui.text("proposal-prices-626", "gas bank footprint · 78 sqm")}
                          </span>
                        </div>
                        <div
                          className={ui.className("proposal-prices-627", "sz-tile")}
                          data-native-key="proposal-prices-627"
                        >
                          <b data-native-key="proposal-prices-628">
                            {ui.text("proposal-prices-629", "25 m × 6 m")}
                          </b>
                          <span data-native-key="proposal-prices-630">
                            {ui.text("proposal-prices-631", "area to be provided · 150 sqm")}
                          </span>
                        </div>
                        <div
                          className={ui.className("proposal-prices-632", "sz-tile")}
                          data-native-key="proposal-prices-632"
                        >
                          <b data-native-key="proposal-prices-633">
                            {ui.text("proposal-prices-634", "1.6 days")}
                          </b>
                          <span data-native-key="proposal-prices-635">
                            {ui.text("proposal-prices-636", "LPG in the bank at full draw")}
                          </span>
                        </div>
                      </div>
                      {ui.text("proposal-prices-637", "\n              ")}
                    </div>
                    {ui.text("proposal-prices-638", "\n              ")}
                    <div
                      className={ui.className("proposal-prices-639", "tablewrap")}
                      data-native-key="proposal-prices-639"
                    >
                      {ui.text("proposal-prices-640", "\n                ")}
                      <table
                        className={ui.className("proposal-prices-641", "grid-t boq")}
                        id={"boqTable"}
                        data-native-key="proposal-prices-641"
                      >
                        {ui.text("proposal-prices-642", "\n                  ")}
                        <thead data-native-key="proposal-prices-643">
                          <tr
                            data-native-key="proposal-prices-644"
                            onClick={(event) => ui.activate("proposal-prices-644", event)}
                          >
                            <th
                              data-native-key="proposal-prices-645"
                              onClick={(event) => ui.activate("proposal-prices-645", event)}
                            >
                              {ui.text("proposal-prices-646", "Item and description")}
                            </th>
                            <th
                              style={{ width: "96px" }}
                              data-native-key="proposal-prices-647"
                              onClick={(event) => ui.activate("proposal-prices-647", event)}
                            >
                              {ui.text("proposal-prices-648", "Quantity")}
                            </th>
                            <th
                              style={{ width: "128px" }}
                              data-native-key="proposal-prices-649"
                              onClick={(event) => ui.activate("proposal-prices-649", event)}
                            >
                              {ui.text("proposal-prices-650", "Amount ₹ ")}
                              <span
                                style={{ textTransform: "none", letterSpacing: "0" }}
                                data-native-key="proposal-prices-651"
                              >
                                {ui.text("proposal-prices-652", "(before GST)")}
                              </span>
                            </th>
                            <th
                              style={{ width: "78px" }}
                              data-native-key="proposal-prices-653"
                              onClick={(event) => ui.activate("proposal-prices-653", event)}
                            >
                              {ui.text("proposal-prices-654", "GST")}
                            </th>
                            <th
                              style={{ width: "40px" }}
                              data-native-key="proposal-prices-655"
                              onClick={(event) => ui.activate("proposal-prices-655", event)}
                            ></th>
                          </tr>
                        </thead>
                        {ui.text("proposal-prices-656", "\n                  ")}
                        <tbody data-native-key="proposal-prices-657">
                          {ui.rows(
                            "proposal-prices-657",
                            <>
                              {ui.visible("proposal-prices-658") && (
                                <tr
                                  className={ui.className("proposal-prices-658", "")}
                                  data-native-key="proposal-prices-658"
                                  onClick={(event) => ui.activate("proposal-prices-658", event)}
                                >
                                  <td data-native-key="proposal-prices-659">
                                    <textarea
                                      data-k={"item"}
                                      rows={"1"}
                                      aria-label={"Item 1"}
                                      style={{ height: "34px" }}
                                      data-native-key="proposal-prices-660"
                                      value={ui.value("proposal-prices-660", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-660", event.target.value, event)
                                      }
                                    ></textarea>
                                  </td>
                                  <td data-native-key="proposal-prices-661">
                                    <input
                                      type={"text"}
                                      data-k={"qty"}
                                      aria-label={"Quantity 1"}
                                      data-native-key="proposal-prices-662"
                                      value={ui.value("proposal-prices-662", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-662", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-prices-663">
                                    <input
                                      type={"number"}
                                      step={"0.01"}
                                      min={"0"}
                                      inputMode={"decimal"}
                                      placeholder={"0"}
                                      data-k={"amount"}
                                      aria-label={"Amount 1"}
                                      data-native-key="proposal-prices-664"
                                      value={ui.value("proposal-prices-664", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-664", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-prices-665">
                                    <select
                                      data-k={"gst"}
                                      aria-label={"GST 1"}
                                      data-native-key="proposal-prices-666"
                                      value={ui.value("proposal-prices-666", "18")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-666", event.target.value, event)
                                      }
                                    >
                                      <option data-native-key="proposal-prices-667">
                                        {ui.text("proposal-prices-668", "18%")}
                                      </option>
                                      <option data-native-key="proposal-prices-669">
                                        {ui.text("proposal-prices-670", "5%")}
                                      </option>
                                    </select>
                                  </td>
                                  <td data-native-key="proposal-prices-671">
                                    <button
                                      type={"button"}
                                      className={ui.className(
                                        "proposal-prices-672",
                                        "btn small ghost danger",
                                      )}
                                      title={"Remove line"}
                                      aria-label={"Remove line 1"}
                                      data-rm={"0"}
                                      data-native-key="proposal-prices-672"
                                      onClick={(event) => ui.activate("proposal-prices-672", event)}
                                    >
                                      {ui.text("proposal-prices-673", "✕")}
                                    </button>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("proposal-prices-674") && (
                                <tr
                                  className={ui.className("proposal-prices-674", "")}
                                  data-native-key="proposal-prices-674"
                                  onClick={(event) => ui.activate("proposal-prices-674", event)}
                                >
                                  <td data-native-key="proposal-prices-675">
                                    <textarea
                                      data-k={"item"}
                                      rows={"1"}
                                      aria-label={"Item 2"}
                                      style={{ height: "34px" }}
                                      data-native-key="proposal-prices-676"
                                      value={ui.value("proposal-prices-676", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-676", event.target.value, event)
                                      }
                                    ></textarea>
                                  </td>
                                  <td data-native-key="proposal-prices-677">
                                    <input
                                      type={"text"}
                                      data-k={"qty"}
                                      aria-label={"Quantity 2"}
                                      data-native-key="proposal-prices-678"
                                      value={ui.value("proposal-prices-678", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-678", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-prices-679">
                                    <input
                                      type={"number"}
                                      step={"0.01"}
                                      min={"0"}
                                      inputMode={"decimal"}
                                      placeholder={"0"}
                                      data-k={"amount"}
                                      aria-label={"Amount 2"}
                                      data-native-key="proposal-prices-680"
                                      value={ui.value("proposal-prices-680", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-680", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-prices-681">
                                    <select
                                      data-k={"gst"}
                                      aria-label={"GST 2"}
                                      data-native-key="proposal-prices-682"
                                      value={ui.value("proposal-prices-682", "18")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-682", event.target.value, event)
                                      }
                                    >
                                      <option data-native-key="proposal-prices-683">
                                        {ui.text("proposal-prices-684", "18%")}
                                      </option>
                                      <option data-native-key="proposal-prices-685">
                                        {ui.text("proposal-prices-686", "5%")}
                                      </option>
                                    </select>
                                  </td>
                                  <td data-native-key="proposal-prices-687">
                                    <button
                                      type={"button"}
                                      className={ui.className(
                                        "proposal-prices-688",
                                        "btn small ghost danger",
                                      )}
                                      title={"Remove line"}
                                      aria-label={"Remove line 2"}
                                      data-rm={"1"}
                                      data-native-key="proposal-prices-688"
                                      onClick={(event) => ui.activate("proposal-prices-688", event)}
                                    >
                                      {ui.text("proposal-prices-689", "✕")}
                                    </button>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("proposal-prices-690") && (
                                <tr
                                  className={ui.className("proposal-prices-690", "")}
                                  data-native-key="proposal-prices-690"
                                  onClick={(event) => ui.activate("proposal-prices-690", event)}
                                >
                                  <td data-native-key="proposal-prices-691">
                                    <textarea
                                      data-k={"item"}
                                      rows={"1"}
                                      aria-label={"Item 3"}
                                      style={{ height: "34px" }}
                                      data-native-key="proposal-prices-692"
                                      value={ui.value("proposal-prices-692", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-692", event.target.value, event)
                                      }
                                    ></textarea>
                                  </td>
                                  <td data-native-key="proposal-prices-693">
                                    <input
                                      type={"text"}
                                      data-k={"qty"}
                                      aria-label={"Quantity 3"}
                                      data-native-key="proposal-prices-694"
                                      value={ui.value("proposal-prices-694", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-694", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-prices-695">
                                    <input
                                      type={"number"}
                                      step={"0.01"}
                                      min={"0"}
                                      inputMode={"decimal"}
                                      placeholder={"0"}
                                      data-k={"amount"}
                                      aria-label={"Amount 3"}
                                      data-native-key="proposal-prices-696"
                                      value={ui.value("proposal-prices-696", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-696", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-prices-697">
                                    <select
                                      data-k={"gst"}
                                      aria-label={"GST 3"}
                                      data-native-key="proposal-prices-698"
                                      value={ui.value("proposal-prices-698", "18")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-698", event.target.value, event)
                                      }
                                    >
                                      <option data-native-key="proposal-prices-699">
                                        {ui.text("proposal-prices-700", "18%")}
                                      </option>
                                      <option data-native-key="proposal-prices-701">
                                        {ui.text("proposal-prices-702", "5%")}
                                      </option>
                                    </select>
                                  </td>
                                  <td data-native-key="proposal-prices-703">
                                    <button
                                      type={"button"}
                                      className={ui.className(
                                        "proposal-prices-704",
                                        "btn small ghost danger",
                                      )}
                                      title={"Remove line"}
                                      aria-label={"Remove line 3"}
                                      data-rm={"2"}
                                      data-native-key="proposal-prices-704"
                                      onClick={(event) => ui.activate("proposal-prices-704", event)}
                                    >
                                      {ui.text("proposal-prices-705", "✕")}
                                    </button>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("proposal-prices-706") && (
                                <tr
                                  className={ui.className("proposal-prices-706", "")}
                                  data-native-key="proposal-prices-706"
                                  onClick={(event) => ui.activate("proposal-prices-706", event)}
                                >
                                  <td data-native-key="proposal-prices-707">
                                    <textarea
                                      data-k={"item"}
                                      rows={"1"}
                                      aria-label={"Item 4"}
                                      style={{ height: "34px" }}
                                      data-native-key="proposal-prices-708"
                                      value={ui.value("proposal-prices-708", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-708", event.target.value, event)
                                      }
                                    ></textarea>
                                  </td>
                                  <td data-native-key="proposal-prices-709">
                                    <input
                                      type={"text"}
                                      data-k={"qty"}
                                      aria-label={"Quantity 4"}
                                      data-native-key="proposal-prices-710"
                                      value={ui.value("proposal-prices-710", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-710", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-prices-711">
                                    <input
                                      type={"number"}
                                      step={"0.01"}
                                      min={"0"}
                                      inputMode={"decimal"}
                                      placeholder={"0"}
                                      data-k={"amount"}
                                      aria-label={"Amount 4"}
                                      data-native-key="proposal-prices-712"
                                      value={ui.value("proposal-prices-712", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-712", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-prices-713">
                                    <select
                                      data-k={"gst"}
                                      aria-label={"GST 4"}
                                      data-native-key="proposal-prices-714"
                                      value={ui.value("proposal-prices-714", "18")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-714", event.target.value, event)
                                      }
                                    >
                                      <option data-native-key="proposal-prices-715">
                                        {ui.text("proposal-prices-716", "18%")}
                                      </option>
                                      <option data-native-key="proposal-prices-717">
                                        {ui.text("proposal-prices-718", "5%")}
                                      </option>
                                    </select>
                                  </td>
                                  <td data-native-key="proposal-prices-719">
                                    <button
                                      type={"button"}
                                      className={ui.className(
                                        "proposal-prices-720",
                                        "btn small ghost danger",
                                      )}
                                      title={"Remove line"}
                                      aria-label={"Remove line 4"}
                                      data-rm={"3"}
                                      data-native-key="proposal-prices-720"
                                      onClick={(event) => ui.activate("proposal-prices-720", event)}
                                    >
                                      {ui.text("proposal-prices-721", "✕")}
                                    </button>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("proposal-prices-722") && (
                                <tr
                                  className={ui.className("proposal-prices-722", "")}
                                  data-native-key="proposal-prices-722"
                                  onClick={(event) => ui.activate("proposal-prices-722", event)}
                                >
                                  <td data-native-key="proposal-prices-723">
                                    <textarea
                                      data-k={"item"}
                                      rows={"1"}
                                      aria-label={"Item 5"}
                                      style={{ height: "34px" }}
                                      data-native-key="proposal-prices-724"
                                      value={ui.value("proposal-prices-724", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-724", event.target.value, event)
                                      }
                                    ></textarea>
                                  </td>
                                  <td data-native-key="proposal-prices-725">
                                    <input
                                      type={"text"}
                                      data-k={"qty"}
                                      aria-label={"Quantity 5"}
                                      data-native-key="proposal-prices-726"
                                      value={ui.value("proposal-prices-726", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-726", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-prices-727">
                                    <input
                                      type={"number"}
                                      step={"0.01"}
                                      min={"0"}
                                      inputMode={"decimal"}
                                      placeholder={"0"}
                                      data-k={"amount"}
                                      aria-label={"Amount 5"}
                                      data-native-key="proposal-prices-728"
                                      value={ui.value("proposal-prices-728", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-728", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-prices-729">
                                    <select
                                      data-k={"gst"}
                                      aria-label={"GST 5"}
                                      data-native-key="proposal-prices-730"
                                      value={ui.value("proposal-prices-730", "18")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-730", event.target.value, event)
                                      }
                                    >
                                      <option data-native-key="proposal-prices-731">
                                        {ui.text("proposal-prices-732", "18%")}
                                      </option>
                                      <option data-native-key="proposal-prices-733">
                                        {ui.text("proposal-prices-734", "5%")}
                                      </option>
                                    </select>
                                  </td>
                                  <td data-native-key="proposal-prices-735">
                                    <button
                                      type={"button"}
                                      className={ui.className(
                                        "proposal-prices-736",
                                        "btn small ghost danger",
                                      )}
                                      title={"Remove line"}
                                      aria-label={"Remove line 5"}
                                      data-rm={"4"}
                                      data-native-key="proposal-prices-736"
                                      onClick={(event) => ui.activate("proposal-prices-736", event)}
                                    >
                                      {ui.text("proposal-prices-737", "✕")}
                                    </button>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("proposal-prices-738") && (
                                <tr
                                  className={ui.className("proposal-prices-738", "")}
                                  data-native-key="proposal-prices-738"
                                  onClick={(event) => ui.activate("proposal-prices-738", event)}
                                >
                                  <td data-native-key="proposal-prices-739">
                                    <textarea
                                      data-k={"item"}
                                      rows={"1"}
                                      aria-label={"Item 6"}
                                      style={{ height: "34px" }}
                                      data-native-key="proposal-prices-740"
                                      value={ui.value("proposal-prices-740", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-740", event.target.value, event)
                                      }
                                    ></textarea>
                                  </td>
                                  <td data-native-key="proposal-prices-741">
                                    <input
                                      type={"text"}
                                      data-k={"qty"}
                                      aria-label={"Quantity 6"}
                                      data-native-key="proposal-prices-742"
                                      value={ui.value("proposal-prices-742", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-742", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-prices-743">
                                    <input
                                      type={"number"}
                                      step={"0.01"}
                                      min={"0"}
                                      inputMode={"decimal"}
                                      placeholder={"0"}
                                      data-k={"amount"}
                                      aria-label={"Amount 6"}
                                      data-native-key="proposal-prices-744"
                                      value={ui.value("proposal-prices-744", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-744", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-prices-745">
                                    <select
                                      data-k={"gst"}
                                      aria-label={"GST 6"}
                                      data-native-key="proposal-prices-746"
                                      value={ui.value("proposal-prices-746", "18")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-746", event.target.value, event)
                                      }
                                    >
                                      <option data-native-key="proposal-prices-747">
                                        {ui.text("proposal-prices-748", "18%")}
                                      </option>
                                      <option data-native-key="proposal-prices-749">
                                        {ui.text("proposal-prices-750", "5%")}
                                      </option>
                                    </select>
                                  </td>
                                  <td data-native-key="proposal-prices-751">
                                    <button
                                      type={"button"}
                                      className={ui.className(
                                        "proposal-prices-752",
                                        "btn small ghost danger",
                                      )}
                                      title={"Remove line"}
                                      aria-label={"Remove line 6"}
                                      data-rm={"5"}
                                      data-native-key="proposal-prices-752"
                                      onClick={(event) => ui.activate("proposal-prices-752", event)}
                                    >
                                      {ui.text("proposal-prices-753", "✕")}
                                    </button>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("proposal-prices-754") && (
                                <tr
                                  className={ui.className("proposal-prices-754", "")}
                                  data-native-key="proposal-prices-754"
                                  onClick={(event) => ui.activate("proposal-prices-754", event)}
                                >
                                  <td data-native-key="proposal-prices-755">
                                    <textarea
                                      data-k={"item"}
                                      rows={"1"}
                                      aria-label={"Item 7"}
                                      style={{ height: "34px" }}
                                      data-native-key="proposal-prices-756"
                                      value={ui.value("proposal-prices-756", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-756", event.target.value, event)
                                      }
                                    ></textarea>
                                  </td>
                                  <td data-native-key="proposal-prices-757">
                                    <input
                                      type={"text"}
                                      data-k={"qty"}
                                      aria-label={"Quantity 7"}
                                      data-native-key="proposal-prices-758"
                                      value={ui.value("proposal-prices-758", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-758", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-prices-759">
                                    <input
                                      type={"number"}
                                      step={"0.01"}
                                      min={"0"}
                                      inputMode={"decimal"}
                                      placeholder={"0"}
                                      data-k={"amount"}
                                      aria-label={"Amount 7"}
                                      data-native-key="proposal-prices-760"
                                      value={ui.value("proposal-prices-760", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-760", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-prices-761">
                                    <select
                                      data-k={"gst"}
                                      aria-label={"GST 7"}
                                      data-native-key="proposal-prices-762"
                                      value={ui.value("proposal-prices-762", "18")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-762", event.target.value, event)
                                      }
                                    >
                                      <option data-native-key="proposal-prices-763">
                                        {ui.text("proposal-prices-764", "18%")}
                                      </option>
                                      <option data-native-key="proposal-prices-765">
                                        {ui.text("proposal-prices-766", "5%")}
                                      </option>
                                    </select>
                                  </td>
                                  <td data-native-key="proposal-prices-767">
                                    <button
                                      type={"button"}
                                      className={ui.className(
                                        "proposal-prices-768",
                                        "btn small ghost danger",
                                      )}
                                      title={"Remove line"}
                                      aria-label={"Remove line 7"}
                                      data-rm={"6"}
                                      data-native-key="proposal-prices-768"
                                      onClick={(event) => ui.activate("proposal-prices-768", event)}
                                    >
                                      {ui.text("proposal-prices-769", "✕")}
                                    </button>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("proposal-prices-770") && (
                                <tr
                                  className={ui.className("proposal-prices-770", "")}
                                  data-native-key="proposal-prices-770"
                                  onClick={(event) => ui.activate("proposal-prices-770", event)}
                                >
                                  <td data-native-key="proposal-prices-771">
                                    <textarea
                                      data-k={"item"}
                                      rows={"1"}
                                      aria-label={"Item 8"}
                                      style={{ height: "34px" }}
                                      data-native-key="proposal-prices-772"
                                      value={ui.value("proposal-prices-772", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-772", event.target.value, event)
                                      }
                                    ></textarea>
                                  </td>
                                  <td data-native-key="proposal-prices-773">
                                    <input
                                      type={"text"}
                                      data-k={"qty"}
                                      aria-label={"Quantity 8"}
                                      data-native-key="proposal-prices-774"
                                      value={ui.value("proposal-prices-774", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-774", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-prices-775">
                                    <input
                                      type={"number"}
                                      step={"0.01"}
                                      min={"0"}
                                      inputMode={"decimal"}
                                      placeholder={"0"}
                                      data-k={"amount"}
                                      aria-label={"Amount 8"}
                                      data-native-key="proposal-prices-776"
                                      value={ui.value("proposal-prices-776", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-776", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-prices-777">
                                    <select
                                      data-k={"gst"}
                                      aria-label={"GST 8"}
                                      data-native-key="proposal-prices-778"
                                      value={ui.value("proposal-prices-778", "18")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-778", event.target.value, event)
                                      }
                                    >
                                      <option data-native-key="proposal-prices-779">
                                        {ui.text("proposal-prices-780", "18%")}
                                      </option>
                                      <option data-native-key="proposal-prices-781">
                                        {ui.text("proposal-prices-782", "5%")}
                                      </option>
                                    </select>
                                  </td>
                                  <td data-native-key="proposal-prices-783">
                                    <button
                                      type={"button"}
                                      className={ui.className(
                                        "proposal-prices-784",
                                        "btn small ghost danger",
                                      )}
                                      title={"Remove line"}
                                      aria-label={"Remove line 8"}
                                      data-rm={"7"}
                                      data-native-key="proposal-prices-784"
                                      onClick={(event) => ui.activate("proposal-prices-784", event)}
                                    >
                                      {ui.text("proposal-prices-785", "✕")}
                                    </button>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("proposal-prices-786") && (
                                <tr
                                  className={ui.className("proposal-prices-786", "")}
                                  data-native-key="proposal-prices-786"
                                  onClick={(event) => ui.activate("proposal-prices-786", event)}
                                >
                                  <td data-native-key="proposal-prices-787">
                                    <textarea
                                      data-k={"item"}
                                      rows={"1"}
                                      aria-label={"Item 9"}
                                      style={{ height: "34px" }}
                                      data-native-key="proposal-prices-788"
                                      value={ui.value("proposal-prices-788", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-788", event.target.value, event)
                                      }
                                    ></textarea>
                                  </td>
                                  <td data-native-key="proposal-prices-789">
                                    <input
                                      type={"text"}
                                      data-k={"qty"}
                                      aria-label={"Quantity 9"}
                                      data-native-key="proposal-prices-790"
                                      value={ui.value("proposal-prices-790", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-790", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-prices-791">
                                    <input
                                      type={"number"}
                                      step={"0.01"}
                                      min={"0"}
                                      inputMode={"decimal"}
                                      placeholder={"0"}
                                      data-k={"amount"}
                                      aria-label={"Amount 9"}
                                      data-native-key="proposal-prices-792"
                                      value={ui.value("proposal-prices-792", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-792", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-prices-793">
                                    <select
                                      data-k={"gst"}
                                      aria-label={"GST 9"}
                                      data-native-key="proposal-prices-794"
                                      value={ui.value("proposal-prices-794", "18")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-794", event.target.value, event)
                                      }
                                    >
                                      <option data-native-key="proposal-prices-795">
                                        {ui.text("proposal-prices-796", "18%")}
                                      </option>
                                      <option data-native-key="proposal-prices-797">
                                        {ui.text("proposal-prices-798", "5%")}
                                      </option>
                                    </select>
                                  </td>
                                  <td data-native-key="proposal-prices-799">
                                    <button
                                      type={"button"}
                                      className={ui.className(
                                        "proposal-prices-800",
                                        "btn small ghost danger",
                                      )}
                                      title={"Remove line"}
                                      aria-label={"Remove line 9"}
                                      data-rm={"8"}
                                      data-native-key="proposal-prices-800"
                                      onClick={(event) => ui.activate("proposal-prices-800", event)}
                                    >
                                      {ui.text("proposal-prices-801", "✕")}
                                    </button>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("proposal-prices-802") && (
                                <tr
                                  className={ui.className("proposal-prices-802", "")}
                                  data-native-key="proposal-prices-802"
                                  onClick={(event) => ui.activate("proposal-prices-802", event)}
                                >
                                  <td data-native-key="proposal-prices-803">
                                    <textarea
                                      data-k={"item"}
                                      rows={"1"}
                                      aria-label={"Item 10"}
                                      style={{ height: "34px" }}
                                      data-native-key="proposal-prices-804"
                                      value={ui.value("proposal-prices-804", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-804", event.target.value, event)
                                      }
                                    ></textarea>
                                  </td>
                                  <td data-native-key="proposal-prices-805">
                                    <input
                                      type={"text"}
                                      data-k={"qty"}
                                      aria-label={"Quantity 10"}
                                      data-native-key="proposal-prices-806"
                                      value={ui.value("proposal-prices-806", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-806", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-prices-807">
                                    <input
                                      type={"number"}
                                      step={"0.01"}
                                      min={"0"}
                                      inputMode={"decimal"}
                                      placeholder={"0"}
                                      data-k={"amount"}
                                      aria-label={"Amount 10"}
                                      data-native-key="proposal-prices-808"
                                      value={ui.value("proposal-prices-808", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-808", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-prices-809">
                                    <select
                                      data-k={"gst"}
                                      aria-label={"GST 10"}
                                      data-native-key="proposal-prices-810"
                                      value={ui.value("proposal-prices-810", "18")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-810", event.target.value, event)
                                      }
                                    >
                                      <option data-native-key="proposal-prices-811">
                                        {ui.text("proposal-prices-812", "18%")}
                                      </option>
                                      <option data-native-key="proposal-prices-813">
                                        {ui.text("proposal-prices-814", "5%")}
                                      </option>
                                    </select>
                                  </td>
                                  <td data-native-key="proposal-prices-815">
                                    <button
                                      type={"button"}
                                      className={ui.className(
                                        "proposal-prices-816",
                                        "btn small ghost danger",
                                      )}
                                      title={"Remove line"}
                                      aria-label={"Remove line 10"}
                                      data-rm={"9"}
                                      data-native-key="proposal-prices-816"
                                      onClick={(event) => ui.activate("proposal-prices-816", event)}
                                    >
                                      {ui.text("proposal-prices-817", "✕")}
                                    </button>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("proposal-prices-818") && (
                                <tr
                                  className={ui.className("proposal-prices-818", "")}
                                  data-native-key="proposal-prices-818"
                                  onClick={(event) => ui.activate("proposal-prices-818", event)}
                                >
                                  <td data-native-key="proposal-prices-819">
                                    <textarea
                                      data-k={"item"}
                                      rows={"1"}
                                      aria-label={"Item 11"}
                                      style={{ height: "34px" }}
                                      data-native-key="proposal-prices-820"
                                      value={ui.value("proposal-prices-820", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-820", event.target.value, event)
                                      }
                                    ></textarea>
                                  </td>
                                  <td data-native-key="proposal-prices-821">
                                    <input
                                      type={"text"}
                                      data-k={"qty"}
                                      aria-label={"Quantity 11"}
                                      data-native-key="proposal-prices-822"
                                      value={ui.value("proposal-prices-822", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-822", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-prices-823">
                                    <input
                                      type={"number"}
                                      step={"0.01"}
                                      min={"0"}
                                      inputMode={"decimal"}
                                      placeholder={"0"}
                                      data-k={"amount"}
                                      aria-label={"Amount 11"}
                                      data-native-key="proposal-prices-824"
                                      value={ui.value("proposal-prices-824", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-824", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-prices-825">
                                    <select
                                      data-k={"gst"}
                                      aria-label={"GST 11"}
                                      data-native-key="proposal-prices-826"
                                      value={ui.value("proposal-prices-826", "18")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-826", event.target.value, event)
                                      }
                                    >
                                      <option data-native-key="proposal-prices-827">
                                        {ui.text("proposal-prices-828", "18%")}
                                      </option>
                                      <option data-native-key="proposal-prices-829">
                                        {ui.text("proposal-prices-830", "5%")}
                                      </option>
                                    </select>
                                  </td>
                                  <td data-native-key="proposal-prices-831">
                                    <button
                                      type={"button"}
                                      className={ui.className(
                                        "proposal-prices-832",
                                        "btn small ghost danger",
                                      )}
                                      title={"Remove line"}
                                      aria-label={"Remove line 11"}
                                      data-rm={"10"}
                                      data-native-key="proposal-prices-832"
                                      onClick={(event) => ui.activate("proposal-prices-832", event)}
                                    >
                                      {ui.text("proposal-prices-833", "✕")}
                                    </button>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("proposal-prices-834") && (
                                <tr
                                  className={ui.className("proposal-prices-834", "")}
                                  data-native-key="proposal-prices-834"
                                  onClick={(event) => ui.activate("proposal-prices-834", event)}
                                >
                                  <td data-native-key="proposal-prices-835">
                                    <textarea
                                      data-k={"item"}
                                      rows={"1"}
                                      aria-label={"Item 12"}
                                      style={{ height: "34px" }}
                                      data-native-key="proposal-prices-836"
                                      value={ui.value("proposal-prices-836", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-836", event.target.value, event)
                                      }
                                    ></textarea>
                                  </td>
                                  <td data-native-key="proposal-prices-837">
                                    <input
                                      type={"text"}
                                      data-k={"qty"}
                                      aria-label={"Quantity 12"}
                                      data-native-key="proposal-prices-838"
                                      value={ui.value("proposal-prices-838", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-838", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-prices-839">
                                    <input
                                      type={"number"}
                                      step={"0.01"}
                                      min={"0"}
                                      inputMode={"decimal"}
                                      placeholder={"0"}
                                      data-k={"amount"}
                                      aria-label={"Amount 12"}
                                      data-native-key="proposal-prices-840"
                                      value={ui.value("proposal-prices-840", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-840", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-prices-841">
                                    <select
                                      data-k={"gst"}
                                      aria-label={"GST 12"}
                                      data-native-key="proposal-prices-842"
                                      value={ui.value("proposal-prices-842", "18")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-842", event.target.value, event)
                                      }
                                    >
                                      <option data-native-key="proposal-prices-843">
                                        {ui.text("proposal-prices-844", "18%")}
                                      </option>
                                      <option data-native-key="proposal-prices-845">
                                        {ui.text("proposal-prices-846", "5%")}
                                      </option>
                                    </select>
                                  </td>
                                  <td data-native-key="proposal-prices-847">
                                    <button
                                      type={"button"}
                                      className={ui.className(
                                        "proposal-prices-848",
                                        "btn small ghost danger",
                                      )}
                                      title={"Remove line"}
                                      aria-label={"Remove line 12"}
                                      data-rm={"11"}
                                      data-native-key="proposal-prices-848"
                                      onClick={(event) => ui.activate("proposal-prices-848", event)}
                                    >
                                      {ui.text("proposal-prices-849", "✕")}
                                    </button>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("proposal-prices-850") && (
                                <tr
                                  className={ui.className("proposal-prices-850", "")}
                                  data-native-key="proposal-prices-850"
                                  onClick={(event) => ui.activate("proposal-prices-850", event)}
                                >
                                  <td data-native-key="proposal-prices-851">
                                    <textarea
                                      data-k={"item"}
                                      rows={"1"}
                                      aria-label={"Item 13"}
                                      style={{ height: "34px" }}
                                      data-native-key="proposal-prices-852"
                                      value={ui.value("proposal-prices-852", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-852", event.target.value, event)
                                      }
                                    ></textarea>
                                  </td>
                                  <td data-native-key="proposal-prices-853">
                                    <input
                                      type={"text"}
                                      data-k={"qty"}
                                      aria-label={"Quantity 13"}
                                      data-native-key="proposal-prices-854"
                                      value={ui.value("proposal-prices-854", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-854", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-prices-855">
                                    <input
                                      type={"number"}
                                      step={"0.01"}
                                      min={"0"}
                                      inputMode={"decimal"}
                                      placeholder={"0"}
                                      data-k={"amount"}
                                      aria-label={"Amount 13"}
                                      data-native-key="proposal-prices-856"
                                      value={ui.value("proposal-prices-856", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-856", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-prices-857">
                                    <select
                                      data-k={"gst"}
                                      aria-label={"GST 13"}
                                      data-native-key="proposal-prices-858"
                                      value={ui.value("proposal-prices-858", "18")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-858", event.target.value, event)
                                      }
                                    >
                                      <option data-native-key="proposal-prices-859">
                                        {ui.text("proposal-prices-860", "18%")}
                                      </option>
                                      <option data-native-key="proposal-prices-861">
                                        {ui.text("proposal-prices-862", "5%")}
                                      </option>
                                    </select>
                                  </td>
                                  <td data-native-key="proposal-prices-863">
                                    <button
                                      type={"button"}
                                      className={ui.className(
                                        "proposal-prices-864",
                                        "btn small ghost danger",
                                      )}
                                      title={"Remove line"}
                                      aria-label={"Remove line 13"}
                                      data-rm={"12"}
                                      data-native-key="proposal-prices-864"
                                      onClick={(event) => ui.activate("proposal-prices-864", event)}
                                    >
                                      {ui.text("proposal-prices-865", "✕")}
                                    </button>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("proposal-prices-866") && (
                                <tr
                                  className={ui.className("proposal-prices-866", "")}
                                  data-native-key="proposal-prices-866"
                                  onClick={(event) => ui.activate("proposal-prices-866", event)}
                                >
                                  <td data-native-key="proposal-prices-867">
                                    <textarea
                                      data-k={"item"}
                                      rows={"1"}
                                      aria-label={"Item 14"}
                                      style={{ height: "34px" }}
                                      data-native-key="proposal-prices-868"
                                      value={ui.value("proposal-prices-868", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-868", event.target.value, event)
                                      }
                                    ></textarea>
                                  </td>
                                  <td data-native-key="proposal-prices-869">
                                    <input
                                      type={"text"}
                                      data-k={"qty"}
                                      aria-label={"Quantity 14"}
                                      data-native-key="proposal-prices-870"
                                      value={ui.value("proposal-prices-870", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-870", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-prices-871">
                                    <input
                                      type={"number"}
                                      step={"0.01"}
                                      min={"0"}
                                      inputMode={"decimal"}
                                      placeholder={"0"}
                                      data-k={"amount"}
                                      aria-label={"Amount 14"}
                                      data-native-key="proposal-prices-872"
                                      value={ui.value("proposal-prices-872", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-872", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-prices-873">
                                    <select
                                      data-k={"gst"}
                                      aria-label={"GST 14"}
                                      data-native-key="proposal-prices-874"
                                      value={ui.value("proposal-prices-874", "18")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-874", event.target.value, event)
                                      }
                                    >
                                      <option data-native-key="proposal-prices-875">
                                        {ui.text("proposal-prices-876", "18%")}
                                      </option>
                                      <option data-native-key="proposal-prices-877">
                                        {ui.text("proposal-prices-878", "5%")}
                                      </option>
                                    </select>
                                  </td>
                                  <td data-native-key="proposal-prices-879">
                                    <button
                                      type={"button"}
                                      className={ui.className(
                                        "proposal-prices-880",
                                        "btn small ghost danger",
                                      )}
                                      title={"Remove line"}
                                      aria-label={"Remove line 14"}
                                      data-rm={"13"}
                                      data-native-key="proposal-prices-880"
                                      onClick={(event) => ui.activate("proposal-prices-880", event)}
                                    >
                                      {ui.text("proposal-prices-881", "✕")}
                                    </button>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("proposal-prices-882") && (
                                <tr
                                  className={ui.className("proposal-prices-882", "")}
                                  data-native-key="proposal-prices-882"
                                  onClick={(event) => ui.activate("proposal-prices-882", event)}
                                >
                                  <td data-native-key="proposal-prices-883">
                                    <textarea
                                      data-k={"item"}
                                      rows={"1"}
                                      aria-label={"Item 15"}
                                      style={{ height: "34px" }}
                                      data-native-key="proposal-prices-884"
                                      value={ui.value("proposal-prices-884", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-884", event.target.value, event)
                                      }
                                    ></textarea>
                                  </td>
                                  <td data-native-key="proposal-prices-885">
                                    <input
                                      type={"text"}
                                      data-k={"qty"}
                                      aria-label={"Quantity 15"}
                                      data-native-key="proposal-prices-886"
                                      value={ui.value("proposal-prices-886", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-886", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-prices-887">
                                    <input
                                      type={"number"}
                                      step={"0.01"}
                                      min={"0"}
                                      inputMode={"decimal"}
                                      placeholder={"0"}
                                      data-k={"amount"}
                                      aria-label={"Amount 15"}
                                      data-native-key="proposal-prices-888"
                                      value={ui.value("proposal-prices-888", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-888", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-prices-889">
                                    <select
                                      data-k={"gst"}
                                      aria-label={"GST 15"}
                                      data-native-key="proposal-prices-890"
                                      value={ui.value("proposal-prices-890", "18")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-890", event.target.value, event)
                                      }
                                    >
                                      <option data-native-key="proposal-prices-891">
                                        {ui.text("proposal-prices-892", "18%")}
                                      </option>
                                      <option data-native-key="proposal-prices-893">
                                        {ui.text("proposal-prices-894", "5%")}
                                      </option>
                                    </select>
                                  </td>
                                  <td data-native-key="proposal-prices-895">
                                    <button
                                      type={"button"}
                                      className={ui.className(
                                        "proposal-prices-896",
                                        "btn small ghost danger",
                                      )}
                                      title={"Remove line"}
                                      aria-label={"Remove line 15"}
                                      data-rm={"14"}
                                      data-native-key="proposal-prices-896"
                                      onClick={(event) => ui.activate("proposal-prices-896", event)}
                                    >
                                      {ui.text("proposal-prices-897", "✕")}
                                    </button>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("proposal-prices-898") && (
                                <tr
                                  className={ui.className("proposal-prices-898", "")}
                                  data-native-key="proposal-prices-898"
                                  onClick={(event) => ui.activate("proposal-prices-898", event)}
                                >
                                  <td data-native-key="proposal-prices-899">
                                    <textarea
                                      data-k={"item"}
                                      rows={"1"}
                                      aria-label={"Item 16"}
                                      style={{ height: "34px" }}
                                      data-native-key="proposal-prices-900"
                                      value={ui.value("proposal-prices-900", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-900", event.target.value, event)
                                      }
                                    ></textarea>
                                  </td>
                                  <td data-native-key="proposal-prices-901">
                                    <input
                                      type={"text"}
                                      data-k={"qty"}
                                      aria-label={"Quantity 16"}
                                      data-native-key="proposal-prices-902"
                                      value={ui.value("proposal-prices-902", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-902", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-prices-903">
                                    <input
                                      type={"number"}
                                      step={"0.01"}
                                      min={"0"}
                                      inputMode={"decimal"}
                                      placeholder={"0"}
                                      data-k={"amount"}
                                      aria-label={"Amount 16"}
                                      data-native-key="proposal-prices-904"
                                      value={ui.value("proposal-prices-904", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-904", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-prices-905">
                                    <select
                                      data-k={"gst"}
                                      aria-label={"GST 16"}
                                      data-native-key="proposal-prices-906"
                                      value={ui.value("proposal-prices-906", "18")}
                                      onChange={(event) =>
                                        ui.change("proposal-prices-906", event.target.value, event)
                                      }
                                    >
                                      <option data-native-key="proposal-prices-907">
                                        {ui.text("proposal-prices-908", "18%")}
                                      </option>
                                      <option data-native-key="proposal-prices-909">
                                        {ui.text("proposal-prices-910", "5%")}
                                      </option>
                                    </select>
                                  </td>
                                  <td data-native-key="proposal-prices-911">
                                    <button
                                      type={"button"}
                                      className={ui.className(
                                        "proposal-prices-912",
                                        "btn small ghost danger",
                                      )}
                                      title={"Remove line"}
                                      aria-label={"Remove line 16"}
                                      data-rm={"15"}
                                      data-native-key="proposal-prices-912"
                                      onClick={(event) => ui.activate("proposal-prices-912", event)}
                                    >
                                      {ui.text("proposal-prices-913", "✕")}
                                    </button>
                                  </td>
                                </tr>
                              )}
                            </>,
                          )}
                        </tbody>
                        {ui.text("proposal-prices-914", "\n                ")}
                      </table>
                      {ui.text("proposal-prices-915", "\n              ")}
                    </div>
                    {ui.text("proposal-prices-916", "\n              ")}
                    <div
                      className={ui.className("proposal-prices-917", "boq-foot")}
                      data-native-key="proposal-prices-917"
                    >
                      {ui.text("proposal-prices-918", "\n                ")}
                      <div
                        className={ui.className("proposal-prices-919", "actions")}
                        data-native-key="proposal-prices-919"
                      >
                        <button
                          className={ui.className("proposal-prices-920", "btn small")}
                          type={"button"}
                          id={"boqAdd"}
                          data-native-key="proposal-prices-920"
                          onClick={(event) => ui.activate("proposal-prices-920", event)}
                        >
                          {ui.text("proposal-prices-921", "Add line")}
                        </button>
                        <button
                          className={ui.className("proposal-prices-922", "btn small")}
                          type={"button"}
                          id={"boqPick"}
                          data-native-key="proposal-prices-922"
                          onClick={(event) => ui.activate("proposal-prices-922", event)}
                        >
                          {ui.text("proposal-prices-923", "Add from Items master")}
                        </button>
                        <button
                          className={ui.className("proposal-prices-924", "btn small ghost")}
                          type={"button"}
                          id={"boqReset"}
                          data-native-key="proposal-prices-924"
                          onClick={(event) => ui.activate("proposal-prices-924", event)}
                        >
                          {ui.text("proposal-prices-925", "Reset to standard list")}
                        </button>
                      </div>
                      {ui.text("proposal-prices-926", "\n                ")}
                      <div
                        className={ui.className("proposal-prices-927", "boq-total")}
                        id={"boqTotal"}
                        data-native-key="proposal-prices-927"
                      >
                        <span data-native-key="proposal-prices-928">
                          {ui.text("proposal-prices-929", "Sub total ₹76,15,298.00 · GST ₹13,69,236.54 · ")}
                          <b data-native-key="proposal-prices-930">
                            {ui.text("proposal-prices-931", "Total ₹89,84,534.54")}
                          </b>
                          {ui.text("proposal-prices-932", " (₹89.85 lakh)")}
                        </span>
                      </div>
                      {ui.text("proposal-prices-933", "\n              ")}
                    </div>
                    {ui.text("proposal-prices-934", "\n            ")}
                  </fieldset>
                  {ui.text("proposal-prices-935", "\n\n            ")}
                  <fieldset
                    className={ui.className("proposal-prices-936", "card v11box")}
                    data-native-key="proposal-prices-936"
                  >
                    {ui.text("proposal-prices-937", "\n              ")}
                    <legend
                      className={ui.className("proposal-prices-938", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="proposal-prices-938"
                    >
                      <b data-native-key="proposal-prices-939">
                        {ui.text("proposal-prices-940", "Document")}
                      </b>
                      <button
                        type={"button"}
                        className={ui.className("proposal-prices-941", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="proposal-prices-941"
                        onClick={(event) => ui.activate("proposal-prices-941", event)}
                      ></button>
                    </legend>
                    {ui.text("proposal-prices-942", "\n              ")}
                    <div
                      className={ui.className("proposal-prices-943", "row")}
                      data-native-key="proposal-prices-943"
                    >
                      {ui.text("proposal-prices-944", "\n                ")}
                      <label
                        className={ui.className("proposal-prices-945", "f")}
                        data-native-key="proposal-prices-945"
                      >
                        <span data-native-key="proposal-prices-946">
                          {ui.text("proposal-prices-947", "Reference number")}
                        </span>
                        <input
                          type={"text"}
                          id={"ref"}
                          placeholder={"CE/KNR/LPG/2026-01"}
                          data-native-key="proposal-prices-948"
                          value={ui.value("proposal-prices-948", "")}
                          onChange={(event) => ui.change("proposal-prices-948", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-prices-949", "\n                ")}
                      <label
                        className={ui.className("proposal-prices-950", "f")}
                        data-native-key="proposal-prices-950"
                      >
                        <span data-native-key="proposal-prices-951">
                          {ui.text("proposal-prices-952", "Date on the cover")}
                        </span>
                        <input
                          type={"date"}
                          id={"date"}
                          data-native-key="proposal-prices-953"
                          value={ui.value("proposal-prices-953", "")}
                          onChange={(event) => ui.change("proposal-prices-953", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-prices-954", "\n                ")}
                      <label
                        className={ui.className("proposal-prices-955", "f span2")}
                        data-native-key="proposal-prices-955"
                      >
                        <span data-native-key="proposal-prices-956">
                          {ui.text("proposal-prices-957", "Site note for the Introduction ")}
                          <i data-native-key="proposal-prices-958">
                            {ui.text("proposal-prices-959", "(optional paragraph)")}
                          </i>
                        </span>
                        <textarea
                          id={"siteNote"}
                          placeholder={"e.g. The plant reports soot on the kettle walls with furnace oil."}
                          data-native-key="proposal-prices-960"
                          value={ui.value("proposal-prices-960", "")}
                          onChange={(event) => ui.change("proposal-prices-960", event.target.value, event)}
                        ></textarea>
                      </label>
                      {ui.text("proposal-prices-961", "\n              ")}
                    </div>
                    {ui.text("proposal-prices-962", "\n            ")}
                  </fieldset>
                  {ui.text("proposal-prices-963", "\n\n            ")}
                  <div
                    className={ui.className("proposal-prices-964", "actions")}
                    data-native-key="proposal-prices-964"
                  >
                    {ui.text("proposal-prices-965", "\n              ")}
                    <button
                      className={ui.className("proposal-prices-966", "btn")}
                      type={"button"}
                      id={"saveProposal"}
                      data-native-key="proposal-prices-966"
                      onClick={(event) => ui.activate("proposal-prices-966", event)}
                    >
                      {ui.text("proposal-prices-967", "Save proposal")}
                    </button>
                    {ui.text("proposal-prices-968", "\n              ")}
                    <select
                      id={"exampleSel"}
                      aria-label={"Load an example"}
                      style={{ width: "auto" }}
                      data-native-key="proposal-prices-969"
                      value={ui.value("proposal-prices-969", "")}
                      onChange={(event) => ui.change("proposal-prices-969", event.target.value, event)}
                    >
                      <option data-native-key="proposal-prices-970">
                        {ui.text("proposal-prices-971", "Load an example…")}
                      </option>
                      <option data-native-key="proposal-prices-972">
                        {ui.text("proposal-prices-973", "KNR Constructions (LDO)")}
                      </option>
                      <option data-native-key="proposal-prices-974">
                        {ui.text("proposal-prices-975", "SLMI Infra (tyre oil)")}
                      </option>
                    </select>
                    {ui.text("proposal-prices-976", "\n            ")}
                  </div>
                  {ui.text("proposal-prices-977", "\n          ")}
                </form>
                {ui.text("proposal-prices-978", "\n\n          ")}
                <aside
                  className={ui.className("proposal-prices-979", "panel")}
                  aria-label={"Summary and download"}
                  data-native-key="proposal-prices-979"
                >
                  {ui.text("proposal-prices-980", "\n            ")}
                  <div
                    className={ui.className("proposal-prices-981", "card v11box")}
                    data-native-key="proposal-prices-981"
                  >
                    {ui.text("proposal-prices-982", "\n              ")}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "10px",
                      }}
                      className={ui.className("proposal-prices-983", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="proposal-prices-983"
                    >
                      <h2
                        data-native-key="proposal-prices-984"
                        onClick={(event) => ui.fold("proposal-prices-984", event)}
                      >
                        {ui.text("proposal-prices-985", "Proposal summary")}
                      </h2>
                      <span
                        className={ui.className("proposal-prices-986", "chip ok")}
                        id={"readyChip"}
                        style={{ cursor: "pointer" }}
                        role={"button"}
                        tabIndex={"0"}
                        title={"Show what needs fixing, or the downloads"}
                        data-native-key="proposal-prices-986"
                        onClick={(event) => ui.activate("proposal-prices-986", event)}
                      >
                        {ui.text("proposal-prices-987", "Ready")}
                      </span>
                      <button
                        type={"button"}
                        className={ui.className("proposal-prices-988", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="proposal-prices-988"
                        onClick={(event) => ui.activate("proposal-prices-988", event)}
                      ></button>
                    </div>
                    {ui.text("proposal-prices-989", "\n              ")}
                    <p
                      className={ui.className("proposal-prices-990", "sub")}
                      id={"sumSub"}
                      data-native-key="proposal-prices-990"
                    >
                      {ui.text(
                        "proposal-prices-991",
                        "Asphalt plant · Light Diesel Oil → LPG · zero capex · March 2025 to September 2026",
                      )}
                    </p>
                    {ui.text("proposal-prices-992", "\n              ")}
                    <div
                      className={ui.className("proposal-prices-993", "kpis")}
                      id={"kpis"}
                      data-native-key="proposal-prices-993"
                    >
                      <div
                        className={ui.className("proposal-prices-994", "kpi")}
                        data-native-key="proposal-prices-994"
                      >
                        <b data-native-key="proposal-prices-995">
                          {ui.text("proposal-prices-996", "₹42.56 L")}
                        </b>
                        <span data-native-key="proposal-prices-997">
                          {ui.text("proposal-prices-998", "saved a month, 19-month average")}
                        </span>
                      </div>
                      <div
                        className={ui.className("proposal-prices-999", "kpi")}
                        data-native-key="proposal-prices-999"
                      >
                        <b data-native-key="proposal-prices-1000">
                          {ui.text("proposal-prices-1001", "₹8.09 Cr")}
                        </b>
                        <span data-native-key="proposal-prices-1002">
                          {ui.text("proposal-prices-1003", "saved over 19 months")}
                        </span>
                      </div>
                      <div
                        className={ui.className("proposal-prices-1004", "kpi")}
                        data-native-key="proposal-prices-1004"
                      >
                        <b data-native-key="proposal-prices-1005">
                          {ui.text("proposal-prices-1006", "₹5.11 Cr")}
                        </b>
                        <span data-native-key="proposal-prices-1007">
                          {ui.text("proposal-prices-1008", "saved a year, annualised")}
                        </span>
                      </div>
                      <div
                        className={ui.className("proposal-prices-1009", "kpi")}
                        data-native-key="proposal-prices-1009"
                      >
                        <b data-native-key="proposal-prices-1010">
                          {ui.text("proposal-prices-1011", "1,635 t")}
                        </b>
                        <span data-native-key="proposal-prices-1012">
                          {ui.text("proposal-prices-1013", "CO₂ avoided a year (−24.2%)")}
                        </span>
                      </div>
                      <div
                        className={ui.className("proposal-prices-1014", "kpi")}
                        data-native-key="proposal-prices-1014"
                      >
                        <b data-native-key="proposal-prices-1015">
                          {ui.text("proposal-prices-1016", "₹0.19 Cr")}
                        </b>
                        <span data-native-key="proposal-prices-1017">
                          {ui.text("proposal-prices-1018", "vs furnace oil over 19 months (Annexure II)")}
                        </span>
                      </div>
                      <div
                        className={ui.className("proposal-prices-1019", "kpi")}
                        data-native-key="proposal-prices-1019"
                      >
                        <b data-native-key="proposal-prices-1020">
                          {ui.text("proposal-prices-1021", "₹89.85 L")}
                        </b>
                        <span data-native-key="proposal-prices-1022">
                          {ui.text("proposal-prices-1023", "funded by Clear Energy (zero capex)")}
                        </span>
                      </div>
                      <div
                        className={ui.className("proposal-prices-1024", "kpi")}
                        data-native-key="proposal-prices-1024"
                      >
                        <b data-native-key="proposal-prices-1025">
                          {ui.text("proposal-prices-1026", "476 kg/hr")}
                        </b>
                        <span data-native-key="proposal-prices-1027">
                          {ui.text("proposal-prices-1028", "LPG draw vs 750 kg/hr of vaporisers")}
                        </span>
                      </div>
                      <div
                        className={ui.className("proposal-prices-1029", "kpi")}
                        data-native-key="proposal-prices-1029"
                      >
                        <b data-native-key="proposal-prices-1030">
                          {ui.text("proposal-prices-1031", "9 × 2")}
                        </b>
                        <span data-native-key="proposal-prices-1032">
                          {ui.text(
                            "proposal-prices-1033",
                            "manifolds · 18 cylinders of 425 kg · 3 vaporisers",
                          )}
                        </span>
                      </div>
                      <div
                        className={ui.className("proposal-prices-1034", "kpi")}
                        data-native-key="proposal-prices-1034"
                      >
                        <b data-native-key="proposal-prices-1035">
                          {ui.text("proposal-prices-1036", "25 m × 6 m")}
                        </b>
                        <span data-native-key="proposal-prices-1037">
                          {ui.text("proposal-prices-1038", "area to be provided at site")}
                        </span>
                      </div>
                    </div>
                    {ui.text("proposal-prices-1039", "\n              ")}
                    <div
                      className={ui.className("proposal-prices-1040", "bars")}
                      id={"bars"}
                      data-native-key="proposal-prices-1040"
                    >
                      <svg
                        viewBox={"0 0 320 84"}
                        role={"img"}
                        aria-label={"Monthly saving, March 2025 to September 2026"}
                        data-native-key="proposal-prices-1041"
                        onClick={(event) => ui.activate("proposal-prices-1041", event)}
                      >
                        <line
                          x1={"0"}
                          x2={"320"}
                          y1={"43.4"}
                          y2={"43.4"}
                          stroke={"var(--line)"}
                          strokeWidth={"1"}
                          data-native-key="proposal-prices-1042"
                        ></line>
                        <rect
                          x={"1.5"}
                          y={"38.2"}
                          width={"13.8"}
                          height={"5.2"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-prices-1043"
                        ></rect>
                        <rect
                          x={"18.3"}
                          y={"39.3"}
                          width={"13.8"}
                          height={"4.1"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-prices-1044"
                        ></rect>
                        <rect
                          x={"35.2"}
                          y={"40.0"}
                          width={"13.8"}
                          height={"3.4"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-prices-1045"
                        ></rect>
                        <rect
                          x={"52.0"}
                          y={"39.7"}
                          width={"13.8"}
                          height={"3.7"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-prices-1046"
                        ></rect>
                        <rect
                          x={"68.9"}
                          y={"36.9"}
                          width={"13.8"}
                          height={"6.5"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-prices-1047"
                        ></rect>
                        <rect
                          x={"85.7"}
                          y={"36.5"}
                          width={"13.8"}
                          height={"6.9"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-prices-1048"
                        ></rect>
                        <rect
                          x={"102.6"}
                          y={"37.2"}
                          width={"13.8"}
                          height={"6.2"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-prices-1049"
                        ></rect>
                        <rect
                          x={"119.4"}
                          y={"36.0"}
                          width={"13.8"}
                          height={"7.4"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-prices-1050"
                        ></rect>
                        <rect
                          x={"136.2"}
                          y={"35.8"}
                          width={"13.8"}
                          height={"7.6"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-prices-1051"
                        ></rect>
                        <rect
                          x={"153.1"}
                          y={"36.2"}
                          width={"13.8"}
                          height={"7.2"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-prices-1052"
                        ></rect>
                        <rect
                          x={"169.9"}
                          y={"39.5"}
                          width={"13.8"}
                          height={"3.9"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-prices-1053"
                        ></rect>
                        <rect
                          x={"186.8"}
                          y={"39.0"}
                          width={"13.8"}
                          height={"4.4"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-prices-1054"
                        ></rect>
                        <rect
                          x={"203.6"}
                          y={"33.0"}
                          width={"13.8"}
                          height={"10.4"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-prices-1055"
                        ></rect>
                        <rect
                          x={"220.4"}
                          y={"4.0"}
                          width={"13.8"}
                          height={"39.4"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-prices-1056"
                        ></rect>
                        <rect
                          x={"237.3"}
                          y={"32.6"}
                          width={"13.8"}
                          height={"10.8"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-prices-1057"
                        ></rect>
                        <rect
                          x={"254.1"}
                          y={"37.3"}
                          width={"13.8"}
                          height={"6.1"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-prices-1058"
                        ></rect>
                        <rect
                          x={"271.0"}
                          y={"43.4"}
                          width={"13.8"}
                          height={"1.0"}
                          rx={"1.5"}
                          fill={"var(--red)"}
                          data-native-key="proposal-prices-1059"
                        ></rect>
                        <rect
                          x={"287.8"}
                          y={"31.9"}
                          width={"13.8"}
                          height={"11.5"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-prices-1060"
                        ></rect>
                        <rect
                          x={"304.7"}
                          y={"31.3"}
                          width={"13.8"}
                          height={"12.1"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-prices-1061"
                        ></rect>
                        <text
                          x={"0"}
                          y={"82"}
                          fontSize={"10"}
                          fill={"var(--faint)"}
                          data-native-key="proposal-prices-1062"
                        >
                          {ui.text("proposal-prices-1063", "Mar-25")}
                        </text>
                        <text
                          x={"320"}
                          y={"82"}
                          fontSize={"10"}
                          fill={"var(--faint)"}
                          textAnchor={"end"}
                          data-native-key="proposal-prices-1064"
                        >
                          {ui.text("proposal-prices-1065", "Sep-26")}
                        </text>
                      </svg>
                      <p data-native-key="proposal-prices-1066">
                        {ui.text(
                          "proposal-prices-1067",
                          "Monthly saving with LPG; red = LPG dearer (Jul-26)",
                        )}
                      </p>
                    </div>
                    {ui.text("proposal-prices-1068", "\n              ")}
                    <ul
                      className={ui.className("proposal-prices-1069", "msgs")}
                      id={"msgs"}
                      data-native-key="proposal-prices-1069"
                    ></ul>
                    {ui.text("proposal-prices-1070", "\n              ")}
                    <div
                      className={ui.className("proposal-prices-1071", "gen")}
                      data-native-key="proposal-prices-1071"
                    >
                      {ui.text("proposal-prices-1072", "\n                ")}
                      <button
                        className={ui.className("proposal-prices-1073", "btn primary wide")}
                        type={"button"}
                        id={"genZip"}
                        data-native-key="proposal-prices-1073"
                        onClick={(event) => ui.activate("proposal-prices-1073", event)}
                      >
                        {ui.text("proposal-prices-1074", "Download all three (.zip)")}
                      </button>
                      {ui.text("proposal-prices-1075", "\n                ")}
                      <button
                        className={ui.className("proposal-prices-1076", "btn")}
                        type={"button"}
                        id={"genDocx"}
                        data-native-key="proposal-prices-1076"
                        onClick={(event) => ui.activate("proposal-prices-1076", event)}
                      >
                        {ui.text("proposal-prices-1077", "Word")}
                      </button>
                      {ui.text("proposal-prices-1078", "\n                ")}
                      <button
                        className={ui.className("proposal-prices-1079", "btn")}
                        type={"button"}
                        id={"genPdf"}
                        data-native-key="proposal-prices-1079"
                        onClick={(event) => ui.activate("proposal-prices-1079", event)}
                      >
                        {ui.text("proposal-prices-1080", "PDF")}
                      </button>
                      {ui.text("proposal-prices-1081", "\n                ")}
                      <button
                        className={ui.className("proposal-prices-1082", "btn wide")}
                        type={"button"}
                        id={"genXlsx"}
                        data-native-key="proposal-prices-1082"
                        onClick={(event) => ui.activate("proposal-prices-1082", event)}
                      >
                        {ui.text("proposal-prices-1083", "Excel comparison sheet")}
                      </button>
                      {ui.text("proposal-prices-1084", "\n              ")}
                    </div>
                    {ui.text("proposal-prices-1085", "\n              ")}
                    <div
                      className={ui.className("proposal-prices-1086", "status")}
                      id={"status"}
                      role={"status"}
                      aria-live={"polite"}
                      data-native-key="proposal-prices-1086"
                      onClick={(event) => ui.activate("proposal-prices-1086", event)}
                    ></div>
                    {ui.text("proposal-prices-1087", "\n              ")}
                    <div
                      className={ui.className("proposal-prices-1088", "meta")}
                      id={"meta"}
                      data-native-key="proposal-prices-1088"
                    >
                      {ui.text(
                        "proposal-prices-1089",
                        "Using prices built into the Proposal Builder, latest month September 2026. Update them under Monthly prices.",
                      )}
                    </div>
                    {ui.text("proposal-prices-1090", "\n            ")}
                  </div>
                  {ui.text("proposal-prices-1091", "\n          ")}
                </aside>
                {ui.text("proposal-prices-1092", "\n        ")}
              </div>
              {ui.text("proposal-prices-1093", "\n      ")}
            </section>
            {ui.text("proposal-prices-1094", "\n\n      ")}
            {ui.text("proposal-prices-1096", "\n      ")}
            <section
              id={"view-saved"}
              role={"tabpanel"}
              hidden={true}
              data-native-key="proposal-prices-1097"
              onClick={(event) => ui.activate("proposal-prices-1097", event)}
            >
              {ui.text("proposal-prices-1098", "\n        ")}
              <div
                className={ui.className("proposal-prices-1099", "section-head")}
                style={{ marginBottom: "12px" }}
                data-native-key="proposal-prices-1099"
              >
                <div data-native-key="proposal-prices-1100">
                  <h2
                    data-native-key="proposal-prices-1101"
                    onClick={(event) => ui.fold("proposal-prices-1101", event)}
                  >
                    {ui.text("proposal-prices-1102", "Saved proposals")}
                  </h2>
                  <p id={"savedNote"} data-native-key="proposal-prices-1103">
                    {ui.text(
                      "proposal-prices-1104",
                      "Saved on this device. Open one to make it again with this month’s prices, or copy it for a new customer.",
                    )}
                  </p>
                </div>
              </div>
              {ui.text("proposal-prices-1105", "\n        ")}
              <div
                className={ui.className("proposal-prices-1106", "saved")}
                id={"savedList"}
                data-native-key="proposal-prices-1106"
              >
                <div
                  className={ui.className("proposal-prices-1107", "card empty")}
                  data-native-key="proposal-prices-1107"
                >
                  {ui.text(
                    "proposal-prices-1108",
                    "No saved proposals yet. Use Save proposal on the New proposal tab.",
                  )}
                </div>
              </div>
              {ui.text("proposal-prices-1109", "\n      ")}
            </section>
            {ui.text("proposal-prices-1110", "\n\n      ")}
            {ui.text("proposal-prices-1112", "\n      ")}
            <section
              id={"view-prices"}
              role={"tabpanel"}
              data-native-key="proposal-prices-1113"
              onClick={(event) => ui.activate("proposal-prices-1113", event)}
            >
              {ui.text("proposal-prices-1114", "\n        ")}
              <div
                className={ui.className("proposal-prices-1115", "section-head")}
                style={{ marginBottom: "12px" }}
                data-native-key="proposal-prices-1115"
              >
                {ui.text("proposal-prices-1116", "\n          ")}
                <div data-native-key="proposal-prices-1117">
                  <h2
                    data-native-key="proposal-prices-1118"
                    onClick={(event) => ui.fold("proposal-prices-1118", event)}
                  >
                    {ui.text("proposal-prices-1119", "Monthly prices")}
                  </h2>
                  <p data-native-key="proposal-prices-1120">
                    {ui.text(
                      "proposal-prices-1121",
                      "HPCL prices before GST, with the date each price took effect. Every proposal uses the latest months here, so add the new month when HPCL notifies it.",
                    )}
                  </p>
                </div>
                {ui.text("proposal-prices-1122", "\n          ")}
                <div
                  className={ui.className("proposal-prices-1123", "actions")}
                  data-native-key="proposal-prices-1123"
                >
                  <button
                    className={ui.className("proposal-prices-1124", "btn")}
                    type={"button"}
                    id={"addMonth"}
                    data-native-key="proposal-prices-1124"
                    onClick={(event) => ui.activate("proposal-prices-1124", event)}
                  >
                    {ui.text("proposal-prices-1125", "Add next month")}
                  </button>
                  <button
                    className={ui.className("proposal-prices-1126", "btn primary")}
                    type={"button"}
                    id={"savePrices"}
                    data-native-key="proposal-prices-1126"
                    onClick={(event) => ui.activate("proposal-prices-1126", event)}
                  >
                    {ui.text("proposal-prices-1127", "Save prices")}
                  </button>
                </div>
                {ui.text("proposal-prices-1128", "\n        ")}
              </div>
              {ui.text("proposal-prices-1129", "\n        ")}
              <div
                className={ui.className("proposal-prices-1130", "tablewrap")}
                data-native-key="proposal-prices-1130"
              >
                {ui.text("proposal-prices-1131", "\n          ")}
                <table
                  className={ui.className("proposal-prices-1132", "grid-t")}
                  id={"priceTable"}
                  data-native-key="proposal-prices-1132"
                >
                  {ui.text("proposal-prices-1133", "\n            ")}
                  <thead data-native-key="proposal-prices-1134">
                    <tr
                      data-native-key="proposal-prices-1135"
                      onClick={(event) => ui.activate("proposal-prices-1135", event)}
                    >
                      <th
                        style={{ width: "170px" }}
                        data-native-key="proposal-prices-1136"
                        onClick={(event) => ui.activate("proposal-prices-1136", event)}
                      >
                        {ui.text("proposal-prices-1137", "Month")}
                      </th>
                      <th
                        style={{ width: "170px" }}
                        data-native-key="proposal-prices-1138"
                        onClick={(event) => ui.activate("proposal-prices-1138", event)}
                      >
                        {ui.text("proposal-prices-1139", "Price date")}
                      </th>
                      <th
                        data-native-key="proposal-prices-1140"
                        onClick={(event) => ui.activate("proposal-prices-1140", event)}
                      >
                        {ui.text("proposal-prices-1141", "Furnace oil ₹/L")}
                      </th>
                      <th
                        data-native-key="proposal-prices-1142"
                        onClick={(event) => ui.activate("proposal-prices-1142", event)}
                      >
                        {ui.text("proposal-prices-1143", "LDO ₹/L")}
                      </th>
                      <th
                        data-native-key="proposal-prices-1144"
                        onClick={(event) => ui.activate("proposal-prices-1144", event)}
                      >
                        {ui.text("proposal-prices-1145", "HSD ₹/L")}
                      </th>
                      <th
                        data-native-key="proposal-prices-1146"
                        onClick={(event) => ui.activate("proposal-prices-1146", event)}
                      >
                        {ui.text("proposal-prices-1147", "LPG ₹/kg (HPCL)")}
                      </th>
                      <th
                        style={{ width: "70px" }}
                        data-native-key="proposal-prices-1148"
                        onClick={(event) => ui.activate("proposal-prices-1148", event)}
                      ></th>
                    </tr>
                  </thead>
                  {ui.text("proposal-prices-1149", "\n            ")}
                  <tbody data-native-key="proposal-prices-1150">
                    {ui.rows(
                      "proposal-prices-1150",
                      <>
                        {ui.visible("proposal-prices-1151") && (
                          <tr
                            data-month={"2026-09"}
                            data-native-key="proposal-prices-1151"
                            onClick={(event) => ui.activate("proposal-prices-1151", event)}
                          >
                            <td data-native-key="proposal-prices-1152">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-prices-1153"
                                value={ui.value("proposal-prices-1153", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1153", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1154">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date September 2026"}
                                data-native-key="proposal-prices-1155"
                                value={ui.value("proposal-prices-1155", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1155", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1156">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price September 2026"}
                                data-native-key="proposal-prices-1157"
                                value={ui.value("proposal-prices-1157", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1157", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1158">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price September 2026"}
                                data-native-key="proposal-prices-1159"
                                value={ui.value("proposal-prices-1159", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1159", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1160">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price September 2026"}
                                className={ui.className("proposal-prices-1161", "missing")}
                                data-native-key="proposal-prices-1161"
                                value={ui.value("proposal-prices-1161", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1161", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1162">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price September 2026"}
                                data-native-key="proposal-prices-1163"
                                value={ui.value("proposal-prices-1163", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1163", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1164">
                              <button
                                type={"button"}
                                className={ui.className("proposal-prices-1165", "btn small ghost danger")}
                                data-del={"2026-09"}
                                data-native-key="proposal-prices-1165"
                                onClick={(event) => ui.activate("proposal-prices-1165", event)}
                              >
                                {ui.text("proposal-prices-1166", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-prices-1167") && (
                          <tr
                            data-month={"2026-08"}
                            data-native-key="proposal-prices-1167"
                            onClick={(event) => ui.activate("proposal-prices-1167", event)}
                          >
                            <td data-native-key="proposal-prices-1168">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-prices-1169"
                                value={ui.value("proposal-prices-1169", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1169", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1170">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date August 2026"}
                                data-native-key="proposal-prices-1171"
                                value={ui.value("proposal-prices-1171", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1171", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1172">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price August 2026"}
                                data-native-key="proposal-prices-1173"
                                value={ui.value("proposal-prices-1173", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1173", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1174">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price August 2026"}
                                data-native-key="proposal-prices-1175"
                                value={ui.value("proposal-prices-1175", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1175", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1176">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price August 2026"}
                                className={ui.className("proposal-prices-1177", "missing")}
                                data-native-key="proposal-prices-1177"
                                value={ui.value("proposal-prices-1177", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1177", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1178">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price August 2026"}
                                data-native-key="proposal-prices-1179"
                                value={ui.value("proposal-prices-1179", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1179", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1180">
                              <button
                                type={"button"}
                                className={ui.className("proposal-prices-1181", "btn small ghost danger")}
                                data-del={"2026-08"}
                                data-native-key="proposal-prices-1181"
                                onClick={(event) => ui.activate("proposal-prices-1181", event)}
                              >
                                {ui.text("proposal-prices-1182", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-prices-1183") && (
                          <tr
                            data-month={"2026-07"}
                            data-native-key="proposal-prices-1183"
                            onClick={(event) => ui.activate("proposal-prices-1183", event)}
                          >
                            <td data-native-key="proposal-prices-1184">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-prices-1185"
                                value={ui.value("proposal-prices-1185", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1185", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1186">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date July 2026"}
                                data-native-key="proposal-prices-1187"
                                value={ui.value("proposal-prices-1187", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1187", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1188">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price July 2026"}
                                data-native-key="proposal-prices-1189"
                                value={ui.value("proposal-prices-1189", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1189", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1190">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price July 2026"}
                                data-native-key="proposal-prices-1191"
                                value={ui.value("proposal-prices-1191", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1191", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1192">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price July 2026"}
                                className={ui.className("proposal-prices-1193", "missing")}
                                data-native-key="proposal-prices-1193"
                                value={ui.value("proposal-prices-1193", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1193", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1194">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price July 2026"}
                                data-native-key="proposal-prices-1195"
                                value={ui.value("proposal-prices-1195", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1195", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1196">
                              <button
                                type={"button"}
                                className={ui.className("proposal-prices-1197", "btn small ghost danger")}
                                data-del={"2026-07"}
                                data-native-key="proposal-prices-1197"
                                onClick={(event) => ui.activate("proposal-prices-1197", event)}
                              >
                                {ui.text("proposal-prices-1198", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-prices-1199") && (
                          <tr
                            data-month={"2026-06"}
                            data-native-key="proposal-prices-1199"
                            onClick={(event) => ui.activate("proposal-prices-1199", event)}
                          >
                            <td data-native-key="proposal-prices-1200">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-prices-1201"
                                value={ui.value("proposal-prices-1201", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1201", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1202">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date June 2026"}
                                data-native-key="proposal-prices-1203"
                                value={ui.value("proposal-prices-1203", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1203", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1204">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price June 2026"}
                                data-native-key="proposal-prices-1205"
                                value={ui.value("proposal-prices-1205", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1205", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1206">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price June 2026"}
                                data-native-key="proposal-prices-1207"
                                value={ui.value("proposal-prices-1207", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1207", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1208">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price June 2026"}
                                className={ui.className("proposal-prices-1209", "missing")}
                                data-native-key="proposal-prices-1209"
                                value={ui.value("proposal-prices-1209", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1209", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1210">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price June 2026"}
                                data-native-key="proposal-prices-1211"
                                value={ui.value("proposal-prices-1211", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1211", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1212">
                              <button
                                type={"button"}
                                className={ui.className("proposal-prices-1213", "btn small ghost danger")}
                                data-del={"2026-06"}
                                data-native-key="proposal-prices-1213"
                                onClick={(event) => ui.activate("proposal-prices-1213", event)}
                              >
                                {ui.text("proposal-prices-1214", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-prices-1215") && (
                          <tr
                            data-month={"2026-05"}
                            data-native-key="proposal-prices-1215"
                            onClick={(event) => ui.activate("proposal-prices-1215", event)}
                          >
                            <td data-native-key="proposal-prices-1216">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-prices-1217"
                                value={ui.value("proposal-prices-1217", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1217", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1218">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date May 2026"}
                                data-native-key="proposal-prices-1219"
                                value={ui.value("proposal-prices-1219", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1219", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1220">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price May 2026"}
                                data-native-key="proposal-prices-1221"
                                value={ui.value("proposal-prices-1221", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1221", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1222">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price May 2026"}
                                data-native-key="proposal-prices-1223"
                                value={ui.value("proposal-prices-1223", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1223", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1224">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price May 2026"}
                                className={ui.className("proposal-prices-1225", "missing")}
                                data-native-key="proposal-prices-1225"
                                value={ui.value("proposal-prices-1225", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1225", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1226">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price May 2026"}
                                data-native-key="proposal-prices-1227"
                                value={ui.value("proposal-prices-1227", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1227", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1228">
                              <button
                                type={"button"}
                                className={ui.className("proposal-prices-1229", "btn small ghost danger")}
                                data-del={"2026-05"}
                                data-native-key="proposal-prices-1229"
                                onClick={(event) => ui.activate("proposal-prices-1229", event)}
                              >
                                {ui.text("proposal-prices-1230", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-prices-1231") && (
                          <tr
                            data-month={"2026-04"}
                            data-native-key="proposal-prices-1231"
                            onClick={(event) => ui.activate("proposal-prices-1231", event)}
                          >
                            <td data-native-key="proposal-prices-1232">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-prices-1233"
                                value={ui.value("proposal-prices-1233", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1233", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1234">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date April 2026"}
                                data-native-key="proposal-prices-1235"
                                value={ui.value("proposal-prices-1235", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1235", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1236">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price April 2026"}
                                data-native-key="proposal-prices-1237"
                                value={ui.value("proposal-prices-1237", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1237", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1238">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price April 2026"}
                                data-native-key="proposal-prices-1239"
                                value={ui.value("proposal-prices-1239", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1239", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1240">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price April 2026"}
                                className={ui.className("proposal-prices-1241", "missing")}
                                data-native-key="proposal-prices-1241"
                                value={ui.value("proposal-prices-1241", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1241", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1242">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price April 2026"}
                                data-native-key="proposal-prices-1243"
                                value={ui.value("proposal-prices-1243", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1243", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1244">
                              <button
                                type={"button"}
                                className={ui.className("proposal-prices-1245", "btn small ghost danger")}
                                data-del={"2026-04"}
                                data-native-key="proposal-prices-1245"
                                onClick={(event) => ui.activate("proposal-prices-1245", event)}
                              >
                                {ui.text("proposal-prices-1246", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-prices-1247") && (
                          <tr
                            data-month={"2026-03"}
                            data-native-key="proposal-prices-1247"
                            onClick={(event) => ui.activate("proposal-prices-1247", event)}
                          >
                            <td data-native-key="proposal-prices-1248">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-prices-1249"
                                value={ui.value("proposal-prices-1249", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1249", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1250">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date March 2026"}
                                data-native-key="proposal-prices-1251"
                                value={ui.value("proposal-prices-1251", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1251", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1252">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price March 2026"}
                                data-native-key="proposal-prices-1253"
                                value={ui.value("proposal-prices-1253", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1253", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1254">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price March 2026"}
                                data-native-key="proposal-prices-1255"
                                value={ui.value("proposal-prices-1255", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1255", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1256">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price March 2026"}
                                className={ui.className("proposal-prices-1257", "missing")}
                                data-native-key="proposal-prices-1257"
                                value={ui.value("proposal-prices-1257", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1257", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1258">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price March 2026"}
                                data-native-key="proposal-prices-1259"
                                value={ui.value("proposal-prices-1259", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1259", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1260">
                              <button
                                type={"button"}
                                className={ui.className("proposal-prices-1261", "btn small ghost danger")}
                                data-del={"2026-03"}
                                data-native-key="proposal-prices-1261"
                                onClick={(event) => ui.activate("proposal-prices-1261", event)}
                              >
                                {ui.text("proposal-prices-1262", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-prices-1263") && (
                          <tr
                            data-month={"2026-02"}
                            data-native-key="proposal-prices-1263"
                            onClick={(event) => ui.activate("proposal-prices-1263", event)}
                          >
                            <td data-native-key="proposal-prices-1264">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-prices-1265"
                                value={ui.value("proposal-prices-1265", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1265", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1266">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date February 2026"}
                                data-native-key="proposal-prices-1267"
                                value={ui.value("proposal-prices-1267", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1267", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1268">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price February 2026"}
                                data-native-key="proposal-prices-1269"
                                value={ui.value("proposal-prices-1269", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1269", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1270">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price February 2026"}
                                data-native-key="proposal-prices-1271"
                                value={ui.value("proposal-prices-1271", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1271", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1272">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price February 2026"}
                                className={ui.className("proposal-prices-1273", "missing")}
                                data-native-key="proposal-prices-1273"
                                value={ui.value("proposal-prices-1273", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1273", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1274">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price February 2026"}
                                data-native-key="proposal-prices-1275"
                                value={ui.value("proposal-prices-1275", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1275", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1276">
                              <button
                                type={"button"}
                                className={ui.className("proposal-prices-1277", "btn small ghost danger")}
                                data-del={"2026-02"}
                                data-native-key="proposal-prices-1277"
                                onClick={(event) => ui.activate("proposal-prices-1277", event)}
                              >
                                {ui.text("proposal-prices-1278", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-prices-1279") && (
                          <tr
                            data-month={"2026-01"}
                            data-native-key="proposal-prices-1279"
                            onClick={(event) => ui.activate("proposal-prices-1279", event)}
                          >
                            <td data-native-key="proposal-prices-1280">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-prices-1281"
                                value={ui.value("proposal-prices-1281", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1281", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1282">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date January 2026"}
                                data-native-key="proposal-prices-1283"
                                value={ui.value("proposal-prices-1283", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1283", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1284">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price January 2026"}
                                data-native-key="proposal-prices-1285"
                                value={ui.value("proposal-prices-1285", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1285", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1286">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price January 2026"}
                                data-native-key="proposal-prices-1287"
                                value={ui.value("proposal-prices-1287", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1287", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1288">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price January 2026"}
                                className={ui.className("proposal-prices-1289", "missing")}
                                data-native-key="proposal-prices-1289"
                                value={ui.value("proposal-prices-1289", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1289", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1290">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price January 2026"}
                                data-native-key="proposal-prices-1291"
                                value={ui.value("proposal-prices-1291", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1291", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1292">
                              <button
                                type={"button"}
                                className={ui.className("proposal-prices-1293", "btn small ghost danger")}
                                data-del={"2026-01"}
                                data-native-key="proposal-prices-1293"
                                onClick={(event) => ui.activate("proposal-prices-1293", event)}
                              >
                                {ui.text("proposal-prices-1294", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-prices-1295") && (
                          <tr
                            data-month={"2025-12"}
                            data-native-key="proposal-prices-1295"
                            onClick={(event) => ui.activate("proposal-prices-1295", event)}
                          >
                            <td data-native-key="proposal-prices-1296">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-prices-1297"
                                value={ui.value("proposal-prices-1297", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1297", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1298">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date December 2025"}
                                data-native-key="proposal-prices-1299"
                                value={ui.value("proposal-prices-1299", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1299", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1300">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price December 2025"}
                                data-native-key="proposal-prices-1301"
                                value={ui.value("proposal-prices-1301", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1301", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1302">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price December 2025"}
                                data-native-key="proposal-prices-1303"
                                value={ui.value("proposal-prices-1303", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1303", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1304">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price December 2025"}
                                className={ui.className("proposal-prices-1305", "missing")}
                                data-native-key="proposal-prices-1305"
                                value={ui.value("proposal-prices-1305", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1305", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1306">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price December 2025"}
                                data-native-key="proposal-prices-1307"
                                value={ui.value("proposal-prices-1307", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1307", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1308">
                              <button
                                type={"button"}
                                className={ui.className("proposal-prices-1309", "btn small ghost danger")}
                                data-del={"2025-12"}
                                data-native-key="proposal-prices-1309"
                                onClick={(event) => ui.activate("proposal-prices-1309", event)}
                              >
                                {ui.text("proposal-prices-1310", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-prices-1311") && (
                          <tr
                            data-month={"2025-11"}
                            data-native-key="proposal-prices-1311"
                            onClick={(event) => ui.activate("proposal-prices-1311", event)}
                          >
                            <td data-native-key="proposal-prices-1312">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-prices-1313"
                                value={ui.value("proposal-prices-1313", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1313", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1314">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date November 2025"}
                                data-native-key="proposal-prices-1315"
                                value={ui.value("proposal-prices-1315", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1315", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1316">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price November 2025"}
                                data-native-key="proposal-prices-1317"
                                value={ui.value("proposal-prices-1317", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1317", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1318">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price November 2025"}
                                data-native-key="proposal-prices-1319"
                                value={ui.value("proposal-prices-1319", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1319", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1320">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price November 2025"}
                                className={ui.className("proposal-prices-1321", "missing")}
                                data-native-key="proposal-prices-1321"
                                value={ui.value("proposal-prices-1321", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1321", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1322">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price November 2025"}
                                data-native-key="proposal-prices-1323"
                                value={ui.value("proposal-prices-1323", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1323", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1324">
                              <button
                                type={"button"}
                                className={ui.className("proposal-prices-1325", "btn small ghost danger")}
                                data-del={"2025-11"}
                                data-native-key="proposal-prices-1325"
                                onClick={(event) => ui.activate("proposal-prices-1325", event)}
                              >
                                {ui.text("proposal-prices-1326", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-prices-1327") && (
                          <tr
                            data-month={"2025-10"}
                            data-native-key="proposal-prices-1327"
                            onClick={(event) => ui.activate("proposal-prices-1327", event)}
                          >
                            <td data-native-key="proposal-prices-1328">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-prices-1329"
                                value={ui.value("proposal-prices-1329", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1329", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1330">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date October 2025"}
                                data-native-key="proposal-prices-1331"
                                value={ui.value("proposal-prices-1331", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1331", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1332">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price October 2025"}
                                data-native-key="proposal-prices-1333"
                                value={ui.value("proposal-prices-1333", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1333", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1334">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price October 2025"}
                                data-native-key="proposal-prices-1335"
                                value={ui.value("proposal-prices-1335", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1335", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1336">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price October 2025"}
                                className={ui.className("proposal-prices-1337", "missing")}
                                data-native-key="proposal-prices-1337"
                                value={ui.value("proposal-prices-1337", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1337", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1338">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price October 2025"}
                                data-native-key="proposal-prices-1339"
                                value={ui.value("proposal-prices-1339", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1339", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1340">
                              <button
                                type={"button"}
                                className={ui.className("proposal-prices-1341", "btn small ghost danger")}
                                data-del={"2025-10"}
                                data-native-key="proposal-prices-1341"
                                onClick={(event) => ui.activate("proposal-prices-1341", event)}
                              >
                                {ui.text("proposal-prices-1342", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-prices-1343") && (
                          <tr
                            data-month={"2025-09"}
                            data-native-key="proposal-prices-1343"
                            onClick={(event) => ui.activate("proposal-prices-1343", event)}
                          >
                            <td data-native-key="proposal-prices-1344">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-prices-1345"
                                value={ui.value("proposal-prices-1345", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1345", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1346">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date September 2025"}
                                data-native-key="proposal-prices-1347"
                                value={ui.value("proposal-prices-1347", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1347", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1348">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price September 2025"}
                                data-native-key="proposal-prices-1349"
                                value={ui.value("proposal-prices-1349", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1349", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1350">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price September 2025"}
                                data-native-key="proposal-prices-1351"
                                value={ui.value("proposal-prices-1351", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1351", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1352">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price September 2025"}
                                className={ui.className("proposal-prices-1353", "missing")}
                                data-native-key="proposal-prices-1353"
                                value={ui.value("proposal-prices-1353", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1353", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1354">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price September 2025"}
                                data-native-key="proposal-prices-1355"
                                value={ui.value("proposal-prices-1355", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1355", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1356">
                              <button
                                type={"button"}
                                className={ui.className("proposal-prices-1357", "btn small ghost danger")}
                                data-del={"2025-09"}
                                data-native-key="proposal-prices-1357"
                                onClick={(event) => ui.activate("proposal-prices-1357", event)}
                              >
                                {ui.text("proposal-prices-1358", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-prices-1359") && (
                          <tr
                            data-month={"2025-08"}
                            data-native-key="proposal-prices-1359"
                            onClick={(event) => ui.activate("proposal-prices-1359", event)}
                          >
                            <td data-native-key="proposal-prices-1360">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-prices-1361"
                                value={ui.value("proposal-prices-1361", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1361", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1362">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date August 2025"}
                                data-native-key="proposal-prices-1363"
                                value={ui.value("proposal-prices-1363", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1363", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1364">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price August 2025"}
                                data-native-key="proposal-prices-1365"
                                value={ui.value("proposal-prices-1365", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1365", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1366">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price August 2025"}
                                data-native-key="proposal-prices-1367"
                                value={ui.value("proposal-prices-1367", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1367", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1368">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price August 2025"}
                                className={ui.className("proposal-prices-1369", "missing")}
                                data-native-key="proposal-prices-1369"
                                value={ui.value("proposal-prices-1369", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1369", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1370">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price August 2025"}
                                data-native-key="proposal-prices-1371"
                                value={ui.value("proposal-prices-1371", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1371", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1372">
                              <button
                                type={"button"}
                                className={ui.className("proposal-prices-1373", "btn small ghost danger")}
                                data-del={"2025-08"}
                                data-native-key="proposal-prices-1373"
                                onClick={(event) => ui.activate("proposal-prices-1373", event)}
                              >
                                {ui.text("proposal-prices-1374", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-prices-1375") && (
                          <tr
                            data-month={"2025-07"}
                            data-native-key="proposal-prices-1375"
                            onClick={(event) => ui.activate("proposal-prices-1375", event)}
                          >
                            <td data-native-key="proposal-prices-1376">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-prices-1377"
                                value={ui.value("proposal-prices-1377", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1377", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1378">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date July 2025"}
                                data-native-key="proposal-prices-1379"
                                value={ui.value("proposal-prices-1379", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1379", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1380">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price July 2025"}
                                data-native-key="proposal-prices-1381"
                                value={ui.value("proposal-prices-1381", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1381", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1382">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price July 2025"}
                                data-native-key="proposal-prices-1383"
                                value={ui.value("proposal-prices-1383", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1383", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1384">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price July 2025"}
                                className={ui.className("proposal-prices-1385", "missing")}
                                data-native-key="proposal-prices-1385"
                                value={ui.value("proposal-prices-1385", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1385", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1386">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price July 2025"}
                                data-native-key="proposal-prices-1387"
                                value={ui.value("proposal-prices-1387", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1387", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1388">
                              <button
                                type={"button"}
                                className={ui.className("proposal-prices-1389", "btn small ghost danger")}
                                data-del={"2025-07"}
                                data-native-key="proposal-prices-1389"
                                onClick={(event) => ui.activate("proposal-prices-1389", event)}
                              >
                                {ui.text("proposal-prices-1390", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-prices-1391") && (
                          <tr
                            data-month={"2025-06"}
                            data-native-key="proposal-prices-1391"
                            onClick={(event) => ui.activate("proposal-prices-1391", event)}
                          >
                            <td data-native-key="proposal-prices-1392">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-prices-1393"
                                value={ui.value("proposal-prices-1393", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1393", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1394">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date June 2025"}
                                data-native-key="proposal-prices-1395"
                                value={ui.value("proposal-prices-1395", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1395", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1396">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price June 2025"}
                                data-native-key="proposal-prices-1397"
                                value={ui.value("proposal-prices-1397", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1397", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1398">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price June 2025"}
                                data-native-key="proposal-prices-1399"
                                value={ui.value("proposal-prices-1399", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1399", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1400">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price June 2025"}
                                className={ui.className("proposal-prices-1401", "missing")}
                                data-native-key="proposal-prices-1401"
                                value={ui.value("proposal-prices-1401", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1401", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1402">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price June 2025"}
                                data-native-key="proposal-prices-1403"
                                value={ui.value("proposal-prices-1403", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1403", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1404">
                              <button
                                type={"button"}
                                className={ui.className("proposal-prices-1405", "btn small ghost danger")}
                                data-del={"2025-06"}
                                data-native-key="proposal-prices-1405"
                                onClick={(event) => ui.activate("proposal-prices-1405", event)}
                              >
                                {ui.text("proposal-prices-1406", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-prices-1407") && (
                          <tr
                            data-month={"2025-05"}
                            data-native-key="proposal-prices-1407"
                            onClick={(event) => ui.activate("proposal-prices-1407", event)}
                          >
                            <td data-native-key="proposal-prices-1408">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-prices-1409"
                                value={ui.value("proposal-prices-1409", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1409", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1410">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date May 2025"}
                                data-native-key="proposal-prices-1411"
                                value={ui.value("proposal-prices-1411", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1411", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1412">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price May 2025"}
                                data-native-key="proposal-prices-1413"
                                value={ui.value("proposal-prices-1413", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1413", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1414">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price May 2025"}
                                data-native-key="proposal-prices-1415"
                                value={ui.value("proposal-prices-1415", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1415", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1416">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price May 2025"}
                                className={ui.className("proposal-prices-1417", "missing")}
                                data-native-key="proposal-prices-1417"
                                value={ui.value("proposal-prices-1417", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1417", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1418">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price May 2025"}
                                data-native-key="proposal-prices-1419"
                                value={ui.value("proposal-prices-1419", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1419", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1420">
                              <button
                                type={"button"}
                                className={ui.className("proposal-prices-1421", "btn small ghost danger")}
                                data-del={"2025-05"}
                                data-native-key="proposal-prices-1421"
                                onClick={(event) => ui.activate("proposal-prices-1421", event)}
                              >
                                {ui.text("proposal-prices-1422", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-prices-1423") && (
                          <tr
                            data-month={"2025-04"}
                            data-native-key="proposal-prices-1423"
                            onClick={(event) => ui.activate("proposal-prices-1423", event)}
                          >
                            <td data-native-key="proposal-prices-1424">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-prices-1425"
                                value={ui.value("proposal-prices-1425", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1425", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1426">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date April 2025"}
                                data-native-key="proposal-prices-1427"
                                value={ui.value("proposal-prices-1427", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1427", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1428">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price April 2025"}
                                data-native-key="proposal-prices-1429"
                                value={ui.value("proposal-prices-1429", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1429", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1430">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price April 2025"}
                                data-native-key="proposal-prices-1431"
                                value={ui.value("proposal-prices-1431", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1431", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1432">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price April 2025"}
                                className={ui.className("proposal-prices-1433", "missing")}
                                data-native-key="proposal-prices-1433"
                                value={ui.value("proposal-prices-1433", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1433", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1434">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price April 2025"}
                                data-native-key="proposal-prices-1435"
                                value={ui.value("proposal-prices-1435", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1435", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1436">
                              <button
                                type={"button"}
                                className={ui.className("proposal-prices-1437", "btn small ghost danger")}
                                data-del={"2025-04"}
                                data-native-key="proposal-prices-1437"
                                onClick={(event) => ui.activate("proposal-prices-1437", event)}
                              >
                                {ui.text("proposal-prices-1438", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-prices-1439") && (
                          <tr
                            data-month={"2025-03"}
                            data-native-key="proposal-prices-1439"
                            onClick={(event) => ui.activate("proposal-prices-1439", event)}
                          >
                            <td data-native-key="proposal-prices-1440">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-prices-1441"
                                value={ui.value("proposal-prices-1441", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1441", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1442">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date March 2025"}
                                data-native-key="proposal-prices-1443"
                                value={ui.value("proposal-prices-1443", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1443", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1444">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price March 2025"}
                                data-native-key="proposal-prices-1445"
                                value={ui.value("proposal-prices-1445", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1445", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1446">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price March 2025"}
                                data-native-key="proposal-prices-1447"
                                value={ui.value("proposal-prices-1447", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1447", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1448">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price March 2025"}
                                className={ui.className("proposal-prices-1449", "missing")}
                                data-native-key="proposal-prices-1449"
                                value={ui.value("proposal-prices-1449", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1449", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1450">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price March 2025"}
                                data-native-key="proposal-prices-1451"
                                value={ui.value("proposal-prices-1451", "")}
                                onChange={(event) =>
                                  ui.change("proposal-prices-1451", event.target.value, event)
                                }
                              />
                            </td>
                            <td data-native-key="proposal-prices-1452">
                              <button
                                type={"button"}
                                className={ui.className("proposal-prices-1453", "btn small ghost danger")}
                                data-del={"2025-03"}
                                data-native-key="proposal-prices-1453"
                                onClick={(event) => ui.activate("proposal-prices-1453", event)}
                              >
                                {ui.text("proposal-prices-1454", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                      </>,
                    )}
                  </tbody>
                  {ui.text("proposal-prices-1455", "\n          ")}
                </table>
                {ui.text("proposal-prices-1456", "\n        ")}
              </div>
              {ui.text("proposal-prices-1457", "\n        ")}
              <p
                className={ui.className("proposal-prices-1458", "hint")}
                id={"priceNote"}
                style={{ margin: "8px 2px 0" }}
                data-native-key="proposal-prices-1458"
              >
                {ui.text(
                  "proposal-prices-1459",
                  "Built-in prices (Mar-25 to Sep-26). Save after editing to keep your changes.",
                )}
              </p>
              {ui.text("proposal-prices-1460", "\n        ")}
              <div
                className={ui.className("proposal-prices-1461", "section-head")}
                style={{ margin: "26px 0 12px" }}
                data-native-key="proposal-prices-1461"
              >
                {ui.text("proposal-prices-1462", "\n          ")}
                <div data-native-key="proposal-prices-1463">
                  <h2
                    data-native-key="proposal-prices-1464"
                    onClick={(event) => ui.fold("proposal-prices-1464", event)}
                  >
                    {ui.text("proposal-prices-1465", "Calculation settings")}
                  </h2>
                  <p data-native-key="proposal-prices-1466">
                    {ui.text(
                      "proposal-prices-1467",
                      "Used by every proposal. Conversion factor = kg of LPG that replaces one litre of the fuel.",
                    )}
                  </p>
                </div>
                {ui.text("proposal-prices-1468", "\n          ")}
                <div
                  className={ui.className("proposal-prices-1469", "actions")}
                  data-native-key="proposal-prices-1469"
                >
                  <button
                    className={ui.className("proposal-prices-1470", "btn")}
                    type={"button"}
                    id={"resetSettings"}
                    data-native-key="proposal-prices-1470"
                    onClick={(event) => ui.activate("proposal-prices-1470", event)}
                  >
                    {ui.text("proposal-prices-1471", "Reset to defaults")}
                  </button>
                  <button
                    className={ui.className("proposal-prices-1472", "btn primary")}
                    type={"button"}
                    id={"saveSettings"}
                    data-native-key="proposal-prices-1472"
                    onClick={(event) => ui.activate("proposal-prices-1472", event)}
                  >
                    {ui.text("proposal-prices-1473", "Save settings")}
                  </button>
                </div>
                {ui.text("proposal-prices-1474", "\n        ")}
              </div>
              {ui.text("proposal-prices-1475", "\n        ")}
              <div
                className={ui.className("proposal-prices-1476", "card")}
                style={{ padding: "16px 18px" }}
                data-native-key="proposal-prices-1476"
              >
                <div
                  className={ui.className("proposal-prices-1477", "settings")}
                  id={"settingsGrid"}
                  data-native-key="proposal-prices-1477"
                >
                  <label
                    className={ui.className("proposal-prices-1478", "f")}
                    data-native-key="proposal-prices-1478"
                  >
                    <span data-native-key="proposal-prices-1479">
                      {ui.text("proposal-prices-1480", "Factor, furnace oil")}
                    </span>
                    <input
                      type={"number"}
                      step={"any"}
                      data-key={"factor.FO"}
                      id={"set-factor-FO"}
                      data-native-key="proposal-prices-1481"
                      value={ui.value("proposal-prices-1481", "")}
                      onChange={(event) => ui.change("proposal-prices-1481", event.target.value, event)}
                    />
                  </label>
                  <label
                    className={ui.className("proposal-prices-1482", "f")}
                    data-native-key="proposal-prices-1482"
                  >
                    <span data-native-key="proposal-prices-1483">
                      {ui.text("proposal-prices-1484", "Factor, LDO")}
                    </span>
                    <input
                      type={"number"}
                      step={"any"}
                      data-key={"factor.LDO"}
                      id={"set-factor-LDO"}
                      data-native-key="proposal-prices-1485"
                      value={ui.value("proposal-prices-1485", "")}
                      onChange={(event) => ui.change("proposal-prices-1485", event.target.value, event)}
                    />
                  </label>
                  <label
                    className={ui.className("proposal-prices-1486", "f")}
                    data-native-key="proposal-prices-1486"
                  >
                    <span data-native-key="proposal-prices-1487">
                      {ui.text("proposal-prices-1488", "Factor, HSD")}
                    </span>
                    <input
                      type={"number"}
                      step={"any"}
                      data-key={"factor.HSD"}
                      id={"set-factor-HSD"}
                      data-native-key="proposal-prices-1489"
                      value={ui.value("proposal-prices-1489", "")}
                      onChange={(event) => ui.change("proposal-prices-1489", event.target.value, event)}
                    />
                  </label>
                  <label
                    className={ui.className("proposal-prices-1490", "f")}
                    data-native-key="proposal-prices-1490"
                  >
                    <span data-native-key="proposal-prices-1491">
                      {ui.text("proposal-prices-1492", "Factor, tyre oil")}
                    </span>
                    <input
                      type={"number"}
                      step={"any"}
                      data-key={"factor.TYRE"}
                      id={"set-factor-TYRE"}
                      data-native-key="proposal-prices-1493"
                      value={ui.value("proposal-prices-1493", "")}
                      onChange={(event) => ui.change("proposal-prices-1493", event.target.value, event)}
                    />
                  </label>
                  <label
                    className={ui.className("proposal-prices-1494", "f")}
                    data-native-key="proposal-prices-1494"
                  >
                    <span data-native-key="proposal-prices-1495">
                      {ui.text("proposal-prices-1496", "Pre-heating FO, ₹/L")}
                    </span>
                    <input
                      type={"number"}
                      step={"any"}
                      data-key={"preheat.FO"}
                      id={"set-preheat-FO"}
                      data-native-key="proposal-prices-1497"
                      value={ui.value("proposal-prices-1497", "")}
                      onChange={(event) => ui.change("proposal-prices-1497", event.target.value, event)}
                    />
                  </label>
                  <label
                    className={ui.className("proposal-prices-1498", "f")}
                    data-native-key="proposal-prices-1498"
                  >
                    <span data-native-key="proposal-prices-1499">
                      {ui.text("proposal-prices-1500", "Pre-heating LDO, ₹/L")}
                    </span>
                    <input
                      type={"number"}
                      step={"any"}
                      data-key={"preheat.LDO"}
                      id={"set-preheat-LDO"}
                      data-native-key="proposal-prices-1501"
                      value={ui.value("proposal-prices-1501", "")}
                      onChange={(event) => ui.change("proposal-prices-1501", event.target.value, event)}
                    />
                  </label>
                  <label
                    className={ui.className("proposal-prices-1502", "f")}
                    data-native-key="proposal-prices-1502"
                  >
                    <span data-native-key="proposal-prices-1503">
                      {ui.text("proposal-prices-1504", "Pre-heating HSD, ₹/L")}
                    </span>
                    <input
                      type={"number"}
                      step={"any"}
                      data-key={"preheat.HSD"}
                      id={"set-preheat-HSD"}
                      data-native-key="proposal-prices-1505"
                      value={ui.value("proposal-prices-1505", "")}
                      onChange={(event) => ui.change("proposal-prices-1505", event.target.value, event)}
                    />
                  </label>
                  <label
                    className={ui.className("proposal-prices-1506", "f")}
                    data-native-key="proposal-prices-1506"
                  >
                    <span data-native-key="proposal-prices-1507">
                      {ui.text("proposal-prices-1508", "Pre-heating tyre oil, ₹/L")}
                    </span>
                    <input
                      type={"number"}
                      step={"any"}
                      data-key={"preheat.TYRE"}
                      id={"set-preheat-TYRE"}
                      data-native-key="proposal-prices-1509"
                      value={ui.value("proposal-prices-1509", "")}
                      onChange={(event) => ui.change("proposal-prices-1509", event.target.value, event)}
                    />
                  </label>
                  <label
                    className={ui.className("proposal-prices-1510", "f")}
                    data-native-key="proposal-prices-1510"
                  >
                    <span data-native-key="proposal-prices-1511">
                      {ui.text("proposal-prices-1512", "Liquid-fuel transport, ₹/L")}
                    </span>
                    <input
                      type={"number"}
                      step={"any"}
                      data-key={"transport"}
                      id={"set-transport"}
                      data-native-key="proposal-prices-1513"
                      value={ui.value("proposal-prices-1513", "")}
                      onChange={(event) => ui.change("proposal-prices-1513", event.target.value, event)}
                    />
                  </label>
                  <label
                    className={ui.className("proposal-prices-1514", "f")}
                    data-native-key="proposal-prices-1514"
                  >
                    <span data-native-key="proposal-prices-1515">
                      {ui.text("proposal-prices-1516", "Maintenance loading, %")}
                    </span>
                    <input
                      type={"number"}
                      step={"any"}
                      data-key={"maintPct"}
                      id={"set-maintPct"}
                      data-native-key="proposal-prices-1517"
                      value={ui.value("proposal-prices-1517", "")}
                      onChange={(event) => ui.change("proposal-prices-1517", event.target.value, event)}
                    />
                  </label>
                  <label
                    className={ui.className("proposal-prices-1518", "f")}
                    data-native-key="proposal-prices-1518"
                  >
                    <span data-native-key="proposal-prices-1519">
                      {ui.text("proposal-prices-1520", "Months in comparison")}
                    </span>
                    <input
                      type={"number"}
                      step={"any"}
                      data-key={"months"}
                      id={"set-months"}
                      data-native-key="proposal-prices-1521"
                      value={ui.value("proposal-prices-1521", "")}
                      onChange={(event) => ui.change("proposal-prices-1521", event.target.value, event)}
                    />
                  </label>
                  <label
                    className={ui.className("proposal-prices-1522", "f")}
                    data-native-key="proposal-prices-1522"
                  >
                    <span data-native-key="proposal-prices-1523">
                      {ui.text("proposal-prices-1524", "Months at customer price")}
                    </span>
                    <input
                      type={"number"}
                      step={"any"}
                      data-key={"customerPriceMonths"}
                      id={"set-customerPriceMonths"}
                      data-native-key="proposal-prices-1525"
                      value={ui.value("proposal-prices-1525", "")}
                      onChange={(event) => ui.change("proposal-prices-1525", event.target.value, event)}
                    />
                  </label>
                  <label
                    className={ui.className("proposal-prices-1526", "f")}
                    data-native-key="proposal-prices-1526"
                  >
                    <span data-native-key="proposal-prices-1527">
                      {ui.text("proposal-prices-1528", "Default LPG discount, ₹/kg")}
                    </span>
                    <input
                      type={"number"}
                      step={"any"}
                      data-key={"discount"}
                      id={"set-discount"}
                      data-native-key="proposal-prices-1529"
                      value={ui.value("proposal-prices-1529", "")}
                      onChange={(event) => ui.change("proposal-prices-1529", event.target.value, event)}
                    />
                  </label>
                  <label
                    className={ui.className("proposal-prices-1530", "f")}
                    data-native-key="proposal-prices-1530"
                  >
                    <span data-native-key="proposal-prices-1531">
                      {ui.text("proposal-prices-1532", "Default installation days")}
                    </span>
                    <input
                      type={"number"}
                      step={"any"}
                      data-key={"installDays"}
                      id={"set-installDays"}
                      data-native-key="proposal-prices-1533"
                      value={ui.value("proposal-prices-1533", "")}
                      onChange={(event) => ui.change("proposal-prices-1533", event.target.value, event)}
                    />
                  </label>
                </div>
              </div>
              {ui.text("proposal-prices-1534", "\n      ")}
            </section>
            {ui.text("proposal-prices-1535", "\n    ")}
          </div>
          {ui.text("proposal-prices-1536", "\n  ")}
        </div>
        {ui.text("proposal-prices-1537", "\n")}
      </div>
      {ui.text("proposal-prices-1538", "\n")}
      <div
        className={ui.className("proposal-prices-1539", "pick-wrap")}
        id={"itemPick"}
        hidden={true}
        data-native-key="proposal-prices-1539"
      >
        {ui.text("proposal-prices-1540", "\n  ")}
        <div
          className={ui.className("proposal-prices-1541", "pick")}
          role={"dialog"}
          aria-label={"Items master"}
          data-native-key="proposal-prices-1541"
          onClick={(event) => ui.activate("proposal-prices-1541", event)}
        >
          {ui.text("proposal-prices-1542", "\n    ")}
          <div
            className={ui.className("proposal-prices-1543", "pick-head")}
            data-native-key="proposal-prices-1543"
          >
            <div data-native-key="proposal-prices-1544">
              <b data-native-key="proposal-prices-1545">{ui.text("proposal-prices-1546", "Items master")}</b>
              <span
                className={ui.className("proposal-prices-1547", "hint")}
                id={"pickMeta"}
                data-native-key="proposal-prices-1547"
              >
                {ui.text(
                  "proposal-prices-1548",
                  "Zoho item master with vendor quotes, from Grid › Vendors › Items",
                )}
              </span>
            </div>
            <button
              className={ui.className("proposal-prices-1549", "btn small ghost")}
              type={"button"}
              id={"pickClose"}
              data-native-key="proposal-prices-1549"
              onClick={(event) => ui.activate("proposal-prices-1549", event)}
            >
              {ui.text("proposal-prices-1550", "✕")}
            </button>
          </div>
          {ui.text("proposal-prices-1551", "\n    ")}
          <input
            type={"search"}
            id={"pickQ"}
            placeholder={"Search item, SKU, category or vendor…"}
            autoComplete={"off"}
            data-native-key="proposal-prices-1552"
            value={ui.value("proposal-prices-1552", "")}
            onChange={(event) => ui.change("proposal-prices-1552", event.target.value, event)}
          />
          {ui.text("proposal-prices-1553", "\n    ")}
          <div
            className={ui.className("proposal-prices-1554", "pick-list")}
            id={"pickList"}
            data-native-key="proposal-prices-1554"
          ></div>
          {ui.text("proposal-prices-1555", "\n    ")}
          <p
            className={ui.className("proposal-prices-1556", "hint")}
            style={{ margin: "8px 0 0" }}
            data-native-key="proposal-prices-1556"
          >
            {ui.text(
              "proposal-prices-1557",
              "Picking an item adds a line to the equipment list at the vendor's L1 quote. Vendor names stay inside Grid — the customer's proposal shows only the item and the amount.",
            )}
          </p>
          {ui.text("proposal-prices-1558", "\n  ")}
        </div>
        {ui.text("proposal-prices-1559", "\n")}
      </div>
      {ui.text("proposal-prices-1560", "\n")}
      <div
        className={ui.className("proposal-prices-1561", "toast")}
        id={"toast"}
        hidden={true}
        data-native-key="proposal-prices-1561"
      ></div>
      {ui.text("proposal-prices-1562", "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n")}
    </div>
  );
}
