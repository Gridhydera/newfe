// Row renderers for this screen. Each entry in data.json is [variant, keyBase, ...values]:
// `variant` picks the layout below, `keyBase` is the ui key of the row's first element and
// the remaining values fill the cells. Keys are kept identical to the original design.
// These are plain render functions (not components) on purpose: ui.rows() reads the rows' children.

export const renderAItem1 = [
  (ui, row) => (
    <a
      key={row[1]}
      href={"#"}
      className={ui.className("people-" + row[1], "v4kp sm")}
      data-ppgo={row[2]}
      data-native-key={"people-" + row[1]}
      onClick={(event) => ui.activate("people-" + row[1], event)}
    >
      <small data-native-key={"people-" + (row[1] + 1)}>{ui.text("people-" + (row[1] + 2), row[3])}</small>
      <b className={ui.className("people-" + (row[1] + 3), row[4])} data-native-key={"people-" + (row[1] + 3)}>
        {ui.text("people-" + (row[1] + 4), row[5])}
      </b>
    </a>
  ),
]

export const renderButtonItem2 = [
  (ui, row) => (
    <button
      key={row[1]}
      className={ui.className("people-" + row[1], row[2])}
      data-pprole={row[3]}
      type={"button"}
      data-native-key={"people-" + row[1]}
      onClick={(event) => ui.activate("people-" + row[1], event)}
    >
      {ui.text("people-" + (row[1] + 1), row[4])}
    </button>
  ),
  (ui, row) => (
    <select
      key={row[1]}
      className={ui.className("people-" + row[1], "sel")}
      id={"ppoff"}
      data-native-key={"people-" + row[1]}
      value={ui.peopleOfficeValue ? ui.peopleOfficeValue() : ui.value("people-" + row[1], "All")}
      onChange={(event) => ui.change("people-" + row[1], event.target.value, event)}
    >
      <option value="All">All offices</option>
      {ui.peopleOptions("offices").map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  ),
  (ui, row) => (
    <span
      key={row[1]}
      className={ui.className("people-" + row[1], "seg")}
      style={{ marginLeft: "auto" }}
      data-native-key={"people-" + row[1]}
    >
      <button
        data-ppview={"table"}
        className={ui.className("people-" + (row[1] + 1), "on")}
        type={"button"}
        data-native-key={"people-" + (row[1] + 1)}
        onClick={(event) => ui.activate("people-" + (row[1] + 1), event)}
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
          data-native-key={"people-" + (row[1] + 2)}
        >
          <path d={"M4 6h16M4 12h16M4 18h16"} data-native-key={"people-" + (row[1] + 3)}></path>
        </svg>
        {ui.text("people-" + (row[1] + 4), " Table")}
      </button>
      <button
        data-ppview={"cards"}
        type={"button"}
        data-native-key={"people-" + (row[1] + 5)}
        onClick={(event) => ui.activate("people-" + (row[1] + 5), event)}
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
          data-native-key={"people-" + (row[1] + 6)}
        >
          <rect x={"4"} y={"4"} width={"7"} height={"7"} rx={"1"} data-native-key={"people-" + (row[1] + 7)}></rect>
          <rect x={"13"} y={"4"} width={"7"} height={"7"} rx={"1"} data-native-key={"people-" + (row[1] + 8)}></rect>
          <rect x={"4"} y={"13"} width={"7"} height={"7"} rx={"1"} data-native-key={"people-" + (row[1] + 9)}></rect>
          <rect x={"13"} y={"13"} width={"7"} height={"7"} rx={"1"} data-native-key={"people-" + (row[1] + 10)}></rect>
        </svg>
        {ui.text("people-" + (row[1] + 11), " Cards")}
      </button>
    </span>
  ),
]

export const renderTableRow3 = [
  (ui, row) => (
    <tr key={row[1]} data-native-key={"people-" + row[1]}>
      <th
        className={ui.peopleSortClass ? ui.peopleSortClass("Person") : "sortable"}
        aria-sort={ui.peopleSortAria ? ui.peopleSortAria("Person") : "none"}
        data-native-key={"people-" + (row[1] + 1)}
        onClick={(event) => ui.activate("people-" + (row[1] + 1), event)}
      >
        {ui.text("people-" + (row[1] + 2), "Person")}
        <span className="sort-ind" aria-hidden="true">{ui.peopleSortIndicator ? ui.peopleSortIndicator("Person") : "↕"}</span>
      </th>
      <th
        className={ui.peopleSortClass ? ui.peopleSortClass("Role") : "sortable"}
        aria-sort={ui.peopleSortAria ? ui.peopleSortAria("Role") : "none"}
        data-native-key={"people-" + (row[1] + 3)}
        onClick={(event) => ui.activate("people-" + (row[1] + 3), event)}
      >
        {ui.text("people-" + (row[1] + 4), "Role")}
        <span className="sort-ind" aria-hidden="true">{ui.peopleSortIndicator ? ui.peopleSortIndicator("Role") : "↕"}</span>
      </th>
      <th
        className={ui.peopleSortClass ? ui.peopleSortClass("Office · base") : "sortable"}
        aria-sort={ui.peopleSortAria ? ui.peopleSortAria("Office · base") : "none"}
        data-native-key={"people-" + (row[1] + 5)}
        onClick={(event) => ui.activate("people-" + (row[1] + 5), event)}
      >
        {ui.text("people-" + (row[1] + 6), "Office · base")}
        <span className="sort-ind" aria-hidden="true">{ui.peopleSortIndicator ? ui.peopleSortIndicator("Office · base") : "↕"}</span>
      </th>
      <th
        className={ui.peopleSortClass ? ui.peopleSortClass("Reports to") : "sortable"}
        aria-sort={ui.peopleSortAria ? ui.peopleSortAria("Reports to") : "none"}
        data-native-key={"people-" + (row[1] + 7)}
        onClick={(event) => ui.activate("people-" + (row[1] + 7), event)}
      >
        {ui.text("people-" + (row[1] + 8), "Reports to")}
        <span className="sort-ind" aria-hidden="true">{ui.peopleSortIndicator ? ui.peopleSortIndicator("Reports to") : "↕"}</span>
      </th>
      <th
        className={ui.peopleSortClass ? ui.peopleSortClass("Today") : "sortable"}
        aria-sort={ui.peopleSortAria ? ui.peopleSortAria("Today") : "none"}
        data-native-key={"people-" + (row[1] + 9)}
        onClick={(event) => ui.activate("people-" + (row[1] + 9), event)}
      >
        {ui.text("people-" + (row[1] + 10), "Today")}
        <span className="sort-ind" aria-hidden="true">{ui.peopleSortIndicator ? ui.peopleSortIndicator("Today") : "↕"}</span>
      </th>
      <th data-native-key={"people-" + (row[1] + 11)}>
        {ui.text("people-" + (row[1] + 12), "Contact")}
      </th>
    </tr>
  ),
  (ui, row) =>
    ui.visible("people-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("people-" + row[1], "v4row")}
        data-ppp={"Rajender Reddy"}
        data-native-key={"people-" + row[1]}
        onClick={(event) => ui.activate("people-" + row[1], event)}
      >
        <td data-native-key={"people-" + (row[1] + 1)}>
          <span
            style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
            data-native-key={"people-" + (row[1] + 2)}
          >
            <span
              className={ui.className("people-" + (row[1] + 3), "avt")}
              title={"Rajender Reddy"}
              style={{
                background: "#F29D1B",
                width: "30px",
                height: "30px",
                fontSize: "11px",
              }}
              data-native-key={"people-" + (row[1] + 3)}
            >
              {ui.text("people-" + (row[1] + 4), "RR")}
            </span>
            <span data-native-key={"people-" + (row[1] + 5)}>
              <b data-native-key={"people-" + (row[1] + 6)}>{ui.text("people-" + (row[1] + 7), "Rajender Reddy")}</b>
              <small data-native-key={"people-" + (row[1] + 8)}>
                {ui.text("people-" + (row[1] + 9), "Founder & Managing Director")}
              </small>
            </span>
          </span>
        </td>
        <td data-native-key={"people-" + (row[1] + 10)}>
          <span
            className={ui.className("people-" + (row[1] + 11), "role Admin")}
            data-native-key={"people-" + (row[1] + 11)}
          >
            {ui.text("people-" + (row[1] + 12), "Admin")}
          </span>
        </td>
        <td data-native-key={"people-" + (row[1] + 13)}>
          {ui.text("people-" + (row[1] + 14), "Head office · LB Nagar")}
          <small data-native-key={"people-" + (row[1] + 15)}>
            {ui.text("people-" + (row[1] + 16), "Hyderabad, Telangana")}
          </small>
        </td>
        <td data-native-key={"people-" + (row[1] + 17)}>{ui.text("people-" + (row[1] + 18), "—")}</td>
        <td data-native-key={"people-" + (row[1] + 19)}>
          <span
            className={ui.className("people-" + (row[1] + 20), "v4att g")}
            data-native-key={"people-" + (row[1] + 20)}
          >
            {ui.text("people-" + (row[1] + 21), "Present")}
          </span>
          <small data-native-key={"people-" + (row[1] + 22)}>{ui.text("people-" + (row[1] + 23), "in 09:18 am")}</small>
        </td>
        <td className={ui.className("people-" + (row[1] + 24), "v4ct")} data-native-key={"people-" + (row[1] + 24)}>
          <a
            href={"tel:+919000010001"}
            title={"Call Rajender Reddy"}
            data-native-key={"people-" + (row[1] + 25)}
            onClick={(event) => ui.activate("people-" + (row[1] + 25), event)}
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
              data-native-key={"people-" + (row[1] + 26)}
            >
              <path
                d={
                  "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"
                }
                data-native-key={"people-" + (row[1] + 27)}
              ></path>
            </svg>
          </a>
          <a
            href={"https://wa.me/919000010001"}
            target={"_blank"}
            rel={"noopener"}
            title={"WhatsApp Rajender Reddy"}
            data-native-key={"people-" + (row[1] + 28)}
            onClick={(event) => ui.activate("people-" + (row[1] + 28), event)}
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
              data-native-key={"people-" + (row[1] + 29)}
            >
              <path d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"} data-native-key={"people-" + (row[1] + 30)}></path>
              <path
                d={"M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"}
                data-native-key={"people-" + (row[1] + 31)}
              ></path>
            </svg>
          </a>
          <a
            href={"mailto:rajender@clearenergy.ai"}
            title={"Email Rajender Reddy"}
            data-native-key={"people-" + (row[1] + 32)}
            onClick={(event) => ui.activate("people-" + (row[1] + 32), event)}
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
              data-native-key={"people-" + (row[1] + 33)}
            >
              <rect
                x={"3"}
                y={"5"}
                width={"18"}
                height={"14"}
                rx={"2"}
                data-native-key={"people-" + (row[1] + 34)}
              ></rect>
              <path d={"m3 7 9 6 9-6"} data-native-key={"people-" + (row[1] + 35)}></path>
            </svg>
          </a>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("people-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("people-" + row[1], "v4row")}
        data-ppp={"Naveen Kumar S"}
        data-native-key={"people-" + row[1]}
        onClick={(event) => ui.activate("people-" + row[1], event)}
      >
        <td data-native-key={"people-" + (row[1] + 1)}>
          <span
            style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
            data-native-key={"people-" + (row[1] + 2)}
          >
            <span
              className={ui.className("people-" + (row[1] + 3), "avt")}
              title={"Naveen Kumar S"}
              style={{
                background: "#6B5BD6",
                width: "30px",
                height: "30px",
                fontSize: "11px",
              }}
              data-native-key={"people-" + (row[1] + 3)}
            >
              {ui.text("people-" + (row[1] + 4), "NK")}
            </span>
            <span data-native-key={"people-" + (row[1] + 5)}>
              <b data-native-key={"people-" + (row[1] + 6)}>{ui.text("people-" + (row[1] + 7), "Naveen Kumar S")}</b>
              <small data-native-key={"people-" + (row[1] + 8)}>
                {ui.text("people-" + (row[1] + 9), "Head of Operations")}
              </small>
            </span>
          </span>
        </td>
        <td data-native-key={"people-" + (row[1] + 10)}>
          <span
            className={ui.className("people-" + (row[1] + 11), "role Admin")}
            data-native-key={"people-" + (row[1] + 11)}
          >
            {ui.text("people-" + (row[1] + 12), "Admin")}
          </span>
        </td>
        <td data-native-key={"people-" + (row[1] + 13)}>
          {ui.text("people-" + (row[1] + 14), "Head office · LB Nagar")}
          <small data-native-key={"people-" + (row[1] + 15)}>
            {ui.text("people-" + (row[1] + 16), "Hyderabad, Telangana")}
          </small>
        </td>
        <td data-native-key={"people-" + (row[1] + 17)}>{ui.text("people-" + (row[1] + 18), "—")}</td>
        <td data-native-key={"people-" + (row[1] + 19)}>
          <span
            className={ui.className("people-" + (row[1] + 20), "v4att b")}
            data-native-key={"people-" + (row[1] + 20)}
          >
            {ui.text("people-" + (row[1] + 21), "On leave")}
          </span>
        </td>
        <td className={ui.className("people-" + (row[1] + 22), "v4ct")} data-native-key={"people-" + (row[1] + 22)}>
          <a
            href={"tel:+919000010002"}
            title={"Call Naveen Kumar S"}
            data-native-key={"people-" + (row[1] + 23)}
            onClick={(event) => ui.activate("people-" + (row[1] + 23), event)}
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
              data-native-key={"people-" + (row[1] + 24)}
            >
              <path
                d={
                  "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"
                }
                data-native-key={"people-" + (row[1] + 25)}
              ></path>
            </svg>
          </a>
          <a
            href={"https://wa.me/919000010002"}
            target={"_blank"}
            rel={"noopener"}
            title={"WhatsApp Naveen Kumar S"}
            data-native-key={"people-" + (row[1] + 26)}
            onClick={(event) => ui.activate("people-" + (row[1] + 26), event)}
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
              data-native-key={"people-" + (row[1] + 27)}
            >
              <path d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"} data-native-key={"people-" + (row[1] + 28)}></path>
              <path
                d={"M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"}
                data-native-key={"people-" + (row[1] + 29)}
              ></path>
            </svg>
          </a>
          <a
            href={"mailto:naveen@clearenergy.ai"}
            title={"Email Naveen Kumar S"}
            data-native-key={"people-" + (row[1] + 30)}
            onClick={(event) => ui.activate("people-" + (row[1] + 30), event)}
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
              data-native-key={"people-" + (row[1] + 31)}
            >
              <rect
                x={"3"}
                y={"5"}
                width={"18"}
                height={"14"}
                rx={"2"}
                data-native-key={"people-" + (row[1] + 32)}
              ></rect>
              <path d={"m3 7 9 6 9-6"} data-native-key={"people-" + (row[1] + 33)}></path>
            </svg>
          </a>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("people-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("people-" + row[1], "v4row")}
        data-ppp={row[2]}
        data-native-key={"people-" + row[1]}
        onClick={(event) => ui.activate("people-" + row[1], event)}
      >
        <td data-native-key={"people-" + (row[1] + 1)}>
          <span
            style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
            data-native-key={"people-" + (row[1] + 2)}
          >
            <span
              className={ui.className("people-" + (row[1] + 3), "avt")}
              title={row[3]}
              style={{
                background: row[4],
                width: "30px",
                height: "30px",
                fontSize: "11px",
              }}
              data-native-key={"people-" + (row[1] + 3)}
            >
              {ui.text("people-" + (row[1] + 4), row[5])}
            </span>
            <span data-native-key={"people-" + (row[1] + 5)}>
              <b data-native-key={"people-" + (row[1] + 6)}>{ui.text("people-" + (row[1] + 7), row[6])}</b>
              <small data-native-key={"people-" + (row[1] + 8)}>{ui.text("people-" + (row[1] + 9), row[7])}</small>
            </span>
          </span>
        </td>
        <td data-native-key={"people-" + (row[1] + 10)}>
          <span className={ui.className("people-" + (row[1] + 11), row[8])} data-native-key={"people-" + (row[1] + 11)}>
            {ui.text("people-" + (row[1] + 12), row[9])}
          </span>
        </td>
        <td data-native-key={"people-" + (row[1] + 13)}>
          {ui.text("people-" + (row[1] + 14), row[10])}
          <small data-native-key={"people-" + (row[1] + 15)}>{ui.text("people-" + (row[1] + 16), row[11])}</small>
        </td>
        <td data-native-key={"people-" + (row[1] + 17)}>{ui.text("people-" + (row[1] + 18), row[12])}</td>
        <td data-native-key={"people-" + (row[1] + 19)}>
          <span
            className={ui.className("people-" + (row[1] + 20), row[13])}
            data-native-key={"people-" + (row[1] + 20)}
          >
            {ui.text("people-" + (row[1] + 21), row[14])}
          </span>
          <small data-native-key={"people-" + (row[1] + 22)}>{ui.text("people-" + (row[1] + 23), row[15])}</small>
        </td>
        <td className={ui.className("people-" + (row[1] + 24), "v4ct")} data-native-key={"people-" + (row[1] + 24)}>
          <a
            href={row[16]}
            title={row[17]}
            data-native-key={"people-" + (row[1] + 25)}
            onClick={(event) => ui.activate("people-" + (row[1] + 25), event)}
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
              data-native-key={"people-" + (row[1] + 26)}
            >
              <path
                d={
                  "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"
                }
                data-native-key={"people-" + (row[1] + 27)}
              ></path>
            </svg>
          </a>
          <a
            href={row[18]}
            target={"_blank"}
            rel={"noopener"}
            title={row[19]}
            data-native-key={"people-" + (row[1] + 28)}
            onClick={(event) => ui.activate("people-" + (row[1] + 28), event)}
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
              data-native-key={"people-" + (row[1] + 29)}
            >
              <path d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"} data-native-key={"people-" + (row[1] + 30)}></path>
              <path
                d={"M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"}
                data-native-key={"people-" + (row[1] + 31)}
              ></path>
            </svg>
          </a>
          <a
            href={row[20]}
            title={row[21]}
            data-native-key={"people-" + (row[1] + 32)}
            onClick={(event) => ui.activate("people-" + (row[1] + 32), event)}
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
              data-native-key={"people-" + (row[1] + 33)}
            >
              <rect
                x={"3"}
                y={"5"}
                width={"18"}
                height={"14"}
                rx={"2"}
                data-native-key={"people-" + (row[1] + 34)}
              ></rect>
              <path d={"m3 7 9 6 9-6"} data-native-key={"people-" + (row[1] + 35)}></path>
            </svg>
          </a>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("people-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("people-" + row[1], "v4row")}
        data-ppp={"Amit Patil"}
        data-native-key={"people-" + row[1]}
        onClick={(event) => ui.activate("people-" + row[1], event)}
      >
        <td data-native-key={"people-" + (row[1] + 1)}>
          <span
            style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
            data-native-key={"people-" + (row[1] + 2)}
          >
            <span
              className={ui.className("people-" + (row[1] + 3), "avt")}
              title={"Amit Patil"}
              style={{
                background: "#9D174D",
                width: "30px",
                height: "30px",
                fontSize: "11px",
              }}
              data-native-key={"people-" + (row[1] + 3)}
            >
              {ui.text("people-" + (row[1] + 4), "AP")}
            </span>
            <span data-native-key={"people-" + (row[1] + 5)}>
              <b data-native-key={"people-" + (row[1] + 6)}>{ui.text("people-" + (row[1] + 7), "Amit Patil")}</b>
              <small data-native-key={"people-" + (row[1] + 8)}>
                {ui.text("people-" + (row[1] + 9), "Field Sales Engineer")}
              </small>
            </span>
          </span>
        </td>
        <td data-native-key={"people-" + (row[1] + 10)}>
          <span
            className={ui.className("people-" + (row[1] + 11), "role Member")}
            data-native-key={"people-" + (row[1] + 11)}
          >
            {ui.text("people-" + (row[1] + 12), "Member")}
          </span>
        </td>
        <td data-native-key={"people-" + (row[1] + 13)}>
          {ui.text("people-" + (row[1] + 14), "Head office · LB Nagar")}
          <small data-native-key={"people-" + (row[1] + 15)}>
            {ui.text("people-" + (row[1] + 16), "Pune, Maharashtra")}
          </small>
        </td>
        <td data-native-key={"people-" + (row[1] + 17)}>{ui.text("people-" + (row[1] + 18), "Dhiraj")}</td>
        <td data-native-key={"people-" + (row[1] + 19)}>
          <span
            className={ui.className("people-" + (row[1] + 20), "v4att r")}
            data-native-key={"people-" + (row[1] + 20)}
          >
            {ui.text("people-" + (row[1] + 21), "Absent")}
          </span>
        </td>
        <td className={ui.className("people-" + (row[1] + 22), "v4ct")} data-native-key={"people-" + (row[1] + 22)}>
          <a
            href={"tel:+919000010012"}
            title={"Call Amit Patil"}
            data-native-key={"people-" + (row[1] + 23)}
            onClick={(event) => ui.activate("people-" + (row[1] + 23), event)}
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
              data-native-key={"people-" + (row[1] + 24)}
            >
              <path
                d={
                  "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"
                }
                data-native-key={"people-" + (row[1] + 25)}
              ></path>
            </svg>
          </a>
          <a
            href={"https://wa.me/919000010012"}
            target={"_blank"}
            rel={"noopener"}
            title={"WhatsApp Amit Patil"}
            data-native-key={"people-" + (row[1] + 26)}
            onClick={(event) => ui.activate("people-" + (row[1] + 26), event)}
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
              data-native-key={"people-" + (row[1] + 27)}
            >
              <path d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"} data-native-key={"people-" + (row[1] + 28)}></path>
              <path
                d={"M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"}
                data-native-key={"people-" + (row[1] + 29)}
              ></path>
            </svg>
          </a>
          <a
            href={"mailto:amit.patil@clearenergy.ai"}
            title={"Email Amit Patil"}
            data-native-key={"people-" + (row[1] + 30)}
            onClick={(event) => ui.activate("people-" + (row[1] + 30), event)}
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
              data-native-key={"people-" + (row[1] + 31)}
            >
              <rect
                x={"3"}
                y={"5"}
                width={"18"}
                height={"14"}
                rx={"2"}
                data-native-key={"people-" + (row[1] + 32)}
              ></rect>
              <path d={"m3 7 9 6 9-6"} data-native-key={"people-" + (row[1] + 33)}></path>
            </svg>
          </a>
        </td>
      </tr>
    ),
]

export const renderRectItem4 = [
  (ui, row) => (
    <rect key={row[1]} x={row[2]} y={row[3]} width={"7"} height={"7"} data-native-key={"people-" + row[1]}></rect>
  ),
]

export const renderPathItem5 = [
  (ui, row) => <path key={row[1]} d={"M3 3v18h18"} data-native-key={"people-" + row[1]}></path>,
  (ui, row) => (
    <rect key={row[1]} x={row[2]} y={row[3]} width={"3"} height={row[4]} data-native-key={"people-" + row[1]}></rect>
  ),
]

export const renderAItem6 = [
  (ui, row) => (
    <a
      key={row[1]}
      href={"#"}
      className={ui.className("people-" + row[1], "v4kp sm")}
      data-ppgo={row[2]}
      data-native-key={"people-" + row[1]}
      onClick={(event) => ui.activate("people-" + row[1], event)}
    >
      <small data-native-key={"people-" + (row[1] + 1)}>{ui.text("people-" + (row[1] + 2), row[3])}</small>
      <b className={ui.className("people-" + (row[1] + 3), row[4])} data-native-key={"people-" + (row[1] + 3)}>
        {ui.text("people-" + (row[1] + 4), row[5])}
      </b>
    </a>
  ),
]

export const renderButtonItem7 = [
  (ui, row) => (
    <button
      key={row[1]}
      className={ui.className("people-" + row[1], row[2])}
      data-pprole={row[3]}
      type={"button"}
      data-native-key={"people-" + row[1]}
      onClick={(event) => ui.activate("people-" + row[1], event)}
    >
      {ui.text("people-" + (row[1] + 1), row[4])}
    </button>
  ),
  (ui, row) => (
    <select
      key={row[1]}
      className={ui.className("people-" + row[1], "sel")}
      id={"ppoff"}
      data-native-key={"people-" + row[1]}
      value={ui.peopleOfficeValue ? ui.peopleOfficeValue() : ui.value("people-" + row[1], "All")}
      onChange={(event) => ui.change("people-" + row[1], event.target.value, event)}
    >
      <option value="All">All offices</option>
      {ui.peopleOptions("offices").map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  ),
  (ui, row) => (
    <span
      key={row[1]}
      className={ui.className("people-" + row[1], "seg")}
      style={{ marginLeft: "auto" }}
      data-native-key={"people-" + row[1]}
    >
      <button
        data-ppview={"table"}
        className={ui.className("people-" + (row[1] + 1), "on")}
        type={"button"}
        data-native-key={"people-" + (row[1] + 1)}
        onClick={(event) => ui.activate("people-" + (row[1] + 1), event)}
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
          data-native-key={"people-" + (row[1] + 2)}
        >
          <path d={"M4 6h16M4 12h16M4 18h16"} data-native-key={"people-" + (row[1] + 3)}></path>
        </svg>
        {ui.text("people-" + (row[1] + 4), " Table")}
      </button>
      <button
        data-ppview={"cards"}
        type={"button"}
        data-native-key={"people-" + (row[1] + 5)}
        onClick={(event) => ui.activate("people-" + (row[1] + 5), event)}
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
          data-native-key={"people-" + (row[1] + 6)}
        >
          <rect x={"4"} y={"4"} width={"7"} height={"7"} rx={"1"} data-native-key={"people-" + (row[1] + 7)}></rect>
          <rect x={"13"} y={"4"} width={"7"} height={"7"} rx={"1"} data-native-key={"people-" + (row[1] + 8)}></rect>
          <rect x={"4"} y={"13"} width={"7"} height={"7"} rx={"1"} data-native-key={"people-" + (row[1] + 9)}></rect>
          <rect x={"13"} y={"13"} width={"7"} height={"7"} rx={"1"} data-native-key={"people-" + (row[1] + 10)}></rect>
        </svg>
        {ui.text("people-" + (row[1] + 11), " Cards")}
      </button>
    </span>
  ),
]

export const renderTableRow8 = [
  (ui, row) => (
    <tr key={row[1]} data-native-key={"people-" + row[1]}>
      <th
        className={ui.peopleSortClass ? ui.peopleSortClass("Person") : "sortable"}
        aria-sort={ui.peopleSortAria ? ui.peopleSortAria("Person") : "none"}
        data-native-key={"people-" + (row[1] + 1)}
        onClick={(event) => ui.activate("people-" + (row[1] + 1), event)}
      >
        {ui.text("people-" + (row[1] + 2), "Person")}
        <span className="sort-ind" aria-hidden="true">{ui.peopleSortIndicator ? ui.peopleSortIndicator("Person") : "↕"}</span>
      </th>
      <th
        className={ui.peopleSortClass ? ui.peopleSortClass("Role") : "sortable"}
        aria-sort={ui.peopleSortAria ? ui.peopleSortAria("Role") : "none"}
        data-native-key={"people-" + (row[1] + 3)}
        onClick={(event) => ui.activate("people-" + (row[1] + 3), event)}
      >
        {ui.text("people-" + (row[1] + 4), "Role")}
        <span className="sort-ind" aria-hidden="true">{ui.peopleSortIndicator ? ui.peopleSortIndicator("Role") : "↕"}</span>
      </th>
      <th
        className={ui.peopleSortClass ? ui.peopleSortClass("Office · base") : "sortable"}
        aria-sort={ui.peopleSortAria ? ui.peopleSortAria("Office · base") : "none"}
        data-native-key={"people-" + (row[1] + 5)}
        onClick={(event) => ui.activate("people-" + (row[1] + 5), event)}
      >
        {ui.text("people-" + (row[1] + 6), "Office · base")}
        <span className="sort-ind" aria-hidden="true">{ui.peopleSortIndicator ? ui.peopleSortIndicator("Office · base") : "↕"}</span>
      </th>
      <th
        className={ui.peopleSortClass ? ui.peopleSortClass("Reports to") : "sortable"}
        aria-sort={ui.peopleSortAria ? ui.peopleSortAria("Reports to") : "none"}
        data-native-key={"people-" + (row[1] + 7)}
        onClick={(event) => ui.activate("people-" + (row[1] + 7), event)}
      >
        {ui.text("people-" + (row[1] + 8), "Reports to")}
        <span className="sort-ind" aria-hidden="true">{ui.peopleSortIndicator ? ui.peopleSortIndicator("Reports to") : "↕"}</span>
      </th>
      <th
        className={ui.peopleSortClass ? ui.peopleSortClass("Today") : "sortable"}
        aria-sort={ui.peopleSortAria ? ui.peopleSortAria("Today") : "none"}
        data-native-key={"people-" + (row[1] + 9)}
        onClick={(event) => ui.activate("people-" + (row[1] + 9), event)}
      >
        {ui.text("people-" + (row[1] + 10), "Today")}
        <span className="sort-ind" aria-hidden="true">{ui.peopleSortIndicator ? ui.peopleSortIndicator("Today") : "↕"}</span>
      </th>
      <th data-native-key={"people-" + (row[1] + 11)}>
        {ui.text("people-" + (row[1] + 12), "Contact")}
      </th>
    </tr>
  ),
  (ui, row) =>
    ui.visible("people-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("people-" + row[1], "v4row")}
        data-ppp={"Rajender Reddy"}
        data-native-key={"people-" + row[1]}
        onClick={(event) => ui.activate("people-" + row[1], event)}
      >
        <td data-native-key={"people-" + (row[1] + 1)}>
          <span
            style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
            data-native-key={"people-" + (row[1] + 2)}
          >
            <span
              className={ui.className("people-" + (row[1] + 3), "avt")}
              title={"Rajender Reddy"}
              style={{
                background: "#F29D1B",
                width: "30px",
                height: "30px",
                fontSize: "11px",
              }}
              data-native-key={"people-" + (row[1] + 3)}
            >
              {ui.text("people-" + (row[1] + 4), "RR")}
            </span>
            <span data-native-key={"people-" + (row[1] + 5)}>
              <b data-native-key={"people-" + (row[1] + 6)}>{ui.text("people-" + (row[1] + 7), "Rajender Reddy")}</b>
              <small data-native-key={"people-" + (row[1] + 8)}>
                {ui.text("people-" + (row[1] + 9), "Founder & Managing Director")}
              </small>
            </span>
          </span>
        </td>
        <td data-native-key={"people-" + (row[1] + 10)}>
          <span
            className={ui.className("people-" + (row[1] + 11), "role Admin")}
            data-native-key={"people-" + (row[1] + 11)}
          >
            {ui.text("people-" + (row[1] + 12), "Admin")}
          </span>
        </td>
        <td data-native-key={"people-" + (row[1] + 13)}>
          {ui.text("people-" + (row[1] + 14), "Head office · LB Nagar")}
          <small data-native-key={"people-" + (row[1] + 15)}>
            {ui.text("people-" + (row[1] + 16), "Hyderabad, Telangana")}
          </small>
        </td>
        <td data-native-key={"people-" + (row[1] + 17)}>{ui.text("people-" + (row[1] + 18), "—")}</td>
        <td data-native-key={"people-" + (row[1] + 19)}>
          <span
            className={ui.className("people-" + (row[1] + 20), "v4att g")}
            data-native-key={"people-" + (row[1] + 20)}
          >
            {ui.text("people-" + (row[1] + 21), "Present")}
          </span>
          <small data-native-key={"people-" + (row[1] + 22)}>{ui.text("people-" + (row[1] + 23), "in 09:18 am")}</small>
        </td>
        <td className={ui.className("people-" + (row[1] + 24), "v4ct")} data-native-key={"people-" + (row[1] + 24)}>
          <a
            href={"tel:+919000010001"}
            title={"Call Rajender Reddy"}
            data-native-key={"people-" + (row[1] + 25)}
            onClick={(event) => ui.activate("people-" + (row[1] + 25), event)}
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
              data-native-key={"people-" + (row[1] + 26)}
            >
              <path
                d={
                  "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"
                }
                data-native-key={"people-" + (row[1] + 27)}
              ></path>
            </svg>
          </a>
          <a
            href={"https://wa.me/919000010001"}
            target={"_blank"}
            rel={"noopener"}
            title={"WhatsApp Rajender Reddy"}
            data-native-key={"people-" + (row[1] + 28)}
            onClick={(event) => ui.activate("people-" + (row[1] + 28), event)}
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
              data-native-key={"people-" + (row[1] + 29)}
            >
              <path d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"} data-native-key={"people-" + (row[1] + 30)}></path>
              <path
                d={"M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"}
                data-native-key={"people-" + (row[1] + 31)}
              ></path>
            </svg>
          </a>
          <a
            href={"mailto:rajender@clearenergy.ai"}
            title={"Email Rajender Reddy"}
            data-native-key={"people-" + (row[1] + 32)}
            onClick={(event) => ui.activate("people-" + (row[1] + 32), event)}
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
              data-native-key={"people-" + (row[1] + 33)}
            >
              <rect
                x={"3"}
                y={"5"}
                width={"18"}
                height={"14"}
                rx={"2"}
                data-native-key={"people-" + (row[1] + 34)}
              ></rect>
              <path d={"m3 7 9 6 9-6"} data-native-key={"people-" + (row[1] + 35)}></path>
            </svg>
          </a>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("people-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("people-" + row[1], "v4row")}
        data-ppp={"Naveen Kumar S"}
        data-native-key={"people-" + row[1]}
        onClick={(event) => ui.activate("people-" + row[1], event)}
      >
        <td data-native-key={"people-" + (row[1] + 1)}>
          <span
            style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
            data-native-key={"people-" + (row[1] + 2)}
          >
            <span
              className={ui.className("people-" + (row[1] + 3), "avt")}
              title={"Naveen Kumar S"}
              style={{
                background: "#6B5BD6",
                width: "30px",
                height: "30px",
                fontSize: "11px",
              }}
              data-native-key={"people-" + (row[1] + 3)}
            >
              {ui.text("people-" + (row[1] + 4), "NK")}
            </span>
            <span data-native-key={"people-" + (row[1] + 5)}>
              <b data-native-key={"people-" + (row[1] + 6)}>{ui.text("people-" + (row[1] + 7), "Naveen Kumar S")}</b>
              <small data-native-key={"people-" + (row[1] + 8)}>
                {ui.text("people-" + (row[1] + 9), "Head of Operations")}
              </small>
            </span>
          </span>
        </td>
        <td data-native-key={"people-" + (row[1] + 10)}>
          <span
            className={ui.className("people-" + (row[1] + 11), "role Admin")}
            data-native-key={"people-" + (row[1] + 11)}
          >
            {ui.text("people-" + (row[1] + 12), "Admin")}
          </span>
        </td>
        <td data-native-key={"people-" + (row[1] + 13)}>
          {ui.text("people-" + (row[1] + 14), "Head office · LB Nagar")}
          <small data-native-key={"people-" + (row[1] + 15)}>
            {ui.text("people-" + (row[1] + 16), "Hyderabad, Telangana")}
          </small>
        </td>
        <td data-native-key={"people-" + (row[1] + 17)}>{ui.text("people-" + (row[1] + 18), "—")}</td>
        <td data-native-key={"people-" + (row[1] + 19)}>
          <span
            className={ui.className("people-" + (row[1] + 20), "v4att b")}
            data-native-key={"people-" + (row[1] + 20)}
          >
            {ui.text("people-" + (row[1] + 21), "On leave")}
          </span>
        </td>
        <td className={ui.className("people-" + (row[1] + 22), "v4ct")} data-native-key={"people-" + (row[1] + 22)}>
          <a
            href={"tel:+919000010002"}
            title={"Call Naveen Kumar S"}
            data-native-key={"people-" + (row[1] + 23)}
            onClick={(event) => ui.activate("people-" + (row[1] + 23), event)}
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
              data-native-key={"people-" + (row[1] + 24)}
            >
              <path
                d={
                  "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"
                }
                data-native-key={"people-" + (row[1] + 25)}
              ></path>
            </svg>
          </a>
          <a
            href={"https://wa.me/919000010002"}
            target={"_blank"}
            rel={"noopener"}
            title={"WhatsApp Naveen Kumar S"}
            data-native-key={"people-" + (row[1] + 26)}
            onClick={(event) => ui.activate("people-" + (row[1] + 26), event)}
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
              data-native-key={"people-" + (row[1] + 27)}
            >
              <path d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"} data-native-key={"people-" + (row[1] + 28)}></path>
              <path
                d={"M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"}
                data-native-key={"people-" + (row[1] + 29)}
              ></path>
            </svg>
          </a>
          <a
            href={"mailto:naveen@clearenergy.ai"}
            title={"Email Naveen Kumar S"}
            data-native-key={"people-" + (row[1] + 30)}
            onClick={(event) => ui.activate("people-" + (row[1] + 30), event)}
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
              data-native-key={"people-" + (row[1] + 31)}
            >
              <rect
                x={"3"}
                y={"5"}
                width={"18"}
                height={"14"}
                rx={"2"}
                data-native-key={"people-" + (row[1] + 32)}
              ></rect>
              <path d={"m3 7 9 6 9-6"} data-native-key={"people-" + (row[1] + 33)}></path>
            </svg>
          </a>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("people-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("people-" + row[1], "v4row")}
        data-ppp={row[2]}
        data-native-key={"people-" + row[1]}
        onClick={(event) => ui.activate("people-" + row[1], event)}
      >
        <td data-native-key={"people-" + (row[1] + 1)}>
          <span
            style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
            data-native-key={"people-" + (row[1] + 2)}
          >
            <span
              className={ui.className("people-" + (row[1] + 3), "avt")}
              title={row[3]}
              style={{
                background: row[4],
                width: "30px",
                height: "30px",
                fontSize: "11px",
              }}
              data-native-key={"people-" + (row[1] + 3)}
            >
              {ui.text("people-" + (row[1] + 4), row[5])}
            </span>
            <span data-native-key={"people-" + (row[1] + 5)}>
              <b data-native-key={"people-" + (row[1] + 6)}>{ui.text("people-" + (row[1] + 7), row[6])}</b>
              <small data-native-key={"people-" + (row[1] + 8)}>{ui.text("people-" + (row[1] + 9), row[7])}</small>
            </span>
          </span>
        </td>
        <td data-native-key={"people-" + (row[1] + 10)}>
          <span className={ui.className("people-" + (row[1] + 11), row[8])} data-native-key={"people-" + (row[1] + 11)}>
            {ui.text("people-" + (row[1] + 12), row[9])}
          </span>
        </td>
        <td data-native-key={"people-" + (row[1] + 13)}>
          {ui.text("people-" + (row[1] + 14), row[10])}
          <small data-native-key={"people-" + (row[1] + 15)}>{ui.text("people-" + (row[1] + 16), row[11])}</small>
        </td>
        <td data-native-key={"people-" + (row[1] + 17)}>{ui.text("people-" + (row[1] + 18), row[12])}</td>
        <td data-native-key={"people-" + (row[1] + 19)}>
          <span
            className={ui.className("people-" + (row[1] + 20), row[13])}
            data-native-key={"people-" + (row[1] + 20)}
          >
            {ui.text("people-" + (row[1] + 21), row[14])}
          </span>
          <small data-native-key={"people-" + (row[1] + 22)}>{ui.text("people-" + (row[1] + 23), row[15])}</small>
        </td>
        <td className={ui.className("people-" + (row[1] + 24), "v4ct")} data-native-key={"people-" + (row[1] + 24)}>
          <a
            href={row[16]}
            title={row[17]}
            data-native-key={"people-" + (row[1] + 25)}
            onClick={(event) => ui.activate("people-" + (row[1] + 25), event)}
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
              data-native-key={"people-" + (row[1] + 26)}
            >
              <path
                d={
                  "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"
                }
                data-native-key={"people-" + (row[1] + 27)}
              ></path>
            </svg>
          </a>
          <a
            href={row[18]}
            target={"_blank"}
            rel={"noopener"}
            title={row[19]}
            data-native-key={"people-" + (row[1] + 28)}
            onClick={(event) => ui.activate("people-" + (row[1] + 28), event)}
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
              data-native-key={"people-" + (row[1] + 29)}
            >
              <path d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"} data-native-key={"people-" + (row[1] + 30)}></path>
              <path
                d={"M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"}
                data-native-key={"people-" + (row[1] + 31)}
              ></path>
            </svg>
          </a>
          <a
            href={row[20]}
            title={row[21]}
            data-native-key={"people-" + (row[1] + 32)}
            onClick={(event) => ui.activate("people-" + (row[1] + 32), event)}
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
              data-native-key={"people-" + (row[1] + 33)}
            >
              <rect
                x={"3"}
                y={"5"}
                width={"18"}
                height={"14"}
                rx={"2"}
                data-native-key={"people-" + (row[1] + 34)}
              ></rect>
              <path d={"m3 7 9 6 9-6"} data-native-key={"people-" + (row[1] + 35)}></path>
            </svg>
          </a>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("people-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("people-" + row[1], "v4row")}
        data-ppp={"Amit Patil"}
        data-native-key={"people-" + row[1]}
        onClick={(event) => ui.activate("people-" + row[1], event)}
      >
        <td data-native-key={"people-" + (row[1] + 1)}>
          <span
            style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
            data-native-key={"people-" + (row[1] + 2)}
          >
            <span
              className={ui.className("people-" + (row[1] + 3), "avt")}
              title={"Amit Patil"}
              style={{
                background: "#9D174D",
                width: "30px",
                height: "30px",
                fontSize: "11px",
              }}
              data-native-key={"people-" + (row[1] + 3)}
            >
              {ui.text("people-" + (row[1] + 4), "AP")}
            </span>
            <span data-native-key={"people-" + (row[1] + 5)}>
              <b data-native-key={"people-" + (row[1] + 6)}>{ui.text("people-" + (row[1] + 7), "Amit Patil")}</b>
              <small data-native-key={"people-" + (row[1] + 8)}>
                {ui.text("people-" + (row[1] + 9), "Field Sales Engineer")}
              </small>
            </span>
          </span>
        </td>
        <td data-native-key={"people-" + (row[1] + 10)}>
          <span
            className={ui.className("people-" + (row[1] + 11), "role Member")}
            data-native-key={"people-" + (row[1] + 11)}
          >
            {ui.text("people-" + (row[1] + 12), "Member")}
          </span>
        </td>
        <td data-native-key={"people-" + (row[1] + 13)}>
          {ui.text("people-" + (row[1] + 14), "Head office · LB Nagar")}
          <small data-native-key={"people-" + (row[1] + 15)}>
            {ui.text("people-" + (row[1] + 16), "Pune, Maharashtra")}
          </small>
        </td>
        <td data-native-key={"people-" + (row[1] + 17)}>{ui.text("people-" + (row[1] + 18), "Dhiraj")}</td>
        <td data-native-key={"people-" + (row[1] + 19)}>
          <span
            className={ui.className("people-" + (row[1] + 20), "v4att r")}
            data-native-key={"people-" + (row[1] + 20)}
          >
            {ui.text("people-" + (row[1] + 21), "Absent")}
          </span>
        </td>
        <td className={ui.className("people-" + (row[1] + 22), "v4ct")} data-native-key={"people-" + (row[1] + 22)}>
          <a
            href={"tel:+919000010012"}
            title={"Call Amit Patil"}
            data-native-key={"people-" + (row[1] + 23)}
            onClick={(event) => ui.activate("people-" + (row[1] + 23), event)}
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
              data-native-key={"people-" + (row[1] + 24)}
            >
              <path
                d={
                  "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"
                }
                data-native-key={"people-" + (row[1] + 25)}
              ></path>
            </svg>
          </a>
          <a
            href={"https://wa.me/919000010012"}
            target={"_blank"}
            rel={"noopener"}
            title={"WhatsApp Amit Patil"}
            data-native-key={"people-" + (row[1] + 26)}
            onClick={(event) => ui.activate("people-" + (row[1] + 26), event)}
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
              data-native-key={"people-" + (row[1] + 27)}
            >
              <path d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"} data-native-key={"people-" + (row[1] + 28)}></path>
              <path
                d={"M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"}
                data-native-key={"people-" + (row[1] + 29)}
              ></path>
            </svg>
          </a>
          <a
            href={"mailto:amit.patil@clearenergy.ai"}
            title={"Email Amit Patil"}
            data-native-key={"people-" + (row[1] + 30)}
            onClick={(event) => ui.activate("people-" + (row[1] + 30), event)}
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
              data-native-key={"people-" + (row[1] + 31)}
            >
              <rect
                x={"3"}
                y={"5"}
                width={"18"}
                height={"14"}
                rx={"2"}
                data-native-key={"people-" + (row[1] + 32)}
              ></rect>
              <path d={"m3 7 9 6 9-6"} data-native-key={"people-" + (row[1] + 33)}></path>
            </svg>
          </a>
        </td>
      </tr>
    ),
]
