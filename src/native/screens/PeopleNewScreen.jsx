// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function PeopleNewScreen({ ui, shell = false }) {
  if (shell) return (
<div className={ui.className("people-new-169", "wrap")} id={"view"} data-native-key="people-new-169">
          <div className={ui.className("people-new-170", "v4pg")} data-native-key="people-new-170">
            <button
              className={ui.className("people-new-171", "back")}
              data-back={"1"}
              type={"button"}
              data-native-key="people-new-171"
              onClick={(event) => ui.activate("people-new-171", event)}
            >
              <svg
                width={"14"}
                height={"14"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key="people-new-172"
              >
                <path d={"M19 12H5M11 18l-6-6 6-6"} data-native-key="people-new-173"></path>
              </svg>
              {ui.text("people-new-174", " ← Back to People")}
            </button>
            <div className={ui.className("people-new-175", "hd")} data-native-key="people-new-175">
              <div data-native-key="people-new-176">
                <h1 data-native-key="people-new-177">
                  {ui.heading("people-new-178", "Add ")}
                  <em data-native-key="people-new-179">{ui.text("people-new-180", "member.")}</em>
                </h1>
                <div className={ui.className("people-new-181", "sub")} data-native-key="people-new-181">
                  {ui.text(
                    "people-new-182",
                    "They get a WhatsApp and email invite to set up the Grid app on the joining date.",
                  )}
                </div>
              </div>
            </div>
            <div className={ui.className("people-new-183", "v4grid2")} data-native-key="people-new-183">
              <div data-native-key="people-new-184">
                <section
                  className={ui.className("people-new-185", "v4card")}
                  id={"ne1"}
                  data-native-key="people-new-185"
                >
                  <div className={ui.className("people-new-186", "v4ch")} data-native-key="people-new-186">
                    <h3 data-native-key="people-new-187">
                      {ui.text("people-new-188", "1 · Personal details")}
                    </h3>
                  </div>
                  <div className={ui.className("people-new-189", "v4fg")} data-native-key="people-new-189">
                    <div className={ui.className("people-new-190", "fl")} data-native-key="people-new-190">
                      <label data-native-key="people-new-191">{ui.text("people-new-192", "Full name")}</label>
                      <input
                        className={ui.className("people-new-193", "inp")}
                        data-ne={"n"}
                        placeholder={"e.g. Kiran Rao"}
                        data-native-key="people-new-193"
                        value={ui.value("people-new-193", "")}
                        onChange={(event) => ui.change("people-new-193", event.target.value, event)}
                      />
                    </div>
                    <div className={ui.className("people-new-194", "fl")} data-native-key="people-new-194">
                      <label data-native-key="people-new-195">
                        {ui.text("people-new-196", "Mobile (WhatsApp)")}
                      </label>
                      <input
                        className={ui.className("people-new-197", "inp")}
                        data-ne={"ph"}
                        placeholder={"+91 90000 00000"}
                        data-native-key="people-new-197"
                        value={ui.value("people-new-197", "")}
                        onChange={(event) => ui.change("people-new-197", event.target.value, event)}
                      />
                    </div>
                    <div className={ui.className("people-new-198", "fl")} data-native-key="people-new-198">
                      <label data-native-key="people-new-199">
                        {ui.text("people-new-200", "Work email")}
                      </label>
                      <input
                        className={ui.className("people-new-201", "inp")}
                        data-ne={"em"}
                        placeholder={"name@clearenergy.ai"}
                        data-native-key="people-new-201"
                        value={ui.value("people-new-201", "")}
                        onChange={(event) => ui.change("people-new-201", event.target.value, event)}
                      />
                    </div>
                    <div className={ui.className("people-new-202", "fl")} data-native-key="people-new-202">
                      <label data-native-key="people-new-203">
                        {ui.text("people-new-204", "Joining date")}
                      </label>
                      <input
                        className={ui.className("people-new-205", "inp")}
                        type={"date"}
                        data-ne={"join"}
                        data-native-key="people-new-205"
                        value={ui.value("people-new-205", "2026-12-07")}
                        onChange={(event) => ui.change("people-new-205", event.target.value, event)}
                      />
                    </div>
                  </div>
                </section>
                <section
                  className={ui.className("people-new-206", "v4card")}
                  id={"ne2"}
                  data-native-key="people-new-206"
                >
                  <div className={ui.className("people-new-207", "v4ch")} data-native-key="people-new-207">
                    <h3 data-native-key="people-new-208">
                      {ui.text("people-new-209", "2 · Role and office")}
                    </h3>
                  </div>
                  <div className={ui.className("people-new-210", "v4fg")} data-native-key="people-new-210">
                    <div className={ui.className("people-new-211", "fl")} data-native-key="people-new-211">
                      <label data-native-key="people-new-212">{ui.text("people-new-213", "Title")}</label>
                      <input
                        className={ui.className("people-new-214", "inp")}
                        data-ne={"title"}
                        data-native-key="people-new-214"
                        value={ui.value("people-new-214", "Field Sales Engineer")}
                        onChange={(event) => ui.change("people-new-214", event.target.value, event)}
                      />
                    </div>
                    <div className={ui.className("people-new-215", "fl")} data-native-key="people-new-215">
                      <label data-native-key="people-new-216">
                        {ui.text("people-new-217", "Role in Grid")}
                      </label>
                      <select
                        className={ui.className("people-new-218", "sel")}
                        data-ne={"r"}
                        data-native-key="people-new-218"
                        value={ui.value("people-new-218", "Member")}
                        onChange={(event) => ui.change("people-new-218", event.target.value, event)}
                      >
                        <option data-native-key="people-new-219">
                          {ui.text("people-new-220", "Member")}
                        </option>
                        <option data-native-key="people-new-221">
                          {ui.text("people-new-222", "Manager")}
                        </option>
                        <option data-native-key="people-new-223">{ui.text("people-new-224", "Admin")}</option>
                      </select>
                    </div>
                    <div className={ui.className("people-new-225", "fl")} data-native-key="people-new-225">
                      <label data-native-key="people-new-226">{ui.text("people-new-227", "Office")}</label>
                      <select
                        className={ui.className("people-new-228", "sel")}
                        data-ne={"o"}
                        data-native-key="people-new-228"
                        value={ui.value("people-new-228", "Head office · LB Nagar")}
                        onChange={(event) => ui.change("people-new-228", event.target.value, event)}
                      >
                        <option data-native-key="people-new-229">
                          {ui.text("people-new-230", "Head office · LB Nagar")}
                        </option>
                        <option data-native-key="people-new-231">
                          {ui.text("people-new-232", "Jeedimetla branch")}
                        </option>
                        <option data-native-key="people-new-233">
                          {ui.text("people-new-234", "Pashamylaram Site Office")}
                        </option>
                      </select>
                    </div>
                    <div className={ui.className("people-new-235", "fl")} data-native-key="people-new-235">
                      <label data-native-key="people-new-236">{ui.text("people-new-237", "Base city")}</label>
                      <input
                        className={ui.className("people-new-238", "inp")}
                        data-ne={"base"}
                        data-native-key="people-new-238"
                        value={ui.value("people-new-238", "Hyderabad, Telangana")}
                        onChange={(event) => ui.change("people-new-238", event.target.value, event)}
                      />
                    </div>
                    <div className={ui.className("people-new-239", "fl")} data-native-key="people-new-239">
                      <label data-native-key="people-new-240">
                        {ui.text("people-new-241", "Reports to")}
                      </label>
                      <select
                        className={ui.className("people-new-242", "sel")}
                        data-ne={"to"}
                        data-native-key="people-new-242"
                        value={ui.value("people-new-242", "Dhiraj")}
                        onChange={(event) => ui.change("people-new-242", event.target.value, event)}
                      >
                        <option data-native-key="people-new-243">
                          {ui.text("people-new-244", "Rajender Reddy")}
                        </option>
                        <option data-native-key="people-new-245">
                          {ui.text("people-new-246", "Naveen Kumar S")}
                        </option>
                        <option data-native-key="people-new-247">
                          {ui.text("people-new-248", "Dhiraj")}
                        </option>
                        <option data-native-key="people-new-249">{ui.text("people-new-250", "Priya")}</option>
                      </select>
                    </div>
                  </div>
                </section>
              </div>
              <div data-native-key="people-new-251">
                <section
                  className={ui.className("people-new-252", "v4card")}
                  id={"ne3"}
                  data-native-key="people-new-252"
                >
                  <div className={ui.className("people-new-253", "v4ch")} data-native-key="people-new-253">
                    <h3 data-native-key="people-new-254">
                      {ui.text("people-new-255", "3 · Reporting timing")}
                    </h3>
                  </div>
                  <div className={ui.className("people-new-256", "v4fg")} data-native-key="people-new-256">
                    <div className={ui.className("people-new-257", "fl")} data-native-key="people-new-257">
                      <label data-native-key="people-new-258">
                        {ui.text("people-new-259", "Reporting time")}
                      </label>
                      <input
                        className={ui.className("people-new-260", "inp")}
                        type={"time"}
                        data-ne={"s"}
                        data-native-key="people-new-260"
                        value={ui.value("people-new-260", "09:30")}
                        onChange={(event) => ui.change("people-new-260", event.target.value, event)}
                      />
                    </div>
                    <div className={ui.className("people-new-261", "fl")} data-native-key="people-new-261">
                      <label data-native-key="people-new-262">{ui.text("people-new-263", "End time")}</label>
                      <input
                        className={ui.className("people-new-264", "inp")}
                        type={"time"}
                        data-ne={"e"}
                        data-native-key="people-new-264"
                        value={ui.value("people-new-264", "18:30")}
                        onChange={(event) => ui.change("people-new-264", event.target.value, event)}
                      />
                    </div>
                    <div className={ui.className("people-new-265", "fl")} data-native-key="people-new-265">
                      <label data-native-key="people-new-266">
                        {ui.text("people-new-267", "Grace period (min)")}
                      </label>
                      <input
                        className={ui.className("people-new-268", "inp")}
                        type={"number"}
                        min={"0"}
                        max={"60"}
                        data-ne={"g"}
                        data-native-key="people-new-268"
                        value={ui.value("people-new-268", "15")}
                        onChange={(event) => ui.change("people-new-268", event.target.value, event)}
                      />
                    </div>
                  </div>
                  <div className={ui.className("people-new-269", "note")} data-native-key="people-new-269">
                    {ui.text("people-new-270", "Marked late after 09:45 am.")}
                  </div>
                </section>
                <section
                  className={ui.className("people-new-271", "v4card")}
                  id={"ne4"}
                  data-native-key="people-new-271"
                >
                  <div className={ui.className("people-new-272", "v4ch")} data-native-key="people-new-272">
                    <h3 data-native-key="people-new-273">{ui.text("people-new-274", "4 · Leave policy")}</h3>
                  </div>
                  <div className={ui.className("people-new-275", "note")} data-native-key="people-new-275">
                    {ui.text(
                      "people-new-276",
                      "From Settings › Leave policy: Casual Leave 6 · Sick Leave 6 · Earned Leave 12 · Work From Home 1 · Emergency 0 · Comp-off as earned days a year, credited from the joining date.",
                    )}
                  </div>
                </section>
                <section
                  className={ui.className("people-new-277", "v4card")}
                  id={"ne5"}
                  data-native-key="people-new-277"
                >
                  <div className={ui.className("people-new-278", "v4ch")} data-native-key="people-new-278">
                    <h3 data-native-key="people-new-279">
                      {ui.text("people-new-280", "5 · What they can do")}
                    </h3>
                    {ui.text("people-new-281", " ")}
                  </div>
                  <div className={ui.className("people-new-282", "note")} data-native-key="people-new-282">
                    {ui.text(
                      "people-new-283",
                      "Members: Today — View own · Dashboard — View own · Tasks — Edit own · Leads — Edit own · Vendors & quotes — View own · Items & price comparison — View own …",
                    )}
                  </div>
                </section>
                <div className={ui.className("people-new-284", "v4mf")} data-native-key="people-new-284">
                  <span
                    className={ui.className("people-new-285", "err")}
                    data-native-key="people-new-285"
                  ></span>
                  <button
                    className={ui.className("people-new-286", "btn")}
                    id={"necancel"}
                    type={"button"}
                    data-native-key="people-new-286"
                    onClick={(event) => ui.activate("people-new-286", event)}
                  >
                    {ui.text("people-new-287", "Cancel")}
                  </button>
                  <button
                    className={ui.className("people-new-288", "btn pri")}
                    id={"nesave"}
                    type={"button"}
                    data-native-key="people-new-288"
                    onClick={(event) => ui.activate("people-new-288", event)}
                  >
                    <svg
                      width={"13"}
                      height={"13"}
                      viewBox={"0 0 24 24"}
                      fill={"none"}
                      stroke={"currentColor"}
                      strokeWidth={"1.8"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      data-native-key="people-new-289"
                    >
                      <path d={"m5 13 4 4L19 7"} data-native-key="people-new-290"></path>
                    </svg>
                    {ui.text("people-new-291", "Add member")}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
  );
  return (
    <div className="native-document native-shared" data-native-screen="people-new">
      <aside className={ui.className("people-new-1", "side")} data-native-key="people-new-1">
        {ui.text("people-new-2", "\n  ")}
        <div className={ui.className("people-new-3", "brand")} data-native-key="people-new-3">
          <img
            className={ui.className("people-new-4", "v11lock")}
            alt={"Clear Energy · Grid"}
            src={"/assets/89cf749235ef1a9bbc.png"}
            data-native-key="people-new-4"
          />
        </div>
        {ui.text("people-new-5", "\n  ")}
        <nav
          className={ui.className("people-new-6", "nav")}
          id={"nav"}
          aria-label={"Grid menu"}
          data-native-key="people-new-6"
        >
          <a
            href={"#"}
            data-v4={"today"}
            data-r={"today"}
            title={"Opens the Today tab"}
            data-native-key="people-new-7"
            onClick={(event) => ui.activate("people-new-7", event)}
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
              aria-hidden={"true"}
              data-native-key="people-new-8"
            >
              <circle cx={"12"} cy={"12"} r={"10"} data-native-key="people-new-9"></circle>
              <path d={"M12 6v6l4 2"} data-native-key="people-new-10"></path>
            </svg>
            {ui.text("people-new-11", "Today")}
            <span className={ui.className("people-new-12", "nw")} data-native-key="people-new-12">
              {ui.text("people-new-13", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"dashboard"}
            data-r={"dash"}
            title={"Opens the Dashboard tab"}
            data-native-key="people-new-14"
            onClick={(event) => ui.activate("people-new-14", event)}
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
              aria-hidden={"true"}
              data-native-key="people-new-15"
            >
              <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="people-new-16"></rect>
              <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="people-new-17"></rect>
              <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="people-new-18"></rect>
              <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="people-new-19"></rect>
            </svg>
            {ui.text("people-new-20", "Dashboard")}
            <span className={ui.className("people-new-21", "nw")} data-native-key="people-new-21">
              {ui.text("people-new-22", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"task-filters"}
            data-r={"tasks"}
            title={"Opens the Tasks tab"}
            data-native-key="people-new-23"
            onClick={(event) => ui.activate("people-new-23", event)}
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
              aria-hidden={"true"}
              data-native-key="people-new-24"
            >
              <rect
                x={"3"}
                y={"3"}
                width={"18"}
                height={"18"}
                rx={"2"}
                data-native-key="people-new-25"
              ></rect>
              <path d={"M9 11l2 2 4-4"} data-native-key="people-new-26"></path>
            </svg>
            {ui.text("people-new-27", "Tasks")}
            <span
              className={ui.className("people-new-28", "cnt")}
              data-v6cnt={"task-filters"}
              data-native-key="people-new-28"
              onClick={(event) => ui.activate("people-new-28", event)}
            >
              {ui.text("people-new-29", "50")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leads"}
            data-r={""}
            title={"Opens the Leads tab"}
            data-native-key="people-new-30"
            onClick={(event) => ui.activate("people-new-30", event)}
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
              aria-hidden={"true"}
              data-native-key="people-new-31"
            >
              <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="people-new-32"></path>
            </svg>
            {ui.text("people-new-33", "Leads")}
            <span
              className={ui.className("people-new-34", "cnt")}
              data-v6cnt={"leads"}
              data-native-key="people-new-34"
              onClick={(event) => ui.activate("people-new-34", event)}
            >
              {ui.text("people-new-35", "26")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"vendors"}
            data-r={""}
            title={"Opens the Vendors tab"}
            data-native-key="people-new-36"
            onClick={(event) => ui.activate("people-new-36", event)}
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
              aria-hidden={"true"}
              data-native-key="people-new-37"
            >
              <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="people-new-38"></path>
              <circle cx={"7"} cy={"17"} r={"2"} data-native-key="people-new-39"></circle>
              <circle cx={"17"} cy={"17"} r={"2"} data-native-key="people-new-40"></circle>
            </svg>
            {ui.text("people-new-41", "Vendors")}
            <span
              className={ui.className("people-new-42", "cnt")}
              data-v6cnt={"vendors"}
              data-native-key="people-new-42"
              onClick={(event) => ui.activate("people-new-42", event)}
            >
              {ui.text("people-new-43", "8")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"inventory"}
            data-r={""}
            title={"Opens the Inventory tab"}
            data-native-key="people-new-44"
            onClick={(event) => ui.activate("people-new-44", event)}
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
              aria-hidden={"true"}
              data-native-key="people-new-45"
            >
              <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="people-new-46"></path>
              <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="people-new-47"></path>
            </svg>
            {ui.text("people-new-48", "Inventory")}
            <span className={ui.className("people-new-49", "nw")} data-native-key="people-new-49">
              {ui.text("people-new-50", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"people"}
            data-r={"people"}
            className={ui.className("people-new-51", "on")}
            aria-current={"page"}
            title={"Opens the People tab"}
            data-native-key="people-new-51"
            onClick={(event) => ui.activate("people-new-51", event)}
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
              aria-hidden={"true"}
              data-native-key="people-new-52"
            >
              <circle cx={"9"} cy={"7"} r={"4"} data-native-key="people-new-53"></circle>
              <path d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"} data-native-key="people-new-54"></path>
            </svg>
            {ui.text("people-new-55", "People")}
            <span className={ui.className("people-new-56", "nw")} data-native-key="people-new-56">
              {ui.text("people-new-57", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leave-appeals"}
            data-r={"leave"}
            title={"Opens the Leave tab"}
            data-native-key="people-new-58"
            onClick={(event) => ui.activate("people-new-58", event)}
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
              aria-hidden={"true"}
              data-native-key="people-new-59"
            >
              <rect
                x={"3"}
                y={"5"}
                width={"18"}
                height={"16"}
                rx={"2"}
                data-native-key="people-new-60"
              ></rect>
              <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="people-new-61"></path>
            </svg>
            {ui.text("people-new-62", "Leave")}
            <span className={ui.className("people-new-63", "nw")} data-native-key="people-new-63">
              {ui.text("people-new-64", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"field-activity"}
            data-r={""}
            title={"Opens the Field Activity tab"}
            data-native-key="people-new-65"
            onClick={(event) => ui.activate("people-new-65", event)}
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
              aria-hidden={"true"}
              data-native-key="people-new-66"
            >
              <circle cx={"12"} cy={"10"} r={"3"} data-native-key="people-new-67"></circle>
              <path
                d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                data-native-key="people-new-68"
              ></path>
            </svg>
            {ui.text("people-new-69", "Field Activity")}
          </a>
          <a
            href={"#"}
            data-v4={"announcements"}
            data-r={"ann"}
            title={"Opens the Announcements tab"}
            data-native-key="people-new-70"
            onClick={(event) => ui.activate("people-new-70", event)}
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
              aria-hidden={"true"}
              data-native-key="people-new-71"
            >
              <path
                d={
                  "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                }
                data-native-key="people-new-72"
              ></path>
            </svg>
            {ui.text("people-new-73", "Announcements")}
            <span className={ui.className("people-new-74", "nw")} data-native-key="people-new-74">
              {ui.text("people-new-75", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reports"}
            data-r={""}
            title={"Opens the Reports tab"}
            data-native-key="people-new-76"
            onClick={(event) => ui.activate("people-new-76", event)}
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
              aria-hidden={"true"}
              data-native-key="people-new-77"
            >
              <path d={"M3 3v18h18"} data-native-key="people-new-78"></path>
              <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="people-new-79"></rect>
              <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="people-new-80"></rect>
              <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="people-new-81"></rect>
            </svg>
            {ui.text("people-new-82", "Reports")}
          </a>
          <h6 data-native-key="people-new-83">{ui.text("people-new-84", "Admin")}</h6>
          <a
            href={"#"}
            data-v4={"priority"}
            data-r={""}
            title={"Opens the Priority parameters tab"}
            data-native-key="people-new-85"
            onClick={(event) => ui.activate("people-new-85", event)}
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
              aria-hidden={"true"}
              data-native-key="people-new-86"
            >
              <path
                d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                data-native-key="people-new-87"
              ></path>
            </svg>
            {ui.text("people-new-88", "Priority parameters")}
          </a>
          <a
            href={"#"}
            data-v4={"masters"}
            data-r={""}
            title={"Opens the Masters tab"}
            data-native-key="people-new-89"
            onClick={(event) => ui.activate("people-new-89", event)}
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
              aria-hidden={"true"}
              data-native-key="people-new-90"
            >
              <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="people-new-91"></ellipse>
              <path
                d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                data-native-key="people-new-92"
              ></path>
            </svg>
            {ui.text("people-new-93", "Masters")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:roles"}
            data-r={"settings"}
            title={"Opens the Users & permissions tab"}
            data-native-key="people-new-94"
            onClick={(event) => ui.activate("people-new-94", event)}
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
              aria-hidden={"true"}
              data-native-key="people-new-95"
            >
              <path d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"} data-native-key="people-new-96"></path>
              <path d={"M9 12l2 2 4-4"} data-native-key="people-new-97"></path>
            </svg>
            {ui.text("people-new-98", "Users & permissions")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:offices"}
            data-r={"settings"}
            title={"Opens the Offices tab"}
            data-native-key="people-new-99"
            onClick={(event) => ui.activate("people-new-99", event)}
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
              aria-hidden={"true"}
              data-native-key="people-new-100"
            >
              <path
                d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                data-native-key="people-new-101"
              ></path>
            </svg>
            {ui.text("people-new-102", "Offices")}
          </a>
          <a
            href={"#"}
            data-v4={"system-activity"}
            data-r={""}
            title={"Opens the System activity tab"}
            data-native-key="people-new-103"
            onClick={(event) => ui.activate("people-new-103", event)}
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
              aria-hidden={"true"}
              data-native-key="people-new-104"
            >
              <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="people-new-105"></path>
            </svg>
            {ui.text("people-new-106", "System activity")}
            <span className={ui.className("people-new-107", "nw")} data-native-key="people-new-107">
              {ui.text("people-new-108", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:timings"}
            data-r={"settings"}
            title={"Opens the Reporting timings tab"}
            data-native-key="people-new-109"
            onClick={(event) => ui.activate("people-new-109", event)}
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
              aria-hidden={"true"}
              data-native-key="people-new-110"
            >
              <circle cx={"12"} cy={"13"} r={"8"} data-native-key="people-new-111"></circle>
              <path d={"M12 9v4l2 2M10 2h4"} data-native-key="people-new-112"></path>
            </svg>
            {ui.text("people-new-113", "Reporting timings")}
            <span className={ui.className("people-new-114", "nw")} data-native-key="people-new-114">
              {ui.text("people-new-115", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:general"}
            data-r={"settings"}
            title={"Opens the Settings tab"}
            data-native-key="people-new-116"
            onClick={(event) => ui.activate("people-new-116", event)}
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
              aria-hidden={"true"}
              data-native-key="people-new-117"
            >
              <circle cx={"12"} cy={"12"} r={"3"} data-native-key="people-new-118"></circle>
              <path
                d={"M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"}
                data-native-key="people-new-119"
              ></path>
            </svg>
            {ui.text("people-new-120", "Settings")}
          </a>
          <a
            href={"#"}
            data-v4={"task-filters:trash"}
            data-r={"tasks"}
            title={"Opens the Trash tab"}
            data-native-key="people-new-121"
            onClick={(event) => ui.activate("people-new-121", event)}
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
              aria-hidden={"true"}
              data-native-key="people-new-122"
            >
              <path
                d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                data-native-key="people-new-123"
              ></path>
            </svg>
            {ui.text("people-new-124", "Trash")}
            <span className={ui.className("people-new-125", "nw")} data-native-key="people-new-125">
              {ui.text("people-new-126", "new")}
            </span>
          </a>
        </nav>
        {ui.text("people-new-127", "\n  ")}
        <div
          className={ui.className("people-new-128", "side-foot")}
          id={"sfoot"}
          role={"button"}
          tabIndex={"0"}
          title={"Account · profile, help, sign out"}
          data-native-key="people-new-128"
          onClick={(event) => ui.account(event)}
        >
          <div
            className={ui.className("people-new-129", "av")}
            style={{
              background: "#C8183A",
              color: "#fff",
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              fontWeight: "700",
            }}
            data-native-key="people-new-129"
          >
            {ui.identity("initials")}
          </div>
          <div data-native-key="people-new-131">
            <div className={ui.className("people-new-132", "ws-name")} data-native-key="people-new-132">
              {ui.identity("name")}
            </div>
            <div className={ui.className("people-new-134", "ws-meta")} data-native-key="people-new-134">
              {ui.identity("meta")}
            </div>
          </div>
        </div>
        {ui.text("people-new-136", "\n")}
      </aside>
      {ui.text("people-new-137", "\n")}
      <div className={ui.className("people-new-138", "main")} data-native-key="people-new-138">
        {ui.text("people-new-139", "\n  ")}
        <header className={ui.className("people-new-140", "top")} data-native-key="people-new-140">
          {ui.text("people-new-141", "\n    ")}
          <div
            className={ui.className("people-new-142", "crumb")}
            id={"crumb"}
            data-native-key="people-new-142"
          >
            {ui.text("people-new-143", "Workspace › ")}
            <a
              href={"#"}
              data-lv={"0"}
              data-native-key="people-new-144"
              onClick={(event) => ui.activate("people-new-144", event)}
            >
              {ui.text("people-new-145", "People")}
            </a>
            {ui.text("people-new-146", " › ")}
            <b data-native-key="people-new-147">{ui.text("people-new-148", "Add member")}</b>
          </div>
          {ui.text("people-new-149", "\n    ")}
          <div
            className={ui.className("people-new-150", "gsearch")}
            role={"button"}
            tabIndex={"0"}
            title={"Search · ⌘K"}
            data-native-key="people-new-150"
            onClick={(event) => ui.activate("people-new-150", event)}
          >
            <svg
              width={"14"}
              height={"14"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"2"}
              data-native-key="people-new-151"
            >
              <circle cx={"11"} cy={"11"} r={"7"} data-native-key="people-new-152"></circle>
              <path d={"m20 20-3.5-3.5"} data-native-key="people-new-153"></path>
            </svg>
            {ui.text("people-new-154", "Search tasks, leads, people…")}
          </div>
          {ui.text("people-new-155", "\n    ")}
          {ui.text("people-new-156", "\n    ")}
          <div
            className={ui.className("people-new-157", "me")}
            id={"me"}
            role={"button"}
            tabIndex={"0"}
            title={"Account · profile, help, sign out"}
            data-native-key="people-new-157"
            onClick={(event) => ui.account(event)}
          >
            <svg
              width={"18"}
              height={"18"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"#B5472B"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key="people-new-158"
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key="people-new-159"
              ></path>
            </svg>
            <span
              className={ui.className("people-new-160", "avt")}
              title={"Rajender Reddy"}
              style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
              data-native-key="people-new-160"
            >
              {ui.identity("initials")}
            </span>
            <div data-native-key="people-new-162">
              <b data-native-key="people-new-163">{ui.identity("name")}</b>
              <small data-native-key="people-new-165">{ui.identity("role")}</small>
            </div>
          </div>
          {ui.text("people-new-167", "\n  ")}
        </header>
        {ui.text("people-new-168", "\n  ")}
        <div className={ui.className("people-new-169", "wrap")} id={"view"} data-native-key="people-new-169">
          <div className={ui.className("people-new-170", "v4pg")} data-native-key="people-new-170">
            <button
              className={ui.className("people-new-171", "back")}
              data-back={"1"}
              type={"button"}
              data-native-key="people-new-171"
              onClick={(event) => ui.activate("people-new-171", event)}
            >
              <svg
                width={"14"}
                height={"14"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key="people-new-172"
              >
                <path d={"M19 12H5M11 18l-6-6 6-6"} data-native-key="people-new-173"></path>
              </svg>
              {ui.text("people-new-174", " ← Back to People")}
            </button>
            <div className={ui.className("people-new-175", "hd")} data-native-key="people-new-175">
              <div data-native-key="people-new-176">
                <h1 data-native-key="people-new-177">
                  {ui.heading("people-new-178", "Add ")}
                  <em data-native-key="people-new-179">{ui.text("people-new-180", "member.")}</em>
                </h1>
                <div className={ui.className("people-new-181", "sub")} data-native-key="people-new-181">
                  {ui.text(
                    "people-new-182",
                    "They get a WhatsApp and email invite to set up the Grid app on the joining date.",
                  )}
                </div>
              </div>
            </div>
            <div className={ui.className("people-new-183", "v4grid2")} data-native-key="people-new-183">
              <div data-native-key="people-new-184">
                <section
                  className={ui.className("people-new-185", "v4card")}
                  id={"ne1"}
                  data-native-key="people-new-185"
                >
                  <div className={ui.className("people-new-186", "v4ch")} data-native-key="people-new-186">
                    <h3 data-native-key="people-new-187">
                      {ui.text("people-new-188", "1 · Personal details")}
                    </h3>
                  </div>
                  <div className={ui.className("people-new-189", "v4fg")} data-native-key="people-new-189">
                    <div className={ui.className("people-new-190", "fl")} data-native-key="people-new-190">
                      <label data-native-key="people-new-191">{ui.text("people-new-192", "Full name")}</label>
                      <input
                        className={ui.className("people-new-193", "inp")}
                        data-ne={"n"}
                        placeholder={"e.g. Kiran Rao"}
                        data-native-key="people-new-193"
                        value={ui.value("people-new-193", "")}
                        onChange={(event) => ui.change("people-new-193", event.target.value, event)}
                      />
                    </div>
                    <div className={ui.className("people-new-194", "fl")} data-native-key="people-new-194">
                      <label data-native-key="people-new-195">
                        {ui.text("people-new-196", "Mobile (WhatsApp)")}
                      </label>
                      <input
                        className={ui.className("people-new-197", "inp")}
                        data-ne={"ph"}
                        placeholder={"+91 90000 00000"}
                        data-native-key="people-new-197"
                        value={ui.value("people-new-197", "")}
                        onChange={(event) => ui.change("people-new-197", event.target.value, event)}
                      />
                    </div>
                    <div className={ui.className("people-new-198", "fl")} data-native-key="people-new-198">
                      <label data-native-key="people-new-199">
                        {ui.text("people-new-200", "Work email")}
                      </label>
                      <input
                        className={ui.className("people-new-201", "inp")}
                        data-ne={"em"}
                        placeholder={"name@clearenergy.ai"}
                        data-native-key="people-new-201"
                        value={ui.value("people-new-201", "")}
                        onChange={(event) => ui.change("people-new-201", event.target.value, event)}
                      />
                    </div>
                    <div className={ui.className("people-new-202", "fl")} data-native-key="people-new-202">
                      <label data-native-key="people-new-203">
                        {ui.text("people-new-204", "Joining date")}
                      </label>
                      <input
                        className={ui.className("people-new-205", "inp")}
                        type={"date"}
                        data-ne={"join"}
                        data-native-key="people-new-205"
                        value={ui.value("people-new-205", "2026-12-07")}
                        onChange={(event) => ui.change("people-new-205", event.target.value, event)}
                      />
                    </div>
                  </div>
                </section>
                <section
                  className={ui.className("people-new-206", "v4card")}
                  id={"ne2"}
                  data-native-key="people-new-206"
                >
                  <div className={ui.className("people-new-207", "v4ch")} data-native-key="people-new-207">
                    <h3 data-native-key="people-new-208">
                      {ui.text("people-new-209", "2 · Role and office")}
                    </h3>
                  </div>
                  <div className={ui.className("people-new-210", "v4fg")} data-native-key="people-new-210">
                    <div className={ui.className("people-new-211", "fl")} data-native-key="people-new-211">
                      <label data-native-key="people-new-212">{ui.text("people-new-213", "Title")}</label>
                      <input
                        className={ui.className("people-new-214", "inp")}
                        data-ne={"title"}
                        data-native-key="people-new-214"
                        value={ui.value("people-new-214", "Field Sales Engineer")}
                        onChange={(event) => ui.change("people-new-214", event.target.value, event)}
                      />
                    </div>
                    <div className={ui.className("people-new-215", "fl")} data-native-key="people-new-215">
                      <label data-native-key="people-new-216">
                        {ui.text("people-new-217", "Role in Grid")}
                      </label>
                      <select
                        className={ui.className("people-new-218", "sel")}
                        data-ne={"r"}
                        data-native-key="people-new-218"
                        value={ui.value("people-new-218", "Member")}
                        onChange={(event) => ui.change("people-new-218", event.target.value, event)}
                      >
                        <option data-native-key="people-new-219">
                          {ui.text("people-new-220", "Member")}
                        </option>
                        <option data-native-key="people-new-221">
                          {ui.text("people-new-222", "Manager")}
                        </option>
                        <option data-native-key="people-new-223">{ui.text("people-new-224", "Admin")}</option>
                      </select>
                    </div>
                    <div className={ui.className("people-new-225", "fl")} data-native-key="people-new-225">
                      <label data-native-key="people-new-226">{ui.text("people-new-227", "Office")}</label>
                      <select
                        className={ui.className("people-new-228", "sel")}
                        data-ne={"o"}
                        data-native-key="people-new-228"
                        value={ui.value("people-new-228", "Head office · LB Nagar")}
                        onChange={(event) => ui.change("people-new-228", event.target.value, event)}
                      >
                        <option data-native-key="people-new-229">
                          {ui.text("people-new-230", "Head office · LB Nagar")}
                        </option>
                        <option data-native-key="people-new-231">
                          {ui.text("people-new-232", "Jeedimetla branch")}
                        </option>
                        <option data-native-key="people-new-233">
                          {ui.text("people-new-234", "Pashamylaram Site Office")}
                        </option>
                      </select>
                    </div>
                    <div className={ui.className("people-new-235", "fl")} data-native-key="people-new-235">
                      <label data-native-key="people-new-236">{ui.text("people-new-237", "Base city")}</label>
                      <input
                        className={ui.className("people-new-238", "inp")}
                        data-ne={"base"}
                        data-native-key="people-new-238"
                        value={ui.value("people-new-238", "Hyderabad, Telangana")}
                        onChange={(event) => ui.change("people-new-238", event.target.value, event)}
                      />
                    </div>
                    <div className={ui.className("people-new-239", "fl")} data-native-key="people-new-239">
                      <label data-native-key="people-new-240">
                        {ui.text("people-new-241", "Reports to")}
                      </label>
                      <select
                        className={ui.className("people-new-242", "sel")}
                        data-ne={"to"}
                        data-native-key="people-new-242"
                        value={ui.value("people-new-242", "Dhiraj")}
                        onChange={(event) => ui.change("people-new-242", event.target.value, event)}
                      >
                        <option data-native-key="people-new-243">
                          {ui.text("people-new-244", "Rajender Reddy")}
                        </option>
                        <option data-native-key="people-new-245">
                          {ui.text("people-new-246", "Naveen Kumar S")}
                        </option>
                        <option data-native-key="people-new-247">
                          {ui.text("people-new-248", "Dhiraj")}
                        </option>
                        <option data-native-key="people-new-249">{ui.text("people-new-250", "Priya")}</option>
                      </select>
                    </div>
                  </div>
                </section>
              </div>
              <div data-native-key="people-new-251">
                <section
                  className={ui.className("people-new-252", "v4card")}
                  id={"ne3"}
                  data-native-key="people-new-252"
                >
                  <div className={ui.className("people-new-253", "v4ch")} data-native-key="people-new-253">
                    <h3 data-native-key="people-new-254">
                      {ui.text("people-new-255", "3 · Reporting timing")}
                    </h3>
                  </div>
                  <div className={ui.className("people-new-256", "v4fg")} data-native-key="people-new-256">
                    <div className={ui.className("people-new-257", "fl")} data-native-key="people-new-257">
                      <label data-native-key="people-new-258">
                        {ui.text("people-new-259", "Reporting time")}
                      </label>
                      <input
                        className={ui.className("people-new-260", "inp")}
                        type={"time"}
                        data-ne={"s"}
                        data-native-key="people-new-260"
                        value={ui.value("people-new-260", "09:30")}
                        onChange={(event) => ui.change("people-new-260", event.target.value, event)}
                      />
                    </div>
                    <div className={ui.className("people-new-261", "fl")} data-native-key="people-new-261">
                      <label data-native-key="people-new-262">{ui.text("people-new-263", "End time")}</label>
                      <input
                        className={ui.className("people-new-264", "inp")}
                        type={"time"}
                        data-ne={"e"}
                        data-native-key="people-new-264"
                        value={ui.value("people-new-264", "18:30")}
                        onChange={(event) => ui.change("people-new-264", event.target.value, event)}
                      />
                    </div>
                    <div className={ui.className("people-new-265", "fl")} data-native-key="people-new-265">
                      <label data-native-key="people-new-266">
                        {ui.text("people-new-267", "Grace period (min)")}
                      </label>
                      <input
                        className={ui.className("people-new-268", "inp")}
                        type={"number"}
                        min={"0"}
                        max={"60"}
                        data-ne={"g"}
                        data-native-key="people-new-268"
                        value={ui.value("people-new-268", "15")}
                        onChange={(event) => ui.change("people-new-268", event.target.value, event)}
                      />
                    </div>
                  </div>
                  <div className={ui.className("people-new-269", "note")} data-native-key="people-new-269">
                    {ui.text("people-new-270", "Marked late after 09:45 am.")}
                  </div>
                </section>
                <section
                  className={ui.className("people-new-271", "v4card")}
                  id={"ne4"}
                  data-native-key="people-new-271"
                >
                  <div className={ui.className("people-new-272", "v4ch")} data-native-key="people-new-272">
                    <h3 data-native-key="people-new-273">{ui.text("people-new-274", "4 · Leave policy")}</h3>
                  </div>
                  <div className={ui.className("people-new-275", "note")} data-native-key="people-new-275">
                    {ui.text(
                      "people-new-276",
                      "From Settings › Leave policy: Casual Leave 6 · Sick Leave 6 · Earned Leave 12 · Work From Home 1 · Emergency 0 · Comp-off as earned days a year, credited from the joining date.",
                    )}
                  </div>
                </section>
                <section
                  className={ui.className("people-new-277", "v4card")}
                  id={"ne5"}
                  data-native-key="people-new-277"
                >
                  <div className={ui.className("people-new-278", "v4ch")} data-native-key="people-new-278">
                    <h3 data-native-key="people-new-279">
                      {ui.text("people-new-280", "5 · What they can do")}
                    </h3>
                    {ui.text("people-new-281", " ")}
                  </div>
                  <div className={ui.className("people-new-282", "note")} data-native-key="people-new-282">
                    {ui.text(
                      "people-new-283",
                      "Members: Today — View own · Dashboard — View own · Tasks — Edit own · Leads — Edit own · Vendors & quotes — View own · Items & price comparison — View own …",
                    )}
                  </div>
                </section>
                <div className={ui.className("people-new-284", "v4mf")} data-native-key="people-new-284">
                  <span
                    className={ui.className("people-new-285", "err")}
                    data-native-key="people-new-285"
                  ></span>
                  <button
                    className={ui.className("people-new-286", "btn")}
                    id={"necancel"}
                    type={"button"}
                    data-native-key="people-new-286"
                    onClick={(event) => ui.activate("people-new-286", event)}
                  >
                    {ui.text("people-new-287", "Cancel")}
                  </button>
                  <button
                    className={ui.className("people-new-288", "btn pri")}
                    id={"nesave"}
                    type={"button"}
                    data-native-key="people-new-288"
                    onClick={(event) => ui.activate("people-new-288", event)}
                  >
                    <svg
                      width={"13"}
                      height={"13"}
                      viewBox={"0 0 24 24"}
                      fill={"none"}
                      stroke={"currentColor"}
                      strokeWidth={"1.8"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      data-native-key="people-new-289"
                    >
                      <path d={"m5 13 4 4L19 7"} data-native-key="people-new-290"></path>
                    </svg>
                    {ui.text("people-new-291", "Add member")}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        {ui.text("people-new-292", "\n")}
      </div>
      {ui.text("people-new-293", "\n")}
      <div
        className={ui.className("people-new-294", "toast")}
        id={"toast"}
        data-native-key="people-new-294"
      ></div>
      {ui.text("people-new-295", "\n\n\n\n")}
    </div>
  );
}
