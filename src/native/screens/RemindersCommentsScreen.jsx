// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function RemindersCommentsScreen({ ui, shell = false }) {
  if (shell) return (
<div
          className={ui.className("reminders-comments-169", "wrap")}
          id={"view"}
          data-native-key="reminders-comments-169"
        >
          <button
            className={ui.className("reminders-comments-170", "back")}
            data-back={"1"}
            type={"button"}
            data-native-key="reminders-comments-170"
            onClick={(event) => ui.activate("reminders-comments-170", event)}
          >
            {ui.text("reminders-comments-171", "← Back to Tasks")}
          </button>
          <div
            className={ui.className("reminders-comments-172", "hero")}
            data-native-key="reminders-comments-172"
          >
            <div
              className={ui.className("reminders-comments-173", "hico")}
              data-native-key="reminders-comments-173"
            >
              <svg
                width={"24"}
                height={"24"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key="reminders-comments-174"
              >
                <rect
                  x={"4"}
                  y={"4"}
                  width={"16"}
                  height={"16"}
                  rx={"2"}
                  data-native-key="reminders-comments-175"
                ></rect>
                <path d={"m8 12 3 3 5-6"} data-native-key="reminders-comments-176"></path>
              </svg>
            </div>
            <div style={{ flex: "1", minWidth: "280px" }} data-native-key="reminders-comments-177">
              <h1 data-native-key="reminders-comments-178">
                {ui.heading("reminders-comments-179", "Send revised quote to MRK Castings")}
              </h1>
              <div
                className={ui.className("reminders-comments-180", "meta")}
                data-native-key="reminders-comments-180"
              >
                <span
                  className={ui.className("reminders-comments-181", "rec")}
                  data-native-key="reminders-comments-181"
                >
                  {ui.text("reminders-comments-182", "TSK-1873")}
                </span>
                <span
                  className={ui.className("reminders-comments-183", "pr Urgent")}
                  data-native-key="reminders-comments-183"
                >
                  {ui.text("reminders-comments-184", "Urgent")}
                </span>
                <span
                  className={ui.className("reminders-comments-185", "age")}
                  data-native-key="reminders-comments-185"
                >
                  {ui.text("reminders-comments-186", "6 days old")}
                </span>
                <span
                  className={ui.className("reminders-comments-187", "due")}
                  data-native-key="reminders-comments-187"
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
                    data-native-key="reminders-comments-188"
                  >
                    <rect
                      x={"4"}
                      y={"5"}
                      width={"16"}
                      height={"16"}
                      rx={"2"}
                      data-native-key="reminders-comments-189"
                    ></rect>
                    <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="reminders-comments-190"></path>
                  </svg>
                  {ui.text("reminders-comments-191", "Due 04 Dec 2026")}
                </span>
              </div>
            </div>
            <div
              className={ui.className("reminders-comments-192", "r")}
              data-native-key="reminders-comments-192"
            >
              <select
                className={ui.className("reminders-comments-193", "sel")}
                id={"tst"}
                data-native-key="reminders-comments-193"
                value={ui.value("reminders-comments-193", "todo")}
                onChange={(event) => ui.change("reminders-comments-193", event.target.value, event)}
              >
                <option data-native-key="reminders-comments-194">
                  {ui.text("reminders-comments-195", "To-Do")}
                </option>
                <option data-native-key="reminders-comments-196">
                  {ui.text("reminders-comments-197", "This Week")}
                </option>
                <option data-native-key="reminders-comments-198">
                  {ui.text("reminders-comments-199", "In Progress")}
                </option>
                <option data-native-key="reminders-comments-200">
                  {ui.text("reminders-comments-201", "Done")}
                </option>
              </select>
              <button
                className={ui.className("reminders-comments-202", "btn")}
                id={"tedit"}
                type={"button"}
                data-native-key="reminders-comments-202"
                onClick={(event) => ui.activate("reminders-comments-202", event)}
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
                  data-native-key="reminders-comments-203"
                >
                  <path d={"M4 20h4L19 9l-4-4L4 16z"} data-native-key="reminders-comments-204"></path>
                </svg>
                {ui.text("reminders-comments-205", "Edit")}
              </button>
              <button
                className={ui.className("reminders-comments-206", "btn")}
                id={"tdel"}
                style={{ color: "var(--red)" }}
                type={"button"}
                data-native-key="reminders-comments-206"
                onClick={(event) => ui.activate("reminders-comments-206", event)}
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
                  data-native-key="reminders-comments-207"
                >
                  <path
                    d={"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"}
                    data-native-key="reminders-comments-208"
                  ></path>
                </svg>
                {ui.text("reminders-comments-209", "Delete")}
              </button>
              <button
                className={ui.className("reminders-comments-210", "btn pri")}
                id={"trbtn"}
                type={"button"}
                data-native-key="reminders-comments-210"
                onClick={(event) => ui.activate("reminders-comments-210", event)}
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
                  data-native-key="reminders-comments-211"
                >
                  <path
                    d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                    data-native-key="reminders-comments-212"
                  ></path>
                </svg>
                {ui.text("reminders-comments-213", "Send reminder")}
              </button>
            </div>
          </div>
          <div
            className={ui.className("reminders-comments-214", "cols2")}
            data-native-key="reminders-comments-214"
          >
            <div data-native-key="reminders-comments-215">
              <div id={"trem"} data-native-key="reminders-comments-216">
                <div
                  className={ui.className("reminders-comments-217", "remc")}
                  data-rk={"task-TSK-1873"}
                  data-native-key="reminders-comments-217"
                  onClick={(event) => ui.activate("reminders-comments-217", event)}
                >
                  <div
                    className={ui.className("reminders-comments-218", "rh")}
                    data-native-key="reminders-comments-218"
                  >
                    <svg
                      width={"16"}
                      height={"16"}
                      viewBox={"0 0 24 24"}
                      fill={"none"}
                      stroke={"#0F4A3A"}
                      strokeWidth={"1.8"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      data-native-key="reminders-comments-219"
                    >
                      <path
                        d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                        data-native-key="reminders-comments-220"
                      ></path>
                    </svg>
                    <b data-native-key="reminders-comments-221">
                      {ui.text("reminders-comments-222", "Send a reminder")}
                    </b>
                    <span
                      className={ui.className("reminders-comments-223", "sub")}
                      data-native-key="reminders-comments-223"
                    >
                      {ui.text("reminders-comments-224", "about “Send revised quote to MRK Castings”")}
                    </span>
                  </div>
                  <div
                    className={ui.className("reminders-comments-225", "rrow")}
                    data-native-key="reminders-comments-225"
                  >
                    <label data-native-key="reminders-comments-226">
                      {ui.text("reminders-comments-227", "To")}
                    </label>
                    <div
                      className={ui.className("reminders-comments-228", "wr")}
                      data-native-key="reminders-comments-228"
                    >
                      <span
                        className={ui.className("reminders-comments-229", "pch")}
                        data-native-key="reminders-comments-229"
                      >
                        <span
                          className={ui.className("reminders-comments-230", "avt")}
                          title={"Sneha Verma"}
                          style={{ background: "#3B82F6", width: "20px", height: "20px", fontSize: "8px" }}
                          data-native-key="reminders-comments-230"
                        >
                          {ui.text("reminders-comments-231", "SV")}
                        </span>
                        {ui.text("reminders-comments-232", "Sneha Verma")}
                        <b
                          data-ra={"rmto"}
                          data-n={"Sneha Verma"}
                          data-native-key="reminders-comments-233"
                          onClick={(event) => ui.activate("reminders-comments-233", event)}
                        >
                          {ui.text("reminders-comments-234", "×")}
                        </b>
                      </span>
                      <select
                        className={ui.className("reminders-comments-235", "sel")}
                        data-ra={"addto"}
                        data-native-key="reminders-comments-235"
                        value={ui.value("reminders-comments-235", "")}
                        onChange={(event) => ui.change("reminders-comments-235", event.target.value, event)}
                      >
                        <option data-native-key="reminders-comments-236">
                          {ui.text("reminders-comments-237", "+ Add person")}
                        </option>
                        <option data-native-key="reminders-comments-238">
                          {ui.text("reminders-comments-239", "Naveen Kumar S")}
                        </option>
                        <option data-native-key="reminders-comments-240">
                          {ui.text("reminders-comments-241", "Dhiraj")}
                        </option>
                        <option data-native-key="reminders-comments-242">
                          {ui.text("reminders-comments-243", "Priya")}
                        </option>
                        <option data-native-key="reminders-comments-244">
                          {ui.text("reminders-comments-245", "Akshay")}
                        </option>
                        <option data-native-key="reminders-comments-246">
                          {ui.text("reminders-comments-247", "Ravi Kumar")}
                        </option>
                        <option data-native-key="reminders-comments-248">
                          {ui.text("reminders-comments-249", "Anil")}
                        </option>
                        <option data-native-key="reminders-comments-250">
                          {ui.text("reminders-comments-251", "Swapnil Rawal")}
                        </option>
                        <option data-native-key="reminders-comments-252">
                          {ui.text("reminders-comments-253", "Ravi Teja")}
                        </option>
                        <option data-native-key="reminders-comments-254">
                          {ui.text("reminders-comments-255", "Bijay Nayak")}
                        </option>
                        <option data-native-key="reminders-comments-256">
                          {ui.text("reminders-comments-257", "Amit Patil")}
                        </option>
                      </select>
                    </div>
                  </div>
                  <div
                    className={ui.className("reminders-comments-258", "rrow")}
                    data-native-key="reminders-comments-258"
                  >
                    <label data-native-key="reminders-comments-259">
                      {ui.text("reminders-comments-260", "Send on")}
                    </label>
                    <div
                      className={ui.className("reminders-comments-261", "wr")}
                      data-native-key="reminders-comments-261"
                    >
                      <button
                        className={ui.className("reminders-comments-262", "tgl on")}
                        data-ra={"ch"}
                        data-c={"App"}
                        type={"button"}
                        data-native-key="reminders-comments-262"
                        onClick={(event) => ui.activate("reminders-comments-262", event)}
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
                          data-native-key="reminders-comments-263"
                        >
                          <rect
                            x={"7"}
                            y={"2"}
                            width={"10"}
                            height={"20"}
                            rx={"2"}
                            data-native-key="reminders-comments-264"
                          ></rect>
                          <path d={"M11 18h2"} data-native-key="reminders-comments-265"></path>
                        </svg>
                        {ui.text("reminders-comments-266", "App notification")}
                      </button>
                      <button
                        className={ui.className("reminders-comments-267", "tgl")}
                        data-ra={"ch"}
                        data-c={"Email"}
                        type={"button"}
                        data-native-key="reminders-comments-267"
                        onClick={(event) => ui.activate("reminders-comments-267", event)}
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
                          data-native-key="reminders-comments-268"
                        >
                          <rect
                            x={"3"}
                            y={"5"}
                            width={"18"}
                            height={"14"}
                            rx={"2"}
                            data-native-key="reminders-comments-269"
                          ></rect>
                          <path d={"m3 7 9 6 9-6"} data-native-key="reminders-comments-270"></path>
                        </svg>
                        {ui.text("reminders-comments-271", "Email")}
                      </button>
                      <button
                        className={ui.className("reminders-comments-272", "tgl on")}
                        data-ra={"ch"}
                        data-c={"WhatsApp"}
                        type={"button"}
                        data-native-key="reminders-comments-272"
                        onClick={(event) => ui.activate("reminders-comments-272", event)}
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
                          data-native-key="reminders-comments-273"
                        >
                          <path
                            d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"}
                            data-native-key="reminders-comments-274"
                          ></path>
                          <path
                            d={"M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"}
                            data-native-key="reminders-comments-275"
                          ></path>
                        </svg>
                        {ui.text("reminders-comments-276", "WhatsApp")}
                      </button>
                    </div>
                  </div>
                  <div
                    className={ui.className("reminders-comments-277", "rrow")}
                    data-native-key="reminders-comments-277"
                  >
                    <label data-native-key="reminders-comments-278">
                      {ui.text("reminders-comments-279", "Message")}
                    </label>
                    <textarea
                      className={ui.className("reminders-comments-280", "inp")}
                      rows={"3"}
                      data-ra={"msg"}
                      data-native-key="reminders-comments-280"
                      value={ui.value(
                        "reminders-comments-280",
                        "Hi Sneha, a reminder about “Send revised quote to MRK Castings” — due 04 Dec. Please update the status in Grid today.",
                      )}
                      onChange={(event) => ui.change("reminders-comments-280", event.target.value, event)}
                    ></textarea>
                  </div>
                  <div
                    className={ui.className("reminders-comments-281", "rrow")}
                    data-native-key="reminders-comments-281"
                  >
                    <label data-native-key="reminders-comments-282">
                      {ui.text("reminders-comments-283", "When")}
                    </label>
                    <div
                      className={ui.className("reminders-comments-284", "wr")}
                      data-native-key="reminders-comments-284"
                    >
                      <button
                        className={ui.className("reminders-comments-285", "tgl on")}
                        data-ra={"when"}
                        data-w={"now"}
                        type={"button"}
                        data-native-key="reminders-comments-285"
                        onClick={(event) => ui.activate("reminders-comments-285", event)}
                      >
                        {ui.text("reminders-comments-286", "Send now")}
                      </button>
                      <button
                        className={ui.className("reminders-comments-287", "tgl")}
                        data-ra={"when"}
                        data-w={"sched"}
                        type={"button"}
                        data-native-key="reminders-comments-287"
                        onClick={(event) => ui.activate("reminders-comments-287", event)}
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
                          data-native-key="reminders-comments-288"
                        >
                          <rect
                            x={"4"}
                            y={"5"}
                            width={"16"}
                            height={"16"}
                            rx={"2"}
                            data-native-key="reminders-comments-289"
                          ></rect>
                          <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="reminders-comments-290"></path>
                        </svg>
                        {ui.text("reminders-comments-291", "Schedule")}
                      </button>
                      <button
                        className={ui.className("reminders-comments-292", "tgl")}
                        data-ra={"when"}
                        data-w={"daily"}
                        type={"button"}
                        data-native-key="reminders-comments-292"
                        onClick={(event) => ui.activate("reminders-comments-292", event)}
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
                          data-native-key="reminders-comments-293"
                        >
                          <path
                            d={"M20 11a8 8 0 0 0-14.9-3M4 4v4h4M4 13a8 8 0 0 0 14.9 3M20 20v-4h-4"}
                            data-native-key="reminders-comments-294"
                          ></path>
                        </svg>
                        {ui.text("reminders-comments-295", "Every day until task is done")}
                      </button>
                    </div>
                  </div>
                  <div
                    className={ui.className("reminders-comments-296", "rprev")}
                    data-native-key="reminders-comments-296"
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
                      data-native-key="reminders-comments-297"
                    >
                      <path d={"m5 13 4 4L19 7"} data-native-key="reminders-comments-298"></path>
                    </svg>
                    {ui.text("reminders-comments-299", " Sneha Verma will get this on App, WhatsApp now.")}
                  </div>
                  <div style={{ display: "flex", gap: "8px" }} data-native-key="reminders-comments-300">
                    <button
                      className={ui.className("reminders-comments-301", "btn pri")}
                      data-ra={"send"}
                      type={"button"}
                      data-native-key="reminders-comments-301"
                      onClick={(event) => ui.activate("reminders-comments-301", event)}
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
                        data-native-key="reminders-comments-302"
                      >
                        <path
                          d={"M22 2 11 13M22 2l-7 20-4-9-9-4z"}
                          data-native-key="reminders-comments-303"
                        ></path>
                      </svg>
                      {ui.text("reminders-comments-304", "Send reminder")}
                    </button>
                    <button
                      className={ui.className("reminders-comments-305", "btn")}
                      data-ra={"cancel"}
                      type={"button"}
                      data-native-key="reminders-comments-305"
                      onClick={(event) => ui.activate("reminders-comments-305", event)}
                    >
                      {ui.text("reminders-comments-306", "Cancel")}
                    </button>
                  </div>
                </div>
              </div>
              <div
                className={ui.className("reminders-comments-307", "panel")}
                style={{ padding: "16px 18px" }}
                data-native-key="reminders-comments-307"
              >
                <h3
                  data-native-key="reminders-comments-308"
                  onClick={(event) => ui.fold("reminders-comments-308", event)}
                >
                  {ui.text("reminders-comments-309", "Details")}
                </h3>
                <dl
                  className={ui.className("reminders-comments-310", "kv2")}
                  data-native-key="reminders-comments-310"
                >
                  <dt data-native-key="reminders-comments-311">
                    {ui.text("reminders-comments-312", "Assigned to")}
                  </dt>
                  <dd data-native-key="reminders-comments-313">
                    <span
                      style={{ display: "inline-flex", gap: "7px", alignItems: "center", flexWrap: "wrap" }}
                      data-native-key="reminders-comments-314"
                    >
                      <span
                        className={ui.className("reminders-comments-315", "avs")}
                        title={"Sneha Verma"}
                        data-native-key="reminders-comments-315"
                      >
                        <span
                          style={{
                            display: "inline-flex",
                            marginLeft: "0px",
                            borderRadius: "50%",
                            boxShadow: "0 0 0 2px #fff",
                          }}
                          data-native-key="reminders-comments-316"
                        >
                          <span
                            className={ui.className("reminders-comments-317", "avt")}
                            title={"Sneha Verma"}
                            style={{ background: "#3B82F6", width: "22px", height: "22px", fontSize: "8px" }}
                            data-native-key="reminders-comments-317"
                          >
                            {ui.text("reminders-comments-318", "SV")}
                          </span>
                        </span>
                      </span>
                      <span style={{ marginLeft: "7px" }} data-native-key="reminders-comments-319">
                        {ui.text("reminders-comments-320", "Sneha Verma")}
                      </span>
                    </span>
                  </dd>
                  <dt data-native-key="reminders-comments-321">
                    {ui.text("reminders-comments-322", "Created by")}
                  </dt>
                  <dd data-native-key="reminders-comments-323">
                    {ui.text("reminders-comments-324", "Priya · 27 Nov 2026")}
                  </dd>
                  <dt data-native-key="reminders-comments-325">
                    {ui.text("reminders-comments-326", "Status")}
                  </dt>
                  <dd data-native-key="reminders-comments-327">
                    {ui.text("reminders-comments-328", "To-Do")}
                  </dd>
                  <dt data-native-key="reminders-comments-329">
                    {ui.text("reminders-comments-330", "Customer / lead")}
                  </dt>
                  <dd data-native-key="reminders-comments-331">
                    <a
                      className={ui.className("reminders-comments-332", "lk")}
                      id={"tlead"}
                      style={{ color: "var(--primary)", fontWeight: "600" }}
                      data-native-key="reminders-comments-332"
                      onClick={(event) => ui.activate("reminders-comments-332", event)}
                    >
                      {ui.text("reminders-comments-333", "MRK Castings")}
                    </a>
                  </dd>
                  <dt data-native-key="reminders-comments-334">
                    {ui.text("reminders-comments-335", "Description")}
                  </dt>
                  <dd
                    style={{ fontWeight: "400", lineHeight: "1.55" }}
                    data-native-key="reminders-comments-336"
                  >
                    {ui.text(
                      "reminders-comments-337",
                      "Revised quote for the LDO-to-LPG burner package with the agreed discount.",
                    )}
                  </dd>
                </dl>
              </div>
              <div
                className={ui.className("reminders-comments-338", "panel")}
                style={{ padding: "16px 18px" }}
                id={"tth"}
                data-native-key="reminders-comments-338"
              >
                <div
                  className={ui.className("reminders-comments-339", "thd")}
                  data-native-key="reminders-comments-339"
                >
                  <h3
                    data-native-key="reminders-comments-340"
                    onClick={(event) => ui.fold("reminders-comments-340", event)}
                  >
                    {ui.text("reminders-comments-341", "Comments ")}
                    <span
                      className={ui.className("reminders-comments-342", "cn")}
                      data-native-key="reminders-comments-342"
                    >
                      {ui.text("reminders-comments-343", "3")}
                    </span>
                  </h3>
                  <div
                    className={ui.className("reminders-comments-344", "seg sm")}
                    data-act={"filtwrap"}
                    data-native-key="reminders-comments-344"
                    onClick={(event) => ui.activate("reminders-comments-344", event)}
                  >
                    <button
                      data-act={"filt"}
                      data-f={"all"}
                      className={ui.className("reminders-comments-345", "on")}
                      type={"button"}
                      data-native-key="reminders-comments-345"
                      onClick={(event) => ui.activate("reminders-comments-345", event)}
                    >
                      {ui.text("reminders-comments-346", "All")}
                    </button>
                    <button
                      data-act={"filt"}
                      data-f={"c"}
                      type={"button"}
                      data-native-key="reminders-comments-347"
                      onClick={(event) => ui.activate("reminders-comments-347", event)}
                    >
                      {ui.text("reminders-comments-348", "Comments")}
                    </button>
                    <button
                      data-act={"filt"}
                      data-f={"s"}
                      type={"button"}
                      data-native-key="reminders-comments-349"
                      onClick={(event) => ui.activate("reminders-comments-349", event)}
                    >
                      {ui.text("reminders-comments-350", "Updates")}
                    </button>
                  </div>
                </div>
                <div
                  className={ui.className("reminders-comments-351", "pinned")}
                  data-native-key="reminders-comments-351"
                >
                  <div
                    className={ui.className("reminders-comments-352", "pl")}
                    data-native-key="reminders-comments-352"
                  >
                    <svg
                      width={"11"}
                      height={"11"}
                      viewBox={"0 0 24 24"}
                      fill={"none"}
                      stroke={"currentColor"}
                      strokeWidth={"1.8"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      data-native-key="reminders-comments-353"
                    >
                      <path
                        d={"M12 17v5M5 17h14l-2-4V5H7v8z"}
                        data-native-key="reminders-comments-354"
                      ></path>
                    </svg>
                    {ui.text("reminders-comments-355", "Pinned")}
                  </div>
                  <div
                    className={ui.className("reminders-comments-356", "cmt")}
                    data-c={"S96"}
                    data-native-key="reminders-comments-356"
                    onClick={(event) => ui.activate("reminders-comments-356", event)}
                  >
                    <span
                      className={ui.className("reminders-comments-357", "avt")}
                      title={"Priya"}
                      style={{ background: "#2F5D8A", width: "32px", height: "32px", fontSize: "12px" }}
                      data-native-key="reminders-comments-357"
                    >
                      {ui.text("reminders-comments-358", "P")}
                    </span>
                    <div data-native-key="reminders-comments-359">
                      <div
                        className={ui.className("reminders-comments-360", "who")}
                        data-native-key="reminders-comments-360"
                      >
                        <b data-native-key="reminders-comments-361">
                          {ui.text("reminders-comments-362", "Priya")}
                        </b>
                        <span
                          className={ui.className("reminders-comments-363", "role Manager")}
                          data-native-key="reminders-comments-363"
                        >
                          {ui.text("reminders-comments-364", "Manager")}
                        </span>
                        <span
                          className={ui.className("reminders-comments-365", "when")}
                          data-native-key="reminders-comments-365"
                        >
                          {ui.text("reminders-comments-366", "Today, 09:38 am")}
                        </span>
                      </div>
                      <div
                        className={ui.className("reminders-comments-367", "body")}
                        data-native-key="reminders-comments-367"
                      >
                        <span
                          className={ui.className("reminders-comments-368", "mention")}
                          data-native-key="reminders-comments-368"
                        >
                          {ui.text("reminders-comments-369", "@Sneha Verma")}
                        </span>
                        {ui.text(
                          "reminders-comments-370",
                          " please take this over from Anil — he is tied up at Pashamylaram this week. Customer wants the revised quote by ",
                        )}
                        <b data-native-key="reminders-comments-371">
                          {ui.text("reminders-comments-372", "Friday")}
                        </b>
                        {ui.text("reminders-comments-373", ".")}
                      </div>
                      <div
                        className={ui.className("reminders-comments-374", "reacts")}
                        data-native-key="reminders-comments-374"
                      >
                        <button
                          className={ui.className("reminders-comments-375", "rc")}
                          data-act={"react"}
                          data-e={"👍"}
                          title={"Sneha Verma, Dhiraj"}
                          type={"button"}
                          data-native-key="reminders-comments-375"
                          onClick={(event) => ui.activate("reminders-comments-375", event)}
                        >
                          {ui.text("reminders-comments-376", "👍 2")}
                        </button>
                        <button
                          className={ui.className("reminders-comments-377", "rc add")}
                          data-act={"pal"}
                          title={"Add reaction"}
                          type={"button"}
                          data-native-key="reminders-comments-377"
                          onClick={(event) => ui.activate("reminders-comments-377", event)}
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
                            data-native-key="reminders-comments-378"
                          >
                            <circle
                              cx={"12"}
                              cy={"12"}
                              r={"9"}
                              data-native-key="reminders-comments-379"
                            ></circle>
                            <path
                              d={"M8.5 14a4 4 0 0 0 7 0M9 9.5h.01M15 9.5h.01"}
                              data-native-key="reminders-comments-380"
                            ></path>
                          </svg>
                        </button>
                      </div>
                      <div
                        className={ui.className("reminders-comments-381", "cact")}
                        data-native-key="reminders-comments-381"
                      >
                        <a
                          data-act={"reply"}
                          data-native-key="reminders-comments-382"
                          onClick={(event) => ui.activate("reminders-comments-382", event)}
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
                            data-native-key="reminders-comments-383"
                          >
                            <path d={"M9 14 4 9l5-5"} data-native-key="reminders-comments-384"></path>
                            <path
                              d={"M4 9h10a6 6 0 0 1 6 6v4"}
                              data-native-key="reminders-comments-385"
                            ></path>
                          </svg>
                          {ui.text("reminders-comments-386", "Reply")}
                        </a>
                        <a
                          data-act={"pin"}
                          data-native-key="reminders-comments-387"
                          onClick={(event) => ui.activate("reminders-comments-387", event)}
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
                            data-native-key="reminders-comments-388"
                          >
                            <path
                              d={"M12 17v5M5 17h14l-2-4V5H7v8z"}
                              data-native-key="reminders-comments-389"
                            ></path>
                          </svg>
                          {ui.text("reminders-comments-390", "Unpin")}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className={ui.className("reminders-comments-391", "sysc")}
                  data-native-key="reminders-comments-391"
                >
                  <span
                    className={ui.className("reminders-comments-392", "si")}
                    data-native-key="reminders-comments-392"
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
                      data-native-key="reminders-comments-393"
                    >
                      <circle cx={"12"} cy={"8"} r={"4"} data-native-key="reminders-comments-394"></circle>
                      <path d={"M4 21a8 8 0 0 1 16 0"} data-native-key="reminders-comments-395"></path>
                    </svg>
                  </span>
                  <span data-native-key="reminders-comments-396">
                    <b data-native-key="reminders-comments-397">
                      {ui.text("reminders-comments-398", "Priya")}
                    </b>
                    {ui.text(
                      "reminders-comments-399",
                      " reassigned this task from Anil to Sneha Verma · Today, 09:36 am",
                    )}
                  </span>
                </div>
                <div
                  className={ui.className("reminders-comments-400", "cmt")}
                  data-c={"S97"}
                  data-native-key="reminders-comments-400"
                  onClick={(event) => ui.activate("reminders-comments-400", event)}
                >
                  <span
                    className={ui.className("reminders-comments-401", "avt")}
                    title={"Sneha Verma"}
                    style={{ background: "#3B82F6", width: "32px", height: "32px", fontSize: "12px" }}
                    data-native-key="reminders-comments-401"
                  >
                    {ui.text("reminders-comments-402", "SV")}
                  </span>
                  <div data-native-key="reminders-comments-403">
                    <div
                      className={ui.className("reminders-comments-404", "who")}
                      data-native-key="reminders-comments-404"
                    >
                      <b data-native-key="reminders-comments-405">
                        {ui.text("reminders-comments-406", "Sneha Verma")}
                      </b>
                      <span
                        className={ui.className("reminders-comments-407", "role Member")}
                        data-native-key="reminders-comments-407"
                      >
                        {ui.text("reminders-comments-408", "Member")}
                      </span>
                      <span
                        className={ui.className("reminders-comments-409", "when")}
                        data-native-key="reminders-comments-409"
                      >
                        {ui.text("reminders-comments-410", "Today, 10:05 am")}
                      </span>
                    </div>
                    <div
                      className={ui.className("reminders-comments-411", "body")}
                      data-native-key="reminders-comments-411"
                    >
                      {ui.text(
                        "reminders-comments-412",
                        "Got it. They are asking for a 3% discount on the burner package. ",
                      )}
                      <span
                        className={ui.className("reminders-comments-413", "mention")}
                        data-native-key="reminders-comments-413"
                      >
                        {ui.text("reminders-comments-414", "@Dhiraj")}
                      </span>
                      {ui.text("reminders-comments-415", " can we do that?")}
                    </div>
                    <div
                      className={ui.className("reminders-comments-416", "files")}
                      data-native-key="reminders-comments-416"
                    >
                      <span
                        className={ui.className("reminders-comments-417", "file")}
                        data-native-key="reminders-comments-417"
                      >
                        <em
                          className={ui.className("reminders-comments-418", "PDF")}
                          data-native-key="reminders-comments-418"
                        >
                          {ui.text("reminders-comments-419", "PDF")}
                        </em>
                        {ui.text("reminders-comments-420", "MRK_quote_v2.pdf")}
                      </span>
                    </div>
                    <div
                      className={ui.className("reminders-comments-421", "reacts")}
                      data-native-key="reminders-comments-421"
                    >
                      <button
                        className={ui.className("reminders-comments-422", "rc add")}
                        data-act={"pal"}
                        title={"Add reaction"}
                        type={"button"}
                        data-native-key="reminders-comments-422"
                        onClick={(event) => ui.activate("reminders-comments-422", event)}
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
                          data-native-key="reminders-comments-423"
                        >
                          <circle
                            cx={"12"}
                            cy={"12"}
                            r={"9"}
                            data-native-key="reminders-comments-424"
                          ></circle>
                          <path
                            d={"M8.5 14a4 4 0 0 0 7 0M9 9.5h.01M15 9.5h.01"}
                            data-native-key="reminders-comments-425"
                          ></path>
                        </svg>
                      </button>
                    </div>
                    <div
                      className={ui.className("reminders-comments-426", "cact")}
                      data-native-key="reminders-comments-426"
                    >
                      <a
                        data-act={"reply"}
                        data-native-key="reminders-comments-427"
                        onClick={(event) => ui.activate("reminders-comments-427", event)}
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
                          data-native-key="reminders-comments-428"
                        >
                          <path d={"M9 14 4 9l5-5"} data-native-key="reminders-comments-429"></path>
                          <path d={"M4 9h10a6 6 0 0 1 6 6v4"} data-native-key="reminders-comments-430"></path>
                        </svg>
                        {ui.text("reminders-comments-431", "Reply")}
                      </a>
                      <a
                        data-act={"pin"}
                        data-native-key="reminders-comments-432"
                        onClick={(event) => ui.activate("reminders-comments-432", event)}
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
                          data-native-key="reminders-comments-433"
                        >
                          <path
                            d={"M12 17v5M5 17h14l-2-4V5H7v8z"}
                            data-native-key="reminders-comments-434"
                          ></path>
                        </svg>
                        {ui.text("reminders-comments-435", "Pin")}
                      </a>
                    </div>
                    <div
                      className={ui.className("reminders-comments-436", "rep")}
                      data-native-key="reminders-comments-436"
                    >
                      <div
                        className={ui.className("reminders-comments-437", "cmt")}
                        data-c={"S98"}
                        data-native-key="reminders-comments-437"
                        onClick={(event) => ui.activate("reminders-comments-437", event)}
                      >
                        <span
                          className={ui.className("reminders-comments-438", "avt")}
                          title={"Dhiraj"}
                          style={{ background: "#E0574F", width: "26px", height: "26px", fontSize: "10px" }}
                          data-native-key="reminders-comments-438"
                        >
                          {ui.text("reminders-comments-439", "D")}
                        </span>
                        <div data-native-key="reminders-comments-440">
                          <div
                            className={ui.className("reminders-comments-441", "who")}
                            data-native-key="reminders-comments-441"
                          >
                            <b data-native-key="reminders-comments-442">
                              {ui.text("reminders-comments-443", "Dhiraj")}
                            </b>
                            <span
                              className={ui.className("reminders-comments-444", "role Manager")}
                              data-native-key="reminders-comments-444"
                            >
                              {ui.text("reminders-comments-445", "Manager")}
                            </span>
                            <span
                              className={ui.className("reminders-comments-446", "when")}
                              data-native-key="reminders-comments-446"
                            >
                              {ui.text("reminders-comments-447", "Today, 10:40 am")}
                            </span>
                          </div>
                          <div
                            className={ui.className("reminders-comments-448", "body")}
                            data-native-key="reminders-comments-448"
                          >
                            {ui.text(
                              "reminders-comments-449",
                              "Yes, 3% is fine — not more. Keep the validity till 10 Dec.",
                            )}
                          </div>
                          <div
                            className={ui.className("reminders-comments-450", "reacts")}
                            data-native-key="reminders-comments-450"
                          >
                            <button
                              className={ui.className("reminders-comments-451", "rc")}
                              data-act={"react"}
                              data-e={"✅"}
                              title={"Sneha Verma"}
                              type={"button"}
                              data-native-key="reminders-comments-451"
                              onClick={(event) => ui.activate("reminders-comments-451", event)}
                            >
                              {ui.text("reminders-comments-452", "✅ 1")}
                            </button>
                            <button
                              className={ui.className("reminders-comments-453", "rc add")}
                              data-act={"pal"}
                              title={"Add reaction"}
                              type={"button"}
                              data-native-key="reminders-comments-453"
                              onClick={(event) => ui.activate("reminders-comments-453", event)}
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
                                data-native-key="reminders-comments-454"
                              >
                                <circle
                                  cx={"12"}
                                  cy={"12"}
                                  r={"9"}
                                  data-native-key="reminders-comments-455"
                                ></circle>
                                <path
                                  d={"M8.5 14a4 4 0 0 0 7 0M9 9.5h.01M15 9.5h.01"}
                                  data-native-key="reminders-comments-456"
                                ></path>
                              </svg>
                            </button>
                          </div>
                          <div
                            className={ui.className("reminders-comments-457", "cact")}
                            data-native-key="reminders-comments-457"
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className={ui.className("reminders-comments-458", "cmt intc")}
                  data-c={"S99"}
                  data-native-key="reminders-comments-458"
                  onClick={(event) => ui.activate("reminders-comments-458", event)}
                >
                  <span
                    className={ui.className("reminders-comments-459", "avt")}
                    title={"Dhiraj"}
                    style={{ background: "#E0574F", width: "32px", height: "32px", fontSize: "12px" }}
                    data-native-key="reminders-comments-459"
                  >
                    {ui.text("reminders-comments-460", "D")}
                  </span>
                  <div data-native-key="reminders-comments-461">
                    <div
                      className={ui.className("reminders-comments-462", "who")}
                      data-native-key="reminders-comments-462"
                    >
                      <b data-native-key="reminders-comments-463">
                        {ui.text("reminders-comments-464", "Dhiraj")}
                      </b>
                      <span
                        className={ui.className("reminders-comments-465", "role Manager")}
                        data-native-key="reminders-comments-465"
                      >
                        {ui.text("reminders-comments-466", "Manager")}
                      </span>
                      <span
                        className={ui.className("reminders-comments-467", "lockb")}
                        data-native-key="reminders-comments-467"
                      >
                        <svg
                          width={"10"}
                          height={"10"}
                          viewBox={"0 0 24 24"}
                          fill={"none"}
                          stroke={"currentColor"}
                          strokeWidth={"1.8"}
                          strokeLinecap={"round"}
                          strokeLinejoin={"round"}
                          data-native-key="reminders-comments-468"
                        >
                          <rect
                            x={"5"}
                            y={"11"}
                            width={"14"}
                            height={"10"}
                            rx={"2"}
                            data-native-key="reminders-comments-469"
                          ></rect>
                          <path d={"M8 11V8a4 4 0 0 1 8 0v3"} data-native-key="reminders-comments-470"></path>
                        </svg>
                        {ui.text("reminders-comments-471", "Internal note")}
                      </span>
                      <span
                        className={ui.className("reminders-comments-472", "when")}
                        data-native-key="reminders-comments-472"
                      >
                        {ui.text("reminders-comments-473", "Today, 10:44 am")}
                      </span>
                    </div>
                    <div
                      className={ui.className("reminders-comments-474", "body")}
                      data-native-key="reminders-comments-474"
                    >
                      {ui.text(
                        "reminders-comments-475",
                        "They delayed two payments last year. Insist on 30% advance with the PO.",
                      )}
                    </div>
                    <div
                      className={ui.className("reminders-comments-476", "reacts")}
                      data-native-key="reminders-comments-476"
                    >
                      <button
                        className={ui.className("reminders-comments-477", "rc add")}
                        data-act={"pal"}
                        title={"Add reaction"}
                        type={"button"}
                        data-native-key="reminders-comments-477"
                        onClick={(event) => ui.activate("reminders-comments-477", event)}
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
                          data-native-key="reminders-comments-478"
                        >
                          <circle
                            cx={"12"}
                            cy={"12"}
                            r={"9"}
                            data-native-key="reminders-comments-479"
                          ></circle>
                          <path
                            d={"M8.5 14a4 4 0 0 0 7 0M9 9.5h.01M15 9.5h.01"}
                            data-native-key="reminders-comments-480"
                          ></path>
                        </svg>
                      </button>
                    </div>
                    <div
                      className={ui.className("reminders-comments-481", "cact")}
                      data-native-key="reminders-comments-481"
                    >
                      <a
                        data-act={"reply"}
                        data-native-key="reminders-comments-482"
                        onClick={(event) => ui.activate("reminders-comments-482", event)}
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
                          data-native-key="reminders-comments-483"
                        >
                          <path d={"M9 14 4 9l5-5"} data-native-key="reminders-comments-484"></path>
                          <path d={"M4 9h10a6 6 0 0 1 6 6v4"} data-native-key="reminders-comments-485"></path>
                        </svg>
                        {ui.text("reminders-comments-486", "Reply")}
                      </a>
                      <a
                        data-act={"pin"}
                        data-native-key="reminders-comments-487"
                        onClick={(event) => ui.activate("reminders-comments-487", event)}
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
                          data-native-key="reminders-comments-488"
                        >
                          <path
                            d={"M12 17v5M5 17h14l-2-4V5H7v8z"}
                            data-native-key="reminders-comments-489"
                          ></path>
                        </svg>
                        {ui.text("reminders-comments-490", "Pin")}
                      </a>
                    </div>
                  </div>
                </div>
                <div
                  className={ui.className("reminders-comments-491", "sysc")}
                  data-native-key="reminders-comments-491"
                >
                  <span
                    className={ui.className("reminders-comments-492", "si")}
                    data-native-key="reminders-comments-492"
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
                      data-native-key="reminders-comments-493"
                    >
                      <path
                        d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                        data-native-key="reminders-comments-494"
                      ></path>
                    </svg>
                  </span>
                  <span data-native-key="reminders-comments-495">
                    <b data-native-key="reminders-comments-496">
                      {ui.text("reminders-comments-497", "Rajender Reddy")}
                    </b>
                    {ui.text(
                      "reminders-comments-498",
                      " sent a reminder to Sneha Verma · App, WhatsApp · Today, 06:10 pm",
                    )}
                  </span>
                </div>
                <div
                  className={ui.className("reminders-comments-499", "seen")}
                  data-native-key="reminders-comments-499"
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
                    data-native-key="reminders-comments-500"
                  >
                    <path
                      d={"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"}
                      data-native-key="reminders-comments-501"
                    ></path>
                    <circle cx={"12"} cy={"12"} r={"3"} data-native-key="reminders-comments-502"></circle>
                  </svg>
                  {ui.text("reminders-comments-503", "Seen by Rajender Reddy, Naveen Kumar S, Priya")}
                </div>
                <div
                  className={ui.className("reminders-comments-504", "comp")}
                  data-k={"TSK-1873|"}
                  data-native-key="reminders-comments-504"
                  onClick={(event) => ui.activate("reminders-comments-504", event)}
                >
                  <div
                    className={ui.className("reminders-comments-505", "mdrop")}
                    hidden={true}
                    data-native-key="reminders-comments-505"
                  ></div>
                  <textarea
                    data-act={"txt"}
                    placeholder={"Write a comment… type @ to mention someone"}
                    data-native-key="reminders-comments-506"
                    value={ui.value("reminders-comments-506", "")}
                    onChange={(event) => ui.change("reminders-comments-506", event.target.value, event)}
                  ></textarea>
                  <div
                    className={ui.className("reminders-comments-507", "mh")}
                    hidden={true}
                    data-native-key="reminders-comments-507"
                  >
                    <svg
                      width={"11"}
                      height={"11"}
                      viewBox={"0 0 24 24"}
                      fill={"none"}
                      stroke={"currentColor"}
                      strokeWidth={"1.8"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      data-native-key="reminders-comments-508"
                    >
                      <path
                        d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                        data-native-key="reminders-comments-509"
                      ></path>
                    </svg>
                    {ui.text("reminders-comments-510", "  will be notified on the app")}
                  </div>
                  <div
                    className={ui.className("reminders-comments-511", "ctb")}
                    data-native-key="reminders-comments-511"
                  >
                    <button
                      className={ui.className("reminders-comments-512", "i")}
                      data-act={"tb"}
                      data-t={"b"}
                      title={"Bold"}
                      type={"button"}
                      data-native-key="reminders-comments-512"
                      onClick={(event) => ui.activate("reminders-comments-512", event)}
                    >
                      {ui.text("reminders-comments-513", "B")}
                    </button>
                    <button
                      className={ui.className("reminders-comments-514", "i")}
                      data-act={"tb"}
                      data-t={"i"}
                      title={"Italic"}
                      style={{ fontStyle: "italic", fontFamily: "Georgia,serif" }}
                      type={"button"}
                      data-native-key="reminders-comments-514"
                      onClick={(event) => ui.activate("reminders-comments-514", event)}
                    >
                      {ui.text("reminders-comments-515", "I")}
                    </button>
                    <button
                      className={ui.className("reminders-comments-516", "i")}
                      data-act={"tb"}
                      data-t={"l"}
                      title={"Bulleted list"}
                      type={"button"}
                      data-native-key="reminders-comments-516"
                      onClick={(event) => ui.activate("reminders-comments-516", event)}
                    >
                      <svg
                        width={"15"}
                        height={"15"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.8"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        data-native-key="reminders-comments-517"
                      >
                        <path
                          d={"M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"}
                          data-native-key="reminders-comments-518"
                        ></path>
                      </svg>
                    </button>
                    <span
                      className={ui.className("reminders-comments-519", "dv")}
                      data-native-key="reminders-comments-519"
                    ></span>
                    <button
                      className={ui.className("reminders-comments-520", "i")}
                      data-act={"tb"}
                      data-t={"@"}
                      title={"Mention someone"}
                      type={"button"}
                      data-native-key="reminders-comments-520"
                      onClick={(event) => ui.activate("reminders-comments-520", event)}
                    >
                      {ui.text("reminders-comments-521", "@")}
                    </button>
                    <button
                      className={ui.className("reminders-comments-522", "i")}
                      data-act={"attach"}
                      title={"Attach file or photo"}
                      type={"button"}
                      data-native-key="reminders-comments-522"
                      onClick={(event) => ui.activate("reminders-comments-522", event)}
                    >
                      <svg
                        width={"15"}
                        height={"15"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.8"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        data-native-key="reminders-comments-523"
                      >
                        <path
                          d={
                            "m21 11-8.5 8.5a5 5 0 0 1-7-7L14 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L15 7"
                          }
                          data-native-key="reminders-comments-524"
                        ></path>
                      </svg>
                    </button>
                    <button
                      className={ui.className("reminders-comments-525", "i")}
                      data-act={"cpal"}
                      title={"Emoji"}
                      type={"button"}
                      data-native-key="reminders-comments-525"
                      onClick={(event) => ui.activate("reminders-comments-525", event)}
                    >
                      <svg
                        width={"15"}
                        height={"15"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.8"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        data-native-key="reminders-comments-526"
                      >
                        <circle cx={"12"} cy={"12"} r={"9"} data-native-key="reminders-comments-527"></circle>
                        <path
                          d={"M8.5 14a4 4 0 0 0 7 0M9 9.5h.01M15 9.5h.01"}
                          data-native-key="reminders-comments-528"
                        ></path>
                      </svg>
                    </button>
                    <button
                      className={ui.className("reminders-comments-529", "i")}
                      data-act={"voice"}
                      title={"Voice note"}
                      type={"button"}
                      data-native-key="reminders-comments-529"
                      onClick={(event) => ui.activate("reminders-comments-529", event)}
                    >
                      <svg
                        width={"15"}
                        height={"15"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.8"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        data-native-key="reminders-comments-530"
                      >
                        <rect
                          x={"9"}
                          y={"3"}
                          width={"6"}
                          height={"11"}
                          rx={"3"}
                          data-native-key="reminders-comments-531"
                        ></rect>
                        <path
                          d={"M5 11a7 7 0 0 0 14 0M12 18v3"}
                          data-native-key="reminders-comments-532"
                        ></path>
                      </svg>
                    </button>
                    <span
                      className={ui.className("reminders-comments-533", "sp")}
                      data-native-key="reminders-comments-533"
                    ></span>
                    <label
                      className={ui.className("reminders-comments-534", "intt")}
                      title={"Only managers and admins can see internal notes"}
                      data-native-key="reminders-comments-534"
                    >
                      <input
                        type={"checkbox"}
                        data-act={"int"}
                        data-native-key="reminders-comments-535"
                        checked={ui.checked("reminders-comments-535", false)}
                        onChange={(event) => ui.change("reminders-comments-535", event.target.checked, event)}
                      />
                      <svg
                        width={"11"}
                        height={"11"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.8"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        data-native-key="reminders-comments-536"
                      >
                        <rect
                          x={"5"}
                          y={"11"}
                          width={"14"}
                          height={"10"}
                          rx={"2"}
                          data-native-key="reminders-comments-537"
                        ></rect>
                        <path d={"M8 11V8a4 4 0 0 1 8 0v3"} data-native-key="reminders-comments-538"></path>
                      </svg>
                      {ui.text("reminders-comments-539", "Internal note")}
                    </label>
                    <span
                      className={ui.className("reminders-comments-540", "hint")}
                      data-native-key="reminders-comments-540"
                    >
                      {ui.text("reminders-comments-541", "Ctrl + Enter to send")}
                    </span>
                    <button
                      className={ui.className("reminders-comments-542", "btn pri sm")}
                      data-act={"send"}
                      type={"button"}
                      data-native-key="reminders-comments-542"
                      onClick={(event) => ui.activate("reminders-comments-542", event)}
                    >
                      {ui.text("reminders-comments-543", "Send ")}
                      <svg
                        width={"12"}
                        height={"12"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.8"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        data-native-key="reminders-comments-544"
                      >
                        <path
                          d={"M22 2 11 13M22 2l-7 20-4-9-9-4z"}
                          data-native-key="reminders-comments-545"
                        ></path>
                      </svg>
                    </button>
                  </div>
                  <input
                    type={"file"}
                    multiple={true}
                    hidden={true}
                    data-act={"file"}
                    data-native-key="reminders-comments-546"
                    onChange={(event) => ui.file("reminders-comments-546", event.target.files)}
                  />
                </div>
              </div>
            </div>
            <aside data-native-key="reminders-comments-547">
              <div
                className={ui.className("reminders-comments-548", "panel")}
                data-native-key="reminders-comments-548"
              >
                <h3
                  data-native-key="reminders-comments-549"
                  onClick={(event) => ui.fold("reminders-comments-549", event)}
                >
                  {ui.text("reminders-comments-550", "Reminders sent")}
                </h3>
                <div id={"trh"} data-native-key="reminders-comments-551">
                  <div
                    className={ui.className("reminders-comments-552", "hist")}
                    data-native-key="reminders-comments-552"
                  >
                    <div
                      className={ui.className("reminders-comments-553", "hi")}
                      data-native-key="reminders-comments-553"
                    >
                      <span
                        className={ui.className("reminders-comments-554", "bi")}
                        data-native-key="reminders-comments-554"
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
                          data-native-key="reminders-comments-555"
                        >
                          <path
                            d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                            data-native-key="reminders-comments-556"
                          ></path>
                        </svg>
                      </span>
                      <div data-native-key="reminders-comments-557">
                        <b data-native-key="reminders-comments-558">
                          {ui.text("reminders-comments-559", "Rajender Reddy")}
                        </b>
                        {ui.text("reminders-comments-560", " → Sneha Verma")}
                        <small data-native-key="reminders-comments-561">
                          {ui.text("reminders-comments-562", "Today, 06:10 pm · ")}
                          <span
                            className={ui.className("reminders-comments-563", "chn App")}
                            data-native-key="reminders-comments-563"
                          >
                            {ui.text("reminders-comments-564", "App")}
                          </span>
                          {ui.text("reminders-comments-565", " ")}
                          <span
                            className={ui.className("reminders-comments-566", "chn WhatsApp")}
                            data-native-key="reminders-comments-566"
                          >
                            {ui.text("reminders-comments-567", "WhatsApp")}
                          </span>
                          {ui.text("reminders-comments-568", " · Sent")}
                        </small>
                        <small
                          style={{ color: "#444", fontStyle: "italic" }}
                          data-native-key="reminders-comments-569"
                        >
                          {ui.text(
                            "reminders-comments-570",
                            "“Hi Sneha, the revised quote for MRK Castings is due tomorrow (04 Dec). Please send it to…”",
                          )}
                        </small>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className={ui.className("reminders-comments-571", "panel")}
                data-native-key="reminders-comments-571"
              >
                <h3
                  data-native-key="reminders-comments-572"
                  onClick={(event) => ui.fold("reminders-comments-572", event)}
                >
                  {ui.text("reminders-comments-573", "Last modified")}
                </h3>
                <div
                  className={ui.className("reminders-comments-574", "note")}
                  data-native-key="reminders-comments-574"
                >
                  {ui.text(
                    "reminders-comments-575",
                    "03 Dec 2026 · comments, reminders and status changes are also recorded in System Activity.",
                  )}
                </div>
              </div>
            </aside>
          </div>
        </div>
  );
  return (
    <div className="native-document native-shared" data-native-screen="reminders-comments">
      <aside className={ui.className("reminders-comments-1", "side")} data-native-key="reminders-comments-1">
        {ui.text("reminders-comments-2", "\n  ")}
        <div className={ui.className("reminders-comments-3", "brand")} data-native-key="reminders-comments-3">
          <img
            className={ui.className("reminders-comments-4", "v11lock")}
            alt={"Clear Energy · Grid"}
            src={"/assets/89cf749235ef1a9bbc.png"}
            data-native-key="reminders-comments-4"
          />
        </div>
        {ui.text("reminders-comments-5", "\n  ")}
        <nav
          className={ui.className("reminders-comments-6", "nav")}
          id={"nav"}
          aria-label={"Grid menu"}
          data-native-key="reminders-comments-6"
        >
          <a
            href={"#"}
            data-v4={"today"}
            data-r={"today"}
            title={"Opens the Today tab"}
            data-native-key="reminders-comments-7"
            onClick={(event) => ui.activate("reminders-comments-7", event)}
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
              data-native-key="reminders-comments-8"
            >
              <circle cx={"12"} cy={"12"} r={"10"} data-native-key="reminders-comments-9"></circle>
              <path d={"M12 6v6l4 2"} data-native-key="reminders-comments-10"></path>
            </svg>
            {ui.text("reminders-comments-11", "Today")}
            <span
              className={ui.className("reminders-comments-12", "nw")}
              data-native-key="reminders-comments-12"
            >
              {ui.text("reminders-comments-13", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"dashboard"}
            data-r={"dash"}
            title={"Opens the Dashboard tab"}
            data-native-key="reminders-comments-14"
            onClick={(event) => ui.activate("reminders-comments-14", event)}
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
              data-native-key="reminders-comments-15"
            >
              <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="reminders-comments-16"></rect>
              <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="reminders-comments-17"></rect>
              <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="reminders-comments-18"></rect>
              <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="reminders-comments-19"></rect>
            </svg>
            {ui.text("reminders-comments-20", "Dashboard")}
            <span
              className={ui.className("reminders-comments-21", "nw")}
              data-native-key="reminders-comments-21"
            >
              {ui.text("reminders-comments-22", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"task-filters"}
            data-r={"tasks"}
            className={ui.className("reminders-comments-23", "on")}
            aria-current={"page"}
            title={"Opens the Tasks tab"}
            data-native-key="reminders-comments-23"
            onClick={(event) => ui.activate("reminders-comments-23", event)}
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
              data-native-key="reminders-comments-24"
            >
              <rect
                x={"3"}
                y={"3"}
                width={"18"}
                height={"18"}
                rx={"2"}
                data-native-key="reminders-comments-25"
              ></rect>
              <path d={"M9 11l2 2 4-4"} data-native-key="reminders-comments-26"></path>
            </svg>
            {ui.text("reminders-comments-27", "Tasks")}
            <span
              className={ui.className("reminders-comments-28", "cnt")}
              data-v6cnt={"task-filters"}
              data-native-key="reminders-comments-28"
              onClick={(event) => ui.activate("reminders-comments-28", event)}
            >
              {ui.text("reminders-comments-29", "50")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leads"}
            data-r={""}
            title={"Opens the Leads tab"}
            data-native-key="reminders-comments-30"
            onClick={(event) => ui.activate("reminders-comments-30", event)}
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
              data-native-key="reminders-comments-31"
            >
              <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="reminders-comments-32"></path>
            </svg>
            {ui.text("reminders-comments-33", "Leads")}
            <span
              className={ui.className("reminders-comments-34", "cnt")}
              data-v6cnt={"leads"}
              data-native-key="reminders-comments-34"
              onClick={(event) => ui.activate("reminders-comments-34", event)}
            >
              {ui.text("reminders-comments-35", "26")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"vendors"}
            data-r={""}
            title={"Opens the Vendors tab"}
            data-native-key="reminders-comments-36"
            onClick={(event) => ui.activate("reminders-comments-36", event)}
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
              data-native-key="reminders-comments-37"
            >
              <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="reminders-comments-38"></path>
              <circle cx={"7"} cy={"17"} r={"2"} data-native-key="reminders-comments-39"></circle>
              <circle cx={"17"} cy={"17"} r={"2"} data-native-key="reminders-comments-40"></circle>
            </svg>
            {ui.text("reminders-comments-41", "Vendors")}
            <span
              className={ui.className("reminders-comments-42", "cnt")}
              data-v6cnt={"vendors"}
              data-native-key="reminders-comments-42"
              onClick={(event) => ui.activate("reminders-comments-42", event)}
            >
              {ui.text("reminders-comments-43", "8")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"inventory"}
            data-r={""}
            title={"Opens the Inventory tab"}
            data-native-key="reminders-comments-44"
            onClick={(event) => ui.activate("reminders-comments-44", event)}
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
              data-native-key="reminders-comments-45"
            >
              <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="reminders-comments-46"></path>
              <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="reminders-comments-47"></path>
            </svg>
            {ui.text("reminders-comments-48", "Inventory")}
            <span
              className={ui.className("reminders-comments-49", "nw")}
              data-native-key="reminders-comments-49"
            >
              {ui.text("reminders-comments-50", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"people"}
            data-r={"people"}
            title={"Opens the People tab"}
            data-native-key="reminders-comments-51"
            onClick={(event) => ui.activate("reminders-comments-51", event)}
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
              data-native-key="reminders-comments-52"
            >
              <circle cx={"9"} cy={"7"} r={"4"} data-native-key="reminders-comments-53"></circle>
              <path
                d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"}
                data-native-key="reminders-comments-54"
              ></path>
            </svg>
            {ui.text("reminders-comments-55", "People")}
            <span
              className={ui.className("reminders-comments-56", "nw")}
              data-native-key="reminders-comments-56"
            >
              {ui.text("reminders-comments-57", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leave-appeals"}
            data-r={"leave"}
            title={"Opens the Leave tab"}
            data-native-key="reminders-comments-58"
            onClick={(event) => ui.activate("reminders-comments-58", event)}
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
              data-native-key="reminders-comments-59"
            >
              <rect
                x={"3"}
                y={"5"}
                width={"18"}
                height={"16"}
                rx={"2"}
                data-native-key="reminders-comments-60"
              ></rect>
              <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="reminders-comments-61"></path>
            </svg>
            {ui.text("reminders-comments-62", "Leave")}
            <span
              className={ui.className("reminders-comments-63", "nw")}
              data-native-key="reminders-comments-63"
            >
              {ui.text("reminders-comments-64", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"field-activity"}
            data-r={""}
            title={"Opens the Field Activity tab"}
            data-native-key="reminders-comments-65"
            onClick={(event) => ui.activate("reminders-comments-65", event)}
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
              data-native-key="reminders-comments-66"
            >
              <circle cx={"12"} cy={"10"} r={"3"} data-native-key="reminders-comments-67"></circle>
              <path
                d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                data-native-key="reminders-comments-68"
              ></path>
            </svg>
            {ui.text("reminders-comments-69", "Field Activity")}
          </a>
          <a
            href={"#"}
            data-v4={"announcements"}
            data-r={"ann"}
            title={"Opens the Announcements tab"}
            data-native-key="reminders-comments-70"
            onClick={(event) => ui.activate("reminders-comments-70", event)}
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
              data-native-key="reminders-comments-71"
            >
              <path
                d={
                  "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                }
                data-native-key="reminders-comments-72"
              ></path>
            </svg>
            {ui.text("reminders-comments-73", "Announcements")}
            <span
              className={ui.className("reminders-comments-74", "nw")}
              data-native-key="reminders-comments-74"
            >
              {ui.text("reminders-comments-75", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reports"}
            data-r={""}
            title={"Opens the Reports tab"}
            data-native-key="reminders-comments-76"
            onClick={(event) => ui.activate("reminders-comments-76", event)}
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
              data-native-key="reminders-comments-77"
            >
              <path d={"M3 3v18h18"} data-native-key="reminders-comments-78"></path>
              <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="reminders-comments-79"></rect>
              <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="reminders-comments-80"></rect>
              <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="reminders-comments-81"></rect>
            </svg>
            {ui.text("reminders-comments-82", "Reports")}
          </a>
          <h6 data-native-key="reminders-comments-83">{ui.text("reminders-comments-84", "Admin")}</h6>
          <a
            href={"#"}
            data-v4={"priority"}
            data-r={""}
            title={"Opens the Priority parameters tab"}
            data-native-key="reminders-comments-85"
            onClick={(event) => ui.activate("reminders-comments-85", event)}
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
              data-native-key="reminders-comments-86"
            >
              <path
                d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                data-native-key="reminders-comments-87"
              ></path>
            </svg>
            {ui.text("reminders-comments-88", "Priority parameters")}
          </a>
          <a
            href={"#"}
            data-v4={"masters"}
            data-r={""}
            title={"Opens the Masters tab"}
            data-native-key="reminders-comments-89"
            onClick={(event) => ui.activate("reminders-comments-89", event)}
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
              data-native-key="reminders-comments-90"
            >
              <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="reminders-comments-91"></ellipse>
              <path
                d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                data-native-key="reminders-comments-92"
              ></path>
            </svg>
            {ui.text("reminders-comments-93", "Masters")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:roles"}
            data-r={"settings"}
            title={"Opens the Users & permissions tab"}
            data-native-key="reminders-comments-94"
            onClick={(event) => ui.activate("reminders-comments-94", event)}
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
              data-native-key="reminders-comments-95"
            >
              <path
                d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
                data-native-key="reminders-comments-96"
              ></path>
              <path d={"M9 12l2 2 4-4"} data-native-key="reminders-comments-97"></path>
            </svg>
            {ui.text("reminders-comments-98", "Users & permissions")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:offices"}
            data-r={"settings"}
            title={"Opens the Offices tab"}
            data-native-key="reminders-comments-99"
            onClick={(event) => ui.activate("reminders-comments-99", event)}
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
              data-native-key="reminders-comments-100"
            >
              <path
                d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                data-native-key="reminders-comments-101"
              ></path>
            </svg>
            {ui.text("reminders-comments-102", "Offices")}
          </a>
          <a
            href={"#"}
            data-v4={"system-activity"}
            data-r={""}
            title={"Opens the System activity tab"}
            data-native-key="reminders-comments-103"
            onClick={(event) => ui.activate("reminders-comments-103", event)}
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
              data-native-key="reminders-comments-104"
            >
              <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="reminders-comments-105"></path>
            </svg>
            {ui.text("reminders-comments-106", "System activity")}
            <span
              className={ui.className("reminders-comments-107", "nw")}
              data-native-key="reminders-comments-107"
            >
              {ui.text("reminders-comments-108", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:timings"}
            data-r={"settings"}
            title={"Opens the Reporting timings tab"}
            data-native-key="reminders-comments-109"
            onClick={(event) => ui.activate("reminders-comments-109", event)}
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
              data-native-key="reminders-comments-110"
            >
              <circle cx={"12"} cy={"13"} r={"8"} data-native-key="reminders-comments-111"></circle>
              <path d={"M12 9v4l2 2M10 2h4"} data-native-key="reminders-comments-112"></path>
            </svg>
            {ui.text("reminders-comments-113", "Reporting timings")}
            <span
              className={ui.className("reminders-comments-114", "nw")}
              data-native-key="reminders-comments-114"
            >
              {ui.text("reminders-comments-115", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:general"}
            data-r={"settings"}
            title={"Opens the Settings tab"}
            data-native-key="reminders-comments-116"
            onClick={(event) => ui.activate("reminders-comments-116", event)}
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
              data-native-key="reminders-comments-117"
            >
              <circle cx={"12"} cy={"12"} r={"3"} data-native-key="reminders-comments-118"></circle>
              <path
                d={"M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"}
                data-native-key="reminders-comments-119"
              ></path>
            </svg>
            {ui.text("reminders-comments-120", "Settings")}
          </a>
          <a
            href={"#"}
            data-v4={"task-filters:trash"}
            data-r={"tasks"}
            title={"Opens the Trash tab"}
            data-native-key="reminders-comments-121"
            onClick={(event) => ui.activate("reminders-comments-121", event)}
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
              data-native-key="reminders-comments-122"
            >
              <path
                d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                data-native-key="reminders-comments-123"
              ></path>
            </svg>
            {ui.text("reminders-comments-124", "Trash")}
            <span
              className={ui.className("reminders-comments-125", "nw")}
              data-native-key="reminders-comments-125"
            >
              {ui.text("reminders-comments-126", "new")}
            </span>
          </a>
        </nav>
        {ui.text("reminders-comments-127", "\n  ")}
        <div
          className={ui.className("reminders-comments-128", "side-foot")}
          id={"sfoot"}
          role={"button"}
          tabIndex={"0"}
          title={"Account · profile, help, sign out"}
          data-native-key="reminders-comments-128"
          onClick={(event) => ui.account(event)}
        >
          <div
            className={ui.className("reminders-comments-129", "av")}
            style={{
              background: "#C8183A",
              color: "#fff",
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              fontWeight: "700",
            }}
            data-native-key="reminders-comments-129"
          >
            {ui.identity("initials")}
          </div>
          <div data-native-key="reminders-comments-131">
            <div
              className={ui.className("reminders-comments-132", "ws-name")}
              data-native-key="reminders-comments-132"
            >
              {ui.identity("name")}
            </div>
            <div
              className={ui.className("reminders-comments-134", "ws-meta")}
              data-native-key="reminders-comments-134"
            >
              {ui.identity("meta")}
            </div>
          </div>
        </div>
        {ui.text("reminders-comments-136", "\n")}
      </aside>
      {ui.text("reminders-comments-137", "\n")}
      <div
        className={ui.className("reminders-comments-138", "main")}
        data-native-key="reminders-comments-138"
      >
        {ui.text("reminders-comments-139", "\n  ")}
        <header
          className={ui.className("reminders-comments-140", "top")}
          data-native-key="reminders-comments-140"
        >
          {ui.text("reminders-comments-141", "\n    ")}
          <div
            className={ui.className("reminders-comments-142", "crumb")}
            id={"crumb"}
            data-native-key="reminders-comments-142"
          >
            {ui.text("reminders-comments-143", "Workspace › ")}
            <a
              href={"#"}
              data-lv={"0"}
              data-native-key="reminders-comments-144"
              onClick={(event) => ui.activate("reminders-comments-144", event)}
            >
              {ui.text("reminders-comments-145", "Tasks")}
            </a>
            {ui.text("reminders-comments-146", " › ")}
            <b data-native-key="reminders-comments-147">
              {ui.text("reminders-comments-148", "Send revised quote to MRK Castings")}
            </b>
          </div>
          {ui.text("reminders-comments-149", "\n    ")}
          <div
            className={ui.className("reminders-comments-150", "gsearch")}
            role={"button"}
            tabIndex={"0"}
            title={"Search · ⌘K"}
            data-native-key="reminders-comments-150"
            onClick={(event) => ui.activate("reminders-comments-150", event)}
          >
            <svg
              width={"14"}
              height={"14"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"2"}
              data-native-key="reminders-comments-151"
            >
              <circle cx={"11"} cy={"11"} r={"7"} data-native-key="reminders-comments-152"></circle>
              <path d={"m20 20-3.5-3.5"} data-native-key="reminders-comments-153"></path>
            </svg>
            {ui.text("reminders-comments-154", "Search tasks, leads, people…")}
          </div>
          {ui.text("reminders-comments-155", "\n    ")}
          {ui.text("reminders-comments-156", "\n    ")}
          <div
            className={ui.className("reminders-comments-157", "me")}
            id={"me"}
            role={"button"}
            tabIndex={"0"}
            title={"Account · profile, help, sign out"}
            data-native-key="reminders-comments-157"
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
              data-native-key="reminders-comments-158"
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key="reminders-comments-159"
              ></path>
            </svg>
            <span
              className={ui.className("reminders-comments-160", "avt")}
              title={"Rajender Reddy"}
              style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
              data-native-key="reminders-comments-160"
            >
              {ui.identity("initials")}
            </span>
            <div data-native-key="reminders-comments-162">
              <b data-native-key="reminders-comments-163">{ui.identity("name")}</b>
              <small data-native-key="reminders-comments-165">{ui.identity("role")}</small>
            </div>
          </div>
          {ui.text("reminders-comments-167", "\n  ")}
        </header>
        {ui.text("reminders-comments-168", "\n  ")}
        <div
          className={ui.className("reminders-comments-169", "wrap")}
          id={"view"}
          data-native-key="reminders-comments-169"
        >
          <button
            className={ui.className("reminders-comments-170", "back")}
            data-back={"1"}
            type={"button"}
            data-native-key="reminders-comments-170"
            onClick={(event) => ui.activate("reminders-comments-170", event)}
          >
            {ui.text("reminders-comments-171", "← Back to Tasks")}
          </button>
          <div
            className={ui.className("reminders-comments-172", "hero")}
            data-native-key="reminders-comments-172"
          >
            <div
              className={ui.className("reminders-comments-173", "hico")}
              data-native-key="reminders-comments-173"
            >
              <svg
                width={"24"}
                height={"24"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key="reminders-comments-174"
              >
                <rect
                  x={"4"}
                  y={"4"}
                  width={"16"}
                  height={"16"}
                  rx={"2"}
                  data-native-key="reminders-comments-175"
                ></rect>
                <path d={"m8 12 3 3 5-6"} data-native-key="reminders-comments-176"></path>
              </svg>
            </div>
            <div style={{ flex: "1", minWidth: "280px" }} data-native-key="reminders-comments-177">
              <h1 data-native-key="reminders-comments-178">
                {ui.heading("reminders-comments-179", "Send revised quote to MRK Castings")}
              </h1>
              <div
                className={ui.className("reminders-comments-180", "meta")}
                data-native-key="reminders-comments-180"
              >
                <span
                  className={ui.className("reminders-comments-181", "rec")}
                  data-native-key="reminders-comments-181"
                >
                  {ui.text("reminders-comments-182", "TSK-1873")}
                </span>
                <span
                  className={ui.className("reminders-comments-183", "pr Urgent")}
                  data-native-key="reminders-comments-183"
                >
                  {ui.text("reminders-comments-184", "Urgent")}
                </span>
                <span
                  className={ui.className("reminders-comments-185", "age")}
                  data-native-key="reminders-comments-185"
                >
                  {ui.text("reminders-comments-186", "6 days old")}
                </span>
                <span
                  className={ui.className("reminders-comments-187", "due")}
                  data-native-key="reminders-comments-187"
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
                    data-native-key="reminders-comments-188"
                  >
                    <rect
                      x={"4"}
                      y={"5"}
                      width={"16"}
                      height={"16"}
                      rx={"2"}
                      data-native-key="reminders-comments-189"
                    ></rect>
                    <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="reminders-comments-190"></path>
                  </svg>
                  {ui.text("reminders-comments-191", "Due 04 Dec 2026")}
                </span>
              </div>
            </div>
            <div
              className={ui.className("reminders-comments-192", "r")}
              data-native-key="reminders-comments-192"
            >
              <select
                className={ui.className("reminders-comments-193", "sel")}
                id={"tst"}
                data-native-key="reminders-comments-193"
                value={ui.value("reminders-comments-193", "todo")}
                onChange={(event) => ui.change("reminders-comments-193", event.target.value, event)}
              >
                <option data-native-key="reminders-comments-194">
                  {ui.text("reminders-comments-195", "To-Do")}
                </option>
                <option data-native-key="reminders-comments-196">
                  {ui.text("reminders-comments-197", "This Week")}
                </option>
                <option data-native-key="reminders-comments-198">
                  {ui.text("reminders-comments-199", "In Progress")}
                </option>
                <option data-native-key="reminders-comments-200">
                  {ui.text("reminders-comments-201", "Done")}
                </option>
              </select>
              <button
                className={ui.className("reminders-comments-202", "btn")}
                id={"tedit"}
                type={"button"}
                data-native-key="reminders-comments-202"
                onClick={(event) => ui.activate("reminders-comments-202", event)}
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
                  data-native-key="reminders-comments-203"
                >
                  <path d={"M4 20h4L19 9l-4-4L4 16z"} data-native-key="reminders-comments-204"></path>
                </svg>
                {ui.text("reminders-comments-205", "Edit")}
              </button>
              <button
                className={ui.className("reminders-comments-206", "btn")}
                id={"tdel"}
                style={{ color: "var(--red)" }}
                type={"button"}
                data-native-key="reminders-comments-206"
                onClick={(event) => ui.activate("reminders-comments-206", event)}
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
                  data-native-key="reminders-comments-207"
                >
                  <path
                    d={"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"}
                    data-native-key="reminders-comments-208"
                  ></path>
                </svg>
                {ui.text("reminders-comments-209", "Delete")}
              </button>
              <button
                className={ui.className("reminders-comments-210", "btn pri")}
                id={"trbtn"}
                type={"button"}
                data-native-key="reminders-comments-210"
                onClick={(event) => ui.activate("reminders-comments-210", event)}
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
                  data-native-key="reminders-comments-211"
                >
                  <path
                    d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                    data-native-key="reminders-comments-212"
                  ></path>
                </svg>
                {ui.text("reminders-comments-213", "Send reminder")}
              </button>
            </div>
          </div>
          <div
            className={ui.className("reminders-comments-214", "cols2")}
            data-native-key="reminders-comments-214"
          >
            <div data-native-key="reminders-comments-215">
              <div id={"trem"} data-native-key="reminders-comments-216">
                <div
                  className={ui.className("reminders-comments-217", "remc")}
                  data-rk={"task-TSK-1873"}
                  data-native-key="reminders-comments-217"
                  onClick={(event) => ui.activate("reminders-comments-217", event)}
                >
                  <div
                    className={ui.className("reminders-comments-218", "rh")}
                    data-native-key="reminders-comments-218"
                  >
                    <svg
                      width={"16"}
                      height={"16"}
                      viewBox={"0 0 24 24"}
                      fill={"none"}
                      stroke={"#0F4A3A"}
                      strokeWidth={"1.8"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      data-native-key="reminders-comments-219"
                    >
                      <path
                        d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                        data-native-key="reminders-comments-220"
                      ></path>
                    </svg>
                    <b data-native-key="reminders-comments-221">
                      {ui.text("reminders-comments-222", "Send a reminder")}
                    </b>
                    <span
                      className={ui.className("reminders-comments-223", "sub")}
                      data-native-key="reminders-comments-223"
                    >
                      {ui.text("reminders-comments-224", "about “Send revised quote to MRK Castings”")}
                    </span>
                  </div>
                  <div
                    className={ui.className("reminders-comments-225", "rrow")}
                    data-native-key="reminders-comments-225"
                  >
                    <label data-native-key="reminders-comments-226">
                      {ui.text("reminders-comments-227", "To")}
                    </label>
                    <div
                      className={ui.className("reminders-comments-228", "wr")}
                      data-native-key="reminders-comments-228"
                    >
                      <span
                        className={ui.className("reminders-comments-229", "pch")}
                        data-native-key="reminders-comments-229"
                      >
                        <span
                          className={ui.className("reminders-comments-230", "avt")}
                          title={"Sneha Verma"}
                          style={{ background: "#3B82F6", width: "20px", height: "20px", fontSize: "8px" }}
                          data-native-key="reminders-comments-230"
                        >
                          {ui.text("reminders-comments-231", "SV")}
                        </span>
                        {ui.text("reminders-comments-232", "Sneha Verma")}
                        <b
                          data-ra={"rmto"}
                          data-n={"Sneha Verma"}
                          data-native-key="reminders-comments-233"
                          onClick={(event) => ui.activate("reminders-comments-233", event)}
                        >
                          {ui.text("reminders-comments-234", "×")}
                        </b>
                      </span>
                      <select
                        className={ui.className("reminders-comments-235", "sel")}
                        data-ra={"addto"}
                        data-native-key="reminders-comments-235"
                        value={ui.value("reminders-comments-235", "")}
                        onChange={(event) => ui.change("reminders-comments-235", event.target.value, event)}
                      >
                        <option data-native-key="reminders-comments-236">
                          {ui.text("reminders-comments-237", "+ Add person")}
                        </option>
                        <option data-native-key="reminders-comments-238">
                          {ui.text("reminders-comments-239", "Naveen Kumar S")}
                        </option>
                        <option data-native-key="reminders-comments-240">
                          {ui.text("reminders-comments-241", "Dhiraj")}
                        </option>
                        <option data-native-key="reminders-comments-242">
                          {ui.text("reminders-comments-243", "Priya")}
                        </option>
                        <option data-native-key="reminders-comments-244">
                          {ui.text("reminders-comments-245", "Akshay")}
                        </option>
                        <option data-native-key="reminders-comments-246">
                          {ui.text("reminders-comments-247", "Ravi Kumar")}
                        </option>
                        <option data-native-key="reminders-comments-248">
                          {ui.text("reminders-comments-249", "Anil")}
                        </option>
                        <option data-native-key="reminders-comments-250">
                          {ui.text("reminders-comments-251", "Swapnil Rawal")}
                        </option>
                        <option data-native-key="reminders-comments-252">
                          {ui.text("reminders-comments-253", "Ravi Teja")}
                        </option>
                        <option data-native-key="reminders-comments-254">
                          {ui.text("reminders-comments-255", "Bijay Nayak")}
                        </option>
                        <option data-native-key="reminders-comments-256">
                          {ui.text("reminders-comments-257", "Amit Patil")}
                        </option>
                      </select>
                    </div>
                  </div>
                  <div
                    className={ui.className("reminders-comments-258", "rrow")}
                    data-native-key="reminders-comments-258"
                  >
                    <label data-native-key="reminders-comments-259">
                      {ui.text("reminders-comments-260", "Send on")}
                    </label>
                    <div
                      className={ui.className("reminders-comments-261", "wr")}
                      data-native-key="reminders-comments-261"
                    >
                      <button
                        className={ui.className("reminders-comments-262", "tgl on")}
                        data-ra={"ch"}
                        data-c={"App"}
                        type={"button"}
                        data-native-key="reminders-comments-262"
                        onClick={(event) => ui.activate("reminders-comments-262", event)}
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
                          data-native-key="reminders-comments-263"
                        >
                          <rect
                            x={"7"}
                            y={"2"}
                            width={"10"}
                            height={"20"}
                            rx={"2"}
                            data-native-key="reminders-comments-264"
                          ></rect>
                          <path d={"M11 18h2"} data-native-key="reminders-comments-265"></path>
                        </svg>
                        {ui.text("reminders-comments-266", "App notification")}
                      </button>
                      <button
                        className={ui.className("reminders-comments-267", "tgl")}
                        data-ra={"ch"}
                        data-c={"Email"}
                        type={"button"}
                        data-native-key="reminders-comments-267"
                        onClick={(event) => ui.activate("reminders-comments-267", event)}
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
                          data-native-key="reminders-comments-268"
                        >
                          <rect
                            x={"3"}
                            y={"5"}
                            width={"18"}
                            height={"14"}
                            rx={"2"}
                            data-native-key="reminders-comments-269"
                          ></rect>
                          <path d={"m3 7 9 6 9-6"} data-native-key="reminders-comments-270"></path>
                        </svg>
                        {ui.text("reminders-comments-271", "Email")}
                      </button>
                      <button
                        className={ui.className("reminders-comments-272", "tgl on")}
                        data-ra={"ch"}
                        data-c={"WhatsApp"}
                        type={"button"}
                        data-native-key="reminders-comments-272"
                        onClick={(event) => ui.activate("reminders-comments-272", event)}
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
                          data-native-key="reminders-comments-273"
                        >
                          <path
                            d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"}
                            data-native-key="reminders-comments-274"
                          ></path>
                          <path
                            d={"M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"}
                            data-native-key="reminders-comments-275"
                          ></path>
                        </svg>
                        {ui.text("reminders-comments-276", "WhatsApp")}
                      </button>
                    </div>
                  </div>
                  <div
                    className={ui.className("reminders-comments-277", "rrow")}
                    data-native-key="reminders-comments-277"
                  >
                    <label data-native-key="reminders-comments-278">
                      {ui.text("reminders-comments-279", "Message")}
                    </label>
                    <textarea
                      className={ui.className("reminders-comments-280", "inp")}
                      rows={"3"}
                      data-ra={"msg"}
                      data-native-key="reminders-comments-280"
                      value={ui.value(
                        "reminders-comments-280",
                        "Hi Sneha, a reminder about “Send revised quote to MRK Castings” — due 04 Dec. Please update the status in Grid today.",
                      )}
                      onChange={(event) => ui.change("reminders-comments-280", event.target.value, event)}
                    ></textarea>
                  </div>
                  <div
                    className={ui.className("reminders-comments-281", "rrow")}
                    data-native-key="reminders-comments-281"
                  >
                    <label data-native-key="reminders-comments-282">
                      {ui.text("reminders-comments-283", "When")}
                    </label>
                    <div
                      className={ui.className("reminders-comments-284", "wr")}
                      data-native-key="reminders-comments-284"
                    >
                      <button
                        className={ui.className("reminders-comments-285", "tgl on")}
                        data-ra={"when"}
                        data-w={"now"}
                        type={"button"}
                        data-native-key="reminders-comments-285"
                        onClick={(event) => ui.activate("reminders-comments-285", event)}
                      >
                        {ui.text("reminders-comments-286", "Send now")}
                      </button>
                      <button
                        className={ui.className("reminders-comments-287", "tgl")}
                        data-ra={"when"}
                        data-w={"sched"}
                        type={"button"}
                        data-native-key="reminders-comments-287"
                        onClick={(event) => ui.activate("reminders-comments-287", event)}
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
                          data-native-key="reminders-comments-288"
                        >
                          <rect
                            x={"4"}
                            y={"5"}
                            width={"16"}
                            height={"16"}
                            rx={"2"}
                            data-native-key="reminders-comments-289"
                          ></rect>
                          <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="reminders-comments-290"></path>
                        </svg>
                        {ui.text("reminders-comments-291", "Schedule")}
                      </button>
                      <button
                        className={ui.className("reminders-comments-292", "tgl")}
                        data-ra={"when"}
                        data-w={"daily"}
                        type={"button"}
                        data-native-key="reminders-comments-292"
                        onClick={(event) => ui.activate("reminders-comments-292", event)}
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
                          data-native-key="reminders-comments-293"
                        >
                          <path
                            d={"M20 11a8 8 0 0 0-14.9-3M4 4v4h4M4 13a8 8 0 0 0 14.9 3M20 20v-4h-4"}
                            data-native-key="reminders-comments-294"
                          ></path>
                        </svg>
                        {ui.text("reminders-comments-295", "Every day until task is done")}
                      </button>
                    </div>
                  </div>
                  <div
                    className={ui.className("reminders-comments-296", "rprev")}
                    data-native-key="reminders-comments-296"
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
                      data-native-key="reminders-comments-297"
                    >
                      <path d={"m5 13 4 4L19 7"} data-native-key="reminders-comments-298"></path>
                    </svg>
                    {ui.text("reminders-comments-299", " Sneha Verma will get this on App, WhatsApp now.")}
                  </div>
                  <div style={{ display: "flex", gap: "8px" }} data-native-key="reminders-comments-300">
                    <button
                      className={ui.className("reminders-comments-301", "btn pri")}
                      data-ra={"send"}
                      type={"button"}
                      data-native-key="reminders-comments-301"
                      onClick={(event) => ui.activate("reminders-comments-301", event)}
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
                        data-native-key="reminders-comments-302"
                      >
                        <path
                          d={"M22 2 11 13M22 2l-7 20-4-9-9-4z"}
                          data-native-key="reminders-comments-303"
                        ></path>
                      </svg>
                      {ui.text("reminders-comments-304", "Send reminder")}
                    </button>
                    <button
                      className={ui.className("reminders-comments-305", "btn")}
                      data-ra={"cancel"}
                      type={"button"}
                      data-native-key="reminders-comments-305"
                      onClick={(event) => ui.activate("reminders-comments-305", event)}
                    >
                      {ui.text("reminders-comments-306", "Cancel")}
                    </button>
                  </div>
                </div>
              </div>
              <div
                className={ui.className("reminders-comments-307", "panel")}
                style={{ padding: "16px 18px" }}
                data-native-key="reminders-comments-307"
              >
                <h3
                  data-native-key="reminders-comments-308"
                  onClick={(event) => ui.fold("reminders-comments-308", event)}
                >
                  {ui.text("reminders-comments-309", "Details")}
                </h3>
                <dl
                  className={ui.className("reminders-comments-310", "kv2")}
                  data-native-key="reminders-comments-310"
                >
                  <dt data-native-key="reminders-comments-311">
                    {ui.text("reminders-comments-312", "Assigned to")}
                  </dt>
                  <dd data-native-key="reminders-comments-313">
                    <span
                      style={{ display: "inline-flex", gap: "7px", alignItems: "center", flexWrap: "wrap" }}
                      data-native-key="reminders-comments-314"
                    >
                      <span
                        className={ui.className("reminders-comments-315", "avs")}
                        title={"Sneha Verma"}
                        data-native-key="reminders-comments-315"
                      >
                        <span
                          style={{
                            display: "inline-flex",
                            marginLeft: "0px",
                            borderRadius: "50%",
                            boxShadow: "0 0 0 2px #fff",
                          }}
                          data-native-key="reminders-comments-316"
                        >
                          <span
                            className={ui.className("reminders-comments-317", "avt")}
                            title={"Sneha Verma"}
                            style={{ background: "#3B82F6", width: "22px", height: "22px", fontSize: "8px" }}
                            data-native-key="reminders-comments-317"
                          >
                            {ui.text("reminders-comments-318", "SV")}
                          </span>
                        </span>
                      </span>
                      <span style={{ marginLeft: "7px" }} data-native-key="reminders-comments-319">
                        {ui.text("reminders-comments-320", "Sneha Verma")}
                      </span>
                    </span>
                  </dd>
                  <dt data-native-key="reminders-comments-321">
                    {ui.text("reminders-comments-322", "Created by")}
                  </dt>
                  <dd data-native-key="reminders-comments-323">
                    {ui.text("reminders-comments-324", "Priya · 27 Nov 2026")}
                  </dd>
                  <dt data-native-key="reminders-comments-325">
                    {ui.text("reminders-comments-326", "Status")}
                  </dt>
                  <dd data-native-key="reminders-comments-327">
                    {ui.text("reminders-comments-328", "To-Do")}
                  </dd>
                  <dt data-native-key="reminders-comments-329">
                    {ui.text("reminders-comments-330", "Customer / lead")}
                  </dt>
                  <dd data-native-key="reminders-comments-331">
                    <a
                      className={ui.className("reminders-comments-332", "lk")}
                      id={"tlead"}
                      style={{ color: "var(--primary)", fontWeight: "600" }}
                      data-native-key="reminders-comments-332"
                      onClick={(event) => ui.activate("reminders-comments-332", event)}
                    >
                      {ui.text("reminders-comments-333", "MRK Castings")}
                    </a>
                  </dd>
                  <dt data-native-key="reminders-comments-334">
                    {ui.text("reminders-comments-335", "Description")}
                  </dt>
                  <dd
                    style={{ fontWeight: "400", lineHeight: "1.55" }}
                    data-native-key="reminders-comments-336"
                  >
                    {ui.text(
                      "reminders-comments-337",
                      "Revised quote for the LDO-to-LPG burner package with the agreed discount.",
                    )}
                  </dd>
                </dl>
              </div>
              <div
                className={ui.className("reminders-comments-338", "panel")}
                style={{ padding: "16px 18px" }}
                id={"tth"}
                data-native-key="reminders-comments-338"
              >
                <div
                  className={ui.className("reminders-comments-339", "thd")}
                  data-native-key="reminders-comments-339"
                >
                  <h3
                    data-native-key="reminders-comments-340"
                    onClick={(event) => ui.fold("reminders-comments-340", event)}
                  >
                    {ui.text("reminders-comments-341", "Comments ")}
                    <span
                      className={ui.className("reminders-comments-342", "cn")}
                      data-native-key="reminders-comments-342"
                    >
                      {ui.text("reminders-comments-343", "3")}
                    </span>
                  </h3>
                  <div
                    className={ui.className("reminders-comments-344", "seg sm")}
                    data-act={"filtwrap"}
                    data-native-key="reminders-comments-344"
                    onClick={(event) => ui.activate("reminders-comments-344", event)}
                  >
                    <button
                      data-act={"filt"}
                      data-f={"all"}
                      className={ui.className("reminders-comments-345", "on")}
                      type={"button"}
                      data-native-key="reminders-comments-345"
                      onClick={(event) => ui.activate("reminders-comments-345", event)}
                    >
                      {ui.text("reminders-comments-346", "All")}
                    </button>
                    <button
                      data-act={"filt"}
                      data-f={"c"}
                      type={"button"}
                      data-native-key="reminders-comments-347"
                      onClick={(event) => ui.activate("reminders-comments-347", event)}
                    >
                      {ui.text("reminders-comments-348", "Comments")}
                    </button>
                    <button
                      data-act={"filt"}
                      data-f={"s"}
                      type={"button"}
                      data-native-key="reminders-comments-349"
                      onClick={(event) => ui.activate("reminders-comments-349", event)}
                    >
                      {ui.text("reminders-comments-350", "Updates")}
                    </button>
                  </div>
                </div>
                <div
                  className={ui.className("reminders-comments-351", "pinned")}
                  data-native-key="reminders-comments-351"
                >
                  <div
                    className={ui.className("reminders-comments-352", "pl")}
                    data-native-key="reminders-comments-352"
                  >
                    <svg
                      width={"11"}
                      height={"11"}
                      viewBox={"0 0 24 24"}
                      fill={"none"}
                      stroke={"currentColor"}
                      strokeWidth={"1.8"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      data-native-key="reminders-comments-353"
                    >
                      <path
                        d={"M12 17v5M5 17h14l-2-4V5H7v8z"}
                        data-native-key="reminders-comments-354"
                      ></path>
                    </svg>
                    {ui.text("reminders-comments-355", "Pinned")}
                  </div>
                  <div
                    className={ui.className("reminders-comments-356", "cmt")}
                    data-c={"S96"}
                    data-native-key="reminders-comments-356"
                    onClick={(event) => ui.activate("reminders-comments-356", event)}
                  >
                    <span
                      className={ui.className("reminders-comments-357", "avt")}
                      title={"Priya"}
                      style={{ background: "#2F5D8A", width: "32px", height: "32px", fontSize: "12px" }}
                      data-native-key="reminders-comments-357"
                    >
                      {ui.text("reminders-comments-358", "P")}
                    </span>
                    <div data-native-key="reminders-comments-359">
                      <div
                        className={ui.className("reminders-comments-360", "who")}
                        data-native-key="reminders-comments-360"
                      >
                        <b data-native-key="reminders-comments-361">
                          {ui.text("reminders-comments-362", "Priya")}
                        </b>
                        <span
                          className={ui.className("reminders-comments-363", "role Manager")}
                          data-native-key="reminders-comments-363"
                        >
                          {ui.text("reminders-comments-364", "Manager")}
                        </span>
                        <span
                          className={ui.className("reminders-comments-365", "when")}
                          data-native-key="reminders-comments-365"
                        >
                          {ui.text("reminders-comments-366", "Today, 09:38 am")}
                        </span>
                      </div>
                      <div
                        className={ui.className("reminders-comments-367", "body")}
                        data-native-key="reminders-comments-367"
                      >
                        <span
                          className={ui.className("reminders-comments-368", "mention")}
                          data-native-key="reminders-comments-368"
                        >
                          {ui.text("reminders-comments-369", "@Sneha Verma")}
                        </span>
                        {ui.text(
                          "reminders-comments-370",
                          " please take this over from Anil — he is tied up at Pashamylaram this week. Customer wants the revised quote by ",
                        )}
                        <b data-native-key="reminders-comments-371">
                          {ui.text("reminders-comments-372", "Friday")}
                        </b>
                        {ui.text("reminders-comments-373", ".")}
                      </div>
                      <div
                        className={ui.className("reminders-comments-374", "reacts")}
                        data-native-key="reminders-comments-374"
                      >
                        <button
                          className={ui.className("reminders-comments-375", "rc")}
                          data-act={"react"}
                          data-e={"👍"}
                          title={"Sneha Verma, Dhiraj"}
                          type={"button"}
                          data-native-key="reminders-comments-375"
                          onClick={(event) => ui.activate("reminders-comments-375", event)}
                        >
                          {ui.text("reminders-comments-376", "👍 2")}
                        </button>
                        <button
                          className={ui.className("reminders-comments-377", "rc add")}
                          data-act={"pal"}
                          title={"Add reaction"}
                          type={"button"}
                          data-native-key="reminders-comments-377"
                          onClick={(event) => ui.activate("reminders-comments-377", event)}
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
                            data-native-key="reminders-comments-378"
                          >
                            <circle
                              cx={"12"}
                              cy={"12"}
                              r={"9"}
                              data-native-key="reminders-comments-379"
                            ></circle>
                            <path
                              d={"M8.5 14a4 4 0 0 0 7 0M9 9.5h.01M15 9.5h.01"}
                              data-native-key="reminders-comments-380"
                            ></path>
                          </svg>
                        </button>
                      </div>
                      <div
                        className={ui.className("reminders-comments-381", "cact")}
                        data-native-key="reminders-comments-381"
                      >
                        <a
                          data-act={"reply"}
                          data-native-key="reminders-comments-382"
                          onClick={(event) => ui.activate("reminders-comments-382", event)}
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
                            data-native-key="reminders-comments-383"
                          >
                            <path d={"M9 14 4 9l5-5"} data-native-key="reminders-comments-384"></path>
                            <path
                              d={"M4 9h10a6 6 0 0 1 6 6v4"}
                              data-native-key="reminders-comments-385"
                            ></path>
                          </svg>
                          {ui.text("reminders-comments-386", "Reply")}
                        </a>
                        <a
                          data-act={"pin"}
                          data-native-key="reminders-comments-387"
                          onClick={(event) => ui.activate("reminders-comments-387", event)}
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
                            data-native-key="reminders-comments-388"
                          >
                            <path
                              d={"M12 17v5M5 17h14l-2-4V5H7v8z"}
                              data-native-key="reminders-comments-389"
                            ></path>
                          </svg>
                          {ui.text("reminders-comments-390", "Unpin")}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className={ui.className("reminders-comments-391", "sysc")}
                  data-native-key="reminders-comments-391"
                >
                  <span
                    className={ui.className("reminders-comments-392", "si")}
                    data-native-key="reminders-comments-392"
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
                      data-native-key="reminders-comments-393"
                    >
                      <circle cx={"12"} cy={"8"} r={"4"} data-native-key="reminders-comments-394"></circle>
                      <path d={"M4 21a8 8 0 0 1 16 0"} data-native-key="reminders-comments-395"></path>
                    </svg>
                  </span>
                  <span data-native-key="reminders-comments-396">
                    <b data-native-key="reminders-comments-397">
                      {ui.text("reminders-comments-398", "Priya")}
                    </b>
                    {ui.text(
                      "reminders-comments-399",
                      " reassigned this task from Anil to Sneha Verma · Today, 09:36 am",
                    )}
                  </span>
                </div>
                <div
                  className={ui.className("reminders-comments-400", "cmt")}
                  data-c={"S97"}
                  data-native-key="reminders-comments-400"
                  onClick={(event) => ui.activate("reminders-comments-400", event)}
                >
                  <span
                    className={ui.className("reminders-comments-401", "avt")}
                    title={"Sneha Verma"}
                    style={{ background: "#3B82F6", width: "32px", height: "32px", fontSize: "12px" }}
                    data-native-key="reminders-comments-401"
                  >
                    {ui.text("reminders-comments-402", "SV")}
                  </span>
                  <div data-native-key="reminders-comments-403">
                    <div
                      className={ui.className("reminders-comments-404", "who")}
                      data-native-key="reminders-comments-404"
                    >
                      <b data-native-key="reminders-comments-405">
                        {ui.text("reminders-comments-406", "Sneha Verma")}
                      </b>
                      <span
                        className={ui.className("reminders-comments-407", "role Member")}
                        data-native-key="reminders-comments-407"
                      >
                        {ui.text("reminders-comments-408", "Member")}
                      </span>
                      <span
                        className={ui.className("reminders-comments-409", "when")}
                        data-native-key="reminders-comments-409"
                      >
                        {ui.text("reminders-comments-410", "Today, 10:05 am")}
                      </span>
                    </div>
                    <div
                      className={ui.className("reminders-comments-411", "body")}
                      data-native-key="reminders-comments-411"
                    >
                      {ui.text(
                        "reminders-comments-412",
                        "Got it. They are asking for a 3% discount on the burner package. ",
                      )}
                      <span
                        className={ui.className("reminders-comments-413", "mention")}
                        data-native-key="reminders-comments-413"
                      >
                        {ui.text("reminders-comments-414", "@Dhiraj")}
                      </span>
                      {ui.text("reminders-comments-415", " can we do that?")}
                    </div>
                    <div
                      className={ui.className("reminders-comments-416", "files")}
                      data-native-key="reminders-comments-416"
                    >
                      <span
                        className={ui.className("reminders-comments-417", "file")}
                        data-native-key="reminders-comments-417"
                      >
                        <em
                          className={ui.className("reminders-comments-418", "PDF")}
                          data-native-key="reminders-comments-418"
                        >
                          {ui.text("reminders-comments-419", "PDF")}
                        </em>
                        {ui.text("reminders-comments-420", "MRK_quote_v2.pdf")}
                      </span>
                    </div>
                    <div
                      className={ui.className("reminders-comments-421", "reacts")}
                      data-native-key="reminders-comments-421"
                    >
                      <button
                        className={ui.className("reminders-comments-422", "rc add")}
                        data-act={"pal"}
                        title={"Add reaction"}
                        type={"button"}
                        data-native-key="reminders-comments-422"
                        onClick={(event) => ui.activate("reminders-comments-422", event)}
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
                          data-native-key="reminders-comments-423"
                        >
                          <circle
                            cx={"12"}
                            cy={"12"}
                            r={"9"}
                            data-native-key="reminders-comments-424"
                          ></circle>
                          <path
                            d={"M8.5 14a4 4 0 0 0 7 0M9 9.5h.01M15 9.5h.01"}
                            data-native-key="reminders-comments-425"
                          ></path>
                        </svg>
                      </button>
                    </div>
                    <div
                      className={ui.className("reminders-comments-426", "cact")}
                      data-native-key="reminders-comments-426"
                    >
                      <a
                        data-act={"reply"}
                        data-native-key="reminders-comments-427"
                        onClick={(event) => ui.activate("reminders-comments-427", event)}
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
                          data-native-key="reminders-comments-428"
                        >
                          <path d={"M9 14 4 9l5-5"} data-native-key="reminders-comments-429"></path>
                          <path d={"M4 9h10a6 6 0 0 1 6 6v4"} data-native-key="reminders-comments-430"></path>
                        </svg>
                        {ui.text("reminders-comments-431", "Reply")}
                      </a>
                      <a
                        data-act={"pin"}
                        data-native-key="reminders-comments-432"
                        onClick={(event) => ui.activate("reminders-comments-432", event)}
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
                          data-native-key="reminders-comments-433"
                        >
                          <path
                            d={"M12 17v5M5 17h14l-2-4V5H7v8z"}
                            data-native-key="reminders-comments-434"
                          ></path>
                        </svg>
                        {ui.text("reminders-comments-435", "Pin")}
                      </a>
                    </div>
                    <div
                      className={ui.className("reminders-comments-436", "rep")}
                      data-native-key="reminders-comments-436"
                    >
                      <div
                        className={ui.className("reminders-comments-437", "cmt")}
                        data-c={"S98"}
                        data-native-key="reminders-comments-437"
                        onClick={(event) => ui.activate("reminders-comments-437", event)}
                      >
                        <span
                          className={ui.className("reminders-comments-438", "avt")}
                          title={"Dhiraj"}
                          style={{ background: "#E0574F", width: "26px", height: "26px", fontSize: "10px" }}
                          data-native-key="reminders-comments-438"
                        >
                          {ui.text("reminders-comments-439", "D")}
                        </span>
                        <div data-native-key="reminders-comments-440">
                          <div
                            className={ui.className("reminders-comments-441", "who")}
                            data-native-key="reminders-comments-441"
                          >
                            <b data-native-key="reminders-comments-442">
                              {ui.text("reminders-comments-443", "Dhiraj")}
                            </b>
                            <span
                              className={ui.className("reminders-comments-444", "role Manager")}
                              data-native-key="reminders-comments-444"
                            >
                              {ui.text("reminders-comments-445", "Manager")}
                            </span>
                            <span
                              className={ui.className("reminders-comments-446", "when")}
                              data-native-key="reminders-comments-446"
                            >
                              {ui.text("reminders-comments-447", "Today, 10:40 am")}
                            </span>
                          </div>
                          <div
                            className={ui.className("reminders-comments-448", "body")}
                            data-native-key="reminders-comments-448"
                          >
                            {ui.text(
                              "reminders-comments-449",
                              "Yes, 3% is fine — not more. Keep the validity till 10 Dec.",
                            )}
                          </div>
                          <div
                            className={ui.className("reminders-comments-450", "reacts")}
                            data-native-key="reminders-comments-450"
                          >
                            <button
                              className={ui.className("reminders-comments-451", "rc")}
                              data-act={"react"}
                              data-e={"✅"}
                              title={"Sneha Verma"}
                              type={"button"}
                              data-native-key="reminders-comments-451"
                              onClick={(event) => ui.activate("reminders-comments-451", event)}
                            >
                              {ui.text("reminders-comments-452", "✅ 1")}
                            </button>
                            <button
                              className={ui.className("reminders-comments-453", "rc add")}
                              data-act={"pal"}
                              title={"Add reaction"}
                              type={"button"}
                              data-native-key="reminders-comments-453"
                              onClick={(event) => ui.activate("reminders-comments-453", event)}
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
                                data-native-key="reminders-comments-454"
                              >
                                <circle
                                  cx={"12"}
                                  cy={"12"}
                                  r={"9"}
                                  data-native-key="reminders-comments-455"
                                ></circle>
                                <path
                                  d={"M8.5 14a4 4 0 0 0 7 0M9 9.5h.01M15 9.5h.01"}
                                  data-native-key="reminders-comments-456"
                                ></path>
                              </svg>
                            </button>
                          </div>
                          <div
                            className={ui.className("reminders-comments-457", "cact")}
                            data-native-key="reminders-comments-457"
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className={ui.className("reminders-comments-458", "cmt intc")}
                  data-c={"S99"}
                  data-native-key="reminders-comments-458"
                  onClick={(event) => ui.activate("reminders-comments-458", event)}
                >
                  <span
                    className={ui.className("reminders-comments-459", "avt")}
                    title={"Dhiraj"}
                    style={{ background: "#E0574F", width: "32px", height: "32px", fontSize: "12px" }}
                    data-native-key="reminders-comments-459"
                  >
                    {ui.text("reminders-comments-460", "D")}
                  </span>
                  <div data-native-key="reminders-comments-461">
                    <div
                      className={ui.className("reminders-comments-462", "who")}
                      data-native-key="reminders-comments-462"
                    >
                      <b data-native-key="reminders-comments-463">
                        {ui.text("reminders-comments-464", "Dhiraj")}
                      </b>
                      <span
                        className={ui.className("reminders-comments-465", "role Manager")}
                        data-native-key="reminders-comments-465"
                      >
                        {ui.text("reminders-comments-466", "Manager")}
                      </span>
                      <span
                        className={ui.className("reminders-comments-467", "lockb")}
                        data-native-key="reminders-comments-467"
                      >
                        <svg
                          width={"10"}
                          height={"10"}
                          viewBox={"0 0 24 24"}
                          fill={"none"}
                          stroke={"currentColor"}
                          strokeWidth={"1.8"}
                          strokeLinecap={"round"}
                          strokeLinejoin={"round"}
                          data-native-key="reminders-comments-468"
                        >
                          <rect
                            x={"5"}
                            y={"11"}
                            width={"14"}
                            height={"10"}
                            rx={"2"}
                            data-native-key="reminders-comments-469"
                          ></rect>
                          <path d={"M8 11V8a4 4 0 0 1 8 0v3"} data-native-key="reminders-comments-470"></path>
                        </svg>
                        {ui.text("reminders-comments-471", "Internal note")}
                      </span>
                      <span
                        className={ui.className("reminders-comments-472", "when")}
                        data-native-key="reminders-comments-472"
                      >
                        {ui.text("reminders-comments-473", "Today, 10:44 am")}
                      </span>
                    </div>
                    <div
                      className={ui.className("reminders-comments-474", "body")}
                      data-native-key="reminders-comments-474"
                    >
                      {ui.text(
                        "reminders-comments-475",
                        "They delayed two payments last year. Insist on 30% advance with the PO.",
                      )}
                    </div>
                    <div
                      className={ui.className("reminders-comments-476", "reacts")}
                      data-native-key="reminders-comments-476"
                    >
                      <button
                        className={ui.className("reminders-comments-477", "rc add")}
                        data-act={"pal"}
                        title={"Add reaction"}
                        type={"button"}
                        data-native-key="reminders-comments-477"
                        onClick={(event) => ui.activate("reminders-comments-477", event)}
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
                          data-native-key="reminders-comments-478"
                        >
                          <circle
                            cx={"12"}
                            cy={"12"}
                            r={"9"}
                            data-native-key="reminders-comments-479"
                          ></circle>
                          <path
                            d={"M8.5 14a4 4 0 0 0 7 0M9 9.5h.01M15 9.5h.01"}
                            data-native-key="reminders-comments-480"
                          ></path>
                        </svg>
                      </button>
                    </div>
                    <div
                      className={ui.className("reminders-comments-481", "cact")}
                      data-native-key="reminders-comments-481"
                    >
                      <a
                        data-act={"reply"}
                        data-native-key="reminders-comments-482"
                        onClick={(event) => ui.activate("reminders-comments-482", event)}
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
                          data-native-key="reminders-comments-483"
                        >
                          <path d={"M9 14 4 9l5-5"} data-native-key="reminders-comments-484"></path>
                          <path d={"M4 9h10a6 6 0 0 1 6 6v4"} data-native-key="reminders-comments-485"></path>
                        </svg>
                        {ui.text("reminders-comments-486", "Reply")}
                      </a>
                      <a
                        data-act={"pin"}
                        data-native-key="reminders-comments-487"
                        onClick={(event) => ui.activate("reminders-comments-487", event)}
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
                          data-native-key="reminders-comments-488"
                        >
                          <path
                            d={"M12 17v5M5 17h14l-2-4V5H7v8z"}
                            data-native-key="reminders-comments-489"
                          ></path>
                        </svg>
                        {ui.text("reminders-comments-490", "Pin")}
                      </a>
                    </div>
                  </div>
                </div>
                <div
                  className={ui.className("reminders-comments-491", "sysc")}
                  data-native-key="reminders-comments-491"
                >
                  <span
                    className={ui.className("reminders-comments-492", "si")}
                    data-native-key="reminders-comments-492"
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
                      data-native-key="reminders-comments-493"
                    >
                      <path
                        d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                        data-native-key="reminders-comments-494"
                      ></path>
                    </svg>
                  </span>
                  <span data-native-key="reminders-comments-495">
                    <b data-native-key="reminders-comments-496">
                      {ui.text("reminders-comments-497", "Rajender Reddy")}
                    </b>
                    {ui.text(
                      "reminders-comments-498",
                      " sent a reminder to Sneha Verma · App, WhatsApp · Today, 06:10 pm",
                    )}
                  </span>
                </div>
                <div
                  className={ui.className("reminders-comments-499", "seen")}
                  data-native-key="reminders-comments-499"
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
                    data-native-key="reminders-comments-500"
                  >
                    <path
                      d={"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"}
                      data-native-key="reminders-comments-501"
                    ></path>
                    <circle cx={"12"} cy={"12"} r={"3"} data-native-key="reminders-comments-502"></circle>
                  </svg>
                  {ui.text("reminders-comments-503", "Seen by Rajender Reddy, Naveen Kumar S, Priya")}
                </div>
                <div
                  className={ui.className("reminders-comments-504", "comp")}
                  data-k={"TSK-1873|"}
                  data-native-key="reminders-comments-504"
                  onClick={(event) => ui.activate("reminders-comments-504", event)}
                >
                  <div
                    className={ui.className("reminders-comments-505", "mdrop")}
                    hidden={true}
                    data-native-key="reminders-comments-505"
                  ></div>
                  <textarea
                    data-act={"txt"}
                    placeholder={"Write a comment… type @ to mention someone"}
                    data-native-key="reminders-comments-506"
                    value={ui.value("reminders-comments-506", "")}
                    onChange={(event) => ui.change("reminders-comments-506", event.target.value, event)}
                  ></textarea>
                  <div
                    className={ui.className("reminders-comments-507", "mh")}
                    hidden={true}
                    data-native-key="reminders-comments-507"
                  >
                    <svg
                      width={"11"}
                      height={"11"}
                      viewBox={"0 0 24 24"}
                      fill={"none"}
                      stroke={"currentColor"}
                      strokeWidth={"1.8"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      data-native-key="reminders-comments-508"
                    >
                      <path
                        d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                        data-native-key="reminders-comments-509"
                      ></path>
                    </svg>
                    {ui.text("reminders-comments-510", "  will be notified on the app")}
                  </div>
                  <div
                    className={ui.className("reminders-comments-511", "ctb")}
                    data-native-key="reminders-comments-511"
                  >
                    <button
                      className={ui.className("reminders-comments-512", "i")}
                      data-act={"tb"}
                      data-t={"b"}
                      title={"Bold"}
                      type={"button"}
                      data-native-key="reminders-comments-512"
                      onClick={(event) => ui.activate("reminders-comments-512", event)}
                    >
                      {ui.text("reminders-comments-513", "B")}
                    </button>
                    <button
                      className={ui.className("reminders-comments-514", "i")}
                      data-act={"tb"}
                      data-t={"i"}
                      title={"Italic"}
                      style={{ fontStyle: "italic", fontFamily: "Georgia,serif" }}
                      type={"button"}
                      data-native-key="reminders-comments-514"
                      onClick={(event) => ui.activate("reminders-comments-514", event)}
                    >
                      {ui.text("reminders-comments-515", "I")}
                    </button>
                    <button
                      className={ui.className("reminders-comments-516", "i")}
                      data-act={"tb"}
                      data-t={"l"}
                      title={"Bulleted list"}
                      type={"button"}
                      data-native-key="reminders-comments-516"
                      onClick={(event) => ui.activate("reminders-comments-516", event)}
                    >
                      <svg
                        width={"15"}
                        height={"15"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.8"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        data-native-key="reminders-comments-517"
                      >
                        <path
                          d={"M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"}
                          data-native-key="reminders-comments-518"
                        ></path>
                      </svg>
                    </button>
                    <span
                      className={ui.className("reminders-comments-519", "dv")}
                      data-native-key="reminders-comments-519"
                    ></span>
                    <button
                      className={ui.className("reminders-comments-520", "i")}
                      data-act={"tb"}
                      data-t={"@"}
                      title={"Mention someone"}
                      type={"button"}
                      data-native-key="reminders-comments-520"
                      onClick={(event) => ui.activate("reminders-comments-520", event)}
                    >
                      {ui.text("reminders-comments-521", "@")}
                    </button>
                    <button
                      className={ui.className("reminders-comments-522", "i")}
                      data-act={"attach"}
                      title={"Attach file or photo"}
                      type={"button"}
                      data-native-key="reminders-comments-522"
                      onClick={(event) => ui.activate("reminders-comments-522", event)}
                    >
                      <svg
                        width={"15"}
                        height={"15"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.8"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        data-native-key="reminders-comments-523"
                      >
                        <path
                          d={
                            "m21 11-8.5 8.5a5 5 0 0 1-7-7L14 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L15 7"
                          }
                          data-native-key="reminders-comments-524"
                        ></path>
                      </svg>
                    </button>
                    <button
                      className={ui.className("reminders-comments-525", "i")}
                      data-act={"cpal"}
                      title={"Emoji"}
                      type={"button"}
                      data-native-key="reminders-comments-525"
                      onClick={(event) => ui.activate("reminders-comments-525", event)}
                    >
                      <svg
                        width={"15"}
                        height={"15"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.8"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        data-native-key="reminders-comments-526"
                      >
                        <circle cx={"12"} cy={"12"} r={"9"} data-native-key="reminders-comments-527"></circle>
                        <path
                          d={"M8.5 14a4 4 0 0 0 7 0M9 9.5h.01M15 9.5h.01"}
                          data-native-key="reminders-comments-528"
                        ></path>
                      </svg>
                    </button>
                    <button
                      className={ui.className("reminders-comments-529", "i")}
                      data-act={"voice"}
                      title={"Voice note"}
                      type={"button"}
                      data-native-key="reminders-comments-529"
                      onClick={(event) => ui.activate("reminders-comments-529", event)}
                    >
                      <svg
                        width={"15"}
                        height={"15"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.8"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        data-native-key="reminders-comments-530"
                      >
                        <rect
                          x={"9"}
                          y={"3"}
                          width={"6"}
                          height={"11"}
                          rx={"3"}
                          data-native-key="reminders-comments-531"
                        ></rect>
                        <path
                          d={"M5 11a7 7 0 0 0 14 0M12 18v3"}
                          data-native-key="reminders-comments-532"
                        ></path>
                      </svg>
                    </button>
                    <span
                      className={ui.className("reminders-comments-533", "sp")}
                      data-native-key="reminders-comments-533"
                    ></span>
                    <label
                      className={ui.className("reminders-comments-534", "intt")}
                      title={"Only managers and admins can see internal notes"}
                      data-native-key="reminders-comments-534"
                    >
                      <input
                        type={"checkbox"}
                        data-act={"int"}
                        data-native-key="reminders-comments-535"
                        checked={ui.checked("reminders-comments-535", false)}
                        onChange={(event) => ui.change("reminders-comments-535", event.target.checked, event)}
                      />
                      <svg
                        width={"11"}
                        height={"11"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.8"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        data-native-key="reminders-comments-536"
                      >
                        <rect
                          x={"5"}
                          y={"11"}
                          width={"14"}
                          height={"10"}
                          rx={"2"}
                          data-native-key="reminders-comments-537"
                        ></rect>
                        <path d={"M8 11V8a4 4 0 0 1 8 0v3"} data-native-key="reminders-comments-538"></path>
                      </svg>
                      {ui.text("reminders-comments-539", "Internal note")}
                    </label>
                    <span
                      className={ui.className("reminders-comments-540", "hint")}
                      data-native-key="reminders-comments-540"
                    >
                      {ui.text("reminders-comments-541", "Ctrl + Enter to send")}
                    </span>
                    <button
                      className={ui.className("reminders-comments-542", "btn pri sm")}
                      data-act={"send"}
                      type={"button"}
                      data-native-key="reminders-comments-542"
                      onClick={(event) => ui.activate("reminders-comments-542", event)}
                    >
                      {ui.text("reminders-comments-543", "Send ")}
                      <svg
                        width={"12"}
                        height={"12"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.8"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        data-native-key="reminders-comments-544"
                      >
                        <path
                          d={"M22 2 11 13M22 2l-7 20-4-9-9-4z"}
                          data-native-key="reminders-comments-545"
                        ></path>
                      </svg>
                    </button>
                  </div>
                  <input
                    type={"file"}
                    multiple={true}
                    hidden={true}
                    data-act={"file"}
                    data-native-key="reminders-comments-546"
                    onChange={(event) => ui.file("reminders-comments-546", event.target.files)}
                  />
                </div>
              </div>
            </div>
            <aside data-native-key="reminders-comments-547">
              <div
                className={ui.className("reminders-comments-548", "panel")}
                data-native-key="reminders-comments-548"
              >
                <h3
                  data-native-key="reminders-comments-549"
                  onClick={(event) => ui.fold("reminders-comments-549", event)}
                >
                  {ui.text("reminders-comments-550", "Reminders sent")}
                </h3>
                <div id={"trh"} data-native-key="reminders-comments-551">
                  <div
                    className={ui.className("reminders-comments-552", "hist")}
                    data-native-key="reminders-comments-552"
                  >
                    <div
                      className={ui.className("reminders-comments-553", "hi")}
                      data-native-key="reminders-comments-553"
                    >
                      <span
                        className={ui.className("reminders-comments-554", "bi")}
                        data-native-key="reminders-comments-554"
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
                          data-native-key="reminders-comments-555"
                        >
                          <path
                            d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                            data-native-key="reminders-comments-556"
                          ></path>
                        </svg>
                      </span>
                      <div data-native-key="reminders-comments-557">
                        <b data-native-key="reminders-comments-558">
                          {ui.text("reminders-comments-559", "Rajender Reddy")}
                        </b>
                        {ui.text("reminders-comments-560", " → Sneha Verma")}
                        <small data-native-key="reminders-comments-561">
                          {ui.text("reminders-comments-562", "Today, 06:10 pm · ")}
                          <span
                            className={ui.className("reminders-comments-563", "chn App")}
                            data-native-key="reminders-comments-563"
                          >
                            {ui.text("reminders-comments-564", "App")}
                          </span>
                          {ui.text("reminders-comments-565", " ")}
                          <span
                            className={ui.className("reminders-comments-566", "chn WhatsApp")}
                            data-native-key="reminders-comments-566"
                          >
                            {ui.text("reminders-comments-567", "WhatsApp")}
                          </span>
                          {ui.text("reminders-comments-568", " · Sent")}
                        </small>
                        <small
                          style={{ color: "#444", fontStyle: "italic" }}
                          data-native-key="reminders-comments-569"
                        >
                          {ui.text(
                            "reminders-comments-570",
                            "“Hi Sneha, the revised quote for MRK Castings is due tomorrow (04 Dec). Please send it to…”",
                          )}
                        </small>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className={ui.className("reminders-comments-571", "panel")}
                data-native-key="reminders-comments-571"
              >
                <h3
                  data-native-key="reminders-comments-572"
                  onClick={(event) => ui.fold("reminders-comments-572", event)}
                >
                  {ui.text("reminders-comments-573", "Last modified")}
                </h3>
                <div
                  className={ui.className("reminders-comments-574", "note")}
                  data-native-key="reminders-comments-574"
                >
                  {ui.text(
                    "reminders-comments-575",
                    "03 Dec 2026 · comments, reminders and status changes are also recorded in System Activity.",
                  )}
                </div>
              </div>
            </aside>
          </div>
        </div>
        {ui.text("reminders-comments-576", "\n")}
      </div>
      {ui.text("reminders-comments-577", "\n")}
      <div
        className={ui.className("reminders-comments-578", "toast")}
        id={"toast"}
        data-native-key="reminders-comments-578"
      ></div>
      {ui.text("reminders-comments-579", "\n\n\n\n")}
    </div>
  );
}
