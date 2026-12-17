// Row renderers for this screen. Each entry in data.json is [variant, keyBase, ...values]:
// `variant` picks the layout below, `keyBase` is the ui key of the row's first element and
// the remaining values fill the cells. Keys are kept identical to the original design.
// These are plain render functions (not components) on purpose: ui.rows() reads the rows' children.

export const renderButtonItem1 = [
  (ui, row) => (
    <button
      key={row[1]}
      className={ui.className("reporting-timings-" + row[1], row[2])}
      data-srf={row[3]}
      type={"button"}
      data-native-key={"reporting-timings-" + row[1]}
      onClick={(event) => ui.activate("reporting-timings-" + row[1], event)}
    >
      {ui.text("reporting-timings-" + (row[1] + 1), row[4])}
    </button>
  ),
]

export const renderTableRow2 = [
  (ui, row) => (
    <tr
      key={row[1]}
      data-native-key={"reporting-timings-" + row[1]}
      onClick={(event) => ui.activate("reporting-timings-" + row[1], event)}
    >
      <th
        style={{ width: "34px" }}
        data-native-key={"reporting-timings-" + (row[1] + 1)}
        onClick={(event) => ui.activate("reporting-timings-" + (row[1] + 1), event)}
      >
        <input
          type={"checkbox"}
          id={"sall"}
          data-native-key={"reporting-timings-" + (row[1] + 2)}
          checked={ui.checked("reporting-timings-" + (row[1] + 2), false)}
          onChange={(event) => ui.change("reporting-timings-" + (row[1] + 2), event.target.checked, event)}
        />
      </th>
      <th
        data-native-key={"reporting-timings-" + (row[1] + 3)}
        onClick={(event) => ui.activate("reporting-timings-" + (row[1] + 3), event)}
      >
        {ui.text("reporting-timings-" + (row[1] + 4), "Person")}
      </th>
      <th
        data-native-key={"reporting-timings-" + (row[1] + 5)}
        onClick={(event) => ui.activate("reporting-timings-" + (row[1] + 5), event)}
      >
        {ui.text("reporting-timings-" + (row[1] + 6), "Reporting time")}
      </th>
      <th
        data-native-key={"reporting-timings-" + (row[1] + 7)}
        onClick={(event) => ui.activate("reporting-timings-" + (row[1] + 7), event)}
      >
        {ui.text("reporting-timings-" + (row[1] + 8), "Grace")}
      </th>
      <th
        data-native-key={"reporting-timings-" + (row[1] + 9)}
        onClick={(event) => ui.activate("reporting-timings-" + (row[1] + 9), event)}
      >
        {ui.text("reporting-timings-" + (row[1] + 10), "Late after")}
      </th>
      <th
        data-native-key={"reporting-timings-" + (row[1] + 11)}
        onClick={(event) => ui.activate("reporting-timings-" + (row[1] + 11), event)}
      >
        {ui.text("reporting-timings-" + (row[1] + 12), "End time")}
      </th>
      <th
        data-native-key={"reporting-timings-" + (row[1] + 13)}
        onClick={(event) => ui.activate("reporting-timings-" + (row[1] + 13), event)}
      >
        {ui.text("reporting-timings-" + (row[1] + 14), "Shift")}
      </th>
      <th
        data-native-key={"reporting-timings-" + (row[1] + 15)}
        onClick={(event) => ui.activate("reporting-timings-" + (row[1] + 15), event)}
      >
        {ui.text("reporting-timings-" + (row[1] + 16), "Working days")}
      </th>
      <th
        data-native-key={"reporting-timings-" + (row[1] + 17)}
        onClick={(event) => ui.activate("reporting-timings-" + (row[1] + 17), event)}
      ></th>
    </tr>
  ),
  (ui, row) =>
    ui.visible("reporting-timings-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"reporting-timings-" + row[1]}
        onClick={(event) => ui.activate("reporting-timings-" + row[1], event)}
      >
        <td data-native-key={"reporting-timings-" + (row[1] + 1)}>
          <input
            type={"checkbox"}
            className={ui.className("reporting-timings-" + (row[1] + 2), "us")}
            data-native-key={"reporting-timings-" + (row[1] + 2)}
            checked={ui.checked("reporting-timings-" + (row[1] + 2), false)}
            onChange={(event) => ui.change("reporting-timings-" + (row[1] + 2), event.target.checked, event)}
          />
        </td>
        <td data-native-key={"reporting-timings-" + (row[1] + 3)}>
          <span
            style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
            data-native-key={"reporting-timings-" + (row[1] + 4)}
          >
            <span
              className={ui.className("reporting-timings-" + (row[1] + 5), "avt")}
              title={row[2]}
              style={{
                background: row[3],
                width: "28px",
                height: "28px",
                fontSize: "11px",
              }}
              data-native-key={"reporting-timings-" + (row[1] + 5)}
            >
              {ui.text("reporting-timings-" + (row[1] + 6), row[4])}
            </span>
            <span data-native-key={"reporting-timings-" + (row[1] + 7)}>
              <b data-native-key={"reporting-timings-" + (row[1] + 8)}>
                {ui.text("reporting-timings-" + (row[1] + 9), row[5])}
              </b>
              <small data-native-key={"reporting-timings-" + (row[1] + 10)}>
                {ui.text("reporting-timings-" + (row[1] + 11), row[6])}
              </small>
            </span>
          </span>
        </td>
        <td data-native-key={"reporting-timings-" + (row[1] + 12)}>
          <b data-native-key={"reporting-timings-" + (row[1] + 13)}>
            {ui.text("reporting-timings-" + (row[1] + 14), row[7])}
          </b>
        </td>
        <td data-native-key={"reporting-timings-" + (row[1] + 15)}>
          {ui.text("reporting-timings-" + (row[1] + 16), row[8])}
        </td>
        <td style={{ color: "var(--red)", fontWeight: "600" }} data-native-key={"reporting-timings-" + (row[1] + 17)}>
          {ui.text("reporting-timings-" + (row[1] + 18), row[9])}
        </td>
        <td data-native-key={"reporting-timings-" + (row[1] + 19)}>
          <b data-native-key={"reporting-timings-" + (row[1] + 20)}>
            {ui.text("reporting-timings-" + (row[1] + 21), row[10])}
          </b>
        </td>
        <td data-native-key={"reporting-timings-" + (row[1] + 22)}>
          {ui.text("reporting-timings-" + (row[1] + 23), "9 h ")}
        </td>
        <td data-native-key={"reporting-timings-" + (row[1] + 24)}>
          <span
            className={ui.className("reporting-timings-" + (row[1] + 25), "days")}
            data-native-key={"reporting-timings-" + (row[1] + 25)}
          >
            <span
              className={ui.className("reporting-timings-" + (row[1] + 26), "on")}
              title={"Mon"}
              data-native-key={"reporting-timings-" + (row[1] + 26)}
            >
              {ui.text("reporting-timings-" + (row[1] + 27), "M")}
            </span>
            <span
              className={ui.className("reporting-timings-" + (row[1] + 28), "on")}
              title={"Tue"}
              data-native-key={"reporting-timings-" + (row[1] + 28)}
            >
              {ui.text("reporting-timings-" + (row[1] + 29), "T")}
            </span>
            <span
              className={ui.className("reporting-timings-" + (row[1] + 30), "on")}
              title={"Wed"}
              data-native-key={"reporting-timings-" + (row[1] + 30)}
            >
              {ui.text("reporting-timings-" + (row[1] + 31), "W")}
            </span>
            <span
              className={ui.className("reporting-timings-" + (row[1] + 32), "on")}
              title={"Thu"}
              data-native-key={"reporting-timings-" + (row[1] + 32)}
            >
              {ui.text("reporting-timings-" + (row[1] + 33), "T")}
            </span>
            <span
              className={ui.className("reporting-timings-" + (row[1] + 34), "on")}
              title={"Fri"}
              data-native-key={"reporting-timings-" + (row[1] + 34)}
            >
              {ui.text("reporting-timings-" + (row[1] + 35), "F")}
            </span>
            <span
              className={ui.className("reporting-timings-" + (row[1] + 36), "on")}
              title={"Sat"}
              data-native-key={"reporting-timings-" + (row[1] + 36)}
            >
              {ui.text("reporting-timings-" + (row[1] + 37), "S")}
            </span>
            <span title={"Sun"} data-native-key={"reporting-timings-" + (row[1] + 38)}>
              {ui.text("reporting-timings-" + (row[1] + 39), "S")}
            </span>
          </span>
        </td>
        <td data-native-key={"reporting-timings-" + (row[1] + 40)}>
          <button
            className={ui.className("reporting-timings-" + (row[1] + 41), "btn sm")}
            data-ted={row[11]}
            type={"button"}
            data-native-key={"reporting-timings-" + (row[1] + 41)}
            onClick={(event) => ui.activate("reporting-timings-" + (row[1] + 41), event)}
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
              data-native-key={"reporting-timings-" + (row[1] + 42)}
            >
              <path d={"M4 20h4L19 9l-4-4L4 16z"} data-native-key={"reporting-timings-" + (row[1] + 43)}></path>
            </svg>
            {ui.text("reporting-timings-" + (row[1] + 44), "Edit")}
          </button>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("reporting-timings-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"reporting-timings-" + row[1]}
        onClick={(event) => ui.activate("reporting-timings-" + row[1], event)}
      >
        <td data-native-key={"reporting-timings-" + (row[1] + 1)}>
          <input
            type={"checkbox"}
            className={ui.className("reporting-timings-" + (row[1] + 2), "us")}
            data-native-key={"reporting-timings-" + (row[1] + 2)}
            checked={ui.checked("reporting-timings-" + (row[1] + 2), false)}
            onChange={(event) => ui.change("reporting-timings-" + (row[1] + 2), event.target.checked, event)}
          />
        </td>
        <td data-native-key={"reporting-timings-" + (row[1] + 3)}>
          <span
            style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
            data-native-key={"reporting-timings-" + (row[1] + 4)}
          >
            <span
              className={ui.className("reporting-timings-" + (row[1] + 5), "avt")}
              title={row[2]}
              style={{
                background: row[3],
                width: "28px",
                height: "28px",
                fontSize: "11px",
              }}
              data-native-key={"reporting-timings-" + (row[1] + 5)}
            >
              {ui.text("reporting-timings-" + (row[1] + 6), row[4])}
            </span>
            <span data-native-key={"reporting-timings-" + (row[1] + 7)}>
              <b data-native-key={"reporting-timings-" + (row[1] + 8)}>
                {ui.text("reporting-timings-" + (row[1] + 9), row[5])}
              </b>
              <small data-native-key={"reporting-timings-" + (row[1] + 10)}>
                {ui.text("reporting-timings-" + (row[1] + 11), row[6])}
              </small>
            </span>
          </span>
        </td>
        <td data-native-key={"reporting-timings-" + (row[1] + 12)}>
          <b data-native-key={"reporting-timings-" + (row[1] + 13)}>
            {ui.text("reporting-timings-" + (row[1] + 14), "09:00 am")}
          </b>
        </td>
        <td data-native-key={"reporting-timings-" + (row[1] + 15)}>
          {ui.text("reporting-timings-" + (row[1] + 16), "10 min")}
        </td>
        <td style={{ color: "var(--red)", fontWeight: "600" }} data-native-key={"reporting-timings-" + (row[1] + 17)}>
          {ui.text("reporting-timings-" + (row[1] + 18), "09:10 am")}
        </td>
        <td data-native-key={"reporting-timings-" + (row[1] + 19)}>
          <b data-native-key={"reporting-timings-" + (row[1] + 20)}>
            {ui.text("reporting-timings-" + (row[1] + 21), "06:00 pm")}
          </b>
        </td>
        <td data-native-key={"reporting-timings-" + (row[1] + 22)}>
          {ui.text("reporting-timings-" + (row[1] + 23), "9 h ")}
        </td>
        <td data-native-key={"reporting-timings-" + (row[1] + 24)}>
          <span
            className={ui.className("reporting-timings-" + (row[1] + 25), "days")}
            data-native-key={"reporting-timings-" + (row[1] + 25)}
          >
            <span
              className={ui.className("reporting-timings-" + (row[1] + 26), "on")}
              title={"Mon"}
              data-native-key={"reporting-timings-" + (row[1] + 26)}
            >
              {ui.text("reporting-timings-" + (row[1] + 27), "M")}
            </span>
            <span
              className={ui.className("reporting-timings-" + (row[1] + 28), "on")}
              title={"Tue"}
              data-native-key={"reporting-timings-" + (row[1] + 28)}
            >
              {ui.text("reporting-timings-" + (row[1] + 29), "T")}
            </span>
            <span
              className={ui.className("reporting-timings-" + (row[1] + 30), "on")}
              title={"Wed"}
              data-native-key={"reporting-timings-" + (row[1] + 30)}
            >
              {ui.text("reporting-timings-" + (row[1] + 31), "W")}
            </span>
            <span
              className={ui.className("reporting-timings-" + (row[1] + 32), "on")}
              title={"Thu"}
              data-native-key={"reporting-timings-" + (row[1] + 32)}
            >
              {ui.text("reporting-timings-" + (row[1] + 33), "T")}
            </span>
            <span
              className={ui.className("reporting-timings-" + (row[1] + 34), "on")}
              title={"Fri"}
              data-native-key={"reporting-timings-" + (row[1] + 34)}
            >
              {ui.text("reporting-timings-" + (row[1] + 35), "F")}
            </span>
            <span
              className={ui.className("reporting-timings-" + (row[1] + 36), "on")}
              title={"Sat"}
              data-native-key={"reporting-timings-" + (row[1] + 36)}
            >
              {ui.text("reporting-timings-" + (row[1] + 37), "S")}
            </span>
            <span title={"Sun"} data-native-key={"reporting-timings-" + (row[1] + 38)}>
              {ui.text("reporting-timings-" + (row[1] + 39), "S")}
            </span>
          </span>
        </td>
        <td data-native-key={"reporting-timings-" + (row[1] + 40)}>
          <button
            className={ui.className("reporting-timings-" + (row[1] + 41), "btn sm")}
            data-ted={row[7]}
            type={"button"}
            data-native-key={"reporting-timings-" + (row[1] + 41)}
            onClick={(event) => ui.activate("reporting-timings-" + (row[1] + 41), event)}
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
              data-native-key={"reporting-timings-" + (row[1] + 42)}
            >
              <path d={"M4 20h4L19 9l-4-4L4 16z"} data-native-key={"reporting-timings-" + (row[1] + 43)}></path>
            </svg>
            {ui.text("reporting-timings-" + (row[1] + 44), "Edit")}
          </button>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("reporting-timings-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"reporting-timings-" + row[1]}
        onClick={(event) => ui.activate("reporting-timings-" + row[1], event)}
      >
        <td data-native-key={"reporting-timings-" + (row[1] + 1)}>
          <input
            type={"checkbox"}
            className={ui.className("reporting-timings-" + (row[1] + 2), "us")}
            data-native-key={"reporting-timings-" + (row[1] + 2)}
            checked={ui.checked("reporting-timings-" + (row[1] + 2), false)}
            onChange={(event) => ui.change("reporting-timings-" + (row[1] + 2), event.target.checked, event)}
          />
        </td>
        <td data-native-key={"reporting-timings-" + (row[1] + 3)}>
          <span
            style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
            data-native-key={"reporting-timings-" + (row[1] + 4)}
          >
            <span
              className={ui.className("reporting-timings-" + (row[1] + 5), "avt")}
              title={"Swapnil Rawal"}
              style={{
                background: "#2563EB",
                width: "28px",
                height: "28px",
                fontSize: "11px",
              }}
              data-native-key={"reporting-timings-" + (row[1] + 5)}
            >
              {ui.text("reporting-timings-" + (row[1] + 6), "SR")}
            </span>
            <span data-native-key={"reporting-timings-" + (row[1] + 7)}>
              <b data-native-key={"reporting-timings-" + (row[1] + 8)}>
                {ui.text("reporting-timings-" + (row[1] + 9), "Swapnil Rawal")}
              </b>
              <small data-native-key={"reporting-timings-" + (row[1] + 10)}>
                {ui.text("reporting-timings-" + (row[1] + 11), "Member · Head office · LB Nagar")}
              </small>
            </span>
          </span>
        </td>
        <td data-native-key={"reporting-timings-" + (row[1] + 12)}>
          <b data-native-key={"reporting-timings-" + (row[1] + 13)}>
            {ui.text("reporting-timings-" + (row[1] + 14), "10:00 am")}
          </b>
        </td>
        <td data-native-key={"reporting-timings-" + (row[1] + 15)}>
          {ui.text("reporting-timings-" + (row[1] + 16), "15 min")}
        </td>
        <td style={{ color: "var(--red)", fontWeight: "600" }} data-native-key={"reporting-timings-" + (row[1] + 17)}>
          {ui.text("reporting-timings-" + (row[1] + 18), "10:15 am")}
        </td>
        <td data-native-key={"reporting-timings-" + (row[1] + 19)}>
          <b data-native-key={"reporting-timings-" + (row[1] + 20)}>
            {ui.text("reporting-timings-" + (row[1] + 21), "06:30 pm")}
          </b>
        </td>
        <td data-native-key={"reporting-timings-" + (row[1] + 22)}>
          {ui.text("reporting-timings-" + (row[1] + 23), "8 h 30 min")}
        </td>
        <td data-native-key={"reporting-timings-" + (row[1] + 24)}>
          <span
            className={ui.className("reporting-timings-" + (row[1] + 25), "days")}
            data-native-key={"reporting-timings-" + (row[1] + 25)}
          >
            <span
              className={ui.className("reporting-timings-" + (row[1] + 26), "on")}
              title={"Mon"}
              data-native-key={"reporting-timings-" + (row[1] + 26)}
            >
              {ui.text("reporting-timings-" + (row[1] + 27), "M")}
            </span>
            <span
              className={ui.className("reporting-timings-" + (row[1] + 28), "on")}
              title={"Tue"}
              data-native-key={"reporting-timings-" + (row[1] + 28)}
            >
              {ui.text("reporting-timings-" + (row[1] + 29), "T")}
            </span>
            <span
              className={ui.className("reporting-timings-" + (row[1] + 30), "on")}
              title={"Wed"}
              data-native-key={"reporting-timings-" + (row[1] + 30)}
            >
              {ui.text("reporting-timings-" + (row[1] + 31), "W")}
            </span>
            <span
              className={ui.className("reporting-timings-" + (row[1] + 32), "on")}
              title={"Thu"}
              data-native-key={"reporting-timings-" + (row[1] + 32)}
            >
              {ui.text("reporting-timings-" + (row[1] + 33), "T")}
            </span>
            <span
              className={ui.className("reporting-timings-" + (row[1] + 34), "on")}
              title={"Fri"}
              data-native-key={"reporting-timings-" + (row[1] + 34)}
            >
              {ui.text("reporting-timings-" + (row[1] + 35), "F")}
            </span>
            <span title={"Sat"} data-native-key={"reporting-timings-" + (row[1] + 36)}>
              {ui.text("reporting-timings-" + (row[1] + 37), "S")}
            </span>
            <span title={"Sun"} data-native-key={"reporting-timings-" + (row[1] + 38)}>
              {ui.text("reporting-timings-" + (row[1] + 39), "S")}
            </span>
          </span>
        </td>
        <td data-native-key={"reporting-timings-" + (row[1] + 40)}>
          <button
            className={ui.className("reporting-timings-" + (row[1] + 41), "btn sm")}
            data-ted={"Swapnil Rawal"}
            type={"button"}
            data-native-key={"reporting-timings-" + (row[1] + 41)}
            onClick={(event) => ui.activate("reporting-timings-" + (row[1] + 41), event)}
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
              data-native-key={"reporting-timings-" + (row[1] + 42)}
            >
              <path d={"M4 20h4L19 9l-4-4L4 16z"} data-native-key={"reporting-timings-" + (row[1] + 43)}></path>
            </svg>
            {ui.text("reporting-timings-" + (row[1] + 44), "Edit")}
          </button>
        </td>
      </tr>
    ),
]

export const renderH3Item3 = [
  (ui, row) => (
    <h3
      key={row[1]}
      data-native-key={"reporting-timings-" + row[1]}
      onClick={(event) => ui.fold("reporting-timings-" + row[1], event)}
    >
      {ui.text("reporting-timings-" + (row[1] + 1), "Day at a glance")}
    </h3>
  ),
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("reporting-timings-" + row[1], "gr")}
      data-native-key={"reporting-timings-" + row[1]}
    >
      <span
        style={{
          display: "flex",
          gap: "7px",
          alignItems: "center",
          whiteSpace: "nowrap",
          overflow: "hidden",
        }}
        data-native-key={"reporting-timings-" + (row[1] + 1)}
      >
        <span
          className={ui.className("reporting-timings-" + (row[1] + 2), "avt")}
          title={row[2]}
          style={{ background: row[3], width: "18px", height: "18px", fontSize: "8px" }}
          data-native-key={"reporting-timings-" + (row[1] + 2)}
        >
          {ui.text("reporting-timings-" + (row[1] + 3), row[4])}
        </span>
        {ui.text("reporting-timings-" + (row[1] + 4), row[5])}
      </span>
      <div
        className={ui.className("reporting-timings-" + (row[1] + 5), "gt")}
        data-native-key={"reporting-timings-" + (row[1] + 5)}
      >
        <div
          className={ui.className("reporting-timings-" + (row[1] + 6), "gs")}
          style={{ left: row[6], width: row[7] }}
          data-native-key={"reporting-timings-" + (row[1] + 6)}
        >
          {ui.text("reporting-timings-" + (row[1] + 7), row[8])}
        </div>
        <div
          className={ui.className("reporting-timings-" + (row[1] + 8), "gg")}
          style={{ left: row[9], width: row[10] }}
          title={"Grace period"}
          data-native-key={"reporting-timings-" + (row[1] + 8)}
        ></div>
      </div>
    </div>
  ),
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("reporting-timings-" + row[1], "gax")}
      data-native-key={"reporting-timings-" + row[1]}
    >
      <span data-native-key={"reporting-timings-" + (row[1] + 1)}></span>
      <div data-native-key={"reporting-timings-" + (row[1] + 2)}>
        <span data-native-key={"reporting-timings-" + (row[1] + 3)}>
          {ui.text("reporting-timings-" + (row[1] + 4), "6 am")}
        </span>
        <span data-native-key={"reporting-timings-" + (row[1] + 5)}>
          {ui.text("reporting-timings-" + (row[1] + 6), "9 am")}
        </span>
        <span data-native-key={"reporting-timings-" + (row[1] + 7)}>
          {ui.text("reporting-timings-" + (row[1] + 8), "12 pm")}
        </span>
        <span data-native-key={"reporting-timings-" + (row[1] + 9)}>
          {ui.text("reporting-timings-" + (row[1] + 10), "3 pm")}
        </span>
        <span data-native-key={"reporting-timings-" + (row[1] + 11)}>
          {ui.text("reporting-timings-" + (row[1] + 12), "6 pm")}
        </span>
        <span data-native-key={"reporting-timings-" + (row[1] + 13)}>
          {ui.text("reporting-timings-" + (row[1] + 14), "9 pm")}
        </span>
      </div>
    </div>
  ),
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("reporting-timings-" + row[1], "lg2")}
      data-native-key={"reporting-timings-" + row[1]}
    >
      <span data-native-key={"reporting-timings-" + (row[1] + 1)}>
        <i style={{ background: "var(--primary)" }} data-native-key={"reporting-timings-" + (row[1] + 2)}></i>
        {ui.text("reporting-timings-" + (row[1] + 3), "Working hours")}
      </span>
      <span data-native-key={"reporting-timings-" + (row[1] + 4)}>
        <i style={{ background: "var(--gold)" }} data-native-key={"reporting-timings-" + (row[1] + 5)}></i>
        {ui.text("reporting-timings-" + (row[1] + 6), "Grace period")}
      </span>
    </div>
  ),
]

