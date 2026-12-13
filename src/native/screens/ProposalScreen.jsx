// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function ProposalScreen({ ui }) {
  return (
    <div className="native-document native-proposal" data-native-screen="proposal">
      <div className={ui.className("proposal-1", "app-shell")} id={"shell"} data-native-key="proposal-1">
        {ui.text("proposal-2", "\n  ")}
        <aside
          className={ui.className("proposal-3", "app-side")}
          aria-label={"Grid"}
          data-native-key="proposal-3"
        >
          {ui.text("proposal-4", "\n    ")}
          <span className={ui.className("proposal-5", "brand")} data-native-key="proposal-5">
            <span
              className={ui.className("proposal-6", "brand-logo")}
              role={"img"}
              aria-label={"Clear Energy"}
              data-native-key="proposal-6"
              onClick={(event) => ui.activate("proposal-6", event)}
            ></span>
          </span>
          {ui.text("proposal-7", "\n    ")}
          <nav
            className={ui.className("proposal-8", "app-nav")}
            aria-label={"Proposal builder"}
            data-native-key="proposal-8"
          >
            {ui.text("proposal-9", "\n      ")}
            <div className={ui.className("proposal-10", "nav-group")} data-native-key="proposal-10">
              <h6 data-native-key="proposal-11">{ui.text("proposal-12", "Proposals")}</h6>
              {ui.text("proposal-13", "\n        ")}
              <button
                className={ui.className("proposal-14", "nav-item")}
                type={"button"}
                data-tab={"new"}
                aria-selected={"true"}
                data-native-key="proposal-14"
                onClick={(event) => ui.activate("proposal-14", event)}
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
                  data-native-key="proposal-15"
                >
                  <path d={"M6 2h8l6 6v14H6z"} data-native-key="proposal-16"></path>
                  <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="proposal-17"></path>
                </svg>
                {ui.text("proposal-18", "New proposal")}
              </button>
              {ui.text("proposal-19", "\n        ")}
              <button
                className={ui.className("proposal-20", "nav-item")}
                type={"button"}
                data-tab={"saved"}
                aria-selected={"false"}
                data-native-key="proposal-20"
                onClick={(event) => ui.activate("proposal-20", event)}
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
                  data-native-key="proposal-21"
                >
                  <path
                    d={"M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"}
                    data-native-key="proposal-22"
                  ></path>
                </svg>
                {ui.text("proposal-23", "Saved proposals")}
                <span
                  className={ui.className("proposal-24", "cnt")}
                  data-saved-count={""}
                  data-native-key="proposal-24"
                  onClick={(event) => ui.activate("proposal-24", event)}
                >
                  {ui.text("proposal-25", "0")}
                </span>
              </button>
              {ui.text("proposal-26", "\n      ")}
            </div>
            {ui.text("proposal-27", "\n      ")}
            <div className={ui.className("proposal-28", "nav-group")} data-native-key="proposal-28">
              <h6 data-native-key="proposal-29">{ui.text("proposal-30", "Admin")}</h6>
              {ui.text("proposal-31", "\n        ")}
              <button
                className={ui.className("proposal-32", "nav-item")}
                type={"button"}
                data-tab={"prices"}
                aria-selected={"false"}
                data-native-key="proposal-32"
                onClick={(event) => ui.activate("proposal-32", event)}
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
                  data-native-key="proposal-33"
                >
                  <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="proposal-34"></path>
                </svg>
                {ui.text("proposal-35", "Monthly prices")}
              </button>
              {ui.text("proposal-36", "\n      ")}
            </div>
            {ui.text("proposal-37", "\n    ")}
          </nav>
          {ui.text("proposal-38", "\n    ")}
          <div className={ui.className("proposal-39", "side-foot")} data-native-key="proposal-39">
            {ui.text("proposal-40", "Clear Energy · Proposal builder")}
          </div>
          {ui.text("proposal-41", "\n  ")}
        </aside>
        {ui.text("proposal-42", "\n\n  ")}
        <div className={ui.className("proposal-43", "app-main")} data-native-key="proposal-43">
          {ui.text("proposal-44", "\n    ")}
          <header className={ui.className("proposal-45", "topbar")} data-native-key="proposal-45">
            {ui.text("proposal-46", "\n      ")}
            <span
              className={ui.className("proposal-47", "brand-mark")}
              role={"img"}
              aria-label={"Clear Energy"}
              id={"topMark"}
              hidden={true}
              data-native-key="proposal-47"
              onClick={(event) => ui.activate("proposal-47", event)}
            ></span>
            {ui.text("proposal-48", "\n      ")}
            <div data-native-key="proposal-49">
              <div
                className={ui.className("proposal-50", "crumb")}
                id={"crumb"}
                data-native-key="proposal-50"
              >
                {ui.text("proposal-51", "Workspace › ")}
                <b data-native-key="proposal-52">{ui.text("proposal-53", "Proposals")}</b>
              </div>
              <h1 id={"pageTitle"} data-native-key="proposal-54">
                {ui.heading("proposal-55", "Proposal builder")}
              </h1>
            </div>
            {ui.text("proposal-56", "\n      ")}
            <div className={ui.className("proposal-57", "t-right")} data-native-key="proposal-57">
              {ui.text("proposal-58", "\n        ")}
              <div
                className={ui.className("proposal-59", "seg")}
                role={"tablist"}
                aria-label={"Sections"}
                id={"topTabs"}
                hidden={true}
                data-native-key="proposal-59"
                onClick={(event) => ui.activate("proposal-59", event)}
              >
                {ui.text("proposal-60", "\n          ")}
                <button
                  role={"tab"}
                  type={"button"}
                  data-tab={"new"}
                  aria-selected={"true"}
                  data-native-key="proposal-61"
                  onClick={(event) => ui.activate("proposal-61", event)}
                >
                  {ui.text("proposal-62", "New proposal")}
                </button>
                {ui.text("proposal-63", "\n          ")}
                <button
                  role={"tab"}
                  type={"button"}
                  data-tab={"saved"}
                  aria-selected={"false"}
                  data-native-key="proposal-64"
                  onClick={(event) => ui.activate("proposal-64", event)}
                >
                  {ui.text("proposal-65", "Saved ")}
                  <span
                    className={ui.className("proposal-66", "cnt")}
                    data-saved-count={""}
                    data-native-key="proposal-66"
                    onClick={(event) => ui.activate("proposal-66", event)}
                  >
                    {ui.text("proposal-67", "0")}
                  </span>
                </button>
                {ui.text("proposal-68", "\n          ")}
                <button
                  role={"tab"}
                  type={"button"}
                  data-tab={"prices"}
                  aria-selected={"false"}
                  data-native-key="proposal-69"
                  onClick={(event) => ui.activate("proposal-69", event)}
                >
                  {ui.text("proposal-70", "Monthly prices")}
                </button>
                {ui.text("proposal-71", "\n        ")}
              </div>
              {ui.text("proposal-72", "\n      ")}
            </div>
            {ui.text("proposal-73", "\n    ")}
          </header>
          {ui.text("proposal-74", "\n\n    ")}
          <div className={ui.className("proposal-75", "content")} data-native-key="proposal-75">
            {ui.text("proposal-76", "\n      ")}
            {ui.text("proposal-78", "\n      ")}
            <section
              id={"view-new"}
              role={"tabpanel"}
              data-native-key="proposal-79"
              onClick={(event) => ui.activate("proposal-79", event)}
            >
              {ui.text("proposal-80", "\n        ")}
              <div
                className={ui.className("proposal-81", "callout info")}
                id={"leadBar"}
                hidden={true}
                style={{ marginBottom: "14px" }}
                data-native-key="proposal-81"
              >
                <span id={"leadBarText"} data-native-key="proposal-82"></span>
                <button
                  className={ui.className("proposal-83", "btn small")}
                  id={"leadBarClose"}
                  type={"button"}
                  data-native-key="proposal-83"
                  onClick={(event) => ui.activate("proposal-83", event)}
                >
                  {ui.text("proposal-84", "Dismiss")}
                </button>
              </div>
              {ui.text("proposal-85", "\n        ")}
              <div
                className={ui.className("proposal-86", "callout")}
                id={"exampleBar"}
                style={{ marginBottom: "14px" }}
                data-native-key="proposal-86"
              >
                <span id={"exampleText"} data-native-key="proposal-87">
                  {ui.text(
                    "proposal-88",
                    "Example filled in: KNR Constructions Limited. Replace with your customer’s details.",
                  )}
                </span>
                <button
                  className={ui.className("proposal-89", "btn small")}
                  id={"clearForm"}
                  type={"button"}
                  data-native-key="proposal-89"
                  onClick={(event) => ui.activate("proposal-89", event)}
                >
                  {ui.text("proposal-90", "Start blank")}
                </button>
              </div>
              {ui.text("proposal-91", "\n        ")}
              <div className={ui.className("proposal-92", "grid")} data-native-key="proposal-92">
                {ui.text("proposal-93", "\n          ")}
                <form
                  id={"form"}
                  autoComplete={"off"}
                  noValidate={true}
                  data-native-key="proposal-94"
                  onSubmit={(event) => ui.submit("proposal-94", event)}
                >
                  {ui.text("proposal-95", "\n            ")}
                  <fieldset
                    className={ui.className("proposal-96", "card v11box")}
                    data-native-key="proposal-96"
                  >
                    {ui.text("proposal-97", "\n              ")}
                    <legend
                      className={ui.className("proposal-98", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="proposal-98"
                    >
                      <b data-native-key="proposal-99">{ui.text("proposal-100", "Customer")}</b>
                      <small data-native-key="proposal-101">
                        {ui.text("proposal-102", "shown on the cover and throughout")}
                      </small>
                      <button
                        type={"button"}
                        className={ui.className("proposal-103", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="proposal-103"
                        onClick={(event) => ui.activate("proposal-103", event)}
                      ></button>
                    </legend>
                    {ui.text("proposal-104", "\n              ")}
                    <div className={ui.className("proposal-105", "row")} data-native-key="proposal-105">
                      {ui.text("proposal-106", "\n                ")}
                      <label
                        className={ui.className("proposal-107", "f span2")}
                        data-native-key="proposal-107"
                      >
                        <span data-native-key="proposal-108">{ui.text("proposal-109", "Company name")}</span>
                        <input
                          type={"text"}
                          id={"company"}
                          placeholder={"e.g. KNR Constructions Limited"}
                          data-native-key="proposal-110"
                          value={ui.value("proposal-110", "")}
                          onChange={(event) => ui.change("proposal-110", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-111", "\n                ")}
                      <label className={ui.className("proposal-112", "f")} data-native-key="proposal-112">
                        <span data-native-key="proposal-113">
                          {ui.text("proposal-114", "Short name used in the text")}
                        </span>
                        <input
                          type={"text"}
                          id={"shortName"}
                          placeholder={"e.g. KNR"}
                          data-native-key="proposal-115"
                          value={ui.value("proposal-115", "")}
                          onChange={(event) => ui.change("proposal-115", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-116", "\n                ")}
                      <label className={ui.className("proposal-117", "f")} data-native-key="proposal-117">
                        <span data-native-key="proposal-118">
                          {ui.text("proposal-119", "Kind attention ")}
                          <i data-native-key="proposal-120">
                            {ui.text("proposal-121", "(name, designation)")}
                          </i>
                        </span>
                        <input
                          type={"text"}
                          id={"attention"}
                          placeholder={"Mr. A. Sridhar Reddy, DGM – Mechanical"}
                          data-native-key="proposal-122"
                          value={ui.value("proposal-122", "")}
                          onChange={(event) => ui.change("proposal-122", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-123", "\n                ")}
                      <label
                        className={ui.className("proposal-124", "f span2")}
                        data-native-key="proposal-124"
                      >
                        <span data-native-key="proposal-125">{ui.text("proposal-126", "Address")}</span>
                        <input
                          type={"text"}
                          id={"address"}
                          placeholder={"Plot No., area, city PIN, state"}
                          data-native-key="proposal-127"
                          value={ui.value("proposal-127", "")}
                          onChange={(event) => ui.change("proposal-127", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-128", "\n              ")}
                    </div>
                    {ui.text("proposal-129", "\n              ")}
                    <div className={ui.className("proposal-130", "row")} data-native-key="proposal-130">
                      {ui.text("proposal-131", "\n                ")}
                      <div className={ui.className("proposal-132", "f span2")} data-native-key="proposal-132">
                        <span data-native-key="proposal-133">
                          {ui.text("proposal-134", "Customer logo ")}
                          <i data-native-key="proposal-135">
                            {ui.text("proposal-136", "(PNG or JPG, optional)")}
                          </i>
                        </span>
                        {ui.text("proposal-137", "\n                  ")}
                        <div
                          className={ui.className("proposal-138", "logo-drop")}
                          data-native-key="proposal-138"
                        >
                          {ui.text("proposal-139", "\n                    ")}
                          <div
                            className={ui.className("proposal-140", "logo-box")}
                            id={"logoBox"}
                            data-native-key="proposal-140"
                          >
                            <em data-native-key="proposal-141">{ui.text("proposal-142", "No logo")}</em>
                          </div>
                          {ui.text("proposal-143", "\n                    ")}
                          <label
                            className={ui.className("proposal-144", "btn small")}
                            htmlFor={"logoFile"}
                            data-native-key="proposal-144"
                          >
                            {ui.text("proposal-145", "Upload logo")}
                          </label>
                          {ui.text("proposal-146", "\n                    ")}
                          <input
                            type={"file"}
                            id={"logoFile"}
                            accept={"image/png,image/jpeg,image/webp"}
                            hidden={true}
                            data-native-key="proposal-147"
                            onChange={(event) => ui.file("proposal-147", event.target.files)}
                          />
                          {ui.text("proposal-148", "\n                    ")}
                          <button
                            className={ui.className("proposal-149", "btn small ghost")}
                            type={"button"}
                            id={"logoRemove"}
                            hidden={true}
                            data-native-key="proposal-149"
                            onClick={(event) => ui.activate("proposal-149", event)}
                          >
                            {ui.text("proposal-150", "Remove")}
                          </button>
                          {ui.text("proposal-151", "\n                  ")}
                        </div>
                        {ui.text("proposal-152", "\n                ")}
                      </div>
                      {ui.text("proposal-153", "\n              ")}
                    </div>
                    {ui.text("proposal-154", "\n            ")}
                  </fieldset>
                  {ui.text("proposal-155", "\n\n            ")}
                  <fieldset
                    className={ui.className("proposal-156", "card v11box")}
                    data-native-key="proposal-156"
                  >
                    {ui.text("proposal-157", "\n              ")}
                    <legend
                      className={ui.className("proposal-158", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="proposal-158"
                    >
                      <b data-native-key="proposal-159">{ui.text("proposal-160", "Plant")}</b>
                      <small data-native-key="proposal-161">
                        {ui.text("proposal-162", "industry sets the wording · equipment optional")}
                      </small>
                      <button
                        type={"button"}
                        className={ui.className("proposal-163", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="proposal-163"
                        onClick={(event) => ui.activate("proposal-163", event)}
                      ></button>
                    </legend>
                    {ui.text("proposal-164", "\n              ")}
                    <div className={ui.className("proposal-165", "row")} data-native-key="proposal-165">
                      {ui.text("proposal-166", "\n                ")}
                      <label className={ui.className("proposal-167", "f")} data-native-key="proposal-167">
                        <span data-native-key="proposal-168">
                          {ui.text("proposal-169", "Industry (plant type)")}
                        </span>
                        <select
                          id={"industry"}
                          data-native-key="proposal-170"
                          value={ui.value("proposal-170", "asphalt")}
                          onChange={(event) => ui.change("proposal-170", event.target.value, event)}
                        >
                          <option data-native-key="proposal-171">
                            {ui.text("proposal-172", "Asphalt / hot mix plant")}
                          </option>
                          <option data-native-key="proposal-173">
                            {ui.text("proposal-174", "Hot-dip galvanizing")}
                          </option>
                          <option data-native-key="proposal-175">
                            {ui.text("proposal-176", "Pharmaceuticals & bulk drugs")}
                          </option>
                          <option data-native-key="proposal-177">
                            {ui.text("proposal-178", "Food processing")}
                          </option>
                          <option data-native-key="proposal-179">
                            {ui.text("proposal-180", "Bakery & biscuits")}
                          </option>
                          <option data-native-key="proposal-181">{ui.text("proposal-182", "Dairy")}</option>
                          <option data-native-key="proposal-183">
                            {ui.text("proposal-184", "Edible oil refinery / solvent extraction")}
                          </option>
                          <option data-native-key="proposal-185">
                            {ui.text("proposal-186", "Textiles, dyeing & processing")}
                          </option>
                          <option data-native-key="proposal-187">
                            {ui.text("proposal-188", "Chemicals, dyes & paints")}
                          </option>
                          <option data-native-key="proposal-189">
                            {ui.text("proposal-190", "Powder coating & paint shops")}
                          </option>
                          <option data-native-key="proposal-191">
                            {ui.text("proposal-192", "Forging & heat treatment")}
                          </option>
                          <option data-native-key="proposal-193">{ui.text("proposal-194", "Foundry")}</option>
                          <option data-native-key="proposal-195">
                            {ui.text("proposal-196", "Steel re-rolling mill")}
                          </option>
                          <option data-native-key="proposal-197">
                            {ui.text("proposal-198", "Aluminium & non-ferrous")}
                          </option>
                          <option data-native-key="proposal-199">
                            {ui.text("proposal-200", "Ceramics, tiles & sanitaryware")}
                          </option>
                          <option data-native-key="proposal-201">{ui.text("proposal-202", "Glass")}</option>
                          <option data-native-key="proposal-203">
                            {ui.text("proposal-204", "Rubber & tyre")}
                          </option>
                          <option data-native-key="proposal-205">
                            {ui.text("proposal-206", "Paper & corrugated packaging")}
                          </option>
                          <option data-native-key="proposal-207">
                            {ui.text("proposal-208", "Distillery & brewery")}
                          </option>
                          <option data-native-key="proposal-209">
                            {ui.text("proposal-210", "Hotels, hospitals & laundries")}
                          </option>
                          <option data-native-key="proposal-211">
                            {ui.text("proposal-212", "Agro processing (rice, spices, tea, seeds)")}
                          </option>
                          <option data-native-key="proposal-213">
                            {ui.text("proposal-214", "Plastics & PVC")}
                          </option>
                          <option data-native-key="proposal-215">
                            {ui.text("proposal-216", "Other industry (type it)")}
                          </option>
                        </select>
                      </label>
                      {ui.text("proposal-217", "\n                ")}
                      <label
                        className={ui.className("proposal-218", "f")}
                        id={"industryOtherWrap"}
                        hidden={true}
                        data-native-key="proposal-218"
                      >
                        <span data-native-key="proposal-219">
                          {ui.text("proposal-220", "Industry name ")}
                          <i data-native-key="proposal-221">{ui.text("proposal-222", "(optional)")}</i>
                        </span>
                        <input
                          type={"text"}
                          id={"industryOther"}
                          placeholder={"e.g. Asbestos sheet manufacturing"}
                          data-native-key="proposal-223"
                          value={ui.value("proposal-223", "")}
                          onChange={(event) => ui.change("proposal-223", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-224", "\n                ")}
                      <label
                        className={ui.className("proposal-225", "f")}
                        id={"plantTypeWrap"}
                        data-native-key="proposal-225"
                      >
                        <span data-native-key="proposal-226">
                          {ui.text("proposal-227", "Plant type ")}
                          <i data-native-key="proposal-228">{ui.text("proposal-229", "(optional)")}</i>
                        </span>
                        <select
                          id={"plantType"}
                          data-native-key="proposal-230"
                          value={ui.value("proposal-230", "")}
                          onChange={(event) => ui.change("proposal-230", event.target.value, event)}
                        >
                          <option data-native-key="proposal-231">
                            {ui.text("proposal-232", "Not specified")}
                          </option>
                          <option data-native-key="proposal-233">
                            {ui.text("proposal-234", "Batch Mix")}
                          </option>
                          <option data-native-key="proposal-235">
                            {ui.text("proposal-236", "Drum Mix")}
                          </option>
                        </select>
                      </label>
                      {ui.text("proposal-237", "\n              ")}
                    </div>
                    {ui.text("proposal-238", "\n              ")}
                    <div
                      className={ui.className("proposal-239", "f")}
                      style={{ marginTop: "12px" }}
                      data-native-key="proposal-239"
                    >
                      <span data-native-key="proposal-240">
                        {ui.text("proposal-241", "Fuel the plant runs on today")}
                      </span>
                      {ui.text("proposal-242", "\n                ")}
                      <div
                        className={ui.className("proposal-243", "segs")}
                        id={"fuelSegs"}
                        data-native-key="proposal-243"
                      >
                        {ui.text("proposal-244", "\n                  ")}
                        <label className={ui.className("proposal-245", "seg")} data-native-key="proposal-245">
                          <input
                            type={"radio"}
                            name={"fuel"}
                            data-native-key="proposal-246"
                            checked={ui.checked("proposal-246", false)}
                            onChange={(event) => ui.change("proposal-246", event.target.checked, event)}
                          />
                          {ui.text("proposal-247", "Furnace oil ")}
                          <small data-native-key="proposal-248">{ui.text("proposal-249", "FO")}</small>
                        </label>
                        {ui.text("proposal-250", "\n                  ")}
                        <label className={ui.className("proposal-251", "seg")} data-native-key="proposal-251">
                          <input
                            type={"radio"}
                            name={"fuel"}
                            data-native-key="proposal-252"
                            checked={ui.checked("proposal-252", false)}
                            onChange={(event) => ui.change("proposal-252", event.target.checked, event)}
                          />
                          {ui.text("proposal-253", "Light diesel oil ")}
                          <small data-native-key="proposal-254">{ui.text("proposal-255", "LDO")}</small>
                        </label>
                        {ui.text("proposal-256", "\n                  ")}
                        <label className={ui.className("proposal-257", "seg")} data-native-key="proposal-257">
                          <input
                            type={"radio"}
                            name={"fuel"}
                            data-native-key="proposal-258"
                            checked={ui.checked("proposal-258", false)}
                            onChange={(event) => ui.change("proposal-258", event.target.checked, event)}
                          />
                          {ui.text("proposal-259", "High speed diesel ")}
                          <small data-native-key="proposal-260">{ui.text("proposal-261", "HSD")}</small>
                        </label>
                        {ui.text("proposal-262", "\n                  ")}
                        <label className={ui.className("proposal-263", "seg")} data-native-key="proposal-263">
                          <input
                            type={"radio"}
                            name={"fuel"}
                            data-native-key="proposal-264"
                            checked={ui.checked("proposal-264", false)}
                            onChange={(event) => ui.change("proposal-264", event.target.checked, event)}
                          />
                          {ui.text("proposal-265", "Tyre oil ")}
                          <small data-native-key="proposal-266">
                            {ui.text("proposal-267", "sold as LDO")}
                          </small>
                        </label>
                        {ui.text("proposal-268", "\n                ")}
                      </div>
                      {ui.text("proposal-269", "\n              ")}
                    </div>
                    {ui.text("proposal-270", "\n              ")}
                    <div
                      className={ui.className("proposal-271", "f")}
                      style={{ marginTop: "14px" }}
                      data-native-key="proposal-271"
                    >
                      <span data-native-key="proposal-272">
                        {ui.text("proposal-273", "Equipment being converted ")}
                        <i data-native-key="proposal-274">
                          {ui.text(
                            "proposal-275",
                            "(none listed → the proposal says “process heating equipment”)",
                          )}
                        </i>
                      </span>
                      {ui.text("proposal-276", "\n                ")}
                      <div
                        className={ui.className("proposal-277", "tablewrap")}
                        data-native-key="proposal-277"
                      >
                        {ui.text("proposal-278", "\n                  ")}
                        <table
                          className={ui.className("proposal-279", "grid-t eqt")}
                          id={"eqTable"}
                          data-native-key="proposal-279"
                        >
                          {ui.text("proposal-280", "\n                    ")}
                          <thead data-native-key="proposal-281">
                            <tr
                              data-native-key="proposal-282"
                              onClick={(event) => ui.activate("proposal-282", event)}
                            >
                              <th
                                data-native-key="proposal-283"
                                onClick={(event) => ui.activate("proposal-283", event)}
                              >
                                {ui.text("proposal-284", "Equipment")}
                              </th>
                              <th
                                style={{ width: "62px" }}
                                data-native-key="proposal-285"
                                onClick={(event) => ui.activate("proposal-285", event)}
                              >
                                {ui.text("proposal-286", "Qty")}
                              </th>
                              <th
                                style={{ width: "92px" }}
                                data-native-key="proposal-287"
                                onClick={(event) => ui.activate("proposal-287", event)}
                              >
                                {ui.text("proposal-288", "Capacity")}
                              </th>
                              <th
                                style={{ width: "116px" }}
                                data-native-key="proposal-289"
                                onClick={(event) => ui.activate("proposal-289", event)}
                              >
                                {ui.text("proposal-290", "Unit")}
                              </th>
                              <th
                                style={{ width: "118px" }}
                                data-native-key="proposal-291"
                                onClick={(event) => ui.activate("proposal-291", event)}
                              >
                                {ui.text("proposal-292", "Make")}
                              </th>
                              <th
                                style={{ width: "100px" }}
                                data-native-key="proposal-293"
                                onClick={(event) => ui.activate("proposal-293", event)}
                              >
                                {ui.text("proposal-294", "Fuel L/day")}
                              </th>
                              <th
                                style={{ width: "40px" }}
                                data-native-key="proposal-295"
                                onClick={(event) => ui.activate("proposal-295", event)}
                              ></th>
                            </tr>
                          </thead>
                          {ui.text("proposal-296", "\n                    ")}
                          <tbody data-native-key="proposal-297">
                            {ui.rows(
                              "proposal-297",
                              <>
                                {ui.visible("proposal-298") && (
                                  <tr
                                    data-i={"0"}
                                    data-native-key="proposal-298"
                                    onClick={(event) => ui.activate("proposal-298", event)}
                                  >
                                    <td data-native-key="proposal-299">
                                      <select
                                        data-k={"eq"}
                                        aria-label={"Equipment 1"}
                                        data-native-key="proposal-300"
                                        value={ui.value("proposal-300", "dryerdrum")}
                                        onChange={(event) =>
                                          ui.change("proposal-300", event.target.value, event)
                                        }
                                      >
                                        <optgroup
                                          label={"Typical for asphalt / hot mix plant"}
                                          data-native-key="proposal-301"
                                        >
                                          <option data-native-key="proposal-302">
                                            {ui.text("proposal-303", "Asphalt dryer drum burner")}
                                          </option>
                                          <option data-native-key="proposal-304">
                                            {ui.text("proposal-305", "Thermic fluid heater")}
                                          </option>
                                          <option data-native-key="proposal-306">
                                            {ui.text("proposal-307", "Bitumen heater / decanter")}
                                          </option>
                                        </optgroup>
                                        <optgroup
                                          label={"Steam and heat transfer"}
                                          data-native-key="proposal-308"
                                        >
                                          <option data-native-key="proposal-309">
                                            {ui.text("proposal-310", "Steam boiler (fire-tube)")}
                                          </option>
                                          <option data-native-key="proposal-311">
                                            {ui.text("proposal-312", "Water-tube boiler")}
                                          </option>
                                          <option data-native-key="proposal-313">
                                            {ui.text("proposal-314", "Coil-type steam generator")}
                                          </option>
                                          <option data-native-key="proposal-315">
                                            {ui.text("proposal-316", "Hot water generator")}
                                          </option>
                                          <option data-native-key="proposal-317">
                                            {ui.text("proposal-318", "Hot air generator")}
                                          </option>
                                        </optgroup>
                                        <optgroup
                                          label={"Furnaces and metal heating"}
                                          data-native-key="proposal-319"
                                        >
                                          <option data-native-key="proposal-320">
                                            {ui.text("proposal-321", "Reheating furnace")}
                                          </option>
                                          <option data-native-key="proposal-322">
                                            {ui.text("proposal-323", "Forging furnace")}
                                          </option>
                                          <option data-native-key="proposal-324">
                                            {ui.text(
                                              "proposal-325",
                                              "Heat-treatment furnace (hardening, annealing, tempering)",
                                            )}
                                          </option>
                                          <option data-native-key="proposal-326">
                                            {ui.text("proposal-327", "Bogie hearth furnace")}
                                          </option>
                                          <option data-native-key="proposal-328">
                                            {ui.text("proposal-329", "Melting furnace")}
                                          </option>
                                          <option data-native-key="proposal-330">
                                            {ui.text("proposal-331", "Crucible furnace")}
                                          </option>
                                          <option data-native-key="proposal-332">
                                            {ui.text("proposal-333", "Rotary furnace")}
                                          </option>
                                          <option data-native-key="proposal-334">
                                            {ui.text("proposal-335", "Holding furnace")}
                                          </option>
                                          <option data-native-key="proposal-336">
                                            {ui.text("proposal-337", "Zinc kettle furnace")}
                                          </option>
                                          <option data-native-key="proposal-338">
                                            {ui.text("proposal-339", "Ladle preheater")}
                                          </option>
                                          <option data-native-key="proposal-340">
                                            {ui.text("proposal-341", "Billet heater")}
                                          </option>
                                        </optgroup>
                                        <optgroup
                                          label={"Kilns, dryers and glass"}
                                          data-native-key="proposal-342"
                                        >
                                          <option data-native-key="proposal-343">
                                            {ui.text("proposal-344", "Kiln (tunnel, roller or shuttle)")}
                                          </option>
                                          <option data-native-key="proposal-345">
                                            {ui.text("proposal-346", "Rotary kiln")}
                                          </option>
                                          <option data-native-key="proposal-347">
                                            {ui.text("proposal-348", "Dryer (tray, tunnel or belt)")}
                                          </option>
                                          <option data-native-key="proposal-349">
                                            {ui.text("proposal-350", "Rotary dryer")}
                                          </option>
                                          <option data-native-key="proposal-351">
                                            {ui.text("proposal-352", "Spray dryer")}
                                          </option>
                                          <option data-native-key="proposal-353">
                                            {ui.text("proposal-354", "Glass melting furnace")}
                                          </option>
                                          <option data-native-key="proposal-355">
                                            {ui.text("proposal-356", "Annealing lehr")}
                                          </option>
                                        </optgroup>
                                        <optgroup
                                          label={"Ovens and process heating"}
                                          data-native-key="proposal-357"
                                        >
                                          <option data-native-key="proposal-358">
                                            {ui.text("proposal-359", "Batch oven")}
                                          </option>
                                          <option data-native-key="proposal-360">
                                            {ui.text("proposal-361", "Tunnel oven")}
                                          </option>
                                          <option data-native-key="proposal-362">
                                            {ui.text("proposal-363", "Curing / paint baking oven")}
                                          </option>
                                          <option data-native-key="proposal-364">
                                            {ui.text("proposal-365", "Drying oven")}
                                          </option>
                                          <option data-native-key="proposal-366">
                                            {ui.text("proposal-367", "Continuous fryer")}
                                          </option>
                                          <option data-native-key="proposal-368">
                                            {ui.text("proposal-369", "Stenter")}
                                          </option>
                                          <option data-native-key="proposal-370">
                                            {ui.text("proposal-371", "Singeing machine")}
                                          </option>
                                          <option data-native-key="proposal-372">
                                            {ui.text("proposal-373", "Reactor heating")}
                                          </option>
                                          <option data-native-key="proposal-374">
                                            {ui.text("proposal-375", "Pre-treatment tank heating")}
                                          </option>
                                          <option data-native-key="proposal-376">
                                            {ui.text("proposal-377", "Tank / bath heating")}
                                          </option>
                                          <option data-native-key="proposal-378">
                                            {ui.text("proposal-379", "Incinerator / thermal oxidiser")}
                                          </option>
                                        </optgroup>
                                        <optgroup label={"Not in the list"} data-native-key="proposal-380">
                                          <option data-native-key="proposal-381">
                                            {ui.text("proposal-382", "Other equipment (type it)")}
                                          </option>
                                        </optgroup>
                                      </select>
                                      <input
                                        type={"text"}
                                        data-k={"other"}
                                        placeholder={"Name the equipment"}
                                        aria-label={"Equipment name 1"}
                                        hidden={true}
                                        data-native-key="proposal-383"
                                        value={ui.value("proposal-383", "")}
                                        onChange={(event) =>
                                          ui.change("proposal-383", event.target.value, event)
                                        }
                                      />
                                    </td>
                                    <td data-native-key="proposal-384">
                                      <input
                                        type={"number"}
                                        data-k={"qty"}
                                        placeholder={"1"}
                                        min={"0"}
                                        step={"any"}
                                        inputMode={"decimal"}
                                        aria-label={"Quantity 1"}
                                        data-native-key="proposal-385"
                                        value={ui.value("proposal-385", "")}
                                        onChange={(event) =>
                                          ui.change("proposal-385", event.target.value, event)
                                        }
                                      />
                                    </td>
                                    <td data-native-key="proposal-386">
                                      <input
                                        type={"number"}
                                        data-k={"cap"}
                                        placeholder={"optional"}
                                        min={"0"}
                                        step={"any"}
                                        inputMode={"decimal"}
                                        aria-label={"Capacity 1"}
                                        data-native-key="proposal-387"
                                        value={ui.value("proposal-387", "")}
                                        onChange={(event) =>
                                          ui.change("proposal-387", event.target.value, event)
                                        }
                                      />
                                    </td>
                                    <td data-native-key="proposal-388">
                                      <input
                                        type={"text"}
                                        data-k={"unit"}
                                        placeholder={"TPH"}
                                        aria-label={"Unit 1"}
                                        list={"unitList"}
                                        data-native-key="proposal-389"
                                        value={ui.value("proposal-389", "")}
                                        onChange={(event) =>
                                          ui.change("proposal-389", event.target.value, event)
                                        }
                                      />
                                    </td>
                                    <td data-native-key="proposal-390">
                                      <input
                                        type={"text"}
                                        data-k={"make"}
                                        placeholder={"optional"}
                                        aria-label={"Make 1"}
                                        data-native-key="proposal-391"
                                        value={ui.value("proposal-391", "")}
                                        onChange={(event) =>
                                          ui.change("proposal-391", event.target.value, event)
                                        }
                                      />
                                    </td>
                                    <td data-native-key="proposal-392">
                                      <input
                                        type={"number"}
                                        data-k={"lpd"}
                                        placeholder={"optional"}
                                        min={"0"}
                                        step={"any"}
                                        inputMode={"decimal"}
                                        aria-label={"Fuel use litres per day 1"}
                                        data-native-key="proposal-393"
                                        value={ui.value("proposal-393", "")}
                                        onChange={(event) =>
                                          ui.change("proposal-393", event.target.value, event)
                                        }
                                      />
                                    </td>
                                    <td data-native-key="proposal-394">
                                      <button
                                        type={"button"}
                                        className={ui.className("proposal-395", "btn small ghost danger")}
                                        title={"Remove equipment"}
                                        data-rmeq={"0"}
                                        aria-label={"Remove equipment 1"}
                                        data-native-key="proposal-395"
                                        onClick={(event) => ui.activate("proposal-395", event)}
                                      >
                                        {ui.text("proposal-396", "✕")}
                                      </button>
                                    </td>
                                  </tr>
                                )}
                              </>,
                            )}
                          </tbody>
                          {ui.text("proposal-397", "\n                  ")}
                        </table>
                        {ui.text("proposal-398", "\n                ")}
                      </div>
                      {ui.text("proposal-399", "\n                ")}
                      <div
                        className={ui.className("proposal-400", "actions")}
                        style={{ marginTop: "8px" }}
                        data-native-key="proposal-400"
                      >
                        <button
                          className={ui.className("proposal-401", "btn small")}
                          type={"button"}
                          id={"eqAdd"}
                          data-native-key="proposal-401"
                          onClick={(event) => ui.activate("proposal-401", event)}
                        >
                          {ui.text("proposal-402", "Add equipment")}
                        </button>
                        <span
                          className={ui.className("proposal-403", "hint")}
                          id={"eqHint"}
                          data-native-key="proposal-403"
                        ></span>
                      </div>
                      {ui.text("proposal-404", "\n              ")}
                    </div>
                    {ui.text("proposal-405", "\n              ")}
                    <datalist id={"unitList"} data-native-key="proposal-406">
                      <option data-native-key="proposal-407"></option>
                      <option data-native-key="proposal-408"></option>
                      <option data-native-key="proposal-409"></option>
                      <option data-native-key="proposal-410"></option>
                      <option data-native-key="proposal-411"></option>
                      <option data-native-key="proposal-412"></option>
                      <option data-native-key="proposal-413"></option>
                      <option data-native-key="proposal-414"></option>
                    </datalist>
                    {ui.text("proposal-415", "\n              ")}
                    <div
                      className={ui.className("proposal-416", "row")}
                      id={"mobileWrap"}
                      style={{ marginTop: "10px" }}
                      data-native-key="proposal-416"
                    >
                      <label
                        className={ui.className("proposal-417", "check f span2")}
                        data-native-key="proposal-417"
                      >
                        <input
                          type={"checkbox"}
                          id={"mobile"}
                          data-native-key="proposal-418"
                          checked={ui.checked("proposal-418", false)}
                          onChange={(event) => ui.change("proposal-418", event.target.checked, event)}
                        />
                        {ui.text("proposal-419", " ")}
                        <span data-native-key="proposal-420">
                          {ui.text("proposal-421", "Plant moves between project sites ")}
                          <span
                            className={ui.className("proposal-422", "muted")}
                            data-native-key="proposal-422"
                          >
                            {ui.text("proposal-423", "(adds the relocation clause; zero capex only)")}
                          </span>
                        </span>
                      </label>
                    </div>
                    {ui.text("proposal-424", "\n            ")}
                  </fieldset>
                  {ui.text("proposal-425", "\n\n            ")}
                  <fieldset
                    className={ui.className("proposal-426", "card v11box")}
                    data-native-key="proposal-426"
                  >
                    {ui.text("proposal-427", "\n              ")}
                    <legend
                      className={ui.className("proposal-428", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="proposal-428"
                    >
                      <b data-native-key="proposal-429">{ui.text("proposal-430", "Operation")}</b>
                      <small data-native-key="proposal-431">
                        {ui.text("proposal-432", "litres of the present fuel")}
                      </small>
                      <button
                        type={"button"}
                        className={ui.className("proposal-433", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="proposal-433"
                        onClick={(event) => ui.activate("proposal-433", event)}
                      ></button>
                    </legend>
                    {ui.text("proposal-434", "\n              ")}
                    <div className={ui.className("proposal-435", "row three")} data-native-key="proposal-435">
                      {ui.text("proposal-436", "\n                ")}
                      <label className={ui.className("proposal-437", "f")} data-native-key="proposal-437">
                        <span data-native-key="proposal-438">
                          {ui.text("proposal-439", "Operating hours per day")}
                        </span>
                        <input
                          type={"number"}
                          id={"hours"}
                          min={"1"}
                          max={"24"}
                          step={"0.5"}
                          inputMode={"decimal"}
                          data-native-key="proposal-440"
                          value={ui.value("proposal-440", "")}
                          onChange={(event) => ui.change("proposal-440", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-441", "\n                ")}
                      <label className={ui.className("proposal-442", "f")} data-native-key="proposal-442">
                        <span data-native-key="proposal-443">
                          {ui.text("proposal-444", "Daily consumption (litres)")}
                        </span>
                        <input
                          type={"number"}
                          id={"dailyL"}
                          min={"1"}
                          step={"1"}
                          inputMode={"decimal"}
                          data-native-key="proposal-445"
                          value={ui.value("proposal-445", "")}
                          onChange={(event) => ui.change("proposal-445", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-446", "\n                ")}
                      <label className={ui.className("proposal-447", "f")} data-native-key="proposal-447">
                        <span data-native-key="proposal-448">
                          {ui.text("proposal-449", "Monthly consumption (litres)")}
                        </span>
                        <input
                          type={"number"}
                          id={"monthlyL"}
                          min={"1"}
                          step={"1"}
                          inputMode={"decimal"}
                          data-native-key="proposal-450"
                          value={ui.value("proposal-450", "")}
                          onChange={(event) => ui.change("proposal-450", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-451", "\n              ")}
                    </div>
                    {ui.text("proposal-452", "\n              ")}
                    <div
                      className={ui.className("proposal-453", "derived")}
                      id={"derived"}
                      data-native-key="proposal-453"
                    >
                      <b data-native-key="proposal-454">{ui.text("proposal-455", "700")}</b>
                      {ui.text("proposal-456", " L/hr  ·  ")}
                      <b data-native-key="proposal-457">{ui.text("proposal-458", "30")}</b>
                      {ui.text("proposal-459", " days a month  ·  LPG ")}
                      <b data-native-key="proposal-460">{ui.text("proposal-461", "476")}</b>
                      {ui.text("proposal-462", " kg/hr at 0.68 kg per litre")}
                    </div>
                    {ui.text("proposal-463", "\n            ")}
                  </fieldset>
                  {ui.text("proposal-464", "\n\n            ")}
                  <fieldset
                    className={ui.className("proposal-465", "card v11box")}
                    data-native-key="proposal-465"
                  >
                    {ui.text("proposal-466", "\n              ")}
                    <legend
                      className={ui.className("proposal-467", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="proposal-467"
                    >
                      <b data-native-key="proposal-468">{ui.text("proposal-469", "Commercial")}</b>
                      <button
                        type={"button"}
                        className={ui.className("proposal-470", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="proposal-470"
                        onClick={(event) => ui.activate("proposal-470", event)}
                      ></button>
                    </legend>
                    {ui.text("proposal-471", "\n              ")}
                    <div className={ui.className("proposal-472", "f")} data-native-key="proposal-472">
                      <span data-native-key="proposal-473">
                        {ui.text("proposal-474", "Commercial model")}
                      </span>
                      {ui.text("proposal-475", "\n                ")}
                      <div
                        className={ui.className("proposal-476", "segs")}
                        id={"modelSegs"}
                        data-native-key="proposal-476"
                      >
                        {ui.text("proposal-477", "\n                  ")}
                        <label className={ui.className("proposal-478", "seg")} data-native-key="proposal-478">
                          <input
                            type={"radio"}
                            name={"model"}
                            data-native-key="proposal-479"
                            checked={ui.checked("proposal-479", true)}
                            onChange={(event) => ui.change("proposal-479", event.target.checked, event)}
                          />
                          {ui.text("proposal-480", "Zero capex ")}
                          <small data-native-key="proposal-481">
                            {ui.text("proposal-482", "Clear Energy funds, 7-year LPG offtake")}
                          </small>
                        </label>
                        {ui.text("proposal-483", "\n                  ")}
                        <label className={ui.className("proposal-484", "seg")} data-native-key="proposal-484">
                          <input
                            type={"radio"}
                            name={"model"}
                            data-native-key="proposal-485"
                            checked={ui.checked("proposal-485", false)}
                            onChange={(event) => ui.change("proposal-485", event.target.checked, event)}
                          />
                          {ui.text("proposal-486", "Customer pays ")}
                          <small data-native-key="proposal-487">
                            {ui.text("proposal-488", "EPC project price")}
                          </small>
                        </label>
                        {ui.text("proposal-489", "\n                ")}
                      </div>
                      {ui.text("proposal-490", "\n              ")}
                    </div>
                    {ui.text("proposal-491", "\n              ")}
                    <div
                      className={ui.className("proposal-492", "row three")}
                      style={{ marginTop: "12px" }}
                      data-native-key="proposal-492"
                    >
                      {ui.text("proposal-493", "\n                ")}
                      <label className={ui.className("proposal-494", "f")} data-native-key="proposal-494">
                        <span data-native-key="proposal-495">
                          {ui.text("proposal-496", "Customer’s fuel price, ₹/L ")}
                          <i data-native-key="proposal-497">{ui.text("proposal-498", "(optional)")}</i>
                        </span>
                        <input
                          type={"number"}
                          id={"customerPrice"}
                          min={"0"}
                          step={"0.01"}
                          inputMode={"decimal"}
                          placeholder={"e.g. 58"}
                          data-native-key="proposal-499"
                          value={ui.value("proposal-499", "")}
                          onChange={(event) => ui.change("proposal-499", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-500", "\n                ")}
                      <label className={ui.className("proposal-501", "f")} data-native-key="proposal-501">
                        <span data-native-key="proposal-502">
                          {ui.text("proposal-503", "LPG discount, ₹/kg ")}
                          <i data-native-key="proposal-504">
                            {ui.text("proposal-505", "(calculation only)")}
                          </i>
                        </span>
                        <input
                          type={"number"}
                          id={"discount"}
                          min={"0"}
                          step={"0.01"}
                          inputMode={"decimal"}
                          data-native-key="proposal-506"
                          value={ui.value("proposal-506", "")}
                          onChange={(event) => ui.change("proposal-506", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-507", "\n                ")}
                      <label className={ui.className("proposal-508", "f")} data-native-key="proposal-508">
                        <span data-native-key="proposal-509">
                          {ui.text("proposal-510", "Installation, working days")}
                        </span>
                        <input
                          type={"number"}
                          id={"installDays"}
                          min={"1"}
                          step={"1"}
                          inputMode={"numeric"}
                          data-native-key="proposal-511"
                          value={ui.value("proposal-511", "")}
                          onChange={(event) => ui.change("proposal-511", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-512", "\n              ")}
                    </div>
                    {ui.text("proposal-513", "\n              ")}
                    <div
                      className={ui.className("proposal-514", "row")}
                      id={"epcWrap"}
                      hidden={true}
                      data-native-key="proposal-514"
                    >
                      {ui.text("proposal-515", "\n                ")}
                      <label
                        className={ui.className("proposal-516", "f span2")}
                        data-native-key="proposal-516"
                      >
                        <span data-native-key="proposal-517">
                          {ui.text("proposal-518", "Payment terms ")}
                          <i data-native-key="proposal-519">
                            {ui.text("proposal-520", "(blank = “to be agreed with the purchase order”)")}
                          </i>
                        </span>
                        <input
                          type={"text"}
                          id={"payTerms"}
                          placeholder={"e.g. 40% advance with PO, 50% on delivery, 10% on commissioning"}
                          data-native-key="proposal-521"
                          value={ui.value("proposal-521", "")}
                          onChange={(event) => ui.change("proposal-521", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-522", "\n                ")}
                      <label className={ui.className("proposal-523", "f")} data-native-key="proposal-523">
                        <span data-native-key="proposal-524">
                          {ui.text("proposal-525", "Warranty ")}
                          <i data-native-key="proposal-526">{ui.text("proposal-527", "(optional)")}</i>
                        </span>
                        <input
                          type={"text"}
                          id={"warranty"}
                          placeholder={"e.g. 12 months from commissioning"}
                          data-native-key="proposal-528"
                          value={ui.value("proposal-528", "")}
                          onChange={(event) => ui.change("proposal-528", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-529", "\n                ")}
                      <label className={ui.className("proposal-530", "f")} data-native-key="proposal-530">
                        <span data-native-key="proposal-531">
                          {ui.text("proposal-532", "Validity of offer ")}
                          <i data-native-key="proposal-533">{ui.text("proposal-534", "(optional)")}</i>
                        </span>
                        <input
                          type={"text"}
                          id={"validity"}
                          placeholder={"e.g. 30 days"}
                          data-native-key="proposal-535"
                          value={ui.value("proposal-535", "")}
                          onChange={(event) => ui.change("proposal-535", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-536", "\n              ")}
                    </div>
                    {ui.text("proposal-537", "\n              ")}
                    <p
                      className={ui.className("proposal-538", "hint")}
                      style={{ margin: "8px 0 0" }}
                      data-native-key="proposal-538"
                    >
                      {ui.text(
                        "proposal-539",
                        "The discount lowers the LPG price used in every saving. The files show only the resulting LPG price: no discount column, no “less ₹12”, no HPCL figure beside it.",
                      )}
                    </p>
                    {ui.text("proposal-540", "\n            ")}
                  </fieldset>
                  {ui.text("proposal-541", "\n\n            ")}
                  <fieldset
                    className={ui.className("proposal-542", "card v11box")}
                    data-native-key="proposal-542"
                  >
                    {ui.text("proposal-543", "\n              ")}
                    <legend
                      className={ui.className("proposal-544", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="proposal-544"
                    >
                      <b data-native-key="proposal-545">{ui.text("proposal-546", "Equipment & cost")}</b>
                      <small data-native-key="proposal-547">
                        {ui.text("proposal-548", "scope, section 7 table, project value")}
                      </small>
                      <button
                        type={"button"}
                        className={ui.className("proposal-549", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="proposal-549"
                        onClick={(event) => ui.activate("proposal-549", event)}
                      ></button>
                    </legend>
                    {ui.text("proposal-550", "\n              ")}
                    <div className={ui.className("proposal-551", "row three")} data-native-key="proposal-551">
                      {ui.text("proposal-552", "\n                ")}
                      <label className={ui.className("proposal-553", "f")} data-native-key="proposal-553">
                        <span data-native-key="proposal-554">
                          {ui.text("proposal-555", "Cylinders in the gas bank ")}
                          <i data-native-key="proposal-556">
                            {ui.text("proposal-557", "(425 kg · blank = from capacity)")}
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
                          data-native-key="proposal-558"
                          value={ui.value("proposal-558", "")}
                          onChange={(event) => ui.change("proposal-558", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-559", "\n                ")}
                      <label className={ui.className("proposal-560", "f")} data-native-key="proposal-560">
                        <span data-native-key="proposal-561">
                          {ui.text("proposal-562", "Vaporisers ")}
                          <i data-native-key="proposal-563">
                            {ui.text("proposal-564", "(250 kg/hr each · blank = from capacity)")}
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
                          data-native-key="proposal-565"
                          value={ui.value("proposal-565", "")}
                          onChange={(event) => ui.change("proposal-565", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-566", "\n                ")}
                      <label className={ui.className("proposal-567", "f")} data-native-key="proposal-567">
                        <span data-native-key="proposal-568">
                          {ui.text("proposal-569", "Area to be provided ")}
                          <i data-native-key="proposal-570">
                            {ui.text("proposal-571", "(blank = from capacity)")}
                          </i>
                        </span>
                        <input
                          type={"text"}
                          id={"area"}
                          placeholder={"25 m × 6 m"}
                          data-native-key="proposal-572"
                          value={ui.value("proposal-572", "")}
                          onChange={(event) => ui.change("proposal-572", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-573", "\n                ")}
                      <label
                        className={ui.className("proposal-574", "f span2")}
                        style={{ gridColumn: "1/-1" }}
                        data-native-key="proposal-574"
                      >
                        <span data-native-key="proposal-575">
                          {ui.text("proposal-576", "Burner description for the scope ")}
                          <i data-native-key="proposal-577">
                            {ui.text("proposal-578", "(blank = standard text)")}
                          </i>
                        </span>
                        <textarea
                          id={"burnerText"}
                          rows={"2"}
                          placeholder={
                            "TBR FGR 16 A.C.250 with flue gas recirculation… (standard asphalt text)"
                          }
                          data-native-key="proposal-579"
                          value={ui.value("proposal-579", "")}
                          onChange={(event) => ui.change("proposal-579", event.target.value, event)}
                        ></textarea>
                      </label>
                      {ui.text("proposal-580", "\n              ")}
                    </div>
                    {ui.text("proposal-581", "\n              ")}
                    <p
                      className={ui.className("proposal-582", "hint")}
                      id={"kitHint"}
                      style={{ margin: "6px 0 10px" }}
                      data-native-key="proposal-582"
                    >
                      {ui.text(
                        "proposal-583",
                        "Blank uses the sizing below: 18 cylinders in 9 manifolds and 3 vaporisers. The list below starts from these; fill in the amounts marked in amber.",
                      )}
                    </p>
                    {ui.text("proposal-584", "\n              ")}
                    <div
                      className={ui.className("proposal-585", "sizing v11box")}
                      id={"sizing"}
                      aria-live={"polite"}
                      data-native-key="proposal-585"
                    >
                      {ui.text("proposal-586", "\n                ")}
                      <div
                        className={ui.className("proposal-587", "sz-head v11h")}
                        aria-expanded={"true"}
                        tabIndex={"0"}
                        data-native-key="proposal-587"
                      >
                        <b data-native-key="proposal-588">
                          {ui.text("proposal-589", "Installation sizing from plant capacity")}
                        </b>
                        <span
                          className={ui.className("proposal-590", "hint")}
                          id={"szBasis"}
                          data-native-key="proposal-590"
                        >
                          {ui.text(
                            "proposal-591",
                            "From the consumption entered: 476 kg/hr of LPG over 10 hours a day. Cylinders capped at 18 to stay under 8,000 kg connected storage (no explosives licence).",
                          )}
                        </span>
                        <button
                          className={ui.className("proposal-592", "btn small")}
                          type={"button"}
                          id={"szUse"}
                          data-native-key="proposal-592"
                          onClick={(event) => ui.activate("proposal-592", event)}
                        >
                          {ui.text("proposal-593", "Use these numbers")}
                        </button>
                        <button
                          type={"button"}
                          className={ui.className("proposal-594", "v11chev")}
                          aria-label={"Fold or open this box"}
                          tabIndex={"-1"}
                          data-native-key="proposal-594"
                          onClick={(event) => ui.activate("proposal-594", event)}
                        ></button>
                      </div>
                      {ui.text("proposal-595", "\n                ")}
                      <div
                        className={ui.className("proposal-596", "sz-tiles")}
                        id={"szTiles"}
                        data-native-key="proposal-596"
                      >
                        <div
                          className={ui.className("proposal-597", "sz-tile")}
                          data-native-key="proposal-597"
                        >
                          <b data-native-key="proposal-598">{ui.text("proposal-599", "160 TPH")}</b>
                          <span data-native-key="proposal-600">
                            {ui.text("proposal-601", "plant capacity")}
                          </span>
                        </div>
                        <div
                          className={ui.className("proposal-602", "sz-tile")}
                          data-native-key="proposal-602"
                        >
                          <b data-native-key="proposal-603">{ui.text("proposal-604", "476 kg/hr")}</b>
                          <span data-native-key="proposal-605">{ui.text("proposal-606", "LPG draw")}</span>
                        </div>
                        <div
                          className={ui.className("proposal-607", "sz-tile")}
                          data-native-key="proposal-607"
                        >
                          <b data-native-key="proposal-608">{ui.text("proposal-609", "9")}</b>
                          <span data-native-key="proposal-610">
                            {ui.text("proposal-611", "manifolds · 2 × 425 kg each")}
                          </span>
                        </div>
                        <div
                          className={ui.className("proposal-612", "sz-tile")}
                          data-native-key="proposal-612"
                        >
                          <b data-native-key="proposal-613">{ui.text("proposal-614", "18")}</b>
                          <span data-native-key="proposal-615">
                            {ui.text("proposal-616", "cylinders · 7,650 kg storage · 2 days basis")}
                          </span>
                        </div>
                        <div
                          className={ui.className("proposal-617", "sz-tile")}
                          data-native-key="proposal-617"
                        >
                          <b data-native-key="proposal-618">{ui.text("proposal-619", "3")}</b>
                          <span data-native-key="proposal-620">
                            {ui.text("proposal-621", "vaporisers · 2 duty + 1 standby")}
                          </span>
                        </div>
                        <div
                          className={ui.className("proposal-622", "sz-tile")}
                          data-native-key="proposal-622"
                        >
                          <b data-native-key="proposal-623">{ui.text("proposal-624", "13 m × 6 m")}</b>
                          <span data-native-key="proposal-625">
                            {ui.text("proposal-626", "gas bank footprint · 78 sqm")}
                          </span>
                        </div>
                        <div
                          className={ui.className("proposal-627", "sz-tile")}
                          data-native-key="proposal-627"
                        >
                          <b data-native-key="proposal-628">{ui.text("proposal-629", "25 m × 6 m")}</b>
                          <span data-native-key="proposal-630">
                            {ui.text("proposal-631", "area to be provided · 150 sqm")}
                          </span>
                        </div>
                        <div
                          className={ui.className("proposal-632", "sz-tile")}
                          data-native-key="proposal-632"
                        >
                          <b data-native-key="proposal-633">{ui.text("proposal-634", "1.6 days")}</b>
                          <span data-native-key="proposal-635">
                            {ui.text("proposal-636", "LPG in the bank at full draw")}
                          </span>
                        </div>
                      </div>
                      {ui.text("proposal-637", "\n              ")}
                    </div>
                    {ui.text("proposal-638", "\n              ")}
                    <div className={ui.className("proposal-639", "tablewrap")} data-native-key="proposal-639">
                      {ui.text("proposal-640", "\n                ")}
                      <table
                        className={ui.className("proposal-641", "grid-t boq")}
                        id={"boqTable"}
                        data-native-key="proposal-641"
                      >
                        {ui.text("proposal-642", "\n                  ")}
                        <thead data-native-key="proposal-643">
                          <tr
                            data-native-key="proposal-644"
                            onClick={(event) => ui.activate("proposal-644", event)}
                          >
                            <th
                              data-native-key="proposal-645"
                              onClick={(event) => ui.activate("proposal-645", event)}
                            >
                              {ui.text("proposal-646", "Item and description")}
                            </th>
                            <th
                              style={{ width: "96px" }}
                              data-native-key="proposal-647"
                              onClick={(event) => ui.activate("proposal-647", event)}
                            >
                              {ui.text("proposal-648", "Quantity")}
                            </th>
                            <th
                              style={{ width: "128px" }}
                              data-native-key="proposal-649"
                              onClick={(event) => ui.activate("proposal-649", event)}
                            >
                              {ui.text("proposal-650", "Amount ₹ ")}
                              <span
                                style={{ textTransform: "none", letterSpacing: "0" }}
                                data-native-key="proposal-651"
                              >
                                {ui.text("proposal-652", "(before GST)")}
                              </span>
                            </th>
                            <th
                              style={{ width: "78px" }}
                              data-native-key="proposal-653"
                              onClick={(event) => ui.activate("proposal-653", event)}
                            >
                              {ui.text("proposal-654", "GST")}
                            </th>
                            <th
                              style={{ width: "40px" }}
                              data-native-key="proposal-655"
                              onClick={(event) => ui.activate("proposal-655", event)}
                            ></th>
                          </tr>
                        </thead>
                        {ui.text("proposal-656", "\n                  ")}
                        <tbody data-native-key="proposal-657">
                          {ui.rows(
                            "proposal-657",
                            <>
                              {ui.visible("proposal-658") && (
                                <tr
                                  className={ui.className("proposal-658", "")}
                                  data-native-key="proposal-658"
                                  onClick={(event) => ui.activate("proposal-658", event)}
                                >
                                  <td data-native-key="proposal-659">
                                    <textarea
                                      data-k={"item"}
                                      rows={"1"}
                                      aria-label={"Item 1"}
                                      style={{ height: "34px" }}
                                      data-native-key="proposal-660"
                                      value={ui.value("proposal-660", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-660", event.target.value, event)
                                      }
                                    ></textarea>
                                  </td>
                                  <td data-native-key="proposal-661">
                                    <input
                                      type={"text"}
                                      data-k={"qty"}
                                      aria-label={"Quantity 1"}
                                      data-native-key="proposal-662"
                                      value={ui.value("proposal-662", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-662", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-663">
                                    <input
                                      type={"number"}
                                      step={"0.01"}
                                      min={"0"}
                                      inputMode={"decimal"}
                                      placeholder={"0"}
                                      data-k={"amount"}
                                      aria-label={"Amount 1"}
                                      data-native-key="proposal-664"
                                      value={ui.value("proposal-664", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-664", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-665">
                                    <select
                                      data-k={"gst"}
                                      aria-label={"GST 1"}
                                      data-native-key="proposal-666"
                                      value={ui.value("proposal-666", "18")}
                                      onChange={(event) =>
                                        ui.change("proposal-666", event.target.value, event)
                                      }
                                    >
                                      <option data-native-key="proposal-667">
                                        {ui.text("proposal-668", "18%")}
                                      </option>
                                      <option data-native-key="proposal-669">
                                        {ui.text("proposal-670", "5%")}
                                      </option>
                                    </select>
                                  </td>
                                  <td data-native-key="proposal-671">
                                    <button
                                      type={"button"}
                                      className={ui.className("proposal-672", "btn small ghost danger")}
                                      title={"Remove line"}
                                      aria-label={"Remove line 1"}
                                      data-rm={"0"}
                                      data-native-key="proposal-672"
                                      onClick={(event) => ui.activate("proposal-672", event)}
                                    >
                                      {ui.text("proposal-673", "✕")}
                                    </button>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("proposal-674") && (
                                <tr
                                  className={ui.className("proposal-674", "")}
                                  data-native-key="proposal-674"
                                  onClick={(event) => ui.activate("proposal-674", event)}
                                >
                                  <td data-native-key="proposal-675">
                                    <textarea
                                      data-k={"item"}
                                      rows={"1"}
                                      aria-label={"Item 2"}
                                      style={{ height: "34px" }}
                                      data-native-key="proposal-676"
                                      value={ui.value("proposal-676", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-676", event.target.value, event)
                                      }
                                    ></textarea>
                                  </td>
                                  <td data-native-key="proposal-677">
                                    <input
                                      type={"text"}
                                      data-k={"qty"}
                                      aria-label={"Quantity 2"}
                                      data-native-key="proposal-678"
                                      value={ui.value("proposal-678", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-678", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-679">
                                    <input
                                      type={"number"}
                                      step={"0.01"}
                                      min={"0"}
                                      inputMode={"decimal"}
                                      placeholder={"0"}
                                      data-k={"amount"}
                                      aria-label={"Amount 2"}
                                      data-native-key="proposal-680"
                                      value={ui.value("proposal-680", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-680", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-681">
                                    <select
                                      data-k={"gst"}
                                      aria-label={"GST 2"}
                                      data-native-key="proposal-682"
                                      value={ui.value("proposal-682", "18")}
                                      onChange={(event) =>
                                        ui.change("proposal-682", event.target.value, event)
                                      }
                                    >
                                      <option data-native-key="proposal-683">
                                        {ui.text("proposal-684", "18%")}
                                      </option>
                                      <option data-native-key="proposal-685">
                                        {ui.text("proposal-686", "5%")}
                                      </option>
                                    </select>
                                  </td>
                                  <td data-native-key="proposal-687">
                                    <button
                                      type={"button"}
                                      className={ui.className("proposal-688", "btn small ghost danger")}
                                      title={"Remove line"}
                                      aria-label={"Remove line 2"}
                                      data-rm={"1"}
                                      data-native-key="proposal-688"
                                      onClick={(event) => ui.activate("proposal-688", event)}
                                    >
                                      {ui.text("proposal-689", "✕")}
                                    </button>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("proposal-690") && (
                                <tr
                                  className={ui.className("proposal-690", "")}
                                  data-native-key="proposal-690"
                                  onClick={(event) => ui.activate("proposal-690", event)}
                                >
                                  <td data-native-key="proposal-691">
                                    <textarea
                                      data-k={"item"}
                                      rows={"1"}
                                      aria-label={"Item 3"}
                                      style={{ height: "34px" }}
                                      data-native-key="proposal-692"
                                      value={ui.value("proposal-692", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-692", event.target.value, event)
                                      }
                                    ></textarea>
                                  </td>
                                  <td data-native-key="proposal-693">
                                    <input
                                      type={"text"}
                                      data-k={"qty"}
                                      aria-label={"Quantity 3"}
                                      data-native-key="proposal-694"
                                      value={ui.value("proposal-694", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-694", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-695">
                                    <input
                                      type={"number"}
                                      step={"0.01"}
                                      min={"0"}
                                      inputMode={"decimal"}
                                      placeholder={"0"}
                                      data-k={"amount"}
                                      aria-label={"Amount 3"}
                                      data-native-key="proposal-696"
                                      value={ui.value("proposal-696", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-696", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-697">
                                    <select
                                      data-k={"gst"}
                                      aria-label={"GST 3"}
                                      data-native-key="proposal-698"
                                      value={ui.value("proposal-698", "18")}
                                      onChange={(event) =>
                                        ui.change("proposal-698", event.target.value, event)
                                      }
                                    >
                                      <option data-native-key="proposal-699">
                                        {ui.text("proposal-700", "18%")}
                                      </option>
                                      <option data-native-key="proposal-701">
                                        {ui.text("proposal-702", "5%")}
                                      </option>
                                    </select>
                                  </td>
                                  <td data-native-key="proposal-703">
                                    <button
                                      type={"button"}
                                      className={ui.className("proposal-704", "btn small ghost danger")}
                                      title={"Remove line"}
                                      aria-label={"Remove line 3"}
                                      data-rm={"2"}
                                      data-native-key="proposal-704"
                                      onClick={(event) => ui.activate("proposal-704", event)}
                                    >
                                      {ui.text("proposal-705", "✕")}
                                    </button>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("proposal-706") && (
                                <tr
                                  className={ui.className("proposal-706", "")}
                                  data-native-key="proposal-706"
                                  onClick={(event) => ui.activate("proposal-706", event)}
                                >
                                  <td data-native-key="proposal-707">
                                    <textarea
                                      data-k={"item"}
                                      rows={"1"}
                                      aria-label={"Item 4"}
                                      style={{ height: "34px" }}
                                      data-native-key="proposal-708"
                                      value={ui.value("proposal-708", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-708", event.target.value, event)
                                      }
                                    ></textarea>
                                  </td>
                                  <td data-native-key="proposal-709">
                                    <input
                                      type={"text"}
                                      data-k={"qty"}
                                      aria-label={"Quantity 4"}
                                      data-native-key="proposal-710"
                                      value={ui.value("proposal-710", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-710", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-711">
                                    <input
                                      type={"number"}
                                      step={"0.01"}
                                      min={"0"}
                                      inputMode={"decimal"}
                                      placeholder={"0"}
                                      data-k={"amount"}
                                      aria-label={"Amount 4"}
                                      data-native-key="proposal-712"
                                      value={ui.value("proposal-712", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-712", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-713">
                                    <select
                                      data-k={"gst"}
                                      aria-label={"GST 4"}
                                      data-native-key="proposal-714"
                                      value={ui.value("proposal-714", "18")}
                                      onChange={(event) =>
                                        ui.change("proposal-714", event.target.value, event)
                                      }
                                    >
                                      <option data-native-key="proposal-715">
                                        {ui.text("proposal-716", "18%")}
                                      </option>
                                      <option data-native-key="proposal-717">
                                        {ui.text("proposal-718", "5%")}
                                      </option>
                                    </select>
                                  </td>
                                  <td data-native-key="proposal-719">
                                    <button
                                      type={"button"}
                                      className={ui.className("proposal-720", "btn small ghost danger")}
                                      title={"Remove line"}
                                      aria-label={"Remove line 4"}
                                      data-rm={"3"}
                                      data-native-key="proposal-720"
                                      onClick={(event) => ui.activate("proposal-720", event)}
                                    >
                                      {ui.text("proposal-721", "✕")}
                                    </button>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("proposal-722") && (
                                <tr
                                  className={ui.className("proposal-722", "")}
                                  data-native-key="proposal-722"
                                  onClick={(event) => ui.activate("proposal-722", event)}
                                >
                                  <td data-native-key="proposal-723">
                                    <textarea
                                      data-k={"item"}
                                      rows={"1"}
                                      aria-label={"Item 5"}
                                      style={{ height: "34px" }}
                                      data-native-key="proposal-724"
                                      value={ui.value("proposal-724", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-724", event.target.value, event)
                                      }
                                    ></textarea>
                                  </td>
                                  <td data-native-key="proposal-725">
                                    <input
                                      type={"text"}
                                      data-k={"qty"}
                                      aria-label={"Quantity 5"}
                                      data-native-key="proposal-726"
                                      value={ui.value("proposal-726", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-726", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-727">
                                    <input
                                      type={"number"}
                                      step={"0.01"}
                                      min={"0"}
                                      inputMode={"decimal"}
                                      placeholder={"0"}
                                      data-k={"amount"}
                                      aria-label={"Amount 5"}
                                      data-native-key="proposal-728"
                                      value={ui.value("proposal-728", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-728", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-729">
                                    <select
                                      data-k={"gst"}
                                      aria-label={"GST 5"}
                                      data-native-key="proposal-730"
                                      value={ui.value("proposal-730", "18")}
                                      onChange={(event) =>
                                        ui.change("proposal-730", event.target.value, event)
                                      }
                                    >
                                      <option data-native-key="proposal-731">
                                        {ui.text("proposal-732", "18%")}
                                      </option>
                                      <option data-native-key="proposal-733">
                                        {ui.text("proposal-734", "5%")}
                                      </option>
                                    </select>
                                  </td>
                                  <td data-native-key="proposal-735">
                                    <button
                                      type={"button"}
                                      className={ui.className("proposal-736", "btn small ghost danger")}
                                      title={"Remove line"}
                                      aria-label={"Remove line 5"}
                                      data-rm={"4"}
                                      data-native-key="proposal-736"
                                      onClick={(event) => ui.activate("proposal-736", event)}
                                    >
                                      {ui.text("proposal-737", "✕")}
                                    </button>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("proposal-738") && (
                                <tr
                                  className={ui.className("proposal-738", "")}
                                  data-native-key="proposal-738"
                                  onClick={(event) => ui.activate("proposal-738", event)}
                                >
                                  <td data-native-key="proposal-739">
                                    <textarea
                                      data-k={"item"}
                                      rows={"1"}
                                      aria-label={"Item 6"}
                                      style={{ height: "34px" }}
                                      data-native-key="proposal-740"
                                      value={ui.value("proposal-740", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-740", event.target.value, event)
                                      }
                                    ></textarea>
                                  </td>
                                  <td data-native-key="proposal-741">
                                    <input
                                      type={"text"}
                                      data-k={"qty"}
                                      aria-label={"Quantity 6"}
                                      data-native-key="proposal-742"
                                      value={ui.value("proposal-742", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-742", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-743">
                                    <input
                                      type={"number"}
                                      step={"0.01"}
                                      min={"0"}
                                      inputMode={"decimal"}
                                      placeholder={"0"}
                                      data-k={"amount"}
                                      aria-label={"Amount 6"}
                                      data-native-key="proposal-744"
                                      value={ui.value("proposal-744", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-744", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-745">
                                    <select
                                      data-k={"gst"}
                                      aria-label={"GST 6"}
                                      data-native-key="proposal-746"
                                      value={ui.value("proposal-746", "18")}
                                      onChange={(event) =>
                                        ui.change("proposal-746", event.target.value, event)
                                      }
                                    >
                                      <option data-native-key="proposal-747">
                                        {ui.text("proposal-748", "18%")}
                                      </option>
                                      <option data-native-key="proposal-749">
                                        {ui.text("proposal-750", "5%")}
                                      </option>
                                    </select>
                                  </td>
                                  <td data-native-key="proposal-751">
                                    <button
                                      type={"button"}
                                      className={ui.className("proposal-752", "btn small ghost danger")}
                                      title={"Remove line"}
                                      aria-label={"Remove line 6"}
                                      data-rm={"5"}
                                      data-native-key="proposal-752"
                                      onClick={(event) => ui.activate("proposal-752", event)}
                                    >
                                      {ui.text("proposal-753", "✕")}
                                    </button>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("proposal-754") && (
                                <tr
                                  className={ui.className("proposal-754", "")}
                                  data-native-key="proposal-754"
                                  onClick={(event) => ui.activate("proposal-754", event)}
                                >
                                  <td data-native-key="proposal-755">
                                    <textarea
                                      data-k={"item"}
                                      rows={"1"}
                                      aria-label={"Item 7"}
                                      style={{ height: "34px" }}
                                      data-native-key="proposal-756"
                                      value={ui.value("proposal-756", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-756", event.target.value, event)
                                      }
                                    ></textarea>
                                  </td>
                                  <td data-native-key="proposal-757">
                                    <input
                                      type={"text"}
                                      data-k={"qty"}
                                      aria-label={"Quantity 7"}
                                      data-native-key="proposal-758"
                                      value={ui.value("proposal-758", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-758", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-759">
                                    <input
                                      type={"number"}
                                      step={"0.01"}
                                      min={"0"}
                                      inputMode={"decimal"}
                                      placeholder={"0"}
                                      data-k={"amount"}
                                      aria-label={"Amount 7"}
                                      data-native-key="proposal-760"
                                      value={ui.value("proposal-760", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-760", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-761">
                                    <select
                                      data-k={"gst"}
                                      aria-label={"GST 7"}
                                      data-native-key="proposal-762"
                                      value={ui.value("proposal-762", "18")}
                                      onChange={(event) =>
                                        ui.change("proposal-762", event.target.value, event)
                                      }
                                    >
                                      <option data-native-key="proposal-763">
                                        {ui.text("proposal-764", "18%")}
                                      </option>
                                      <option data-native-key="proposal-765">
                                        {ui.text("proposal-766", "5%")}
                                      </option>
                                    </select>
                                  </td>
                                  <td data-native-key="proposal-767">
                                    <button
                                      type={"button"}
                                      className={ui.className("proposal-768", "btn small ghost danger")}
                                      title={"Remove line"}
                                      aria-label={"Remove line 7"}
                                      data-rm={"6"}
                                      data-native-key="proposal-768"
                                      onClick={(event) => ui.activate("proposal-768", event)}
                                    >
                                      {ui.text("proposal-769", "✕")}
                                    </button>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("proposal-770") && (
                                <tr
                                  className={ui.className("proposal-770", "")}
                                  data-native-key="proposal-770"
                                  onClick={(event) => ui.activate("proposal-770", event)}
                                >
                                  <td data-native-key="proposal-771">
                                    <textarea
                                      data-k={"item"}
                                      rows={"1"}
                                      aria-label={"Item 8"}
                                      style={{ height: "34px" }}
                                      data-native-key="proposal-772"
                                      value={ui.value("proposal-772", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-772", event.target.value, event)
                                      }
                                    ></textarea>
                                  </td>
                                  <td data-native-key="proposal-773">
                                    <input
                                      type={"text"}
                                      data-k={"qty"}
                                      aria-label={"Quantity 8"}
                                      data-native-key="proposal-774"
                                      value={ui.value("proposal-774", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-774", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-775">
                                    <input
                                      type={"number"}
                                      step={"0.01"}
                                      min={"0"}
                                      inputMode={"decimal"}
                                      placeholder={"0"}
                                      data-k={"amount"}
                                      aria-label={"Amount 8"}
                                      data-native-key="proposal-776"
                                      value={ui.value("proposal-776", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-776", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-777">
                                    <select
                                      data-k={"gst"}
                                      aria-label={"GST 8"}
                                      data-native-key="proposal-778"
                                      value={ui.value("proposal-778", "18")}
                                      onChange={(event) =>
                                        ui.change("proposal-778", event.target.value, event)
                                      }
                                    >
                                      <option data-native-key="proposal-779">
                                        {ui.text("proposal-780", "18%")}
                                      </option>
                                      <option data-native-key="proposal-781">
                                        {ui.text("proposal-782", "5%")}
                                      </option>
                                    </select>
                                  </td>
                                  <td data-native-key="proposal-783">
                                    <button
                                      type={"button"}
                                      className={ui.className("proposal-784", "btn small ghost danger")}
                                      title={"Remove line"}
                                      aria-label={"Remove line 8"}
                                      data-rm={"7"}
                                      data-native-key="proposal-784"
                                      onClick={(event) => ui.activate("proposal-784", event)}
                                    >
                                      {ui.text("proposal-785", "✕")}
                                    </button>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("proposal-786") && (
                                <tr
                                  className={ui.className("proposal-786", "")}
                                  data-native-key="proposal-786"
                                  onClick={(event) => ui.activate("proposal-786", event)}
                                >
                                  <td data-native-key="proposal-787">
                                    <textarea
                                      data-k={"item"}
                                      rows={"1"}
                                      aria-label={"Item 9"}
                                      style={{ height: "34px" }}
                                      data-native-key="proposal-788"
                                      value={ui.value("proposal-788", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-788", event.target.value, event)
                                      }
                                    ></textarea>
                                  </td>
                                  <td data-native-key="proposal-789">
                                    <input
                                      type={"text"}
                                      data-k={"qty"}
                                      aria-label={"Quantity 9"}
                                      data-native-key="proposal-790"
                                      value={ui.value("proposal-790", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-790", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-791">
                                    <input
                                      type={"number"}
                                      step={"0.01"}
                                      min={"0"}
                                      inputMode={"decimal"}
                                      placeholder={"0"}
                                      data-k={"amount"}
                                      aria-label={"Amount 9"}
                                      data-native-key="proposal-792"
                                      value={ui.value("proposal-792", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-792", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-793">
                                    <select
                                      data-k={"gst"}
                                      aria-label={"GST 9"}
                                      data-native-key="proposal-794"
                                      value={ui.value("proposal-794", "18")}
                                      onChange={(event) =>
                                        ui.change("proposal-794", event.target.value, event)
                                      }
                                    >
                                      <option data-native-key="proposal-795">
                                        {ui.text("proposal-796", "18%")}
                                      </option>
                                      <option data-native-key="proposal-797">
                                        {ui.text("proposal-798", "5%")}
                                      </option>
                                    </select>
                                  </td>
                                  <td data-native-key="proposal-799">
                                    <button
                                      type={"button"}
                                      className={ui.className("proposal-800", "btn small ghost danger")}
                                      title={"Remove line"}
                                      aria-label={"Remove line 9"}
                                      data-rm={"8"}
                                      data-native-key="proposal-800"
                                      onClick={(event) => ui.activate("proposal-800", event)}
                                    >
                                      {ui.text("proposal-801", "✕")}
                                    </button>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("proposal-802") && (
                                <tr
                                  className={ui.className("proposal-802", "")}
                                  data-native-key="proposal-802"
                                  onClick={(event) => ui.activate("proposal-802", event)}
                                >
                                  <td data-native-key="proposal-803">
                                    <textarea
                                      data-k={"item"}
                                      rows={"1"}
                                      aria-label={"Item 10"}
                                      style={{ height: "34px" }}
                                      data-native-key="proposal-804"
                                      value={ui.value("proposal-804", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-804", event.target.value, event)
                                      }
                                    ></textarea>
                                  </td>
                                  <td data-native-key="proposal-805">
                                    <input
                                      type={"text"}
                                      data-k={"qty"}
                                      aria-label={"Quantity 10"}
                                      data-native-key="proposal-806"
                                      value={ui.value("proposal-806", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-806", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-807">
                                    <input
                                      type={"number"}
                                      step={"0.01"}
                                      min={"0"}
                                      inputMode={"decimal"}
                                      placeholder={"0"}
                                      data-k={"amount"}
                                      aria-label={"Amount 10"}
                                      data-native-key="proposal-808"
                                      value={ui.value("proposal-808", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-808", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-809">
                                    <select
                                      data-k={"gst"}
                                      aria-label={"GST 10"}
                                      data-native-key="proposal-810"
                                      value={ui.value("proposal-810", "18")}
                                      onChange={(event) =>
                                        ui.change("proposal-810", event.target.value, event)
                                      }
                                    >
                                      <option data-native-key="proposal-811">
                                        {ui.text("proposal-812", "18%")}
                                      </option>
                                      <option data-native-key="proposal-813">
                                        {ui.text("proposal-814", "5%")}
                                      </option>
                                    </select>
                                  </td>
                                  <td data-native-key="proposal-815">
                                    <button
                                      type={"button"}
                                      className={ui.className("proposal-816", "btn small ghost danger")}
                                      title={"Remove line"}
                                      aria-label={"Remove line 10"}
                                      data-rm={"9"}
                                      data-native-key="proposal-816"
                                      onClick={(event) => ui.activate("proposal-816", event)}
                                    >
                                      {ui.text("proposal-817", "✕")}
                                    </button>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("proposal-818") && (
                                <tr
                                  className={ui.className("proposal-818", "")}
                                  data-native-key="proposal-818"
                                  onClick={(event) => ui.activate("proposal-818", event)}
                                >
                                  <td data-native-key="proposal-819">
                                    <textarea
                                      data-k={"item"}
                                      rows={"1"}
                                      aria-label={"Item 11"}
                                      style={{ height: "34px" }}
                                      data-native-key="proposal-820"
                                      value={ui.value("proposal-820", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-820", event.target.value, event)
                                      }
                                    ></textarea>
                                  </td>
                                  <td data-native-key="proposal-821">
                                    <input
                                      type={"text"}
                                      data-k={"qty"}
                                      aria-label={"Quantity 11"}
                                      data-native-key="proposal-822"
                                      value={ui.value("proposal-822", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-822", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-823">
                                    <input
                                      type={"number"}
                                      step={"0.01"}
                                      min={"0"}
                                      inputMode={"decimal"}
                                      placeholder={"0"}
                                      data-k={"amount"}
                                      aria-label={"Amount 11"}
                                      data-native-key="proposal-824"
                                      value={ui.value("proposal-824", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-824", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-825">
                                    <select
                                      data-k={"gst"}
                                      aria-label={"GST 11"}
                                      data-native-key="proposal-826"
                                      value={ui.value("proposal-826", "18")}
                                      onChange={(event) =>
                                        ui.change("proposal-826", event.target.value, event)
                                      }
                                    >
                                      <option data-native-key="proposal-827">
                                        {ui.text("proposal-828", "18%")}
                                      </option>
                                      <option data-native-key="proposal-829">
                                        {ui.text("proposal-830", "5%")}
                                      </option>
                                    </select>
                                  </td>
                                  <td data-native-key="proposal-831">
                                    <button
                                      type={"button"}
                                      className={ui.className("proposal-832", "btn small ghost danger")}
                                      title={"Remove line"}
                                      aria-label={"Remove line 11"}
                                      data-rm={"10"}
                                      data-native-key="proposal-832"
                                      onClick={(event) => ui.activate("proposal-832", event)}
                                    >
                                      {ui.text("proposal-833", "✕")}
                                    </button>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("proposal-834") && (
                                <tr
                                  className={ui.className("proposal-834", "")}
                                  data-native-key="proposal-834"
                                  onClick={(event) => ui.activate("proposal-834", event)}
                                >
                                  <td data-native-key="proposal-835">
                                    <textarea
                                      data-k={"item"}
                                      rows={"1"}
                                      aria-label={"Item 12"}
                                      style={{ height: "34px" }}
                                      data-native-key="proposal-836"
                                      value={ui.value("proposal-836", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-836", event.target.value, event)
                                      }
                                    ></textarea>
                                  </td>
                                  <td data-native-key="proposal-837">
                                    <input
                                      type={"text"}
                                      data-k={"qty"}
                                      aria-label={"Quantity 12"}
                                      data-native-key="proposal-838"
                                      value={ui.value("proposal-838", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-838", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-839">
                                    <input
                                      type={"number"}
                                      step={"0.01"}
                                      min={"0"}
                                      inputMode={"decimal"}
                                      placeholder={"0"}
                                      data-k={"amount"}
                                      aria-label={"Amount 12"}
                                      data-native-key="proposal-840"
                                      value={ui.value("proposal-840", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-840", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-841">
                                    <select
                                      data-k={"gst"}
                                      aria-label={"GST 12"}
                                      data-native-key="proposal-842"
                                      value={ui.value("proposal-842", "18")}
                                      onChange={(event) =>
                                        ui.change("proposal-842", event.target.value, event)
                                      }
                                    >
                                      <option data-native-key="proposal-843">
                                        {ui.text("proposal-844", "18%")}
                                      </option>
                                      <option data-native-key="proposal-845">
                                        {ui.text("proposal-846", "5%")}
                                      </option>
                                    </select>
                                  </td>
                                  <td data-native-key="proposal-847">
                                    <button
                                      type={"button"}
                                      className={ui.className("proposal-848", "btn small ghost danger")}
                                      title={"Remove line"}
                                      aria-label={"Remove line 12"}
                                      data-rm={"11"}
                                      data-native-key="proposal-848"
                                      onClick={(event) => ui.activate("proposal-848", event)}
                                    >
                                      {ui.text("proposal-849", "✕")}
                                    </button>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("proposal-850") && (
                                <tr
                                  className={ui.className("proposal-850", "")}
                                  data-native-key="proposal-850"
                                  onClick={(event) => ui.activate("proposal-850", event)}
                                >
                                  <td data-native-key="proposal-851">
                                    <textarea
                                      data-k={"item"}
                                      rows={"1"}
                                      aria-label={"Item 13"}
                                      style={{ height: "34px" }}
                                      data-native-key="proposal-852"
                                      value={ui.value("proposal-852", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-852", event.target.value, event)
                                      }
                                    ></textarea>
                                  </td>
                                  <td data-native-key="proposal-853">
                                    <input
                                      type={"text"}
                                      data-k={"qty"}
                                      aria-label={"Quantity 13"}
                                      data-native-key="proposal-854"
                                      value={ui.value("proposal-854", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-854", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-855">
                                    <input
                                      type={"number"}
                                      step={"0.01"}
                                      min={"0"}
                                      inputMode={"decimal"}
                                      placeholder={"0"}
                                      data-k={"amount"}
                                      aria-label={"Amount 13"}
                                      data-native-key="proposal-856"
                                      value={ui.value("proposal-856", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-856", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-857">
                                    <select
                                      data-k={"gst"}
                                      aria-label={"GST 13"}
                                      data-native-key="proposal-858"
                                      value={ui.value("proposal-858", "18")}
                                      onChange={(event) =>
                                        ui.change("proposal-858", event.target.value, event)
                                      }
                                    >
                                      <option data-native-key="proposal-859">
                                        {ui.text("proposal-860", "18%")}
                                      </option>
                                      <option data-native-key="proposal-861">
                                        {ui.text("proposal-862", "5%")}
                                      </option>
                                    </select>
                                  </td>
                                  <td data-native-key="proposal-863">
                                    <button
                                      type={"button"}
                                      className={ui.className("proposal-864", "btn small ghost danger")}
                                      title={"Remove line"}
                                      aria-label={"Remove line 13"}
                                      data-rm={"12"}
                                      data-native-key="proposal-864"
                                      onClick={(event) => ui.activate("proposal-864", event)}
                                    >
                                      {ui.text("proposal-865", "✕")}
                                    </button>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("proposal-866") && (
                                <tr
                                  className={ui.className("proposal-866", "")}
                                  data-native-key="proposal-866"
                                  onClick={(event) => ui.activate("proposal-866", event)}
                                >
                                  <td data-native-key="proposal-867">
                                    <textarea
                                      data-k={"item"}
                                      rows={"1"}
                                      aria-label={"Item 14"}
                                      style={{ height: "34px" }}
                                      data-native-key="proposal-868"
                                      value={ui.value("proposal-868", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-868", event.target.value, event)
                                      }
                                    ></textarea>
                                  </td>
                                  <td data-native-key="proposal-869">
                                    <input
                                      type={"text"}
                                      data-k={"qty"}
                                      aria-label={"Quantity 14"}
                                      data-native-key="proposal-870"
                                      value={ui.value("proposal-870", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-870", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-871">
                                    <input
                                      type={"number"}
                                      step={"0.01"}
                                      min={"0"}
                                      inputMode={"decimal"}
                                      placeholder={"0"}
                                      data-k={"amount"}
                                      aria-label={"Amount 14"}
                                      data-native-key="proposal-872"
                                      value={ui.value("proposal-872", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-872", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-873">
                                    <select
                                      data-k={"gst"}
                                      aria-label={"GST 14"}
                                      data-native-key="proposal-874"
                                      value={ui.value("proposal-874", "18")}
                                      onChange={(event) =>
                                        ui.change("proposal-874", event.target.value, event)
                                      }
                                    >
                                      <option data-native-key="proposal-875">
                                        {ui.text("proposal-876", "18%")}
                                      </option>
                                      <option data-native-key="proposal-877">
                                        {ui.text("proposal-878", "5%")}
                                      </option>
                                    </select>
                                  </td>
                                  <td data-native-key="proposal-879">
                                    <button
                                      type={"button"}
                                      className={ui.className("proposal-880", "btn small ghost danger")}
                                      title={"Remove line"}
                                      aria-label={"Remove line 14"}
                                      data-rm={"13"}
                                      data-native-key="proposal-880"
                                      onClick={(event) => ui.activate("proposal-880", event)}
                                    >
                                      {ui.text("proposal-881", "✕")}
                                    </button>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("proposal-882") && (
                                <tr
                                  className={ui.className("proposal-882", "")}
                                  data-native-key="proposal-882"
                                  onClick={(event) => ui.activate("proposal-882", event)}
                                >
                                  <td data-native-key="proposal-883">
                                    <textarea
                                      data-k={"item"}
                                      rows={"1"}
                                      aria-label={"Item 15"}
                                      style={{ height: "34px" }}
                                      data-native-key="proposal-884"
                                      value={ui.value("proposal-884", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-884", event.target.value, event)
                                      }
                                    ></textarea>
                                  </td>
                                  <td data-native-key="proposal-885">
                                    <input
                                      type={"text"}
                                      data-k={"qty"}
                                      aria-label={"Quantity 15"}
                                      data-native-key="proposal-886"
                                      value={ui.value("proposal-886", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-886", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-887">
                                    <input
                                      type={"number"}
                                      step={"0.01"}
                                      min={"0"}
                                      inputMode={"decimal"}
                                      placeholder={"0"}
                                      data-k={"amount"}
                                      aria-label={"Amount 15"}
                                      data-native-key="proposal-888"
                                      value={ui.value("proposal-888", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-888", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-889">
                                    <select
                                      data-k={"gst"}
                                      aria-label={"GST 15"}
                                      data-native-key="proposal-890"
                                      value={ui.value("proposal-890", "18")}
                                      onChange={(event) =>
                                        ui.change("proposal-890", event.target.value, event)
                                      }
                                    >
                                      <option data-native-key="proposal-891">
                                        {ui.text("proposal-892", "18%")}
                                      </option>
                                      <option data-native-key="proposal-893">
                                        {ui.text("proposal-894", "5%")}
                                      </option>
                                    </select>
                                  </td>
                                  <td data-native-key="proposal-895">
                                    <button
                                      type={"button"}
                                      className={ui.className("proposal-896", "btn small ghost danger")}
                                      title={"Remove line"}
                                      aria-label={"Remove line 15"}
                                      data-rm={"14"}
                                      data-native-key="proposal-896"
                                      onClick={(event) => ui.activate("proposal-896", event)}
                                    >
                                      {ui.text("proposal-897", "✕")}
                                    </button>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("proposal-898") && (
                                <tr
                                  className={ui.className("proposal-898", "")}
                                  data-native-key="proposal-898"
                                  onClick={(event) => ui.activate("proposal-898", event)}
                                >
                                  <td data-native-key="proposal-899">
                                    <textarea
                                      data-k={"item"}
                                      rows={"1"}
                                      aria-label={"Item 16"}
                                      style={{ height: "34px" }}
                                      data-native-key="proposal-900"
                                      value={ui.value("proposal-900", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-900", event.target.value, event)
                                      }
                                    ></textarea>
                                  </td>
                                  <td data-native-key="proposal-901">
                                    <input
                                      type={"text"}
                                      data-k={"qty"}
                                      aria-label={"Quantity 16"}
                                      data-native-key="proposal-902"
                                      value={ui.value("proposal-902", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-902", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-903">
                                    <input
                                      type={"number"}
                                      step={"0.01"}
                                      min={"0"}
                                      inputMode={"decimal"}
                                      placeholder={"0"}
                                      data-k={"amount"}
                                      aria-label={"Amount 16"}
                                      data-native-key="proposal-904"
                                      value={ui.value("proposal-904", "")}
                                      onChange={(event) =>
                                        ui.change("proposal-904", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="proposal-905">
                                    <select
                                      data-k={"gst"}
                                      aria-label={"GST 16"}
                                      data-native-key="proposal-906"
                                      value={ui.value("proposal-906", "18")}
                                      onChange={(event) =>
                                        ui.change("proposal-906", event.target.value, event)
                                      }
                                    >
                                      <option data-native-key="proposal-907">
                                        {ui.text("proposal-908", "18%")}
                                      </option>
                                      <option data-native-key="proposal-909">
                                        {ui.text("proposal-910", "5%")}
                                      </option>
                                    </select>
                                  </td>
                                  <td data-native-key="proposal-911">
                                    <button
                                      type={"button"}
                                      className={ui.className("proposal-912", "btn small ghost danger")}
                                      title={"Remove line"}
                                      aria-label={"Remove line 16"}
                                      data-rm={"15"}
                                      data-native-key="proposal-912"
                                      onClick={(event) => ui.activate("proposal-912", event)}
                                    >
                                      {ui.text("proposal-913", "✕")}
                                    </button>
                                  </td>
                                </tr>
                              )}
                            </>,
                          )}
                        </tbody>
                        {ui.text("proposal-914", "\n                ")}
                      </table>
                      {ui.text("proposal-915", "\n              ")}
                    </div>
                    {ui.text("proposal-916", "\n              ")}
                    <div className={ui.className("proposal-917", "boq-foot")} data-native-key="proposal-917">
                      {ui.text("proposal-918", "\n                ")}
                      <div className={ui.className("proposal-919", "actions")} data-native-key="proposal-919">
                        <button
                          className={ui.className("proposal-920", "btn small")}
                          type={"button"}
                          id={"boqAdd"}
                          data-native-key="proposal-920"
                          onClick={(event) => ui.activate("proposal-920", event)}
                        >
                          {ui.text("proposal-921", "Add line")}
                        </button>
                        <button
                          className={ui.className("proposal-922", "btn small")}
                          type={"button"}
                          id={"boqPick"}
                          data-native-key="proposal-922"
                          onClick={(event) => ui.activate("proposal-922", event)}
                        >
                          {ui.text("proposal-923", "Add from Items master")}
                        </button>
                        <button
                          className={ui.className("proposal-924", "btn small ghost")}
                          type={"button"}
                          id={"boqReset"}
                          data-native-key="proposal-924"
                          onClick={(event) => ui.activate("proposal-924", event)}
                        >
                          {ui.text("proposal-925", "Reset to standard list")}
                        </button>
                      </div>
                      {ui.text("proposal-926", "\n                ")}
                      <div
                        className={ui.className("proposal-927", "boq-total")}
                        id={"boqTotal"}
                        data-native-key="proposal-927"
                      >
                        <span data-native-key="proposal-928">
                          {ui.text("proposal-929", "Sub total ₹76,15,298.00 · GST ₹13,69,236.54 · ")}
                          <b data-native-key="proposal-930">
                            {ui.text("proposal-931", "Total ₹89,84,534.54")}
                          </b>
                          {ui.text("proposal-932", " (₹89.85 lakh)")}
                        </span>
                      </div>
                      {ui.text("proposal-933", "\n              ")}
                    </div>
                    {ui.text("proposal-934", "\n            ")}
                  </fieldset>
                  {ui.text("proposal-935", "\n\n            ")}
                  <fieldset
                    className={ui.className("proposal-936", "card v11box")}
                    data-native-key="proposal-936"
                  >
                    {ui.text("proposal-937", "\n              ")}
                    <legend
                      className={ui.className("proposal-938", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="proposal-938"
                    >
                      <b data-native-key="proposal-939">{ui.text("proposal-940", "Document")}</b>
                      <button
                        type={"button"}
                        className={ui.className("proposal-941", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="proposal-941"
                        onClick={(event) => ui.activate("proposal-941", event)}
                      ></button>
                    </legend>
                    {ui.text("proposal-942", "\n              ")}
                    <div className={ui.className("proposal-943", "row")} data-native-key="proposal-943">
                      {ui.text("proposal-944", "\n                ")}
                      <label className={ui.className("proposal-945", "f")} data-native-key="proposal-945">
                        <span data-native-key="proposal-946">
                          {ui.text("proposal-947", "Reference number")}
                        </span>
                        <input
                          type={"text"}
                          id={"ref"}
                          placeholder={"CE/KNR/LPG/2026-01"}
                          data-native-key="proposal-948"
                          value={ui.value("proposal-948", "")}
                          onChange={(event) => ui.change("proposal-948", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-949", "\n                ")}
                      <label className={ui.className("proposal-950", "f")} data-native-key="proposal-950">
                        <span data-native-key="proposal-951">
                          {ui.text("proposal-952", "Date on the cover")}
                        </span>
                        <input
                          type={"date"}
                          id={"date"}
                          data-native-key="proposal-953"
                          value={ui.value("proposal-953", "")}
                          onChange={(event) => ui.change("proposal-953", event.target.value, event)}
                        />
                      </label>
                      {ui.text("proposal-954", "\n                ")}
                      <label
                        className={ui.className("proposal-955", "f span2")}
                        data-native-key="proposal-955"
                      >
                        <span data-native-key="proposal-956">
                          {ui.text("proposal-957", "Site note for the Introduction ")}
                          <i data-native-key="proposal-958">
                            {ui.text("proposal-959", "(optional paragraph)")}
                          </i>
                        </span>
                        <textarea
                          id={"siteNote"}
                          placeholder={"e.g. The plant reports soot on the kettle walls with furnace oil."}
                          data-native-key="proposal-960"
                          value={ui.value("proposal-960", "")}
                          onChange={(event) => ui.change("proposal-960", event.target.value, event)}
                        ></textarea>
                      </label>
                      {ui.text("proposal-961", "\n              ")}
                    </div>
                    {ui.text("proposal-962", "\n            ")}
                  </fieldset>
                  {ui.text("proposal-963", "\n\n            ")}
                  <div className={ui.className("proposal-964", "actions")} data-native-key="proposal-964">
                    {ui.text("proposal-965", "\n              ")}
                    <button
                      className={ui.className("proposal-966", "btn")}
                      type={"button"}
                      id={"saveProposal"}
                      data-native-key="proposal-966"
                      onClick={(event) => ui.activate("proposal-966", event)}
                    >
                      {ui.text("proposal-967", "Save proposal")}
                    </button>
                    {ui.text("proposal-968", "\n              ")}
                    <select
                      id={"exampleSel"}
                      aria-label={"Load an example"}
                      style={{ width: "auto" }}
                      data-native-key="proposal-969"
                      value={ui.value("proposal-969", "")}
                      onChange={(event) => ui.change("proposal-969", event.target.value, event)}
                    >
                      <option data-native-key="proposal-970">
                        {ui.text("proposal-971", "Load an example…")}
                      </option>
                      <option data-native-key="proposal-972">
                        {ui.text("proposal-973", "KNR Constructions (LDO)")}
                      </option>
                      <option data-native-key="proposal-974">
                        {ui.text("proposal-975", "SLMI Infra (tyre oil)")}
                      </option>
                    </select>
                    {ui.text("proposal-976", "\n            ")}
                  </div>
                  {ui.text("proposal-977", "\n          ")}
                </form>
                {ui.text("proposal-978", "\n\n          ")}
                <aside
                  className={ui.className("proposal-979", "panel")}
                  aria-label={"Summary and download"}
                  data-native-key="proposal-979"
                >
                  {ui.text("proposal-980", "\n            ")}
                  <div className={ui.className("proposal-981", "card v11box")} data-native-key="proposal-981">
                    {ui.text("proposal-982", "\n              ")}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "10px",
                      }}
                      className={ui.className("proposal-983", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="proposal-983"
                    >
                      <h2 data-native-key="proposal-984" onClick={(event) => ui.fold("proposal-984", event)}>
                        {ui.text("proposal-985", "Proposal summary")}
                      </h2>
                      <span
                        className={ui.className("proposal-986", "chip ok")}
                        id={"readyChip"}
                        style={{ cursor: "pointer" }}
                        role={"button"}
                        tabIndex={"0"}
                        title={"Show what needs fixing, or the downloads"}
                        data-native-key="proposal-986"
                        onClick={(event) => ui.activate("proposal-986", event)}
                      >
                        {ui.text("proposal-987", "Ready")}
                      </span>
                      <button
                        type={"button"}
                        className={ui.className("proposal-988", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="proposal-988"
                        onClick={(event) => ui.activate("proposal-988", event)}
                      ></button>
                    </div>
                    {ui.text("proposal-989", "\n              ")}
                    <p
                      className={ui.className("proposal-990", "sub")}
                      id={"sumSub"}
                      data-native-key="proposal-990"
                    >
                      {ui.text(
                        "proposal-991",
                        "Asphalt plant · Light Diesel Oil → LPG · zero capex · March 2025 to September 2026",
                      )}
                    </p>
                    {ui.text("proposal-992", "\n              ")}
                    <div
                      className={ui.className("proposal-993", "kpis")}
                      id={"kpis"}
                      data-native-key="proposal-993"
                    >
                      <div className={ui.className("proposal-994", "kpi")} data-native-key="proposal-994">
                        <b data-native-key="proposal-995">{ui.text("proposal-996", "₹42.56 L")}</b>
                        <span data-native-key="proposal-997">
                          {ui.text("proposal-998", "saved a month, 19-month average")}
                        </span>
                      </div>
                      <div className={ui.className("proposal-999", "kpi")} data-native-key="proposal-999">
                        <b data-native-key="proposal-1000">{ui.text("proposal-1001", "₹8.09 Cr")}</b>
                        <span data-native-key="proposal-1002">
                          {ui.text("proposal-1003", "saved over 19 months")}
                        </span>
                      </div>
                      <div className={ui.className("proposal-1004", "kpi")} data-native-key="proposal-1004">
                        <b data-native-key="proposal-1005">{ui.text("proposal-1006", "₹5.11 Cr")}</b>
                        <span data-native-key="proposal-1007">
                          {ui.text("proposal-1008", "saved a year, annualised")}
                        </span>
                      </div>
                      <div className={ui.className("proposal-1009", "kpi")} data-native-key="proposal-1009">
                        <b data-native-key="proposal-1010">{ui.text("proposal-1011", "1,635 t")}</b>
                        <span data-native-key="proposal-1012">
                          {ui.text("proposal-1013", "CO₂ avoided a year (−24.2%)")}
                        </span>
                      </div>
                      <div className={ui.className("proposal-1014", "kpi")} data-native-key="proposal-1014">
                        <b data-native-key="proposal-1015">{ui.text("proposal-1016", "₹0.19 Cr")}</b>
                        <span data-native-key="proposal-1017">
                          {ui.text("proposal-1018", "vs furnace oil over 19 months (Annexure II)")}
                        </span>
                      </div>
                      <div className={ui.className("proposal-1019", "kpi")} data-native-key="proposal-1019">
                        <b data-native-key="proposal-1020">{ui.text("proposal-1021", "₹89.85 L")}</b>
                        <span data-native-key="proposal-1022">
                          {ui.text("proposal-1023", "funded by Clear Energy (zero capex)")}
                        </span>
                      </div>
                      <div className={ui.className("proposal-1024", "kpi")} data-native-key="proposal-1024">
                        <b data-native-key="proposal-1025">{ui.text("proposal-1026", "476 kg/hr")}</b>
                        <span data-native-key="proposal-1027">
                          {ui.text("proposal-1028", "LPG draw vs 750 kg/hr of vaporisers")}
                        </span>
                      </div>
                      <div className={ui.className("proposal-1029", "kpi")} data-native-key="proposal-1029">
                        <b data-native-key="proposal-1030">{ui.text("proposal-1031", "9 × 2")}</b>
                        <span data-native-key="proposal-1032">
                          {ui.text("proposal-1033", "manifolds · 18 cylinders of 425 kg · 3 vaporisers")}
                        </span>
                      </div>
                      <div className={ui.className("proposal-1034", "kpi")} data-native-key="proposal-1034">
                        <b data-native-key="proposal-1035">{ui.text("proposal-1036", "25 m × 6 m")}</b>
                        <span data-native-key="proposal-1037">
                          {ui.text("proposal-1038", "area to be provided at site")}
                        </span>
                      </div>
                    </div>
                    {ui.text("proposal-1039", "\n              ")}
                    <div
                      className={ui.className("proposal-1040", "bars")}
                      id={"bars"}
                      data-native-key="proposal-1040"
                    >
                      <svg
                        viewBox={"0 0 320 84"}
                        role={"img"}
                        aria-label={"Monthly saving, March 2025 to September 2026"}
                        data-native-key="proposal-1041"
                        onClick={(event) => ui.activate("proposal-1041", event)}
                      >
                        <line
                          x1={"0"}
                          x2={"320"}
                          y1={"43.4"}
                          y2={"43.4"}
                          stroke={"var(--line)"}
                          strokeWidth={"1"}
                          data-native-key="proposal-1042"
                        ></line>
                        <rect
                          x={"1.5"}
                          y={"38.2"}
                          width={"13.8"}
                          height={"5.2"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-1043"
                        ></rect>
                        <rect
                          x={"18.3"}
                          y={"39.3"}
                          width={"13.8"}
                          height={"4.1"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-1044"
                        ></rect>
                        <rect
                          x={"35.2"}
                          y={"40.0"}
                          width={"13.8"}
                          height={"3.4"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-1045"
                        ></rect>
                        <rect
                          x={"52.0"}
                          y={"39.7"}
                          width={"13.8"}
                          height={"3.7"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-1046"
                        ></rect>
                        <rect
                          x={"68.9"}
                          y={"36.9"}
                          width={"13.8"}
                          height={"6.5"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-1047"
                        ></rect>
                        <rect
                          x={"85.7"}
                          y={"36.5"}
                          width={"13.8"}
                          height={"6.9"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-1048"
                        ></rect>
                        <rect
                          x={"102.6"}
                          y={"37.2"}
                          width={"13.8"}
                          height={"6.2"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-1049"
                        ></rect>
                        <rect
                          x={"119.4"}
                          y={"36.0"}
                          width={"13.8"}
                          height={"7.4"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-1050"
                        ></rect>
                        <rect
                          x={"136.2"}
                          y={"35.8"}
                          width={"13.8"}
                          height={"7.6"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-1051"
                        ></rect>
                        <rect
                          x={"153.1"}
                          y={"36.2"}
                          width={"13.8"}
                          height={"7.2"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-1052"
                        ></rect>
                        <rect
                          x={"169.9"}
                          y={"39.5"}
                          width={"13.8"}
                          height={"3.9"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-1053"
                        ></rect>
                        <rect
                          x={"186.8"}
                          y={"39.0"}
                          width={"13.8"}
                          height={"4.4"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-1054"
                        ></rect>
                        <rect
                          x={"203.6"}
                          y={"33.0"}
                          width={"13.8"}
                          height={"10.4"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-1055"
                        ></rect>
                        <rect
                          x={"220.4"}
                          y={"4.0"}
                          width={"13.8"}
                          height={"39.4"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-1056"
                        ></rect>
                        <rect
                          x={"237.3"}
                          y={"32.6"}
                          width={"13.8"}
                          height={"10.8"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-1057"
                        ></rect>
                        <rect
                          x={"254.1"}
                          y={"37.3"}
                          width={"13.8"}
                          height={"6.1"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-1058"
                        ></rect>
                        <rect
                          x={"271.0"}
                          y={"43.4"}
                          width={"13.8"}
                          height={"1.0"}
                          rx={"1.5"}
                          fill={"var(--red)"}
                          data-native-key="proposal-1059"
                        ></rect>
                        <rect
                          x={"287.8"}
                          y={"31.9"}
                          width={"13.8"}
                          height={"11.5"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-1060"
                        ></rect>
                        <rect
                          x={"304.7"}
                          y={"31.3"}
                          width={"13.8"}
                          height={"12.1"}
                          rx={"1.5"}
                          fill={"var(--accent)"}
                          data-native-key="proposal-1061"
                        ></rect>
                        <text
                          x={"0"}
                          y={"82"}
                          fontSize={"10"}
                          fill={"var(--faint)"}
                          data-native-key="proposal-1062"
                        >
                          {ui.text("proposal-1063", "Mar-25")}
                        </text>
                        <text
                          x={"320"}
                          y={"82"}
                          fontSize={"10"}
                          fill={"var(--faint)"}
                          textAnchor={"end"}
                          data-native-key="proposal-1064"
                        >
                          {ui.text("proposal-1065", "Sep-26")}
                        </text>
                      </svg>
                      <p data-native-key="proposal-1066">
                        {ui.text("proposal-1067", "Monthly saving with LPG; red = LPG dearer (Jul-26)")}
                      </p>
                    </div>
                    {ui.text("proposal-1068", "\n              ")}
                    <ul
                      className={ui.className("proposal-1069", "msgs")}
                      id={"msgs"}
                      data-native-key="proposal-1069"
                    ></ul>
                    {ui.text("proposal-1070", "\n              ")}
                    <div className={ui.className("proposal-1071", "gen")} data-native-key="proposal-1071">
                      {ui.text("proposal-1072", "\n                ")}
                      <button
                        className={ui.className("proposal-1073", "btn primary wide")}
                        type={"button"}
                        id={"genZip"}
                        data-native-key="proposal-1073"
                        onClick={(event) => ui.activate("proposal-1073", event)}
                      >
                        {ui.text("proposal-1074", "Download all three (.zip)")}
                      </button>
                      {ui.text("proposal-1075", "\n                ")}
                      <button
                        className={ui.className("proposal-1076", "btn")}
                        type={"button"}
                        id={"genDocx"}
                        data-native-key="proposal-1076"
                        onClick={(event) => ui.activate("proposal-1076", event)}
                      >
                        {ui.text("proposal-1077", "Word")}
                      </button>
                      {ui.text("proposal-1078", "\n                ")}
                      <button
                        className={ui.className("proposal-1079", "btn")}
                        type={"button"}
                        id={"genPdf"}
                        data-native-key="proposal-1079"
                        onClick={(event) => ui.activate("proposal-1079", event)}
                      >
                        {ui.text("proposal-1080", "PDF")}
                      </button>
                      {ui.text("proposal-1081", "\n                ")}
                      <button
                        className={ui.className("proposal-1082", "btn wide")}
                        type={"button"}
                        id={"genXlsx"}
                        data-native-key="proposal-1082"
                        onClick={(event) => ui.activate("proposal-1082", event)}
                      >
                        {ui.text("proposal-1083", "Excel comparison sheet")}
                      </button>
                      {ui.text("proposal-1084", "\n              ")}
                    </div>
                    {ui.text("proposal-1085", "\n              ")}
                    <div
                      className={ui.className("proposal-1086", "status")}
                      id={"status"}
                      role={"status"}
                      aria-live={"polite"}
                      data-native-key="proposal-1086"
                      onClick={(event) => ui.activate("proposal-1086", event)}
                    ></div>
                    {ui.text("proposal-1087", "\n              ")}
                    <div
                      className={ui.className("proposal-1088", "meta")}
                      id={"meta"}
                      data-native-key="proposal-1088"
                    >
                      {ui.text(
                        "proposal-1089",
                        "Using prices built into the Proposal Builder, latest month September 2026. Update them under Monthly prices.",
                      )}
                    </div>
                    {ui.text("proposal-1090", "\n            ")}
                  </div>
                  {ui.text("proposal-1091", "\n          ")}
                </aside>
                {ui.text("proposal-1092", "\n        ")}
              </div>
              {ui.text("proposal-1093", "\n      ")}
            </section>
            {ui.text("proposal-1094", "\n\n      ")}
            {ui.text("proposal-1096", "\n      ")}
            <section
              id={"view-saved"}
              role={"tabpanel"}
              hidden={true}
              data-native-key="proposal-1097"
              onClick={(event) => ui.activate("proposal-1097", event)}
            >
              {ui.text("proposal-1098", "\n        ")}
              <div
                className={ui.className("proposal-1099", "section-head")}
                style={{ marginBottom: "12px" }}
                data-native-key="proposal-1099"
              >
                <div data-native-key="proposal-1100">
                  <h2 data-native-key="proposal-1101" onClick={(event) => ui.fold("proposal-1101", event)}>
                    {ui.text("proposal-1102", "Saved proposals")}
                  </h2>
                  <p id={"savedNote"} data-native-key="proposal-1103">
                    {ui.text(
                      "proposal-1104",
                      "Saved on this device. Open one to make it again with this month’s prices, or copy it for a new customer.",
                    )}
                  </p>
                </div>
              </div>
              {ui.text("proposal-1105", "\n        ")}
              <div
                className={ui.className("proposal-1106", "saved")}
                id={"savedList"}
                data-native-key="proposal-1106"
              >
                <div className={ui.className("proposal-1107", "card empty")} data-native-key="proposal-1107">
                  {ui.text(
                    "proposal-1108",
                    "No saved proposals yet. Use Save proposal on the New proposal tab.",
                  )}
                </div>
              </div>
              {ui.text("proposal-1109", "\n      ")}
            </section>
            {ui.text("proposal-1110", "\n\n      ")}
            {ui.text("proposal-1112", "\n      ")}
            <section
              id={"view-prices"}
              role={"tabpanel"}
              hidden={true}
              data-native-key="proposal-1113"
              onClick={(event) => ui.activate("proposal-1113", event)}
            >
              {ui.text("proposal-1114", "\n        ")}
              <div
                className={ui.className("proposal-1115", "section-head")}
                style={{ marginBottom: "12px" }}
                data-native-key="proposal-1115"
              >
                {ui.text("proposal-1116", "\n          ")}
                <div data-native-key="proposal-1117">
                  <h2 data-native-key="proposal-1118" onClick={(event) => ui.fold("proposal-1118", event)}>
                    {ui.text("proposal-1119", "Monthly prices")}
                  </h2>
                  <p data-native-key="proposal-1120">
                    {ui.text(
                      "proposal-1121",
                      "HPCL prices before GST, with the date each price took effect. Every proposal uses the latest months here, so add the new month when HPCL notifies it.",
                    )}
                  </p>
                </div>
                {ui.text("proposal-1122", "\n          ")}
                <div className={ui.className("proposal-1123", "actions")} data-native-key="proposal-1123">
                  <button
                    className={ui.className("proposal-1124", "btn")}
                    type={"button"}
                    id={"addMonth"}
                    data-native-key="proposal-1124"
                    onClick={(event) => ui.activate("proposal-1124", event)}
                  >
                    {ui.text("proposal-1125", "Add next month")}
                  </button>
                  <button
                    className={ui.className("proposal-1126", "btn primary")}
                    type={"button"}
                    id={"savePrices"}
                    data-native-key="proposal-1126"
                    onClick={(event) => ui.activate("proposal-1126", event)}
                  >
                    {ui.text("proposal-1127", "Save prices")}
                  </button>
                </div>
                {ui.text("proposal-1128", "\n        ")}
              </div>
              {ui.text("proposal-1129", "\n        ")}
              <div className={ui.className("proposal-1130", "tablewrap")} data-native-key="proposal-1130">
                {ui.text("proposal-1131", "\n          ")}
                <table
                  className={ui.className("proposal-1132", "grid-t")}
                  id={"priceTable"}
                  data-native-key="proposal-1132"
                >
                  {ui.text("proposal-1133", "\n            ")}
                  <thead data-native-key="proposal-1134">
                    <tr
                      data-native-key="proposal-1135"
                      onClick={(event) => ui.activate("proposal-1135", event)}
                    >
                      <th
                        style={{ width: "170px" }}
                        data-native-key="proposal-1136"
                        onClick={(event) => ui.activate("proposal-1136", event)}
                      >
                        {ui.text("proposal-1137", "Month")}
                      </th>
                      <th
                        style={{ width: "170px" }}
                        data-native-key="proposal-1138"
                        onClick={(event) => ui.activate("proposal-1138", event)}
                      >
                        {ui.text("proposal-1139", "Price date")}
                      </th>
                      <th
                        data-native-key="proposal-1140"
                        onClick={(event) => ui.activate("proposal-1140", event)}
                      >
                        {ui.text("proposal-1141", "Furnace oil ₹/L")}
                      </th>
                      <th
                        data-native-key="proposal-1142"
                        onClick={(event) => ui.activate("proposal-1142", event)}
                      >
                        {ui.text("proposal-1143", "LDO ₹/L")}
                      </th>
                      <th
                        data-native-key="proposal-1144"
                        onClick={(event) => ui.activate("proposal-1144", event)}
                      >
                        {ui.text("proposal-1145", "HSD ₹/L")}
                      </th>
                      <th
                        data-native-key="proposal-1146"
                        onClick={(event) => ui.activate("proposal-1146", event)}
                      >
                        {ui.text("proposal-1147", "LPG ₹/kg (HPCL)")}
                      </th>
                      <th
                        style={{ width: "70px" }}
                        data-native-key="proposal-1148"
                        onClick={(event) => ui.activate("proposal-1148", event)}
                      ></th>
                    </tr>
                  </thead>
                  {ui.text("proposal-1149", "\n            ")}
                  <tbody data-native-key="proposal-1150">
                    {ui.rows(
                      "proposal-1150",
                      <>
                        {ui.visible("proposal-1151") && (
                          <tr
                            data-month={"2026-09"}
                            data-native-key="proposal-1151"
                            onClick={(event) => ui.activate("proposal-1151", event)}
                          >
                            <td data-native-key="proposal-1152">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-1153"
                                value={ui.value("proposal-1153", "")}
                                onChange={(event) => ui.change("proposal-1153", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1154">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date September 2026"}
                                data-native-key="proposal-1155"
                                value={ui.value("proposal-1155", "")}
                                onChange={(event) => ui.change("proposal-1155", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1156">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price September 2026"}
                                data-native-key="proposal-1157"
                                value={ui.value("proposal-1157", "")}
                                onChange={(event) => ui.change("proposal-1157", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1158">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price September 2026"}
                                data-native-key="proposal-1159"
                                value={ui.value("proposal-1159", "")}
                                onChange={(event) => ui.change("proposal-1159", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1160">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price September 2026"}
                                className={ui.className("proposal-1161", "missing")}
                                data-native-key="proposal-1161"
                                value={ui.value("proposal-1161", "")}
                                onChange={(event) => ui.change("proposal-1161", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1162">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price September 2026"}
                                data-native-key="proposal-1163"
                                value={ui.value("proposal-1163", "")}
                                onChange={(event) => ui.change("proposal-1163", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1164">
                              <button
                                type={"button"}
                                className={ui.className("proposal-1165", "btn small ghost danger")}
                                data-del={"2026-09"}
                                data-native-key="proposal-1165"
                                onClick={(event) => ui.activate("proposal-1165", event)}
                              >
                                {ui.text("proposal-1166", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-1167") && (
                          <tr
                            data-month={"2026-08"}
                            data-native-key="proposal-1167"
                            onClick={(event) => ui.activate("proposal-1167", event)}
                          >
                            <td data-native-key="proposal-1168">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-1169"
                                value={ui.value("proposal-1169", "")}
                                onChange={(event) => ui.change("proposal-1169", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1170">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date August 2026"}
                                data-native-key="proposal-1171"
                                value={ui.value("proposal-1171", "")}
                                onChange={(event) => ui.change("proposal-1171", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1172">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price August 2026"}
                                data-native-key="proposal-1173"
                                value={ui.value("proposal-1173", "")}
                                onChange={(event) => ui.change("proposal-1173", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1174">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price August 2026"}
                                data-native-key="proposal-1175"
                                value={ui.value("proposal-1175", "")}
                                onChange={(event) => ui.change("proposal-1175", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1176">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price August 2026"}
                                className={ui.className("proposal-1177", "missing")}
                                data-native-key="proposal-1177"
                                value={ui.value("proposal-1177", "")}
                                onChange={(event) => ui.change("proposal-1177", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1178">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price August 2026"}
                                data-native-key="proposal-1179"
                                value={ui.value("proposal-1179", "")}
                                onChange={(event) => ui.change("proposal-1179", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1180">
                              <button
                                type={"button"}
                                className={ui.className("proposal-1181", "btn small ghost danger")}
                                data-del={"2026-08"}
                                data-native-key="proposal-1181"
                                onClick={(event) => ui.activate("proposal-1181", event)}
                              >
                                {ui.text("proposal-1182", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-1183") && (
                          <tr
                            data-month={"2026-07"}
                            data-native-key="proposal-1183"
                            onClick={(event) => ui.activate("proposal-1183", event)}
                          >
                            <td data-native-key="proposal-1184">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-1185"
                                value={ui.value("proposal-1185", "")}
                                onChange={(event) => ui.change("proposal-1185", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1186">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date July 2026"}
                                data-native-key="proposal-1187"
                                value={ui.value("proposal-1187", "")}
                                onChange={(event) => ui.change("proposal-1187", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1188">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price July 2026"}
                                data-native-key="proposal-1189"
                                value={ui.value("proposal-1189", "")}
                                onChange={(event) => ui.change("proposal-1189", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1190">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price July 2026"}
                                data-native-key="proposal-1191"
                                value={ui.value("proposal-1191", "")}
                                onChange={(event) => ui.change("proposal-1191", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1192">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price July 2026"}
                                className={ui.className("proposal-1193", "missing")}
                                data-native-key="proposal-1193"
                                value={ui.value("proposal-1193", "")}
                                onChange={(event) => ui.change("proposal-1193", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1194">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price July 2026"}
                                data-native-key="proposal-1195"
                                value={ui.value("proposal-1195", "")}
                                onChange={(event) => ui.change("proposal-1195", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1196">
                              <button
                                type={"button"}
                                className={ui.className("proposal-1197", "btn small ghost danger")}
                                data-del={"2026-07"}
                                data-native-key="proposal-1197"
                                onClick={(event) => ui.activate("proposal-1197", event)}
                              >
                                {ui.text("proposal-1198", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-1199") && (
                          <tr
                            data-month={"2026-06"}
                            data-native-key="proposal-1199"
                            onClick={(event) => ui.activate("proposal-1199", event)}
                          >
                            <td data-native-key="proposal-1200">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-1201"
                                value={ui.value("proposal-1201", "")}
                                onChange={(event) => ui.change("proposal-1201", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1202">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date June 2026"}
                                data-native-key="proposal-1203"
                                value={ui.value("proposal-1203", "")}
                                onChange={(event) => ui.change("proposal-1203", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1204">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price June 2026"}
                                data-native-key="proposal-1205"
                                value={ui.value("proposal-1205", "")}
                                onChange={(event) => ui.change("proposal-1205", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1206">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price June 2026"}
                                data-native-key="proposal-1207"
                                value={ui.value("proposal-1207", "")}
                                onChange={(event) => ui.change("proposal-1207", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1208">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price June 2026"}
                                className={ui.className("proposal-1209", "missing")}
                                data-native-key="proposal-1209"
                                value={ui.value("proposal-1209", "")}
                                onChange={(event) => ui.change("proposal-1209", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1210">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price June 2026"}
                                data-native-key="proposal-1211"
                                value={ui.value("proposal-1211", "")}
                                onChange={(event) => ui.change("proposal-1211", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1212">
                              <button
                                type={"button"}
                                className={ui.className("proposal-1213", "btn small ghost danger")}
                                data-del={"2026-06"}
                                data-native-key="proposal-1213"
                                onClick={(event) => ui.activate("proposal-1213", event)}
                              >
                                {ui.text("proposal-1214", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-1215") && (
                          <tr
                            data-month={"2026-05"}
                            data-native-key="proposal-1215"
                            onClick={(event) => ui.activate("proposal-1215", event)}
                          >
                            <td data-native-key="proposal-1216">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-1217"
                                value={ui.value("proposal-1217", "")}
                                onChange={(event) => ui.change("proposal-1217", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1218">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date May 2026"}
                                data-native-key="proposal-1219"
                                value={ui.value("proposal-1219", "")}
                                onChange={(event) => ui.change("proposal-1219", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1220">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price May 2026"}
                                data-native-key="proposal-1221"
                                value={ui.value("proposal-1221", "")}
                                onChange={(event) => ui.change("proposal-1221", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1222">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price May 2026"}
                                data-native-key="proposal-1223"
                                value={ui.value("proposal-1223", "")}
                                onChange={(event) => ui.change("proposal-1223", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1224">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price May 2026"}
                                className={ui.className("proposal-1225", "missing")}
                                data-native-key="proposal-1225"
                                value={ui.value("proposal-1225", "")}
                                onChange={(event) => ui.change("proposal-1225", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1226">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price May 2026"}
                                data-native-key="proposal-1227"
                                value={ui.value("proposal-1227", "")}
                                onChange={(event) => ui.change("proposal-1227", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1228">
                              <button
                                type={"button"}
                                className={ui.className("proposal-1229", "btn small ghost danger")}
                                data-del={"2026-05"}
                                data-native-key="proposal-1229"
                                onClick={(event) => ui.activate("proposal-1229", event)}
                              >
                                {ui.text("proposal-1230", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-1231") && (
                          <tr
                            data-month={"2026-04"}
                            data-native-key="proposal-1231"
                            onClick={(event) => ui.activate("proposal-1231", event)}
                          >
                            <td data-native-key="proposal-1232">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-1233"
                                value={ui.value("proposal-1233", "")}
                                onChange={(event) => ui.change("proposal-1233", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1234">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date April 2026"}
                                data-native-key="proposal-1235"
                                value={ui.value("proposal-1235", "")}
                                onChange={(event) => ui.change("proposal-1235", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1236">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price April 2026"}
                                data-native-key="proposal-1237"
                                value={ui.value("proposal-1237", "")}
                                onChange={(event) => ui.change("proposal-1237", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1238">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price April 2026"}
                                data-native-key="proposal-1239"
                                value={ui.value("proposal-1239", "")}
                                onChange={(event) => ui.change("proposal-1239", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1240">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price April 2026"}
                                className={ui.className("proposal-1241", "missing")}
                                data-native-key="proposal-1241"
                                value={ui.value("proposal-1241", "")}
                                onChange={(event) => ui.change("proposal-1241", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1242">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price April 2026"}
                                data-native-key="proposal-1243"
                                value={ui.value("proposal-1243", "")}
                                onChange={(event) => ui.change("proposal-1243", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1244">
                              <button
                                type={"button"}
                                className={ui.className("proposal-1245", "btn small ghost danger")}
                                data-del={"2026-04"}
                                data-native-key="proposal-1245"
                                onClick={(event) => ui.activate("proposal-1245", event)}
                              >
                                {ui.text("proposal-1246", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-1247") && (
                          <tr
                            data-month={"2026-03"}
                            data-native-key="proposal-1247"
                            onClick={(event) => ui.activate("proposal-1247", event)}
                          >
                            <td data-native-key="proposal-1248">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-1249"
                                value={ui.value("proposal-1249", "")}
                                onChange={(event) => ui.change("proposal-1249", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1250">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date March 2026"}
                                data-native-key="proposal-1251"
                                value={ui.value("proposal-1251", "")}
                                onChange={(event) => ui.change("proposal-1251", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1252">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price March 2026"}
                                data-native-key="proposal-1253"
                                value={ui.value("proposal-1253", "")}
                                onChange={(event) => ui.change("proposal-1253", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1254">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price March 2026"}
                                data-native-key="proposal-1255"
                                value={ui.value("proposal-1255", "")}
                                onChange={(event) => ui.change("proposal-1255", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1256">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price March 2026"}
                                className={ui.className("proposal-1257", "missing")}
                                data-native-key="proposal-1257"
                                value={ui.value("proposal-1257", "")}
                                onChange={(event) => ui.change("proposal-1257", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1258">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price March 2026"}
                                data-native-key="proposal-1259"
                                value={ui.value("proposal-1259", "")}
                                onChange={(event) => ui.change("proposal-1259", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1260">
                              <button
                                type={"button"}
                                className={ui.className("proposal-1261", "btn small ghost danger")}
                                data-del={"2026-03"}
                                data-native-key="proposal-1261"
                                onClick={(event) => ui.activate("proposal-1261", event)}
                              >
                                {ui.text("proposal-1262", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-1263") && (
                          <tr
                            data-month={"2026-02"}
                            data-native-key="proposal-1263"
                            onClick={(event) => ui.activate("proposal-1263", event)}
                          >
                            <td data-native-key="proposal-1264">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-1265"
                                value={ui.value("proposal-1265", "")}
                                onChange={(event) => ui.change("proposal-1265", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1266">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date February 2026"}
                                data-native-key="proposal-1267"
                                value={ui.value("proposal-1267", "")}
                                onChange={(event) => ui.change("proposal-1267", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1268">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price February 2026"}
                                data-native-key="proposal-1269"
                                value={ui.value("proposal-1269", "")}
                                onChange={(event) => ui.change("proposal-1269", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1270">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price February 2026"}
                                data-native-key="proposal-1271"
                                value={ui.value("proposal-1271", "")}
                                onChange={(event) => ui.change("proposal-1271", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1272">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price February 2026"}
                                className={ui.className("proposal-1273", "missing")}
                                data-native-key="proposal-1273"
                                value={ui.value("proposal-1273", "")}
                                onChange={(event) => ui.change("proposal-1273", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1274">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price February 2026"}
                                data-native-key="proposal-1275"
                                value={ui.value("proposal-1275", "")}
                                onChange={(event) => ui.change("proposal-1275", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1276">
                              <button
                                type={"button"}
                                className={ui.className("proposal-1277", "btn small ghost danger")}
                                data-del={"2026-02"}
                                data-native-key="proposal-1277"
                                onClick={(event) => ui.activate("proposal-1277", event)}
                              >
                                {ui.text("proposal-1278", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-1279") && (
                          <tr
                            data-month={"2026-01"}
                            data-native-key="proposal-1279"
                            onClick={(event) => ui.activate("proposal-1279", event)}
                          >
                            <td data-native-key="proposal-1280">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-1281"
                                value={ui.value("proposal-1281", "")}
                                onChange={(event) => ui.change("proposal-1281", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1282">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date January 2026"}
                                data-native-key="proposal-1283"
                                value={ui.value("proposal-1283", "")}
                                onChange={(event) => ui.change("proposal-1283", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1284">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price January 2026"}
                                data-native-key="proposal-1285"
                                value={ui.value("proposal-1285", "")}
                                onChange={(event) => ui.change("proposal-1285", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1286">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price January 2026"}
                                data-native-key="proposal-1287"
                                value={ui.value("proposal-1287", "")}
                                onChange={(event) => ui.change("proposal-1287", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1288">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price January 2026"}
                                className={ui.className("proposal-1289", "missing")}
                                data-native-key="proposal-1289"
                                value={ui.value("proposal-1289", "")}
                                onChange={(event) => ui.change("proposal-1289", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1290">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price January 2026"}
                                data-native-key="proposal-1291"
                                value={ui.value("proposal-1291", "")}
                                onChange={(event) => ui.change("proposal-1291", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1292">
                              <button
                                type={"button"}
                                className={ui.className("proposal-1293", "btn small ghost danger")}
                                data-del={"2026-01"}
                                data-native-key="proposal-1293"
                                onClick={(event) => ui.activate("proposal-1293", event)}
                              >
                                {ui.text("proposal-1294", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-1295") && (
                          <tr
                            data-month={"2025-12"}
                            data-native-key="proposal-1295"
                            onClick={(event) => ui.activate("proposal-1295", event)}
                          >
                            <td data-native-key="proposal-1296">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-1297"
                                value={ui.value("proposal-1297", "")}
                                onChange={(event) => ui.change("proposal-1297", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1298">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date December 2025"}
                                data-native-key="proposal-1299"
                                value={ui.value("proposal-1299", "")}
                                onChange={(event) => ui.change("proposal-1299", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1300">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price December 2025"}
                                data-native-key="proposal-1301"
                                value={ui.value("proposal-1301", "")}
                                onChange={(event) => ui.change("proposal-1301", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1302">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price December 2025"}
                                data-native-key="proposal-1303"
                                value={ui.value("proposal-1303", "")}
                                onChange={(event) => ui.change("proposal-1303", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1304">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price December 2025"}
                                className={ui.className("proposal-1305", "missing")}
                                data-native-key="proposal-1305"
                                value={ui.value("proposal-1305", "")}
                                onChange={(event) => ui.change("proposal-1305", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1306">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price December 2025"}
                                data-native-key="proposal-1307"
                                value={ui.value("proposal-1307", "")}
                                onChange={(event) => ui.change("proposal-1307", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1308">
                              <button
                                type={"button"}
                                className={ui.className("proposal-1309", "btn small ghost danger")}
                                data-del={"2025-12"}
                                data-native-key="proposal-1309"
                                onClick={(event) => ui.activate("proposal-1309", event)}
                              >
                                {ui.text("proposal-1310", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-1311") && (
                          <tr
                            data-month={"2025-11"}
                            data-native-key="proposal-1311"
                            onClick={(event) => ui.activate("proposal-1311", event)}
                          >
                            <td data-native-key="proposal-1312">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-1313"
                                value={ui.value("proposal-1313", "")}
                                onChange={(event) => ui.change("proposal-1313", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1314">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date November 2025"}
                                data-native-key="proposal-1315"
                                value={ui.value("proposal-1315", "")}
                                onChange={(event) => ui.change("proposal-1315", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1316">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price November 2025"}
                                data-native-key="proposal-1317"
                                value={ui.value("proposal-1317", "")}
                                onChange={(event) => ui.change("proposal-1317", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1318">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price November 2025"}
                                data-native-key="proposal-1319"
                                value={ui.value("proposal-1319", "")}
                                onChange={(event) => ui.change("proposal-1319", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1320">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price November 2025"}
                                className={ui.className("proposal-1321", "missing")}
                                data-native-key="proposal-1321"
                                value={ui.value("proposal-1321", "")}
                                onChange={(event) => ui.change("proposal-1321", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1322">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price November 2025"}
                                data-native-key="proposal-1323"
                                value={ui.value("proposal-1323", "")}
                                onChange={(event) => ui.change("proposal-1323", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1324">
                              <button
                                type={"button"}
                                className={ui.className("proposal-1325", "btn small ghost danger")}
                                data-del={"2025-11"}
                                data-native-key="proposal-1325"
                                onClick={(event) => ui.activate("proposal-1325", event)}
                              >
                                {ui.text("proposal-1326", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-1327") && (
                          <tr
                            data-month={"2025-10"}
                            data-native-key="proposal-1327"
                            onClick={(event) => ui.activate("proposal-1327", event)}
                          >
                            <td data-native-key="proposal-1328">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-1329"
                                value={ui.value("proposal-1329", "")}
                                onChange={(event) => ui.change("proposal-1329", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1330">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date October 2025"}
                                data-native-key="proposal-1331"
                                value={ui.value("proposal-1331", "")}
                                onChange={(event) => ui.change("proposal-1331", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1332">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price October 2025"}
                                data-native-key="proposal-1333"
                                value={ui.value("proposal-1333", "")}
                                onChange={(event) => ui.change("proposal-1333", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1334">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price October 2025"}
                                data-native-key="proposal-1335"
                                value={ui.value("proposal-1335", "")}
                                onChange={(event) => ui.change("proposal-1335", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1336">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price October 2025"}
                                className={ui.className("proposal-1337", "missing")}
                                data-native-key="proposal-1337"
                                value={ui.value("proposal-1337", "")}
                                onChange={(event) => ui.change("proposal-1337", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1338">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price October 2025"}
                                data-native-key="proposal-1339"
                                value={ui.value("proposal-1339", "")}
                                onChange={(event) => ui.change("proposal-1339", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1340">
                              <button
                                type={"button"}
                                className={ui.className("proposal-1341", "btn small ghost danger")}
                                data-del={"2025-10"}
                                data-native-key="proposal-1341"
                                onClick={(event) => ui.activate("proposal-1341", event)}
                              >
                                {ui.text("proposal-1342", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-1343") && (
                          <tr
                            data-month={"2025-09"}
                            data-native-key="proposal-1343"
                            onClick={(event) => ui.activate("proposal-1343", event)}
                          >
                            <td data-native-key="proposal-1344">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-1345"
                                value={ui.value("proposal-1345", "")}
                                onChange={(event) => ui.change("proposal-1345", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1346">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date September 2025"}
                                data-native-key="proposal-1347"
                                value={ui.value("proposal-1347", "")}
                                onChange={(event) => ui.change("proposal-1347", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1348">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price September 2025"}
                                data-native-key="proposal-1349"
                                value={ui.value("proposal-1349", "")}
                                onChange={(event) => ui.change("proposal-1349", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1350">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price September 2025"}
                                data-native-key="proposal-1351"
                                value={ui.value("proposal-1351", "")}
                                onChange={(event) => ui.change("proposal-1351", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1352">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price September 2025"}
                                className={ui.className("proposal-1353", "missing")}
                                data-native-key="proposal-1353"
                                value={ui.value("proposal-1353", "")}
                                onChange={(event) => ui.change("proposal-1353", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1354">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price September 2025"}
                                data-native-key="proposal-1355"
                                value={ui.value("proposal-1355", "")}
                                onChange={(event) => ui.change("proposal-1355", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1356">
                              <button
                                type={"button"}
                                className={ui.className("proposal-1357", "btn small ghost danger")}
                                data-del={"2025-09"}
                                data-native-key="proposal-1357"
                                onClick={(event) => ui.activate("proposal-1357", event)}
                              >
                                {ui.text("proposal-1358", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-1359") && (
                          <tr
                            data-month={"2025-08"}
                            data-native-key="proposal-1359"
                            onClick={(event) => ui.activate("proposal-1359", event)}
                          >
                            <td data-native-key="proposal-1360">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-1361"
                                value={ui.value("proposal-1361", "")}
                                onChange={(event) => ui.change("proposal-1361", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1362">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date August 2025"}
                                data-native-key="proposal-1363"
                                value={ui.value("proposal-1363", "")}
                                onChange={(event) => ui.change("proposal-1363", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1364">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price August 2025"}
                                data-native-key="proposal-1365"
                                value={ui.value("proposal-1365", "")}
                                onChange={(event) => ui.change("proposal-1365", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1366">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price August 2025"}
                                data-native-key="proposal-1367"
                                value={ui.value("proposal-1367", "")}
                                onChange={(event) => ui.change("proposal-1367", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1368">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price August 2025"}
                                className={ui.className("proposal-1369", "missing")}
                                data-native-key="proposal-1369"
                                value={ui.value("proposal-1369", "")}
                                onChange={(event) => ui.change("proposal-1369", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1370">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price August 2025"}
                                data-native-key="proposal-1371"
                                value={ui.value("proposal-1371", "")}
                                onChange={(event) => ui.change("proposal-1371", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1372">
                              <button
                                type={"button"}
                                className={ui.className("proposal-1373", "btn small ghost danger")}
                                data-del={"2025-08"}
                                data-native-key="proposal-1373"
                                onClick={(event) => ui.activate("proposal-1373", event)}
                              >
                                {ui.text("proposal-1374", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-1375") && (
                          <tr
                            data-month={"2025-07"}
                            data-native-key="proposal-1375"
                            onClick={(event) => ui.activate("proposal-1375", event)}
                          >
                            <td data-native-key="proposal-1376">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-1377"
                                value={ui.value("proposal-1377", "")}
                                onChange={(event) => ui.change("proposal-1377", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1378">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date July 2025"}
                                data-native-key="proposal-1379"
                                value={ui.value("proposal-1379", "")}
                                onChange={(event) => ui.change("proposal-1379", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1380">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price July 2025"}
                                data-native-key="proposal-1381"
                                value={ui.value("proposal-1381", "")}
                                onChange={(event) => ui.change("proposal-1381", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1382">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price July 2025"}
                                data-native-key="proposal-1383"
                                value={ui.value("proposal-1383", "")}
                                onChange={(event) => ui.change("proposal-1383", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1384">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price July 2025"}
                                className={ui.className("proposal-1385", "missing")}
                                data-native-key="proposal-1385"
                                value={ui.value("proposal-1385", "")}
                                onChange={(event) => ui.change("proposal-1385", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1386">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price July 2025"}
                                data-native-key="proposal-1387"
                                value={ui.value("proposal-1387", "")}
                                onChange={(event) => ui.change("proposal-1387", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1388">
                              <button
                                type={"button"}
                                className={ui.className("proposal-1389", "btn small ghost danger")}
                                data-del={"2025-07"}
                                data-native-key="proposal-1389"
                                onClick={(event) => ui.activate("proposal-1389", event)}
                              >
                                {ui.text("proposal-1390", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-1391") && (
                          <tr
                            data-month={"2025-06"}
                            data-native-key="proposal-1391"
                            onClick={(event) => ui.activate("proposal-1391", event)}
                          >
                            <td data-native-key="proposal-1392">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-1393"
                                value={ui.value("proposal-1393", "")}
                                onChange={(event) => ui.change("proposal-1393", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1394">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date June 2025"}
                                data-native-key="proposal-1395"
                                value={ui.value("proposal-1395", "")}
                                onChange={(event) => ui.change("proposal-1395", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1396">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price June 2025"}
                                data-native-key="proposal-1397"
                                value={ui.value("proposal-1397", "")}
                                onChange={(event) => ui.change("proposal-1397", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1398">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price June 2025"}
                                data-native-key="proposal-1399"
                                value={ui.value("proposal-1399", "")}
                                onChange={(event) => ui.change("proposal-1399", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1400">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price June 2025"}
                                className={ui.className("proposal-1401", "missing")}
                                data-native-key="proposal-1401"
                                value={ui.value("proposal-1401", "")}
                                onChange={(event) => ui.change("proposal-1401", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1402">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price June 2025"}
                                data-native-key="proposal-1403"
                                value={ui.value("proposal-1403", "")}
                                onChange={(event) => ui.change("proposal-1403", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1404">
                              <button
                                type={"button"}
                                className={ui.className("proposal-1405", "btn small ghost danger")}
                                data-del={"2025-06"}
                                data-native-key="proposal-1405"
                                onClick={(event) => ui.activate("proposal-1405", event)}
                              >
                                {ui.text("proposal-1406", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-1407") && (
                          <tr
                            data-month={"2025-05"}
                            data-native-key="proposal-1407"
                            onClick={(event) => ui.activate("proposal-1407", event)}
                          >
                            <td data-native-key="proposal-1408">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-1409"
                                value={ui.value("proposal-1409", "")}
                                onChange={(event) => ui.change("proposal-1409", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1410">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date May 2025"}
                                data-native-key="proposal-1411"
                                value={ui.value("proposal-1411", "")}
                                onChange={(event) => ui.change("proposal-1411", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1412">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price May 2025"}
                                data-native-key="proposal-1413"
                                value={ui.value("proposal-1413", "")}
                                onChange={(event) => ui.change("proposal-1413", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1414">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price May 2025"}
                                data-native-key="proposal-1415"
                                value={ui.value("proposal-1415", "")}
                                onChange={(event) => ui.change("proposal-1415", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1416">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price May 2025"}
                                className={ui.className("proposal-1417", "missing")}
                                data-native-key="proposal-1417"
                                value={ui.value("proposal-1417", "")}
                                onChange={(event) => ui.change("proposal-1417", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1418">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price May 2025"}
                                data-native-key="proposal-1419"
                                value={ui.value("proposal-1419", "")}
                                onChange={(event) => ui.change("proposal-1419", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1420">
                              <button
                                type={"button"}
                                className={ui.className("proposal-1421", "btn small ghost danger")}
                                data-del={"2025-05"}
                                data-native-key="proposal-1421"
                                onClick={(event) => ui.activate("proposal-1421", event)}
                              >
                                {ui.text("proposal-1422", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-1423") && (
                          <tr
                            data-month={"2025-04"}
                            data-native-key="proposal-1423"
                            onClick={(event) => ui.activate("proposal-1423", event)}
                          >
                            <td data-native-key="proposal-1424">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-1425"
                                value={ui.value("proposal-1425", "")}
                                onChange={(event) => ui.change("proposal-1425", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1426">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date April 2025"}
                                data-native-key="proposal-1427"
                                value={ui.value("proposal-1427", "")}
                                onChange={(event) => ui.change("proposal-1427", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1428">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price April 2025"}
                                data-native-key="proposal-1429"
                                value={ui.value("proposal-1429", "")}
                                onChange={(event) => ui.change("proposal-1429", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1430">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price April 2025"}
                                data-native-key="proposal-1431"
                                value={ui.value("proposal-1431", "")}
                                onChange={(event) => ui.change("proposal-1431", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1432">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price April 2025"}
                                className={ui.className("proposal-1433", "missing")}
                                data-native-key="proposal-1433"
                                value={ui.value("proposal-1433", "")}
                                onChange={(event) => ui.change("proposal-1433", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1434">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price April 2025"}
                                data-native-key="proposal-1435"
                                value={ui.value("proposal-1435", "")}
                                onChange={(event) => ui.change("proposal-1435", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1436">
                              <button
                                type={"button"}
                                className={ui.className("proposal-1437", "btn small ghost danger")}
                                data-del={"2025-04"}
                                data-native-key="proposal-1437"
                                onClick={(event) => ui.activate("proposal-1437", event)}
                              >
                                {ui.text("proposal-1438", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("proposal-1439") && (
                          <tr
                            data-month={"2025-03"}
                            data-native-key="proposal-1439"
                            onClick={(event) => ui.activate("proposal-1439", event)}
                          >
                            <td data-native-key="proposal-1440">
                              <input
                                type={"month"}
                                data-k={"month"}
                                aria-label={"Month"}
                                data-native-key="proposal-1441"
                                value={ui.value("proposal-1441", "")}
                                onChange={(event) => ui.change("proposal-1441", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1442">
                              <input
                                type={"date"}
                                data-k={"date"}
                                aria-label={"Price date March 2025"}
                                data-native-key="proposal-1443"
                                value={ui.value("proposal-1443", "")}
                                onChange={(event) => ui.change("proposal-1443", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1444">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"FO"}
                                aria-label={"FO price March 2025"}
                                data-native-key="proposal-1445"
                                value={ui.value("proposal-1445", "")}
                                onChange={(event) => ui.change("proposal-1445", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1446">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LDO"}
                                aria-label={"LDO price March 2025"}
                                data-native-key="proposal-1447"
                                value={ui.value("proposal-1447", "")}
                                onChange={(event) => ui.change("proposal-1447", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1448">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"HSD"}
                                aria-label={"HSD price March 2025"}
                                className={ui.className("proposal-1449", "missing")}
                                data-native-key="proposal-1449"
                                value={ui.value("proposal-1449", "")}
                                onChange={(event) => ui.change("proposal-1449", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1450">
                              <input
                                type={"number"}
                                step={"0.01"}
                                inputMode={"decimal"}
                                data-k={"LPG"}
                                aria-label={"LPG price March 2025"}
                                data-native-key="proposal-1451"
                                value={ui.value("proposal-1451", "")}
                                onChange={(event) => ui.change("proposal-1451", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="proposal-1452">
                              <button
                                type={"button"}
                                className={ui.className("proposal-1453", "btn small ghost danger")}
                                data-del={"2025-03"}
                                data-native-key="proposal-1453"
                                onClick={(event) => ui.activate("proposal-1453", event)}
                              >
                                {ui.text("proposal-1454", "Remove")}
                              </button>
                            </td>
                          </tr>
                        )}
                      </>,
                    )}
                  </tbody>
                  {ui.text("proposal-1455", "\n          ")}
                </table>
                {ui.text("proposal-1456", "\n        ")}
              </div>
              {ui.text("proposal-1457", "\n        ")}
              <p
                className={ui.className("proposal-1458", "hint")}
                id={"priceNote"}
                style={{ margin: "8px 2px 0" }}
                data-native-key="proposal-1458"
              >
                {ui.text(
                  "proposal-1459",
                  "Built-in prices (Mar-25 to Sep-26). Save after editing to keep your changes.",
                )}
              </p>
              {ui.text("proposal-1460", "\n        ")}
              <div
                className={ui.className("proposal-1461", "section-head")}
                style={{ margin: "26px 0 12px" }}
                data-native-key="proposal-1461"
              >
                {ui.text("proposal-1462", "\n          ")}
                <div data-native-key="proposal-1463">
                  <h2 data-native-key="proposal-1464" onClick={(event) => ui.fold("proposal-1464", event)}>
                    {ui.text("proposal-1465", "Calculation settings")}
                  </h2>
                  <p data-native-key="proposal-1466">
                    {ui.text(
                      "proposal-1467",
                      "Used by every proposal. Conversion factor = kg of LPG that replaces one litre of the fuel.",
                    )}
                  </p>
                </div>
                {ui.text("proposal-1468", "\n          ")}
                <div className={ui.className("proposal-1469", "actions")} data-native-key="proposal-1469">
                  <button
                    className={ui.className("proposal-1470", "btn")}
                    type={"button"}
                    id={"resetSettings"}
                    data-native-key="proposal-1470"
                    onClick={(event) => ui.activate("proposal-1470", event)}
                  >
                    {ui.text("proposal-1471", "Reset to defaults")}
                  </button>
                  <button
                    className={ui.className("proposal-1472", "btn primary")}
                    type={"button"}
                    id={"saveSettings"}
                    data-native-key="proposal-1472"
                    onClick={(event) => ui.activate("proposal-1472", event)}
                  >
                    {ui.text("proposal-1473", "Save settings")}
                  </button>
                </div>
                {ui.text("proposal-1474", "\n        ")}
              </div>
              {ui.text("proposal-1475", "\n        ")}
              <div
                className={ui.className("proposal-1476", "card")}
                style={{ padding: "16px 18px" }}
                data-native-key="proposal-1476"
              >
                <div
                  className={ui.className("proposal-1477", "settings")}
                  id={"settingsGrid"}
                  data-native-key="proposal-1477"
                >
                  <label className={ui.className("proposal-1478", "f")} data-native-key="proposal-1478">
                    <span data-native-key="proposal-1479">
                      {ui.text("proposal-1480", "Factor, furnace oil")}
                    </span>
                    <input
                      type={"number"}
                      step={"any"}
                      data-key={"factor.FO"}
                      id={"set-factor-FO"}
                      data-native-key="proposal-1481"
                      value={ui.value("proposal-1481", "")}
                      onChange={(event) => ui.change("proposal-1481", event.target.value, event)}
                    />
                  </label>
                  <label className={ui.className("proposal-1482", "f")} data-native-key="proposal-1482">
                    <span data-native-key="proposal-1483">{ui.text("proposal-1484", "Factor, LDO")}</span>
                    <input
                      type={"number"}
                      step={"any"}
                      data-key={"factor.LDO"}
                      id={"set-factor-LDO"}
                      data-native-key="proposal-1485"
                      value={ui.value("proposal-1485", "")}
                      onChange={(event) => ui.change("proposal-1485", event.target.value, event)}
                    />
                  </label>
                  <label className={ui.className("proposal-1486", "f")} data-native-key="proposal-1486">
                    <span data-native-key="proposal-1487">{ui.text("proposal-1488", "Factor, HSD")}</span>
                    <input
                      type={"number"}
                      step={"any"}
                      data-key={"factor.HSD"}
                      id={"set-factor-HSD"}
                      data-native-key="proposal-1489"
                      value={ui.value("proposal-1489", "")}
                      onChange={(event) => ui.change("proposal-1489", event.target.value, event)}
                    />
                  </label>
                  <label className={ui.className("proposal-1490", "f")} data-native-key="proposal-1490">
                    <span data-native-key="proposal-1491">
                      {ui.text("proposal-1492", "Factor, tyre oil")}
                    </span>
                    <input
                      type={"number"}
                      step={"any"}
                      data-key={"factor.TYRE"}
                      id={"set-factor-TYRE"}
                      data-native-key="proposal-1493"
                      value={ui.value("proposal-1493", "")}
                      onChange={(event) => ui.change("proposal-1493", event.target.value, event)}
                    />
                  </label>
                  <label className={ui.className("proposal-1494", "f")} data-native-key="proposal-1494">
                    <span data-native-key="proposal-1495">
                      {ui.text("proposal-1496", "Pre-heating FO, ₹/L")}
                    </span>
                    <input
                      type={"number"}
                      step={"any"}
                      data-key={"preheat.FO"}
                      id={"set-preheat-FO"}
                      data-native-key="proposal-1497"
                      value={ui.value("proposal-1497", "")}
                      onChange={(event) => ui.change("proposal-1497", event.target.value, event)}
                    />
                  </label>
                  <label className={ui.className("proposal-1498", "f")} data-native-key="proposal-1498">
                    <span data-native-key="proposal-1499">
                      {ui.text("proposal-1500", "Pre-heating LDO, ₹/L")}
                    </span>
                    <input
                      type={"number"}
                      step={"any"}
                      data-key={"preheat.LDO"}
                      id={"set-preheat-LDO"}
                      data-native-key="proposal-1501"
                      value={ui.value("proposal-1501", "")}
                      onChange={(event) => ui.change("proposal-1501", event.target.value, event)}
                    />
                  </label>
                  <label className={ui.className("proposal-1502", "f")} data-native-key="proposal-1502">
                    <span data-native-key="proposal-1503">
                      {ui.text("proposal-1504", "Pre-heating HSD, ₹/L")}
                    </span>
                    <input
                      type={"number"}
                      step={"any"}
                      data-key={"preheat.HSD"}
                      id={"set-preheat-HSD"}
                      data-native-key="proposal-1505"
                      value={ui.value("proposal-1505", "")}
                      onChange={(event) => ui.change("proposal-1505", event.target.value, event)}
                    />
                  </label>
                  <label className={ui.className("proposal-1506", "f")} data-native-key="proposal-1506">
                    <span data-native-key="proposal-1507">
                      {ui.text("proposal-1508", "Pre-heating tyre oil, ₹/L")}
                    </span>
                    <input
                      type={"number"}
                      step={"any"}
                      data-key={"preheat.TYRE"}
                      id={"set-preheat-TYRE"}
                      data-native-key="proposal-1509"
                      value={ui.value("proposal-1509", "")}
                      onChange={(event) => ui.change("proposal-1509", event.target.value, event)}
                    />
                  </label>
                  <label className={ui.className("proposal-1510", "f")} data-native-key="proposal-1510">
                    <span data-native-key="proposal-1511">
                      {ui.text("proposal-1512", "Liquid-fuel transport, ₹/L")}
                    </span>
                    <input
                      type={"number"}
                      step={"any"}
                      data-key={"transport"}
                      id={"set-transport"}
                      data-native-key="proposal-1513"
                      value={ui.value("proposal-1513", "")}
                      onChange={(event) => ui.change("proposal-1513", event.target.value, event)}
                    />
                  </label>
                  <label className={ui.className("proposal-1514", "f")} data-native-key="proposal-1514">
                    <span data-native-key="proposal-1515">
                      {ui.text("proposal-1516", "Maintenance loading, %")}
                    </span>
                    <input
                      type={"number"}
                      step={"any"}
                      data-key={"maintPct"}
                      id={"set-maintPct"}
                      data-native-key="proposal-1517"
                      value={ui.value("proposal-1517", "")}
                      onChange={(event) => ui.change("proposal-1517", event.target.value, event)}
                    />
                  </label>
                  <label className={ui.className("proposal-1518", "f")} data-native-key="proposal-1518">
                    <span data-native-key="proposal-1519">
                      {ui.text("proposal-1520", "Months in comparison")}
                    </span>
                    <input
                      type={"number"}
                      step={"any"}
                      data-key={"months"}
                      id={"set-months"}
                      data-native-key="proposal-1521"
                      value={ui.value("proposal-1521", "")}
                      onChange={(event) => ui.change("proposal-1521", event.target.value, event)}
                    />
                  </label>
                  <label className={ui.className("proposal-1522", "f")} data-native-key="proposal-1522">
                    <span data-native-key="proposal-1523">
                      {ui.text("proposal-1524", "Months at customer price")}
                    </span>
                    <input
                      type={"number"}
                      step={"any"}
                      data-key={"customerPriceMonths"}
                      id={"set-customerPriceMonths"}
                      data-native-key="proposal-1525"
                      value={ui.value("proposal-1525", "")}
                      onChange={(event) => ui.change("proposal-1525", event.target.value, event)}
                    />
                  </label>
                  <label className={ui.className("proposal-1526", "f")} data-native-key="proposal-1526">
                    <span data-native-key="proposal-1527">
                      {ui.text("proposal-1528", "Default LPG discount, ₹/kg")}
                    </span>
                    <input
                      type={"number"}
                      step={"any"}
                      data-key={"discount"}
                      id={"set-discount"}
                      data-native-key="proposal-1529"
                      value={ui.value("proposal-1529", "")}
                      onChange={(event) => ui.change("proposal-1529", event.target.value, event)}
                    />
                  </label>
                  <label className={ui.className("proposal-1530", "f")} data-native-key="proposal-1530">
                    <span data-native-key="proposal-1531">
                      {ui.text("proposal-1532", "Default installation days")}
                    </span>
                    <input
                      type={"number"}
                      step={"any"}
                      data-key={"installDays"}
                      id={"set-installDays"}
                      data-native-key="proposal-1533"
                      value={ui.value("proposal-1533", "")}
                      onChange={(event) => ui.change("proposal-1533", event.target.value, event)}
                    />
                  </label>
                </div>
              </div>
              {ui.text("proposal-1534", "\n      ")}
            </section>
            {ui.text("proposal-1535", "\n    ")}
          </div>
          {ui.text("proposal-1536", "\n  ")}
        </div>
        {ui.text("proposal-1537", "\n")}
      </div>
      {ui.text("proposal-1538", "\n")}
      <div
        className={ui.className("proposal-1539", "pick-wrap")}
        id={"itemPick"}
        hidden={true}
        data-native-key="proposal-1539"
      >
        {ui.text("proposal-1540", "\n  ")}
        <div
          className={ui.className("proposal-1541", "pick")}
          role={"dialog"}
          aria-label={"Items master"}
          data-native-key="proposal-1541"
          onClick={(event) => ui.activate("proposal-1541", event)}
        >
          {ui.text("proposal-1542", "\n    ")}
          <div className={ui.className("proposal-1543", "pick-head")} data-native-key="proposal-1543">
            <div data-native-key="proposal-1544">
              <b data-native-key="proposal-1545">{ui.text("proposal-1546", "Items master")}</b>
              <span
                className={ui.className("proposal-1547", "hint")}
                id={"pickMeta"}
                data-native-key="proposal-1547"
              >
                {ui.text("proposal-1548", "Zoho item master with vendor quotes, from Grid › Vendors › Items")}
              </span>
            </div>
            <button
              className={ui.className("proposal-1549", "btn small ghost")}
              type={"button"}
              id={"pickClose"}
              data-native-key="proposal-1549"
              onClick={(event) => ui.activate("proposal-1549", event)}
            >
              {ui.text("proposal-1550", "✕")}
            </button>
          </div>
          {ui.text("proposal-1551", "\n    ")}
          <input
            type={"search"}
            id={"pickQ"}
            placeholder={"Search item, SKU, category or vendor…"}
            autoComplete={"off"}
            data-native-key="proposal-1552"
            value={ui.value("proposal-1552", "")}
            onChange={(event) => ui.change("proposal-1552", event.target.value, event)}
          />
          {ui.text("proposal-1553", "\n    ")}
          <div
            className={ui.className("proposal-1554", "pick-list")}
            id={"pickList"}
            data-native-key="proposal-1554"
          ></div>
          {ui.text("proposal-1555", "\n    ")}
          <p
            className={ui.className("proposal-1556", "hint")}
            style={{ margin: "8px 0 0" }}
            data-native-key="proposal-1556"
          >
            {ui.text(
              "proposal-1557",
              "Picking an item adds a line to the equipment list at the vendor's L1 quote. Vendor names stay inside Grid — the customer's proposal shows only the item and the amount.",
            )}
          </p>
          {ui.text("proposal-1558", "\n  ")}
        </div>
        {ui.text("proposal-1559", "\n")}
      </div>
      {ui.text("proposal-1560", "\n")}
      <div
        className={ui.className("proposal-1561", "toast")}
        id={"toast"}
        hidden={true}
        data-native-key="proposal-1561"
      ></div>
      {ui.text("proposal-1562", "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n")}
    </div>
  );
}
