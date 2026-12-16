// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function LeaveNewScreen({ ui, shell = false }) {
  if (shell) return (
<div className={ui.className("leave-new-169", "wrap")} id={"view"} data-native-key="leave-new-169">
          <div className={ui.className("leave-new-170", "v4pg")} data-native-key="leave-new-170">
            <button
              className={ui.className("leave-new-171", "back")}
              data-back={"1"}
              type={"button"}
              data-native-key="leave-new-171"
              onClick={(event) => ui.activate("leave-new-171", event)}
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
                data-native-key="leave-new-172"
              >
                <path d={"M19 12H5M11 18l-6-6 6-6"} data-native-key="leave-new-173"></path>
              </svg>
              {ui.text("leave-new-174", " ← Back to Leave Management")}
            </button>
            <div className={ui.className("leave-new-175", "hd")} data-native-key="leave-new-175">
              <div data-native-key="leave-new-176">
                <h1 data-native-key="leave-new-177">
                  {ui.heading("leave-new-178", "Apply ")}
                  <em data-native-key="leave-new-179">{ui.text("leave-new-180", "leave.")}</em>
                </h1>
                <div className={ui.className("leave-new-181", "sub")} data-native-key="leave-new-181">
                  {ui.text(
                    "leave-new-182",
                    "Goes to an admin for approval. You are told on the app, email and WhatsApp.",
                  )}
                </div>
              </div>
            </div>
            <div className={ui.className("leave-new-183", "v4grid2")} data-native-key="leave-new-183">
              <div data-native-key="leave-new-184">
                <section
                  className={ui.className("leave-new-185", "v4card")}
                  id={"nl1"}
                  data-native-key="leave-new-185"
                >
                  <div className={ui.className("leave-new-186", "v4ch")} data-native-key="leave-new-186">
                    <h3 data-native-key="leave-new-187">{ui.text("leave-new-188", "Leave")}</h3>
                  </div>
                  <div className={ui.className("leave-new-189", "fl")} data-native-key="leave-new-189">
                    <label data-native-key="leave-new-190">{ui.text("leave-new-191", "For")}</label>
                    <select
                      className={ui.className("leave-new-192", "sel")}
                      data-nl={"who"}
                      data-native-key="leave-new-192"
                      value={ui.value("leave-new-192", "Rajender Reddy")}
                      onChange={(event) => ui.change("leave-new-192", event.target.value, event)}
                    >
                      <option data-native-key="leave-new-193">
                        {ui.text("leave-new-194", "Rajender Reddy")}
                      </option>
                      <option data-native-key="leave-new-195">
                        {ui.text("leave-new-196", "Naveen Kumar S")}
                      </option>
                      <option data-native-key="leave-new-197">{ui.text("leave-new-198", "Dhiraj")}</option>
                      <option data-native-key="leave-new-199">{ui.text("leave-new-200", "Priya")}</option>
                      <option data-native-key="leave-new-201">
                        {ui.text("leave-new-202", "Sneha Verma")}
                      </option>
                      <option data-native-key="leave-new-203">{ui.text("leave-new-204", "Akshay")}</option>
                      <option data-native-key="leave-new-205">
                        {ui.text("leave-new-206", "Ravi Kumar")}
                      </option>
                      <option data-native-key="leave-new-207">{ui.text("leave-new-208", "Anil")}</option>
                      <option data-native-key="leave-new-209">
                        {ui.text("leave-new-210", "Swapnil Rawal")}
                      </option>
                      <option data-native-key="leave-new-211">{ui.text("leave-new-212", "Ravi Teja")}</option>
                      <option data-native-key="leave-new-213">
                        {ui.text("leave-new-214", "Bijay Nayak")}
                      </option>
                      <option data-native-key="leave-new-215">
                        {ui.text("leave-new-216", "Amit Patil")}
                      </option>
                    </select>
                  </div>
                  <div className={ui.className("leave-new-217", "v4chips")} data-native-key="leave-new-217">
                    <button
                      className={ui.className("leave-new-218", "chip on")}
                      data-nlty={"Casual"}
                      type={"button"}
                      data-native-key="leave-new-218"
                      onClick={(event) => ui.activate("leave-new-218", event)}
                    >
                      <svg
                        width={"12"}
                        height={"12"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.8"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        data-native-key="leave-new-219"
                      >
                        <rect
                          x={"4"}
                          y={"5"}
                          width={"16"}
                          height={"16"}
                          rx={"2"}
                          data-native-key="leave-new-220"
                        ></rect>
                        <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="leave-new-221"></path>
                      </svg>
                      {ui.text("leave-new-222", " Casual Leave")}
                    </button>
                    <button
                      className={ui.className("leave-new-223", "chip")}
                      data-nlty={"Sick"}
                      type={"button"}
                      data-native-key="leave-new-223"
                      onClick={(event) => ui.activate("leave-new-223", event)}
                    >
                      <svg
                        width={"12"}
                        height={"12"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.8"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        data-native-key="leave-new-224"
                      >
                        <path
                          d={"M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"}
                          data-native-key="leave-new-225"
                        ></path>
                      </svg>
                      {ui.text("leave-new-226", " Sick Leave")}
                    </button>
                    <button
                      className={ui.className("leave-new-227", "chip")}
                      data-nlty={"Earned"}
                      type={"button"}
                      data-native-key="leave-new-227"
                      onClick={(event) => ui.activate("leave-new-227", event)}
                    >
                      <svg
                        width={"12"}
                        height={"12"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.8"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        data-native-key="leave-new-228"
                      >
                        <rect
                          x={"3"}
                          y={"7"}
                          width={"18"}
                          height={"13"}
                          rx={"2"}
                          data-native-key="leave-new-229"
                        ></rect>
                        <path d={"M9 7V5h6v2"} data-native-key="leave-new-230"></path>
                      </svg>
                      {ui.text("leave-new-231", " Earned Leave")}
                    </button>
                    <button
                      className={ui.className("leave-new-232", "chip")}
                      data-nlty={"WFH"}
                      type={"button"}
                      data-native-key="leave-new-232"
                      onClick={(event) => ui.activate("leave-new-232", event)}
                    >
                      <svg
                        width={"12"}
                        height={"12"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.8"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        data-native-key="leave-new-233"
                      >
                        <path d={"M4 11 12 4l8 7v9H4z"} data-native-key="leave-new-234"></path>
                        <path d={"M10 20v-5h4v5"} data-native-key="leave-new-235"></path>
                      </svg>
                      {ui.text("leave-new-236", " Work From Home")}
                    </button>
                    <button
                      className={ui.className("leave-new-237", "chip")}
                      data-nlty={"Emergency"}
                      type={"button"}
                      data-native-key="leave-new-237"
                      onClick={(event) => ui.activate("leave-new-237", event)}
                    >
                      <svg
                        width={"12"}
                        height={"12"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.8"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        data-native-key="leave-new-238"
                      >
                        <path d={"M12 3 2 21h20zM12 10v5M12 18v.5"} data-native-key="leave-new-239"></path>
                      </svg>
                      {ui.text("leave-new-240", " Emergency")}
                    </button>
                    <button
                      className={ui.className("leave-new-241", "chip")}
                      data-nlty={"CompOff"}
                      type={"button"}
                      data-native-key="leave-new-241"
                      onClick={(event) => ui.activate("leave-new-241", event)}
                    >
                      <svg
                        width={"12"}
                        height={"12"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.8"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        data-native-key="leave-new-242"
                      >
                        <path
                          d={"M20 11a8 8 0 0 0-14.9-3M4 4v4h4M4 13a8 8 0 0 0 14.9 3M20 20v-4h-4"}
                          data-native-key="leave-new-243"
                        ></path>
                      </svg>
                      {ui.text("leave-new-244", " Comp-off")}
                    </button>
                  </div>
                  <div className={ui.className("leave-new-245", "v4fg")} data-native-key="leave-new-245">
                    <div className={ui.className("leave-new-246", "fl")} data-native-key="leave-new-246">
                      <label data-native-key="leave-new-247">{ui.text("leave-new-248", "From")}</label>
                      <input
                        type={"date"}
                        className={ui.className("leave-new-249", "inp")}
                        data-nl={"a"}
                        min={"2026-12-03"}
                        data-native-key="leave-new-249"
                        value={ui.value("leave-new-249", "2026-12-10")}
                        onChange={(event) => ui.change("leave-new-249", event.target.value, event)}
                      />
                    </div>
                    <div className={ui.className("leave-new-250", "fl")} data-native-key="leave-new-250">
                      <label data-native-key="leave-new-251">{ui.text("leave-new-252", "To")}</label>
                      <input
                        type={"date"}
                        className={ui.className("leave-new-253", "inp")}
                        data-nl={"b"}
                        min={"2026-12-03"}
                        data-native-key="leave-new-253"
                        value={ui.value("leave-new-253", "2026-12-10")}
                        onChange={(event) => ui.change("leave-new-253", event.target.value, event)}
                      />
                    </div>
                    <div className={ui.className("leave-new-254", "fl")} data-native-key="leave-new-254">
                      <label data-native-key="leave-new-255">{ui.text("leave-new-256", "Half day")}</label>
                      <button
                        type={"button"}
                        className={ui.className("leave-new-257", "v4sw")}
                        id={"nlhalf"}
                        role={"switch"}
                        aria-checked={"false"}
                        aria-label={"Half day"}
                        data-native-key="leave-new-257"
                        onClick={(event) => ui.activate("leave-new-257", event)}
                      ></button>
                    </div>
                  </div>
                  <div className={ui.className("leave-new-258", "fl")} data-native-key="leave-new-258">
                    <label data-native-key="leave-new-259">{ui.text("leave-new-260", "Reason")}</label>
                    <textarea
                      className={ui.className("leave-new-261", "inp")}
                      rows={"3"}
                      data-nl={"why"}
                      placeholder={"Say why — your approver sees this"}
                      data-native-key="leave-new-261"
                      value={ui.value("leave-new-261", "")}
                      onChange={(event) => ui.change("leave-new-261", event.target.value, event)}
                    ></textarea>
                  </div>
                  <div className={ui.className("leave-new-262", "fl")} data-native-key="leave-new-262">
                    <label data-native-key="leave-new-263">
                      {ui.text("leave-new-264", "Document (optional)")}
                    </label>
                    <span
                      style={{ display: "flex", gap: "8px", alignItems: "center" }}
                      data-native-key="leave-new-265"
                    >
                      <label
                        className={ui.className("leave-new-266", "btn sm")}
                        style={{ cursor: "pointer" }}
                        data-native-key="leave-new-266"
                      >
                        <svg
                          width={"12"}
                          height={"12"}
                          viewBox={"0 0 24 24"}
                          fill={"none"}
                          stroke={"currentColor"}
                          strokeWidth={"1.8"}
                          strokeLinecap={"round"}
                          strokeLinejoin={"round"}
                          data-native-key="leave-new-267"
                        >
                          <path
                            d={
                              "m21 11-8.5 8.5a5 5 0 0 1-7-7L14 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L15 7"
                            }
                            data-native-key="leave-new-268"
                          ></path>
                        </svg>
                        {ui.text("leave-new-269", "Attach a file")}
                        <input
                          type={"file"}
                          id={"nlfile"}
                          hidden={true}
                          data-native-key="leave-new-270"
                          onChange={(event) => ui.file("leave-new-270", event.target.files)}
                        />
                      </label>
                      <button
                        className={ui.className("leave-new-271", "btn sm")}
                        id={"nlsample"}
                        type={"button"}
                        data-native-key="leave-new-271"
                        onClick={(event) => ui.activate("leave-new-271", event)}
                      >
                        {ui.text("leave-new-272", "Use sample: doctor_note.pdf")}
                      </button>
                    </span>
                  </div>
                </section>
              </div>
              <div data-native-key="leave-new-273">
                <section
                  className={ui.className("leave-new-274", "v4card")}
                  id={"nl2"}
                  data-native-key="leave-new-274"
                >
                  <div className={ui.className("leave-new-275", "v4ch")} data-native-key="leave-new-275">
                    <h3 data-native-key="leave-new-276">
                      {ui.text("leave-new-277", "Check before you send")}
                    </h3>
                  </div>
                  <dl className={ui.className("leave-new-278", "kv")} data-native-key="leave-new-278">
                    <dt data-native-key="leave-new-279">{ui.text("leave-new-280", "Working days")}</dt>
                    <dd data-native-key="leave-new-281">
                      <b data-native-key="leave-new-282">{ui.text("leave-new-283", "1")}</b>
                      {ui.text("leave-new-284", " (Sundays and holidays are not counted)")}
                    </dd>
                    <dt data-native-key="leave-new-285">{ui.text("leave-new-286", "Balance")}</dt>
                    <dd data-native-key="leave-new-287">
                      {ui.text("leave-new-288", "6 casual leave days left")}
                    </dd>
                    <dt data-native-key="leave-new-289">{ui.text("leave-new-290", "Approver")}</dt>
                    <dd data-native-key="leave-new-291">{ui.text("leave-new-292", "An admin")}</dd>
                    <dt data-native-key="leave-new-293">{ui.text("leave-new-294", "Policy")}</dt>
                    <dd data-native-key="leave-new-295">
                      {ui.text("leave-new-296", "1 days notice · up to 3 days at a time")}
                    </dd>
                  </dl>
                </section>
                <div className={ui.className("leave-new-297", "v4mf")} data-native-key="leave-new-297">
                  <span
                    className={ui.className("leave-new-298", "err")}
                    data-native-key="leave-new-298"
                  ></span>
                  <button
                    className={ui.className("leave-new-299", "btn")}
                    id={"nlcancel"}
                    type={"button"}
                    data-native-key="leave-new-299"
                    onClick={(event) => ui.activate("leave-new-299", event)}
                  >
                    {ui.text("leave-new-300", "Cancel")}
                  </button>
                  <button
                    className={ui.className("leave-new-301", "btn pri")}
                    id={"nlsend"}
                    type={"button"}
                    data-native-key="leave-new-301"
                    onClick={(event) => ui.activate("leave-new-301", event)}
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
                      data-native-key="leave-new-302"
                    >
                      <path d={"M22 2 11 13M22 2l-7 20-4-9-9-4z"} data-native-key="leave-new-303"></path>
                    </svg>
                    {ui.text("leave-new-304", "Send for approval")}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
  );
  return (
    <div className="native-document native-shared" data-native-screen="leave-new">
      <aside className={ui.className("leave-new-1", "side")} data-native-key="leave-new-1">
        {ui.text("leave-new-2", "\n  ")}
        <div className={ui.className("leave-new-3", "brand")} data-native-key="leave-new-3">
          <img
            className={ui.className("leave-new-4", "v11lock")}
            alt={"Clear Energy · Grid"}
            src={"/assets/89cf749235ef1a9bbc.png"}
            data-native-key="leave-new-4"
          />
        </div>
        {ui.text("leave-new-5", "\n  ")}
        <nav
          className={ui.className("leave-new-6", "nav")}
          id={"nav"}
          aria-label={"Grid menu"}
          data-native-key="leave-new-6"
        >
          <a
            href={"#"}
            data-v4={"today"}
            data-r={"today"}
            title={"Opens the Today tab"}
            data-native-key="leave-new-7"
            onClick={(event) => ui.activate("leave-new-7", event)}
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
              data-native-key="leave-new-8"
            >
              <circle cx={"12"} cy={"12"} r={"10"} data-native-key="leave-new-9"></circle>
              <path d={"M12 6v6l4 2"} data-native-key="leave-new-10"></path>
            </svg>
            {ui.text("leave-new-11", "Today")}
            <span className={ui.className("leave-new-12", "nw")} data-native-key="leave-new-12">
              {ui.text("leave-new-13", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"dashboard"}
            data-r={"dash"}
            title={"Opens the Dashboard tab"}
            data-native-key="leave-new-14"
            onClick={(event) => ui.activate("leave-new-14", event)}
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
              data-native-key="leave-new-15"
            >
              <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="leave-new-16"></rect>
              <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="leave-new-17"></rect>
              <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="leave-new-18"></rect>
              <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="leave-new-19"></rect>
            </svg>
            {ui.text("leave-new-20", "Dashboard")}
            <span className={ui.className("leave-new-21", "nw")} data-native-key="leave-new-21">
              {ui.text("leave-new-22", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"task-filters"}
            data-r={"tasks"}
            title={"Opens the Tasks tab"}
            data-native-key="leave-new-23"
            onClick={(event) => ui.activate("leave-new-23", event)}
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
              data-native-key="leave-new-24"
            >
              <rect x={"3"} y={"3"} width={"18"} height={"18"} rx={"2"} data-native-key="leave-new-25"></rect>
              <path d={"M9 11l2 2 4-4"} data-native-key="leave-new-26"></path>
            </svg>
            {ui.text("leave-new-27", "Tasks")}
            <span
              className={ui.className("leave-new-28", "cnt")}
              data-v6cnt={"task-filters"}
              data-native-key="leave-new-28"
              onClick={(event) => ui.activate("leave-new-28", event)}
            >
              {ui.text("leave-new-29", "50")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leads"}
            data-r={""}
            title={"Opens the Leads tab"}
            data-native-key="leave-new-30"
            onClick={(event) => ui.activate("leave-new-30", event)}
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
              data-native-key="leave-new-31"
            >
              <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="leave-new-32"></path>
            </svg>
            {ui.text("leave-new-33", "Leads")}
            <span
              className={ui.className("leave-new-34", "cnt")}
              data-v6cnt={"leads"}
              data-native-key="leave-new-34"
              onClick={(event) => ui.activate("leave-new-34", event)}
            >
              {ui.text("leave-new-35", "26")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"vendors"}
            data-r={""}
            title={"Opens the Vendors tab"}
            data-native-key="leave-new-36"
            onClick={(event) => ui.activate("leave-new-36", event)}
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
              data-native-key="leave-new-37"
            >
              <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="leave-new-38"></path>
              <circle cx={"7"} cy={"17"} r={"2"} data-native-key="leave-new-39"></circle>
              <circle cx={"17"} cy={"17"} r={"2"} data-native-key="leave-new-40"></circle>
            </svg>
            {ui.text("leave-new-41", "Vendors")}
            <span
              className={ui.className("leave-new-42", "cnt")}
              data-v6cnt={"vendors"}
              data-native-key="leave-new-42"
              onClick={(event) => ui.activate("leave-new-42", event)}
            >
              {ui.text("leave-new-43", "8")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"inventory"}
            data-r={""}
            title={"Opens the Inventory tab"}
            data-native-key="leave-new-44"
            onClick={(event) => ui.activate("leave-new-44", event)}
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
              data-native-key="leave-new-45"
            >
              <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="leave-new-46"></path>
              <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="leave-new-47"></path>
            </svg>
            {ui.text("leave-new-48", "Inventory")}
            <span className={ui.className("leave-new-49", "nw")} data-native-key="leave-new-49">
              {ui.text("leave-new-50", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"people"}
            data-r={"people"}
            title={"Opens the People tab"}
            data-native-key="leave-new-51"
            onClick={(event) => ui.activate("leave-new-51", event)}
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
              data-native-key="leave-new-52"
            >
              <circle cx={"9"} cy={"7"} r={"4"} data-native-key="leave-new-53"></circle>
              <path d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"} data-native-key="leave-new-54"></path>
            </svg>
            {ui.text("leave-new-55", "People")}
            <span className={ui.className("leave-new-56", "nw")} data-native-key="leave-new-56">
              {ui.text("leave-new-57", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leave-appeals"}
            data-r={"leave"}
            className={ui.className("leave-new-58", "on")}
            aria-current={"page"}
            title={"Opens the Leave tab"}
            data-native-key="leave-new-58"
            onClick={(event) => ui.activate("leave-new-58", event)}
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
              data-native-key="leave-new-59"
            >
              <rect x={"3"} y={"5"} width={"18"} height={"16"} rx={"2"} data-native-key="leave-new-60"></rect>
              <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="leave-new-61"></path>
            </svg>
            {ui.text("leave-new-62", "Leave")}
            <span className={ui.className("leave-new-63", "nw")} data-native-key="leave-new-63">
              {ui.text("leave-new-64", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"field-activity"}
            data-r={""}
            title={"Opens the Field Activity tab"}
            data-native-key="leave-new-65"
            onClick={(event) => ui.activate("leave-new-65", event)}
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
              data-native-key="leave-new-66"
            >
              <circle cx={"12"} cy={"10"} r={"3"} data-native-key="leave-new-67"></circle>
              <path
                d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                data-native-key="leave-new-68"
              ></path>
            </svg>
            {ui.text("leave-new-69", "Field Activity")}
          </a>
          <a
            href={"#"}
            data-v4={"announcements"}
            data-r={"ann"}
            title={"Opens the Announcements tab"}
            data-native-key="leave-new-70"
            onClick={(event) => ui.activate("leave-new-70", event)}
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
              data-native-key="leave-new-71"
            >
              <path
                d={
                  "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                }
                data-native-key="leave-new-72"
              ></path>
            </svg>
            {ui.text("leave-new-73", "Announcements")}
            <span className={ui.className("leave-new-74", "nw")} data-native-key="leave-new-74">
              {ui.text("leave-new-75", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reports"}
            data-r={""}
            title={"Opens the Reports tab"}
            data-native-key="leave-new-76"
            onClick={(event) => ui.activate("leave-new-76", event)}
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
              data-native-key="leave-new-77"
            >
              <path d={"M3 3v18h18"} data-native-key="leave-new-78"></path>
              <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="leave-new-79"></rect>
              <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="leave-new-80"></rect>
              <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="leave-new-81"></rect>
            </svg>
            {ui.text("leave-new-82", "Reports")}
          </a>
          <h6 data-native-key="leave-new-83">{ui.text("leave-new-84", "Admin")}</h6>
          <a
            href={"#"}
            data-v4={"priority"}
            data-r={""}
            title={"Opens the Priority parameters tab"}
            data-native-key="leave-new-85"
            onClick={(event) => ui.activate("leave-new-85", event)}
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
              data-native-key="leave-new-86"
            >
              <path
                d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                data-native-key="leave-new-87"
              ></path>
            </svg>
            {ui.text("leave-new-88", "Priority parameters")}
          </a>
          <a
            href={"#"}
            data-v4={"masters"}
            data-r={""}
            title={"Opens the Masters tab"}
            data-native-key="leave-new-89"
            onClick={(event) => ui.activate("leave-new-89", event)}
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
              data-native-key="leave-new-90"
            >
              <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="leave-new-91"></ellipse>
              <path
                d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                data-native-key="leave-new-92"
              ></path>
            </svg>
            {ui.text("leave-new-93", "Masters")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:roles"}
            data-r={"settings"}
            title={"Opens the Users & permissions tab"}
            data-native-key="leave-new-94"
            onClick={(event) => ui.activate("leave-new-94", event)}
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
              data-native-key="leave-new-95"
            >
              <path d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"} data-native-key="leave-new-96"></path>
              <path d={"M9 12l2 2 4-4"} data-native-key="leave-new-97"></path>
            </svg>
            {ui.text("leave-new-98", "Users & permissions")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:offices"}
            data-r={"settings"}
            title={"Opens the Offices tab"}
            data-native-key="leave-new-99"
            onClick={(event) => ui.activate("leave-new-99", event)}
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
              data-native-key="leave-new-100"
            >
              <path
                d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                data-native-key="leave-new-101"
              ></path>
            </svg>
            {ui.text("leave-new-102", "Offices")}
          </a>
          <a
            href={"#"}
            data-v4={"system-activity"}
            data-r={""}
            title={"Opens the System activity tab"}
            data-native-key="leave-new-103"
            onClick={(event) => ui.activate("leave-new-103", event)}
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
              data-native-key="leave-new-104"
            >
              <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="leave-new-105"></path>
            </svg>
            {ui.text("leave-new-106", "System activity")}
            <span className={ui.className("leave-new-107", "nw")} data-native-key="leave-new-107">
              {ui.text("leave-new-108", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:timings"}
            data-r={"settings"}
            title={"Opens the Reporting timings tab"}
            data-native-key="leave-new-109"
            onClick={(event) => ui.activate("leave-new-109", event)}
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
              data-native-key="leave-new-110"
            >
              <circle cx={"12"} cy={"13"} r={"8"} data-native-key="leave-new-111"></circle>
              <path d={"M12 9v4l2 2M10 2h4"} data-native-key="leave-new-112"></path>
            </svg>
            {ui.text("leave-new-113", "Reporting timings")}
            <span className={ui.className("leave-new-114", "nw")} data-native-key="leave-new-114">
              {ui.text("leave-new-115", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:general"}
            data-r={"settings"}
            title={"Opens the Settings tab"}
            data-native-key="leave-new-116"
            onClick={(event) => ui.activate("leave-new-116", event)}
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
              data-native-key="leave-new-117"
            >
              <circle cx={"12"} cy={"12"} r={"3"} data-native-key="leave-new-118"></circle>
              <path
                d={"M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"}
                data-native-key="leave-new-119"
              ></path>
            </svg>
            {ui.text("leave-new-120", "Settings")}
          </a>
          <a
            href={"#"}
            data-v4={"task-filters:trash"}
            data-r={"tasks"}
            title={"Opens the Trash tab"}
            data-native-key="leave-new-121"
            onClick={(event) => ui.activate("leave-new-121", event)}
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
              data-native-key="leave-new-122"
            >
              <path
                d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                data-native-key="leave-new-123"
              ></path>
            </svg>
            {ui.text("leave-new-124", "Trash")}
            <span className={ui.className("leave-new-125", "nw")} data-native-key="leave-new-125">
              {ui.text("leave-new-126", "new")}
            </span>
          </a>
        </nav>
        {ui.text("leave-new-127", "\n  ")}
        <div
          className={ui.className("leave-new-128", "side-foot")}
          id={"sfoot"}
          role={"button"}
          tabIndex={"0"}
          title={"Account · profile, help, sign out"}
          data-native-key="leave-new-128"
          onClick={(event) => ui.account(event)}
        >
          <div
            className={ui.className("leave-new-129", "av")}
            style={{
              background: "#C8183A",
              color: "#fff",
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              fontWeight: "700",
            }}
            data-native-key="leave-new-129"
          >
            {ui.identity("initials")}
          </div>
          <div data-native-key="leave-new-131">
            <div className={ui.className("leave-new-132", "ws-name")} data-native-key="leave-new-132">
              {ui.identity("name")}
            </div>
            <div className={ui.className("leave-new-134", "ws-meta")} data-native-key="leave-new-134">
              {ui.identity("meta")}
            </div>
          </div>
        </div>
        {ui.text("leave-new-136", "\n")}
      </aside>
      {ui.text("leave-new-137", "\n")}
      <div className={ui.className("leave-new-138", "main")} data-native-key="leave-new-138">
        {ui.text("leave-new-139", "\n  ")}
        <header className={ui.className("leave-new-140", "top")} data-native-key="leave-new-140">
          {ui.text("leave-new-141", "\n    ")}
          <div
            className={ui.className("leave-new-142", "crumb")}
            id={"crumb"}
            data-native-key="leave-new-142"
          >
            {ui.text("leave-new-143", "Workspace › ")}
            <a
              href={"#"}
              data-lv={"0"}
              data-native-key="leave-new-144"
              onClick={(event) => ui.activate("leave-new-144", event)}
            >
              {ui.text("leave-new-145", "Leave Management")}
            </a>
            {ui.text("leave-new-146", " › ")}
            <b data-native-key="leave-new-147">{ui.text("leave-new-148", "Apply leave")}</b>
          </div>
          {ui.text("leave-new-149", "\n    ")}
          <div
            className={ui.className("leave-new-150", "gsearch")}
            role={"button"}
            tabIndex={"0"}
            title={"Search · ⌘K"}
            data-native-key="leave-new-150"
            onClick={(event) => ui.activate("leave-new-150", event)}
          >
            <svg
              width={"14"}
              height={"14"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"2"}
              data-native-key="leave-new-151"
            >
              <circle cx={"11"} cy={"11"} r={"7"} data-native-key="leave-new-152"></circle>
              <path d={"m20 20-3.5-3.5"} data-native-key="leave-new-153"></path>
            </svg>
            {ui.text("leave-new-154", "Search tasks, leads, people…")}
          </div>
          {ui.text("leave-new-155", "\n    ")}
          {ui.text("leave-new-156", "\n    ")}
          <div
            className={ui.className("leave-new-157", "me")}
            id={"me"}
            role={"button"}
            tabIndex={"0"}
            title={"Account · profile, help, sign out"}
            data-native-key="leave-new-157"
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
              data-native-key="leave-new-158"
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key="leave-new-159"
              ></path>
            </svg>
            <span
              className={ui.className("leave-new-160", "avt")}
              title={"Rajender Reddy"}
              style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
              data-native-key="leave-new-160"
            >
              {ui.identity("initials")}
            </span>
            <div data-native-key="leave-new-162">
              <b data-native-key="leave-new-163">{ui.identity("name")}</b>
              <small data-native-key="leave-new-165">{ui.identity("role")}</small>
            </div>
          </div>
          {ui.text("leave-new-167", "\n  ")}
        </header>
        {ui.text("leave-new-168", "\n  ")}
        <div className={ui.className("leave-new-169", "wrap")} id={"view"} data-native-key="leave-new-169">
          <div className={ui.className("leave-new-170", "v4pg")} data-native-key="leave-new-170">
            <button
              className={ui.className("leave-new-171", "back")}
              data-back={"1"}
              type={"button"}
              data-native-key="leave-new-171"
              onClick={(event) => ui.activate("leave-new-171", event)}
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
                data-native-key="leave-new-172"
              >
                <path d={"M19 12H5M11 18l-6-6 6-6"} data-native-key="leave-new-173"></path>
              </svg>
              {ui.text("leave-new-174", " ← Back to Leave Management")}
            </button>
            <div className={ui.className("leave-new-175", "hd")} data-native-key="leave-new-175">
              <div data-native-key="leave-new-176">
                <h1 data-native-key="leave-new-177">
                  {ui.heading("leave-new-178", "Apply ")}
                  <em data-native-key="leave-new-179">{ui.text("leave-new-180", "leave.")}</em>
                </h1>
                <div className={ui.className("leave-new-181", "sub")} data-native-key="leave-new-181">
                  {ui.text(
                    "leave-new-182",
                    "Goes to an admin for approval. You are told on the app, email and WhatsApp.",
                  )}
                </div>
              </div>
            </div>
            <div className={ui.className("leave-new-183", "v4grid2")} data-native-key="leave-new-183">
              <div data-native-key="leave-new-184">
                <section
                  className={ui.className("leave-new-185", "v4card")}
                  id={"nl1"}
                  data-native-key="leave-new-185"
                >
                  <div className={ui.className("leave-new-186", "v4ch")} data-native-key="leave-new-186">
                    <h3 data-native-key="leave-new-187">{ui.text("leave-new-188", "Leave")}</h3>
                  </div>
                  <div className={ui.className("leave-new-189", "fl")} data-native-key="leave-new-189">
                    <label data-native-key="leave-new-190">{ui.text("leave-new-191", "For")}</label>
                    <select
                      className={ui.className("leave-new-192", "sel")}
                      data-nl={"who"}
                      data-native-key="leave-new-192"
                      value={ui.value("leave-new-192", "Rajender Reddy")}
                      onChange={(event) => ui.change("leave-new-192", event.target.value, event)}
                    >
                      <option data-native-key="leave-new-193">
                        {ui.text("leave-new-194", "Rajender Reddy")}
                      </option>
                      <option data-native-key="leave-new-195">
                        {ui.text("leave-new-196", "Naveen Kumar S")}
                      </option>
                      <option data-native-key="leave-new-197">{ui.text("leave-new-198", "Dhiraj")}</option>
                      <option data-native-key="leave-new-199">{ui.text("leave-new-200", "Priya")}</option>
                      <option data-native-key="leave-new-201">
                        {ui.text("leave-new-202", "Sneha Verma")}
                      </option>
                      <option data-native-key="leave-new-203">{ui.text("leave-new-204", "Akshay")}</option>
                      <option data-native-key="leave-new-205">
                        {ui.text("leave-new-206", "Ravi Kumar")}
                      </option>
                      <option data-native-key="leave-new-207">{ui.text("leave-new-208", "Anil")}</option>
                      <option data-native-key="leave-new-209">
                        {ui.text("leave-new-210", "Swapnil Rawal")}
                      </option>
                      <option data-native-key="leave-new-211">{ui.text("leave-new-212", "Ravi Teja")}</option>
                      <option data-native-key="leave-new-213">
                        {ui.text("leave-new-214", "Bijay Nayak")}
                      </option>
                      <option data-native-key="leave-new-215">
                        {ui.text("leave-new-216", "Amit Patil")}
                      </option>
                    </select>
                  </div>
                  <div className={ui.className("leave-new-217", "v4chips")} data-native-key="leave-new-217">
                    <button
                      className={ui.className("leave-new-218", "chip on")}
                      data-nlty={"Casual"}
                      type={"button"}
                      data-native-key="leave-new-218"
                      onClick={(event) => ui.activate("leave-new-218", event)}
                    >
                      <svg
                        width={"12"}
                        height={"12"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.8"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        data-native-key="leave-new-219"
                      >
                        <rect
                          x={"4"}
                          y={"5"}
                          width={"16"}
                          height={"16"}
                          rx={"2"}
                          data-native-key="leave-new-220"
                        ></rect>
                        <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="leave-new-221"></path>
                      </svg>
                      {ui.text("leave-new-222", " Casual Leave")}
                    </button>
                    <button
                      className={ui.className("leave-new-223", "chip")}
                      data-nlty={"Sick"}
                      type={"button"}
                      data-native-key="leave-new-223"
                      onClick={(event) => ui.activate("leave-new-223", event)}
                    >
                      <svg
                        width={"12"}
                        height={"12"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.8"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        data-native-key="leave-new-224"
                      >
                        <path
                          d={"M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"}
                          data-native-key="leave-new-225"
                        ></path>
                      </svg>
                      {ui.text("leave-new-226", " Sick Leave")}
                    </button>
                    <button
                      className={ui.className("leave-new-227", "chip")}
                      data-nlty={"Earned"}
                      type={"button"}
                      data-native-key="leave-new-227"
                      onClick={(event) => ui.activate("leave-new-227", event)}
                    >
                      <svg
                        width={"12"}
                        height={"12"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.8"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        data-native-key="leave-new-228"
                      >
                        <rect
                          x={"3"}
                          y={"7"}
                          width={"18"}
                          height={"13"}
                          rx={"2"}
                          data-native-key="leave-new-229"
                        ></rect>
                        <path d={"M9 7V5h6v2"} data-native-key="leave-new-230"></path>
                      </svg>
                      {ui.text("leave-new-231", " Earned Leave")}
                    </button>
                    <button
                      className={ui.className("leave-new-232", "chip")}
                      data-nlty={"WFH"}
                      type={"button"}
                      data-native-key="leave-new-232"
                      onClick={(event) => ui.activate("leave-new-232", event)}
                    >
                      <svg
                        width={"12"}
                        height={"12"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.8"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        data-native-key="leave-new-233"
                      >
                        <path d={"M4 11 12 4l8 7v9H4z"} data-native-key="leave-new-234"></path>
                        <path d={"M10 20v-5h4v5"} data-native-key="leave-new-235"></path>
                      </svg>
                      {ui.text("leave-new-236", " Work From Home")}
                    </button>
                    <button
                      className={ui.className("leave-new-237", "chip")}
                      data-nlty={"Emergency"}
                      type={"button"}
                      data-native-key="leave-new-237"
                      onClick={(event) => ui.activate("leave-new-237", event)}
                    >
                      <svg
                        width={"12"}
                        height={"12"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.8"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        data-native-key="leave-new-238"
                      >
                        <path d={"M12 3 2 21h20zM12 10v5M12 18v.5"} data-native-key="leave-new-239"></path>
                      </svg>
                      {ui.text("leave-new-240", " Emergency")}
                    </button>
                    <button
                      className={ui.className("leave-new-241", "chip")}
                      data-nlty={"CompOff"}
                      type={"button"}
                      data-native-key="leave-new-241"
                      onClick={(event) => ui.activate("leave-new-241", event)}
                    >
                      <svg
                        width={"12"}
                        height={"12"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.8"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        data-native-key="leave-new-242"
                      >
                        <path
                          d={"M20 11a8 8 0 0 0-14.9-3M4 4v4h4M4 13a8 8 0 0 0 14.9 3M20 20v-4h-4"}
                          data-native-key="leave-new-243"
                        ></path>
                      </svg>
                      {ui.text("leave-new-244", " Comp-off")}
                    </button>
                  </div>
                  <div className={ui.className("leave-new-245", "v4fg")} data-native-key="leave-new-245">
                    <div className={ui.className("leave-new-246", "fl")} data-native-key="leave-new-246">
                      <label data-native-key="leave-new-247">{ui.text("leave-new-248", "From")}</label>
                      <input
                        type={"date"}
                        className={ui.className("leave-new-249", "inp")}
                        data-nl={"a"}
                        min={"2026-12-03"}
                        data-native-key="leave-new-249"
                        value={ui.value("leave-new-249", "2026-12-10")}
                        onChange={(event) => ui.change("leave-new-249", event.target.value, event)}
                      />
                    </div>
                    <div className={ui.className("leave-new-250", "fl")} data-native-key="leave-new-250">
                      <label data-native-key="leave-new-251">{ui.text("leave-new-252", "To")}</label>
                      <input
                        type={"date"}
                        className={ui.className("leave-new-253", "inp")}
                        data-nl={"b"}
                        min={"2026-12-03"}
                        data-native-key="leave-new-253"
                        value={ui.value("leave-new-253", "2026-12-10")}
                        onChange={(event) => ui.change("leave-new-253", event.target.value, event)}
                      />
                    </div>
                    <div className={ui.className("leave-new-254", "fl")} data-native-key="leave-new-254">
                      <label data-native-key="leave-new-255">{ui.text("leave-new-256", "Half day")}</label>
                      <button
                        type={"button"}
                        className={ui.className("leave-new-257", "v4sw")}
                        id={"nlhalf"}
                        role={"switch"}
                        aria-checked={"false"}
                        aria-label={"Half day"}
                        data-native-key="leave-new-257"
                        onClick={(event) => ui.activate("leave-new-257", event)}
                      ></button>
                    </div>
                  </div>
                  <div className={ui.className("leave-new-258", "fl")} data-native-key="leave-new-258">
                    <label data-native-key="leave-new-259">{ui.text("leave-new-260", "Reason")}</label>
                    <textarea
                      className={ui.className("leave-new-261", "inp")}
                      rows={"3"}
                      data-nl={"why"}
                      placeholder={"Say why — your approver sees this"}
                      data-native-key="leave-new-261"
                      value={ui.value("leave-new-261", "")}
                      onChange={(event) => ui.change("leave-new-261", event.target.value, event)}
                    ></textarea>
                  </div>
                  <div className={ui.className("leave-new-262", "fl")} data-native-key="leave-new-262">
                    <label data-native-key="leave-new-263">
                      {ui.text("leave-new-264", "Document (optional)")}
                    </label>
                    <span
                      style={{ display: "flex", gap: "8px", alignItems: "center" }}
                      data-native-key="leave-new-265"
                    >
                      <label
                        className={ui.className("leave-new-266", "btn sm")}
                        style={{ cursor: "pointer" }}
                        data-native-key="leave-new-266"
                      >
                        <svg
                          width={"12"}
                          height={"12"}
                          viewBox={"0 0 24 24"}
                          fill={"none"}
                          stroke={"currentColor"}
                          strokeWidth={"1.8"}
                          strokeLinecap={"round"}
                          strokeLinejoin={"round"}
                          data-native-key="leave-new-267"
                        >
                          <path
                            d={
                              "m21 11-8.5 8.5a5 5 0 0 1-7-7L14 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L15 7"
                            }
                            data-native-key="leave-new-268"
                          ></path>
                        </svg>
                        {ui.text("leave-new-269", "Attach a file")}
                        <input
                          type={"file"}
                          id={"nlfile"}
                          hidden={true}
                          data-native-key="leave-new-270"
                          onChange={(event) => ui.file("leave-new-270", event.target.files)}
                        />
                      </label>
                      <button
                        className={ui.className("leave-new-271", "btn sm")}
                        id={"nlsample"}
                        type={"button"}
                        data-native-key="leave-new-271"
                        onClick={(event) => ui.activate("leave-new-271", event)}
                      >
                        {ui.text("leave-new-272", "Use sample: doctor_note.pdf")}
                      </button>
                    </span>
                  </div>
                </section>
              </div>
              <div data-native-key="leave-new-273">
                <section
                  className={ui.className("leave-new-274", "v4card")}
                  id={"nl2"}
                  data-native-key="leave-new-274"
                >
                  <div className={ui.className("leave-new-275", "v4ch")} data-native-key="leave-new-275">
                    <h3 data-native-key="leave-new-276">
                      {ui.text("leave-new-277", "Check before you send")}
                    </h3>
                  </div>
                  <dl className={ui.className("leave-new-278", "kv")} data-native-key="leave-new-278">
                    <dt data-native-key="leave-new-279">{ui.text("leave-new-280", "Working days")}</dt>
                    <dd data-native-key="leave-new-281">
                      <b data-native-key="leave-new-282">{ui.text("leave-new-283", "1")}</b>
                      {ui.text("leave-new-284", " (Sundays and holidays are not counted)")}
                    </dd>
                    <dt data-native-key="leave-new-285">{ui.text("leave-new-286", "Balance")}</dt>
                    <dd data-native-key="leave-new-287">
                      {ui.text("leave-new-288", "6 casual leave days left")}
                    </dd>
                    <dt data-native-key="leave-new-289">{ui.text("leave-new-290", "Approver")}</dt>
                    <dd data-native-key="leave-new-291">{ui.text("leave-new-292", "An admin")}</dd>
                    <dt data-native-key="leave-new-293">{ui.text("leave-new-294", "Policy")}</dt>
                    <dd data-native-key="leave-new-295">
                      {ui.text("leave-new-296", "1 days notice · up to 3 days at a time")}
                    </dd>
                  </dl>
                </section>
                <div className={ui.className("leave-new-297", "v4mf")} data-native-key="leave-new-297">
                  <span
                    className={ui.className("leave-new-298", "err")}
                    data-native-key="leave-new-298"
                  ></span>
                  <button
                    className={ui.className("leave-new-299", "btn")}
                    id={"nlcancel"}
                    type={"button"}
                    data-native-key="leave-new-299"
                    onClick={(event) => ui.activate("leave-new-299", event)}
                  >
                    {ui.text("leave-new-300", "Cancel")}
                  </button>
                  <button
                    className={ui.className("leave-new-301", "btn pri")}
                    id={"nlsend"}
                    type={"button"}
                    data-native-key="leave-new-301"
                    onClick={(event) => ui.activate("leave-new-301", event)}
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
                      data-native-key="leave-new-302"
                    >
                      <path d={"M22 2 11 13M22 2l-7 20-4-9-9-4z"} data-native-key="leave-new-303"></path>
                    </svg>
                    {ui.text("leave-new-304", "Send for approval")}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        {ui.text("leave-new-305", "\n")}
      </div>
      {ui.text("leave-new-306", "\n")}
      <div
        className={ui.className("leave-new-307", "toast")}
        id={"toast"}
        data-native-key="leave-new-307"
      ></div>
      {ui.text("leave-new-308", "\n\n\n\n")}
    </div>
  );
}