export const renderOption4 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"reporting-timings-" + row[1]}>
      {ui.text("reporting-timings-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderRectItem5 = [
  (ui, row) => (
    <rect
      key={row[1]}
      x={row[2]}
      y={row[3]}
      width={"7"}
      height={"7"}
      data-native-key={"reporting-timings-" + row[1]}
    ></rect>
  ),
]

export const renderPathItem6 = [
  (ui, row) => <path key={row[1]} d={"M3 3v18h18"} data-native-key={"reporting-timings-" + row[1]}></path>,
  (ui, row) => (
    <rect
      key={row[1]}
      x={row[2]}
      y={row[3]}
      width={"3"}
      height={row[4]}
      data-native-key={"reporting-timings-" + row[1]}
    ></rect>
  ),
]

export const renderButtonItem7 = [
  (ui, row) => (
    <button
      key={row[1]}
      className={ui.className("reporting-timings-" + row[1], row[2])}
      data-srf={row[3]}
      type={"button"}
      data-native-key={"reporting-timings-" + row[1]}
      onClick={(event) => ui.activate("reporting-timings-" + row[1], event)}
    >
      {ui.text("reporting-timings-" + (row[1] + 1), row[4])}
    </button>
  ),
]

export const renderTableRow8 = [
  (ui, row) => (
    <tr
      key={row[1]}
      data-native-key={"reporting-timings-" + row[1]}
      onClick={(event) => ui.activate("reporting-timings-" + row[1], event)}
    >
      <th
        style={{ width: "34px" }}
        data-native-key={"reporting-timings-" + (row[1] + 1)}
        onClick={(event) => ui.activate("reporting-timings-" + (row[1] + 1), event)}
      >
        <input
          type={"checkbox"}
          id={"sall"}
          data-native-key={"reporting-timings-" + (row[1] + 2)}
          checked={ui.checked("reporting-timings-" + (row[1] + 2), false)}
          onChange={(event) => ui.change("reporting-timings-" + (row[1] + 2), event.target.checked, event)}
        />
      </th>
      <th
        data-native-key={"reporting-timings-" + (row[1] + 3)}
        onClick={(event) => ui.activate("reporting-timings-" + (row[1] + 3), event)}
      >
        {ui.text("reporting-timings-" + (row[1] + 4), "Person")}
      </th>
      <th
        data-native-key={"reporting-timings-" + (row[1] + 5)}
        onClick={(event) => ui.activate("reporting-timings-" + (row[1] + 5), event)}
      >
        {ui.text("reporting-timings-" + (row[1] + 6), "Reporting time")}
      </th>
      <th
        data-native-key={"reporting-timings-" + (row[1] + 7)}
        onClick={(event) => ui.activate("reporting-timings-" + (row[1] + 7), event)}
      >
        {ui.text("reporting-timings-" + (row[1] + 8), "Grace")}
      </th>
      <th
        data-native-key={"reporting-timings-" + (row[1] + 9)}
        onClick={(event) => ui.activate("reporting-timings-" + (row[1] + 9), event)}
      >
        {ui.text("reporting-timings-" + (row[1] + 10), "Late after")}
      </th>
      <th
        data-native-key={"reporting-timings-" + (row[1] + 11)}
        onClick={(event) => ui.activate("reporting-timings-" + (row[1] + 11), event)}
      >
        {ui.text("reporting-timings-" + (row[1] + 12), "End time")}
      </th>
      <th
        data-native-key={"reporting-timings-" + (row[1] + 13)}
        onClick={(event) => ui.activate("reporting-timings-" + (row[1] + 13), event)}
      >
        {ui.text("reporting-timings-" + (row[1] + 14), "Shift")}
      </th>
      <th
        data-native-key={"reporting-timings-" + (row[1] + 15)}
        onClick={(event) => ui.activate("reporting-timings-" + (row[1] + 15), event)}
      >
        {ui.text("reporting-timings-" + (row[1] + 16), "Working days")}
      </th>
      <th
        data-native-key={"reporting-timings-" + (row[1] + 17)}
        onClick={(event) => ui.activate("reporting-timings-" + (row[1] + 17), event)}
      ></th>
    </tr>
  ),
  (ui, row) =>
    ui.visible("reporting-timings-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"reporting-timings-" + row[1]}
        onClick={(event) => ui.activate("reporting-timings-" + row[1], event)}
      >
        <td data-native-key={"reporting-timings-" + (row[1] + 1)}>
          <input
            type={"checkbox"}
            className={ui.className("reporting-timings-" + (row[1] + 2), "us")}
            data-native-key={"reporting-timings-" + (row[1] + 2)}
            checked={ui.checked("reporting-timings-" + (row[1] + 2), false)}
            onChange={(event) => ui.change("reporting-timings-" + (row[1] + 2), event.target.checked, event)}
          />
        </td>
        <td data-native-key={"reporting-timings-" + (row[1] + 3)}>
          <span
            style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
            data-native-key={"reporting-timings-" + (row[1] + 4)}
          >
            <span
              className={ui.className("reporting-timings-" + (row[1] + 5), "avt")}
              title={row[2]}
              style={{
                background: row[3],
                width: "28px",
                height: "28px",
                fontSize: "11px",
              }}
              data-native-key={"reporting-timings-" + (row[1] + 5)}
            >
              {ui.text("reporting-timings-" + (row[1] + 6), row[4])}
            </span>
            <span data-native-key={"reporting-timings-" + (row[1] + 7)}>
              <b data-native-key={"reporting-timings-" + (row[1] + 8)}>
                {ui.text("reporting-timings-" + (row[1] + 9), row[5])}
              </b>
              <small data-native-key={"reporting-timings-" + (row[1] + 10)}>
                {ui.text("reporting-timings-" + (row[1] + 11), row[6])}
              </small>
            </span>
          </span>
        </td>
        <td data-native-key={"reporting-timings-" + (row[1] + 12)}>
          <b data-native-key={"reporting-timings-" + (row[1] + 13)}>
            {ui.text("reporting-timings-" + (row[1] + 14), row[7])}
          </b>
        </td>
        <td data-native-key={"reporting-timings-" + (row[1] + 15)}>
          {ui.text("reporting-timings-" + (row[1] + 16), row[8])}
        </td>
        <td style={{ color: "var(--red)", fontWeight: "600" }} data-native-key={"reporting-timings-" + (row[1] + 17)}>
          {ui.text("reporting-timings-" + (row[1] + 18), row[9])}
        </td>
        <td data-native-key={"reporting-timings-" + (row[1] + 19)}>
          <b data-native-key={"reporting-timings-" + (row[1] + 20)}>
            {ui.text("reporting-timings-" + (row[1] + 21), row[10])}
          </b>
        </td>
        <td data-native-key={"reporting-timings-" + (row[1] + 22)}>
          {ui.text("reporting-timings-" + (row[1] + 23), "9 h ")}
        </td>
        <td data-native-key={"reporting-timings-" + (row[1] + 24)}>
          <span
            className={ui.className("reporting-timings-" + (row[1] + 25), "days")}
            data-native-key={"reporting-timings-" + (row[1] + 25)}
          >
            <span
              className={ui.className("reporting-timings-" + (row[1] + 26), "on")}
              title={"Mon"}
              data-native-key={"reporting-timings-" + (row[1] + 26)}
            >
              {ui.text("reporting-timings-" + (row[1] + 27), "M")}
            </span>
            <span
              className={ui.className("reporting-timings-" + (row[1] + 28), "on")}
              title={"Tue"}
              data-native-key={"reporting-timings-" + (row[1] + 28)}
            >
              {ui.text("reporting-timings-" + (row[1] + 29), "T")}
            </span>
            <span
              className={ui.className("reporting-timings-" + (row[1] + 30), "on")}
              title={"Wed"}
              data-native-key={"reporting-timings-" + (row[1] + 30)}
            >
              {ui.text("reporting-timings-" + (row[1] + 31), "W")}
            </span>
            <span
              className={ui.className("reporting-timings-" + (row[1] + 32), "on")}
              title={"Thu"}
              data-native-key={"reporting-timings-" + (row[1] + 32)}
            >
              {ui.text("reporting-timings-" + (row[1] + 33), "T")}
            </span>
            <span
              className={ui.className("reporting-timings-" + (row[1] + 34), "on")}
              title={"Fri"}
              data-native-key={"reporting-timings-" + (row[1] + 34)}
            >
              {ui.text("reporting-timings-" + (row[1] + 35), "F")}
            </span>
            <span
              className={ui.className("reporting-timings-" + (row[1] + 36), "on")}
              title={"Sat"}
              data-native-key={"reporting-timings-" + (row[1] + 36)}
            >
              {ui.text("reporting-timings-" + (row[1] + 37), "S")}
            </span>
            <span title={"Sun"} data-native-key={"reporting-timings-" + (row[1] + 38)}>
              {ui.text("reporting-timings-" + (row[1] + 39), "S")}
            </span>
          </span>
        </td>
        <td data-native-key={"reporting-timings-" + (row[1] + 40)}>
          <button
            className={ui.className("reporting-timings-" + (row[1] + 41), "btn sm")}
            data-ted={row[11]}
            type={"button"}
            data-native-key={"reporting-timings-" + (row[1] + 41)}
            onClick={(event) => ui.activate("reporting-timings-" + (row[1] + 41), event)}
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
              data-native-key={"reporting-timings-" + (row[1] + 42)}
            >
              <path d={"M4 20h4L19 9l-4-4L4 16z"} data-native-key={"reporting-timings-" + (row[1] + 43)}></path>
            </svg>
            {ui.text("reporting-timings-" + (row[1] + 44), "Edit")}
          </button>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("reporting-timings-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"reporting-timings-" + row[1]}
        onClick={(event) => ui.activate("reporting-timings-" + row[1], event)}
      >
        <td data-native-key={"reporting-timings-" + (row[1] + 1)}>
          <input
            type={"checkbox"}
            className={ui.className("reporting-timings-" + (row[1] + 2), "us")}
            data-native-key={"reporting-timings-" + (row[1] + 2)}
            checked={ui.checked("reporting-timings-" + (row[1] + 2), false)}
            onChange={(event) => ui.change("reporting-timings-" + (row[1] + 2), event.target.checked, event)}
          />
        </td>
        <td data-native-key={"reporting-timings-" + (row[1] + 3)}>
          <span
            style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
            data-native-key={"reporting-timings-" + (row[1] + 4)}
          >
            <span
              className={ui.className("reporting-timings-" + (row[1] + 5), "avt")}
              title={row[2]}
              style={{
                background: row[3],
                width: "28px",
                height: "28px",
                fontSize: "11px",
              }}
              data-native-key={"reporting-timings-" + (row[1] + 5)}
            >
              {ui.text("reporting-timings-" + (row[1] + 6), row[4])}
            </span>
            <span data-native-key={"reporting-timings-" + (row[1] + 7)}>
              <b data-native-key={"reporting-timings-" + (row[1] + 8)}>
                {ui.text("reporting-timings-" + (row[1] + 9), row[5])}
              </b>
              <small data-native-key={"reporting-timings-" + (row[1] + 10)}>
                {ui.text("reporting-timings-" + (row[1] + 11), row[6])}
              </small>
            </span>
          </span>
        </td>
        <td data-native-key={"reporting-timings-" + (row[1] + 12)}>
          <b data-native-key={"reporting-timings-" + (row[1] + 13)}>
            {ui.text("reporting-timings-" + (row[1] + 14), "09:00 am")}
          </b>
        </td>
        <td data-native-key={"reporting-timings-" + (row[1] + 15)}>
          {ui.text("reporting-timings-" + (row[1] + 16), "10 min")}
        </td>
        <td style={{ color: "var(--red)", fontWeight: "600" }} data-native-key={"reporting-timings-" + (row[1] + 17)}>
          {ui.text("reporting-timings-" + (row[1] + 18), "09:10 am")}
        </td>
        <td data-native-key={"reporting-timings-" + (row[1] + 19)}>
          <b data-native-key={"reporting-timings-" + (row[1] + 20)}>
            {ui.text("reporting-timings-" + (row[1] + 21), "06:00 pm")}
          </b>
        </td>
        <td data-native-key={"reporting-timings-" + (row[1] + 22)}>
          {ui.text("reporting-timings-" + (row[1] + 23), "9 h ")}
        </td>
        <td data-native-key={"reporting-timings-" + (row[1] + 24)}>
          <span
            className={ui.className("reporting-timings-" + (row[1] + 25), "days")}
            data-native-key={"reporting-timings-" + (row[1] + 25)}
          >
            <span
              className={ui.className("reporting-timings-" + (row[1] + 26), "on")}
              title={"Mon"}
              data-native-key={"reporting-timings-" + (row[1] + 26)}
            >
              {ui.text("reporting-timings-" + (row[1] + 27), "M")}
            </span>
            <span
              className={ui.className("reporting-timings-" + (row[1] + 28), "on")}
              title={"Tue"}
              data-native-key={"reporting-timings-" + (row[1] + 28)}
            >
              {ui.text("reporting-timings-" + (row[1] + 29), "T")}
            </span>
            <span
              className={ui.className("reporting-timings-" + (row[1] + 30), "on")}
              title={"Wed"}
              data-native-key={"reporting-timings-" + (row[1] + 30)}
            >
              {ui.text("reporting-timings-" + (row[1] + 31), "W")}
            </span>
            <span
              className={ui.className("reporting-timings-" + (row[1] + 32), "on")}
              title={"Thu"}
              data-native-key={"reporting-timings-" + (row[1] + 32)}
            >
              {ui.text("reporting-timings-" + (row[1] + 33), "T")}
            </span>
            <span
              className={ui.className("reporting-timings-" + (row[1] + 34), "on")}
              title={"Fri"}
              data-native-key={"reporting-timings-" + (row[1] + 34)}
            >
              {ui.text("reporting-timings-" + (row[1] + 35), "F")}
            </span>
            <span
              className={ui.className("reporting-timings-" + (row[1] + 36), "on")}
              title={"Sat"}
              data-native-key={"reporting-timings-" + (row[1] + 36)}
            >
              {ui.text("reporting-timings-" + (row[1] + 37), "S")}
            </span>
            <span title={"Sun"} data-native-key={"reporting-timings-" + (row[1] + 38)}>
              {ui.text("reporting-timings-" + (row[1] + 39), "S")}
            </span>
          </span>
        </td>
        <td data-native-key={"reporting-timings-" + (row[1] + 40)}>
          <button
            className={ui.className("reporting-timings-" + (row[1] + 41), "btn sm")}
            data-ted={row[7]}
            type={"button"}
            data-native-key={"reporting-timings-" + (row[1] + 41)}
            onClick={(event) => ui.activate("reporting-timings-" + (row[1] + 41), event)}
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
              data-native-key={"reporting-timings-" + (row[1] + 42)}
            >
              <path d={"M4 20h4L19 9l-4-4L4 16z"} data-native-key={"reporting-timings-" + (row[1] + 43)}></path>
            </svg>
            {ui.text("reporting-timings-" + (row[1] + 44), "Edit")}
          </button>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("reporting-timings-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"reporting-timings-" + row[1]}
        onClick={(event) => ui.activate("reporting-timings-" + row[1], event)}
      >
        <td data-native-key={"reporting-timings-" + (row[1] + 1)}>
          <input
            type={"checkbox"}
            className={ui.className("reporting-timings-" + (row[1] + 2), "us")}
            data-native-key={"reporting-timings-" + (row[1] + 2)}
            checked={ui.checked("reporting-timings-" + (row[1] + 2), false)}
            onChange={(event) => ui.change("reporting-timings-" + (row[1] + 2), event.target.checked, event)}
          />
        </td>
        <td data-native-key={"reporting-timings-" + (row[1] + 3)}>
          <span
            style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
            data-native-key={"reporting-timings-" + (row[1] + 4)}
          >
            <span
              className={ui.className("reporting-timings-" + (row[1] + 5), "avt")}
              title={"Swapnil Rawal"}
              style={{
                background: "#2563EB",
                width: "28px",
                height: "28px",
                fontSize: "11px",
              }}
              data-native-key={"reporting-timings-" + (row[1] + 5)}
            >
              {ui.text("reporting-timings-" + (row[1] + 6), "SR")}
            </span>
            <span data-native-key={"reporting-timings-" + (row[1] + 7)}>
              <b data-native-key={"reporting-timings-" + (row[1] + 8)}>
                {ui.text("reporting-timings-" + (row[1] + 9), "Swapnil Rawal")}
              </b>
              <small data-native-key={"reporting-timings-" + (row[1] + 10)}>
                {ui.text("reporting-timings-" + (row[1] + 11), "Member · Head office · LB Nagar")}
              </small>
            </span>
          </span>
        </td>
        <td data-native-key={"reporting-timings-" + (row[1] + 12)}>
          <b data-native-key={"reporting-timings-" + (row[1] + 13)}>
            {ui.text("reporting-timings-" + (row[1] + 14), "10:00 am")}
          </b>
        </td>
        <td data-native-key={"reporting-timings-" + (row[1] + 15)}>
          {ui.text("reporting-timings-" + (row[1] + 16), "15 min")}
        </td>
        <td style={{ color: "var(--red)", fontWeight: "600" }} data-native-key={"reporting-timings-" + (row[1] + 17)}>
          {ui.text("reporting-timings-" + (row[1] + 18), "10:15 am")}
        </td>
        <td data-native-key={"reporting-timings-" + (row[1] + 19)}>
          <b data-native-key={"reporting-timings-" + (row[1] + 20)}>
            {ui.text("reporting-timings-" + (row[1] + 21), "06:30 pm")}
          </b>
        </td>
        <td data-native-key={"reporting-timings-" + (row[1] + 22)}>
          {ui.text("reporting-timings-" + (row[1] + 23), "8 h 30 min")}
        </td>
        <td data-native-key={"reporting-timings-" + (row[1] + 24)}>
          <span
            className={ui.className("reporting-timings-" + (row[1] + 25), "days")}
            data-native-key={"reporting-timings-" + (row[1] + 25)}
          >
            <span
              className={ui.className("reporting-timings-" + (row[1] + 26), "on")}
              title={"Mon"}
              data-native-key={"reporting-timings-" + (row[1] + 26)}
            >
              {ui.text("reporting-timings-" + (row[1] + 27), "M")}
            </span>
            <span
              className={ui.className("reporting-timings-" + (row[1] + 28), "on")}
              title={"Tue"}
              data-native-key={"reporting-timings-" + (row[1] + 28)}
            >
              {ui.text("reporting-timings-" + (row[1] + 29), "T")}
            </span>
            <span
              className={ui.className("reporting-timings-" + (row[1] + 30), "on")}
              title={"Wed"}
              data-native-key={"reporting-timings-" + (row[1] + 30)}
            >
              {ui.text("reporting-timings-" + (row[1] + 31), "W")}
            </span>
            <span
              className={ui.className("reporting-timings-" + (row[1] + 32), "on")}
              title={"Thu"}
              data-native-key={"reporting-timings-" + (row[1] + 32)}
            >
              {ui.text("reporting-timings-" + (row[1] + 33), "T")}
            </span>
            <span
              className={ui.className("reporting-timings-" + (row[1] + 34), "on")}
              title={"Fri"}
              data-native-key={"reporting-timings-" + (row[1] + 34)}
            >
              {ui.text("reporting-timings-" + (row[1] + 35), "F")}
            </span>
            <span title={"Sat"} data-native-key={"reporting-timings-" + (row[1] + 36)}>
              {ui.text("reporting-timings-" + (row[1] + 37), "S")}
            </span>
            <span title={"Sun"} data-native-key={"reporting-timings-" + (row[1] + 38)}>
              {ui.text("reporting-timings-" + (row[1] + 39), "S")}
            </span>
          </span>
        </td>
        <td data-native-key={"reporting-timings-" + (row[1] + 40)}>
          <button
            className={ui.className("reporting-timings-" + (row[1] + 41), "btn sm")}
            data-ted={"Swapnil Rawal"}
            type={"button"}
            data-native-key={"reporting-timings-" + (row[1] + 41)}
            onClick={(event) => ui.activate("reporting-timings-" + (row[1] + 41), event)}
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
              data-native-key={"reporting-timings-" + (row[1] + 42)}
            >
              <path d={"M4 20h4L19 9l-4-4L4 16z"} data-native-key={"reporting-timings-" + (row[1] + 43)}></path>
            </svg>
            {ui.text("reporting-timings-" + (row[1] + 44), "Edit")}
          </button>
        </td>
      </tr>
    ),
]

export const renderH3Item9 = [
  (ui, row) => (
    <h3
      key={row[1]}
      data-native-key={"reporting-timings-" + row[1]}
      onClick={(event) => ui.fold("reporting-timings-" + row[1], event)}
    >
      {ui.text("reporting-timings-" + (row[1] + 1), "Day at a glance")}
    </h3>
  ),
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("reporting-timings-" + row[1], "gr")}
      data-native-key={"reporting-timings-" + row[1]}
    >
      <span
        style={{
          display: "flex",
          gap: "7px",
          alignItems: "center",
          whiteSpace: "nowrap",
          overflow: "hidden",
        }}
        data-native-key={"reporting-timings-" + (row[1] + 1)}
      >
        <span
          className={ui.className("reporting-timings-" + (row[1] + 2), "avt")}
          title={row[2]}
          style={{ background: row[3], width: "18px", height: "18px", fontSize: "8px" }}
          data-native-key={"reporting-timings-" + (row[1] + 2)}
        >
          {ui.text("reporting-timings-" + (row[1] + 3), row[4])}
        </span>
        {ui.text("reporting-timings-" + (row[1] + 4), row[5])}
      </span>
      <div
        className={ui.className("reporting-timings-" + (row[1] + 5), "gt")}
        data-native-key={"reporting-timings-" + (row[1] + 5)}
      >
        <div
          className={ui.className("reporting-timings-" + (row[1] + 6), "gs")}
          style={{ left: row[6], width: row[7] }}
          data-native-key={"reporting-timings-" + (row[1] + 6)}
        >
          {ui.text("reporting-timings-" + (row[1] + 7), row[8])}
        </div>
        <div
          className={ui.className("reporting-timings-" + (row[1] + 8), "gg")}
          style={{ left: row[9], width: row[10] }}
          title={"Grace period"}
          data-native-key={"reporting-timings-" + (row[1] + 8)}
        ></div>
      </div>
    </div>
  ),
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("reporting-timings-" + row[1], "gax")}
      data-native-key={"reporting-timings-" + row[1]}
    >
      <span data-native-key={"reporting-timings-" + (row[1] + 1)}></span>
      <div data-native-key={"reporting-timings-" + (row[1] + 2)}>
        <span data-native-key={"reporting-timings-" + (row[1] + 3)}>
          {ui.text("reporting-timings-" + (row[1] + 4), "6 am")}
        </span>
        <span data-native-key={"reporting-timings-" + (row[1] + 5)}>
          {ui.text("reporting-timings-" + (row[1] + 6), "9 am")}
        </span>
        <span data-native-key={"reporting-timings-" + (row[1] + 7)}>
          {ui.text("reporting-timings-" + (row[1] + 8), "12 pm")}
        </span>
        <span data-native-key={"reporting-timings-" + (row[1] + 9)}>
          {ui.text("reporting-timings-" + (row[1] + 10), "3 pm")}
        </span>
        <span data-native-key={"reporting-timings-" + (row[1] + 11)}>
          {ui.text("reporting-timings-" + (row[1] + 12), "6 pm")}
        </span>
        <span data-native-key={"reporting-timings-" + (row[1] + 13)}>
          {ui.text("reporting-timings-" + (row[1] + 14), "9 pm")}
        </span>
      </div>
    </div>
  ),
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("reporting-timings-" + row[1], "lg2")}
      data-native-key={"reporting-timings-" + row[1]}
    >
      <span data-native-key={"reporting-timings-" + (row[1] + 1)}>
        <i style={{ background: "var(--primary)" }} data-native-key={"reporting-timings-" + (row[1] + 2)}></i>
        {ui.text("reporting-timings-" + (row[1] + 3), "Working hours")}
      </span>
      <span data-native-key={"reporting-timings-" + (row[1] + 4)}>
        <i style={{ background: "var(--gold)" }} data-native-key={"reporting-timings-" + (row[1] + 5)}></i>
        {ui.text("reporting-timings-" + (row[1] + 6), "Grace period")}
      </span>
    </div>
  ),
]

export const renderOption10 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"reporting-timings-" + row[1]}>
      {ui.text("reporting-timings-" + (row[1] + 1), row[2])}
    </option>
  ),
]
