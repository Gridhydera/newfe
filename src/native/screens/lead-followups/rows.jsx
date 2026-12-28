// Row renderers for this screen. Each entry in data.json is [variant, keyBase, ...values]:
// `variant` picks the layout below, `keyBase` is the ui key of the row's first element and
// the remaining values fill the cells. Keys are kept identical to the original design.
// These are plain render functions (not components) on purpose: ui.rows() reads the rows' children.

export const renderDivItem1 = [
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("lead-followups-" + row[1], "kpi")}
      data-native-key={"lead-followups-" + row[1]}
    >
      <div
        className={ui.className("lead-followups-" + (row[1] + 1), "l")}
        data-native-key={"lead-followups-" + (row[1] + 1)}
      >
        {ui.text("lead-followups-" + (row[1] + 2), row[2])}
      </div>
      <div
        className={ui.className("lead-followups-" + (row[1] + 3), "v")}
        data-native-key={"lead-followups-" + (row[1] + 3)}
      >
        {ui.text("lead-followups-" + (row[1] + 4), row[3])}
      </div>
      <div
        className={ui.className("lead-followups-" + (row[1] + 5), "s")}
        data-native-key={"lead-followups-" + (row[1] + 5)}
      >
        {ui.text("lead-followups-" + (row[1] + 6), row[4])}
      </div>
    </div>
  ),
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("lead-followups-" + row[1], "kpi")}
      data-native-key={"lead-followups-" + row[1]}
    >
      <div
        className={ui.className("lead-followups-" + (row[1] + 1), "l")}
        data-native-key={"lead-followups-" + (row[1] + 1)}
      >
        {ui.text("lead-followups-" + (row[1] + 2), "Follow-up overdue")}
      </div>
      <div
        className={ui.className("lead-followups-" + (row[1] + 3), "v")}
        style={{ color: "var(--red)" }}
        data-native-key={"lead-followups-" + (row[1] + 3)}
      >
        {ui.text("lead-followups-" + (row[1] + 4), "7")}
      </div>
      <div
        className={ui.className("lead-followups-" + (row[1] + 5), "s")}
        data-native-key={"lead-followups-" + (row[1] + 5)}
      >
        {ui.text("lead-followups-" + (row[1] + 6), "need a reminder")}
      </div>
    </div>
  ),
]

export const renderButtonItem2 = [
  (ui, row) => (
    <button
      key={row[1]}
      className={ui.className("lead-followups-" + row[1], row[2])}
      data-fu={row[3]}
      type={"button"}
      data-native-key={"lead-followups-" + row[1]}
      onClick={(event) => ui.activate("lead-followups-" + row[1], event)}
    >
      {ui.text("lead-followups-" + (row[1] + 1), row[4])}
    </button>
  ),
]

export const renderTableRow3 = [
  (ui, row) => (
    <tr
      key={row[1]}
      data-native-key={"lead-followups-" + row[1]}
      onClick={(event) => ui.activate("lead-followups-" + row[1], event)}
    >
      <th
        className={ui.className("lead-followups-" + (row[1] + 1), "sno")}
        data-native-key={"lead-followups-" + (row[1] + 1)}
        onClick={(event) => ui.activate("lead-followups-" + (row[1] + 1), event)}
      >
        {ui.text("lead-followups-" + (row[1] + 2), "S.No")}
      </th>
      <th
        data-native-key={"lead-followups-" + (row[1] + 3)}
        onClick={(event) => ui.activate("lead-followups-" + (row[1] + 3), event)}
      >
        {ui.text("lead-followups-" + (row[1] + 4), "Lead")}
      </th>
      <th
        data-native-key={"lead-followups-" + (row[1] + 5)}
        onClick={(event) => ui.activate("lead-followups-" + (row[1] + 5), event)}
      >
        {ui.text("lead-followups-" + (row[1] + 6), "Owner")}
      </th>
      <th
        data-native-key={"lead-followups-" + (row[1] + 7)}
        onClick={(event) => ui.activate("lead-followups-" + (row[1] + 7), event)}
      >
        {ui.text("lead-followups-" + (row[1] + 8), "Stage")}
      </th>
      <th
        data-native-key={"lead-followups-" + (row[1] + 9)}
        onClick={(event) => ui.activate("lead-followups-" + (row[1] + 9), event)}
      >
        {ui.text("lead-followups-" + (row[1] + 10), "Fuel · volume")}
      </th>
      <th
        data-native-key={"lead-followups-" + (row[1] + 11)}
        onClick={(event) => ui.activate("lead-followups-" + (row[1] + 11), event)}
      >
        {ui.text("lead-followups-" + (row[1] + 12), "Next follow-up")}
      </th>
      <th
        data-native-key={"lead-followups-" + (row[1] + 13)}
        onClick={(event) => ui.activate("lead-followups-" + (row[1] + 13), event)}
      >
        {ui.text("lead-followups-" + (row[1] + 14), "Last update")}
      </th>
      <th
        title={"Comments"}
        aria-label={"Comments"}
        style={{ textAlign: "center" }}
        data-native-key={"lead-followups-" + (row[1] + 15)}
        onClick={(event) => ui.activate("lead-followups-" + (row[1] + 15), event)}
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
          data-native-key={"lead-followups-" + (row[1] + 16)}
        >
          <path
            d={"M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"}
            data-native-key={"lead-followups-" + (row[1] + 17)}
          ></path>
        </svg>
      </th>
      <th
        title={"Reminders"}
        aria-label={"Reminders"}
        style={{ textAlign: "center" }}
        data-native-key={"lead-followups-" + (row[1] + 18)}
        onClick={(event) => ui.activate("lead-followups-" + (row[1] + 18), event)}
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
          data-native-key={"lead-followups-" + (row[1] + 19)}
        >
          <path
            d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
            data-native-key={"lead-followups-" + (row[1] + 20)}
          ></path>
        </svg>
      </th>
      <th
        data-native-key={"lead-followups-" + (row[1] + 21)}
        onClick={(event) => ui.activate("lead-followups-" + (row[1] + 21), event)}
      >Actions</th>
    </tr>
  ),
  (ui, row) =>
    ui.visible("lead-followups-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("lead-followups-" + row[1], "rw")}
        data-l={row[2]}
        data-native-key={"lead-followups-" + row[1]}
        onClick={(event) => ui.activate("lead-followups-" + row[1], event)}
      >
        <td
          className={ui.className("lead-followups-" + (row[1] + 1), "sno")}
          data-native-key={"lead-followups-" + (row[1] + 1)}
        >
          {ui.text("lead-followups-" + (row[1] + 2), row[3])}
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 3)}>
          <b data-native-key={"lead-followups-" + (row[1] + 4)}>{ui.text("lead-followups-" + (row[1] + 5), row[4])}</b>
          <small data-native-key={"lead-followups-" + (row[1] + 6)}>
            {ui.text("lead-followups-" + (row[1] + 7), row[5])}
          </small>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 8)}>
          <span
            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
            data-native-key={"lead-followups-" + (row[1] + 9)}
          >
            <span
              className={ui.className("lead-followups-" + (row[1] + 10), "avt")}
              title={row[6]}
              style={{
                background: row[7],
                width: "22px",
                height: "22px",
                fontSize: "8px",
              }}
              data-native-key={"lead-followups-" + (row[1] + 10)}
            >
              {ui.text("lead-followups-" + (row[1] + 11), row[8])}
            </span>
            {ui.text("lead-followups-" + (row[1] + 12), row[9])}
          </span>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 13)}>
          {ui.text("lead-followups-" + (row[1] + 14), row[10])}
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 15)}>
          {ui.text("lead-followups-" + (row[1] + 16), row[11])}
          <small data-native-key={"lead-followups-" + (row[1] + 17)}>
            {ui.text("lead-followups-" + (row[1] + 18), row[12])}
          </small>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 19)}>
          <span
            className={ui.className("lead-followups-" + (row[1] + 20), row[13])}
            data-native-key={"lead-followups-" + (row[1] + 20)}
          >
            {ui.text("lead-followups-" + (row[1] + 21), row[14])}
          </span>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 22)}>
          {ui.text("lead-followups-" + (row[1] + 23), row[15])}
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 24)}>
          {ui.text("lead-followups-" + (row[1] + 25), row[16])}
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 26)}></td>
        <td data-native-key={"lead-followups-" + (row[1] + 27)}>
          <button
            className={ui.className("lead-followups-" + (row[1] + 28), "btn sm")}
            data-lrem={row[17]}
            type={"button"}
            data-native-key={"lead-followups-" + (row[1] + 28)}
            onClick={(event) => ui.activate("lead-followups-" + (row[1] + 28), event)}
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
              data-native-key={"lead-followups-" + (row[1] + 29)}
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key={"lead-followups-" + (row[1] + 30)}
              ></path>
            </svg>
            {ui.text("lead-followups-" + (row[1] + 31), "Remind")}
          </button>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("lead-followups-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("lead-followups-" + row[1], "rw")}
        data-l={"L-0203"}
        data-native-key={"lead-followups-" + row[1]}
        onClick={(event) => ui.activate("lead-followups-" + row[1], event)}
      >
        <td
          className={ui.className("lead-followups-" + (row[1] + 1), "sno")}
          data-native-key={"lead-followups-" + (row[1] + 1)}
        >
          {ui.text("lead-followups-" + (row[1] + 2), "2")}
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 3)}>
          <b data-native-key={"lead-followups-" + (row[1] + 4)}>
            {ui.text("lead-followups-" + (row[1] + 5), "Hyderabad Forgings")}
          </b>
          <small data-native-key={"lead-followups-" + (row[1] + 6)}>
            {ui.text("lead-followups-" + (row[1] + 7), "L-0203 · Balanagar")}
          </small>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 8)}>
          <span
            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
            data-native-key={"lead-followups-" + (row[1] + 9)}
          >
            <span
              className={ui.className("lead-followups-" + (row[1] + 10), "avt")}
              title={"Akshay"}
              style={{
                background: "#A855F7",
                width: "22px",
                height: "22px",
                fontSize: "8px",
              }}
              data-native-key={"lead-followups-" + (row[1] + 10)}
            >
              {ui.text("lead-followups-" + (row[1] + 11), "A")}
            </span>
            {ui.text("lead-followups-" + (row[1] + 12), "Akshay")}
          </span>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 13)}>
          {ui.text("lead-followups-" + (row[1] + 14), "Contacted")}
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 15)}>
          {ui.text("lead-followups-" + (row[1] + 16), "Furnace oil (FO)")}
          <small data-native-key={"lead-followups-" + (row[1] + 17)}>
            {ui.text("lead-followups-" + (row[1] + 18), "30,000 L/month")}
          </small>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 19)}>
          <span
            className={ui.className("lead-followups-" + (row[1] + 20), "due over")}
            data-native-key={"lead-followups-" + (row[1] + 20)}
          >
            {ui.text("lead-followups-" + (row[1] + 21), "29 Nov 2026 · 4 d overdue")}
          </span>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 22)}>
          {ui.text("lead-followups-" + (row[1] + 23), "25 Nov")}
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 24)}></td>
        <td data-native-key={"lead-followups-" + (row[1] + 25)}>{ui.text("lead-followups-" + (row[1] + 26), "1")}</td>
        <td data-native-key={"lead-followups-" + (row[1] + 27)}>
          <button
            className={ui.className("lead-followups-" + (row[1] + 28), "btn sm")}
            data-lrem={"L-0203"}
            type={"button"}
            data-native-key={"lead-followups-" + (row[1] + 28)}
            onClick={(event) => ui.activate("lead-followups-" + (row[1] + 28), event)}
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
              data-native-key={"lead-followups-" + (row[1] + 29)}
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key={"lead-followups-" + (row[1] + 30)}
              ></path>
            </svg>
            {ui.text("lead-followups-" + (row[1] + 31), "Remind")}
          </button>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("lead-followups-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("lead-followups-" + row[1], "rw")}
        data-l={"L-0176"}
        data-native-key={"lead-followups-" + row[1]}
        onClick={(event) => ui.activate("lead-followups-" + row[1], event)}
      >
        <td
          className={ui.className("lead-followups-" + (row[1] + 1), "sno")}
          data-native-key={"lead-followups-" + (row[1] + 1)}
        >
          {ui.text("lead-followups-" + (row[1] + 2), "4")}
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 3)}>
          <b data-native-key={"lead-followups-" + (row[1] + 4)}>
            {ui.text("lead-followups-" + (row[1] + 5), "Bharat Polymers")}
          </b>
          <small data-native-key={"lead-followups-" + (row[1] + 6)}>
            {ui.text("lead-followups-" + (row[1] + 7), "L-0176 · Jeedimetla")}
          </small>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 8)}>
          <span
            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
            data-native-key={"lead-followups-" + (row[1] + 9)}
          >
            <span
              className={ui.className("lead-followups-" + (row[1] + 10), "avt")}
              title={"Ravi Kumar"}
              style={{
                background: "#0F766E",
                width: "22px",
                height: "22px",
                fontSize: "8px",
              }}
              data-native-key={"lead-followups-" + (row[1] + 10)}
            >
              {ui.text("lead-followups-" + (row[1] + 11), "RK")}
            </span>
            {ui.text("lead-followups-" + (row[1] + 12), "Ravi Kumar")}
          </span>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 13)}>
          {ui.text("lead-followups-" + (row[1] + 14), "Contacted")}
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 15)}>
          {ui.text("lead-followups-" + (row[1] + 16), "HSD / diesel")}
          <small data-native-key={"lead-followups-" + (row[1] + 17)}>
            {ui.text("lead-followups-" + (row[1] + 18), "6,000 L/month")}
          </small>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 19)}>
          <span
            className={ui.className("lead-followups-" + (row[1] + 20), "due over")}
            data-native-key={"lead-followups-" + (row[1] + 20)}
          >
            {ui.text("lead-followups-" + (row[1] + 21), "01 Dec 2026 · 2 d overdue")}
          </span>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 22)}>
          {ui.text("lead-followups-" + (row[1] + 23), "03 Dec")}
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 24)}>{ui.text("lead-followups-" + (row[1] + 25), "1")}</td>
        <td data-native-key={"lead-followups-" + (row[1] + 26)}>{ui.text("lead-followups-" + (row[1] + 27), "1")}</td>
        <td data-native-key={"lead-followups-" + (row[1] + 28)}>
          <button
            className={ui.className("lead-followups-" + (row[1] + 29), "btn sm")}
            data-lrem={"L-0176"}
            type={"button"}
            data-native-key={"lead-followups-" + (row[1] + 29)}
            onClick={(event) => ui.activate("lead-followups-" + (row[1] + 29), event)}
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
              data-native-key={"lead-followups-" + (row[1] + 30)}
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key={"lead-followups-" + (row[1] + 31)}
              ></path>
            </svg>
            {ui.text("lead-followups-" + (row[1] + 32), "Remind")}
          </button>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("lead-followups-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("lead-followups-" + row[1], "rw")}
        data-l={row[2]}
        data-native-key={"lead-followups-" + row[1]}
        onClick={(event) => ui.activate("lead-followups-" + row[1], event)}
      >
        <td
          className={ui.className("lead-followups-" + (row[1] + 1), "sno")}
          data-native-key={"lead-followups-" + (row[1] + 1)}
        >
          {ui.text("lead-followups-" + (row[1] + 2), row[3])}
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 3)}>
          <b data-native-key={"lead-followups-" + (row[1] + 4)}>{ui.text("lead-followups-" + (row[1] + 5), row[4])}</b>
          <small data-native-key={"lead-followups-" + (row[1] + 6)}>
            {ui.text("lead-followups-" + (row[1] + 7), row[5])}
          </small>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 8)}>
          <span
            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
            data-native-key={"lead-followups-" + (row[1] + 9)}
          >
            <span
              className={ui.className("lead-followups-" + (row[1] + 10), "avt")}
              title={row[6]}
              style={{
                background: row[7],
                width: "22px",
                height: "22px",
                fontSize: "8px",
              }}
              data-native-key={"lead-followups-" + (row[1] + 10)}
            >
              {ui.text("lead-followups-" + (row[1] + 11), row[8])}
            </span>
            {ui.text("lead-followups-" + (row[1] + 12), row[9])}
          </span>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 13)}>{ui.text("lead-followups-" + (row[1] + 14), "New")}</td>
        <td data-native-key={"lead-followups-" + (row[1] + 15)}>
          {ui.text("lead-followups-" + (row[1] + 16), row[10])}
          <small data-native-key={"lead-followups-" + (row[1] + 17)}>
            {ui.text("lead-followups-" + (row[1] + 18), row[11])}
          </small>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 19)}>
          <span
            className={ui.className("lead-followups-" + (row[1] + 20), row[12])}
            data-native-key={"lead-followups-" + (row[1] + 20)}
          >
            {ui.text("lead-followups-" + (row[1] + 21), row[13])}
          </span>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 22)}>
          {ui.text("lead-followups-" + (row[1] + 23), row[14])}
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 24)}>{ui.text("lead-followups-" + (row[1] + 25), "1")}</td>
        <td data-native-key={"lead-followups-" + (row[1] + 26)}></td>
        <td data-native-key={"lead-followups-" + (row[1] + 27)}>
          <button
            className={ui.className("lead-followups-" + (row[1] + 28), "btn sm")}
            data-lrem={row[15]}
            type={"button"}
            data-native-key={"lead-followups-" + (row[1] + 28)}
            onClick={(event) => ui.activate("lead-followups-" + (row[1] + 28), event)}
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
              data-native-key={"lead-followups-" + (row[1] + 29)}
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key={"lead-followups-" + (row[1] + 30)}
              ></path>
            </svg>
            {ui.text("lead-followups-" + (row[1] + 31), "Remind")}
          </button>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("lead-followups-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("lead-followups-" + row[1], "rw")}
        data-l={row[2]}
        data-native-key={"lead-followups-" + row[1]}
        onClick={(event) => ui.activate("lead-followups-" + row[1], event)}
      >
        <td
          className={ui.className("lead-followups-" + (row[1] + 1), "sno")}
          data-native-key={"lead-followups-" + (row[1] + 1)}
        >
          {ui.text("lead-followups-" + (row[1] + 2), row[3])}
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 3)}>
          <b data-native-key={"lead-followups-" + (row[1] + 4)}>{ui.text("lead-followups-" + (row[1] + 5), row[4])}</b>
          <small data-native-key={"lead-followups-" + (row[1] + 6)}>
            {ui.text("lead-followups-" + (row[1] + 7), row[5])}
          </small>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 8)}>
          <span
            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
            data-native-key={"lead-followups-" + (row[1] + 9)}
          >
            <span
              className={ui.className("lead-followups-" + (row[1] + 10), "avt")}
              title={row[6]}
              style={{
                background: row[7],
                width: "22px",
                height: "22px",
                fontSize: "8px",
              }}
              data-native-key={"lead-followups-" + (row[1] + 10)}
            >
              {ui.text("lead-followups-" + (row[1] + 11), row[8])}
            </span>
            {ui.text("lead-followups-" + (row[1] + 12), row[9])}
          </span>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 13)}>
          {ui.text("lead-followups-" + (row[1] + 14), row[10])}
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 15)}>
          {ui.text("lead-followups-" + (row[1] + 16), row[11])}
          <small data-native-key={"lead-followups-" + (row[1] + 17)}>
            {ui.text("lead-followups-" + (row[1] + 18), row[12])}
          </small>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 19)}>
          <span
            className={ui.className("lead-followups-" + (row[1] + 20), row[13])}
            data-native-key={"lead-followups-" + (row[1] + 20)}
          >
            {ui.text("lead-followups-" + (row[1] + 21), row[14])}
          </span>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 22)}>
          {ui.text("lead-followups-" + (row[1] + 23), row[15])}
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 24)}></td>
        <td data-native-key={"lead-followups-" + (row[1] + 25)}></td>
        <td data-native-key={"lead-followups-" + (row[1] + 26)}>
          <button
            className={ui.className("lead-followups-" + (row[1] + 27), "btn sm")}
            data-lrem={row[16]}
            type={"button"}
            data-native-key={"lead-followups-" + (row[1] + 27)}
            onClick={(event) => ui.activate("lead-followups-" + (row[1] + 27), event)}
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
              data-native-key={"lead-followups-" + (row[1] + 28)}
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key={"lead-followups-" + (row[1] + 29)}
              ></path>
            </svg>
            {ui.text("lead-followups-" + (row[1] + 30), "Remind")}
          </button>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("lead-followups-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("lead-followups-" + row[1], "rw")}
        data-l={row[2]}
        data-native-key={"lead-followups-" + row[1]}
        onClick={(event) => ui.activate("lead-followups-" + row[1], event)}
      >
        <td
          className={ui.className("lead-followups-" + (row[1] + 1), "sno")}
          data-native-key={"lead-followups-" + (row[1] + 1)}
        >
          {ui.text("lead-followups-" + (row[1] + 2), row[3])}
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 3)}>
          <b data-native-key={"lead-followups-" + (row[1] + 4)}>{ui.text("lead-followups-" + (row[1] + 5), row[4])}</b>
          <small data-native-key={"lead-followups-" + (row[1] + 6)}>
            {ui.text("lead-followups-" + (row[1] + 7), row[5])}
          </small>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 8)}>
          <span
            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
            data-native-key={"lead-followups-" + (row[1] + 9)}
          >
            <span
              className={ui.className("lead-followups-" + (row[1] + 10), "avt")}
              style={{
                background: "#B8BDB9",
                width: "22px",
                height: "22px",
                fontSize: "8px",
              }}
              data-native-key={"lead-followups-" + (row[1] + 10)}
            >
              {ui.text("lead-followups-" + (row[1] + 11), "?")}
            </span>
            {ui.text("lead-followups-" + (row[1] + 12), "Unassigned")}
          </span>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 13)}>{ui.text("lead-followups-" + (row[1] + 14), "New")}</td>
        <td data-native-key={"lead-followups-" + (row[1] + 15)}>
          {ui.text("lead-followups-" + (row[1] + 16), "Other / to confirm ask on first call")}
          <small data-native-key={"lead-followups-" + (row[1] + 17)}>
            {ui.text("lead-followups-" + (row[1] + 18), "to confirm")}
          </small>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 19)}>
          <span
            className={ui.className("lead-followups-" + (row[1] + 20), "due")}
            data-native-key={"lead-followups-" + (row[1] + 20)}
          >
            {ui.text("lead-followups-" + (row[1] + 21), row[6])}
          </span>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 22)}>
          {ui.text("lead-followups-" + (row[1] + 23), row[7])}
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 24)}>{ui.text("lead-followups-" + (row[1] + 25), "1")}</td>
        <td data-native-key={"lead-followups-" + (row[1] + 26)}></td>
        <td data-native-key={"lead-followups-" + (row[1] + 27)}>
          <button
            className={ui.className("lead-followups-" + (row[1] + 28), "btn sm")}
            data-lrem={row[8]}
            type={"button"}
            data-native-key={"lead-followups-" + (row[1] + 28)}
            onClick={(event) => ui.activate("lead-followups-" + (row[1] + 28), event)}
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
              data-native-key={"lead-followups-" + (row[1] + 29)}
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key={"lead-followups-" + (row[1] + 30)}
              ></path>
            </svg>
            {ui.text("lead-followups-" + (row[1] + 31), "Remind")}
          </button>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("lead-followups-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("lead-followups-" + row[1], "rw")}
        data-l={row[2]}
        data-native-key={"lead-followups-" + row[1]}
        onClick={(event) => ui.activate("lead-followups-" + row[1], event)}
      >
        <td
          className={ui.className("lead-followups-" + (row[1] + 1), "sno")}
          data-native-key={"lead-followups-" + (row[1] + 1)}
        >
          {ui.text("lead-followups-" + (row[1] + 2), row[3])}
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 3)}>
          <b data-native-key={"lead-followups-" + (row[1] + 4)}>{ui.text("lead-followups-" + (row[1] + 5), row[4])}</b>
          <small data-native-key={"lead-followups-" + (row[1] + 6)}>
            {ui.text("lead-followups-" + (row[1] + 7), row[5])}
          </small>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 8)}>
          <span
            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
            data-native-key={"lead-followups-" + (row[1] + 9)}
          >
            <span
              className={ui.className("lead-followups-" + (row[1] + 10), "avt")}
              title={row[6]}
              style={{
                background: row[7],
                width: "22px",
                height: "22px",
                fontSize: "8px",
              }}
              data-native-key={"lead-followups-" + (row[1] + 10)}
            >
              {ui.text("lead-followups-" + (row[1] + 11), row[8])}
            </span>
            {ui.text("lead-followups-" + (row[1] + 12), row[9])}
          </span>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 13)}>
          {ui.text("lead-followups-" + (row[1] + 14), row[10])}
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 15)}>
          {ui.text("lead-followups-" + (row[1] + 16), row[11])}
          <small data-native-key={"lead-followups-" + (row[1] + 17)}>
            {ui.text("lead-followups-" + (row[1] + 18), row[12])}
          </small>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 19)}>
          <span
            className={ui.className("lead-followups-" + (row[1] + 20), "due")}
            data-native-key={"lead-followups-" + (row[1] + 20)}
          >
            {ui.text("lead-followups-" + (row[1] + 21), row[13])}
          </span>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 22)}>
          {ui.text("lead-followups-" + (row[1] + 23), row[14])}
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 24)}>{ui.text("lead-followups-" + (row[1] + 25), "1")}</td>
        <td data-native-key={"lead-followups-" + (row[1] + 26)}></td>
        <td data-native-key={"lead-followups-" + (row[1] + 27)}>
          <button
            className={ui.className("lead-followups-" + (row[1] + 28), "btn sm")}
            data-lrem={row[15]}
            type={"button"}
            data-native-key={"lead-followups-" + (row[1] + 28)}
            onClick={(event) => ui.activate("lead-followups-" + (row[1] + 28), event)}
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
              data-native-key={"lead-followups-" + (row[1] + 29)}
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key={"lead-followups-" + (row[1] + 30)}
              ></path>
            </svg>
            {ui.text("lead-followups-" + (row[1] + 31), "Remind")}
          </button>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("lead-followups-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("lead-followups-" + row[1], "rw")}
        data-l={"L-0434"}
        data-native-key={"lead-followups-" + row[1]}
        onClick={(event) => ui.activate("lead-followups-" + row[1], event)}
      >
        <td
          className={ui.className("lead-followups-" + (row[1] + 1), "sno")}
          data-native-key={"lead-followups-" + (row[1] + 1)}
        >
          {ui.text("lead-followups-" + (row[1] + 2), "28")}
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 3)}>
          <b data-native-key={"lead-followups-" + (row[1] + 4)}>
            {ui.text("lead-followups-" + (row[1] + 5), "Vintage Coffee and Beverages Ltd")}
          </b>
          <small data-native-key={"lead-followups-" + (row[1] + 6)}>
            {ui.text("lead-followups-" + (row[1] + 7), "L-0434 · Mahabubnagar")}
          </small>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 8)}>
          <span
            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
            data-native-key={"lead-followups-" + (row[1] + 9)}
          >
            <span
              className={ui.className("lead-followups-" + (row[1] + 10), "avt")}
              style={{
                background: "#B8BDB9",
                width: "22px",
                height: "22px",
                fontSize: "8px",
              }}
              data-native-key={"lead-followups-" + (row[1] + 10)}
            >
              {ui.text("lead-followups-" + (row[1] + 11), "?")}
            </span>
            {ui.text("lead-followups-" + (row[1] + 12), "Unassigned")}
          </span>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 13)}>
          {ui.text("lead-followups-" + (row[1] + 14), "Contacted")}
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 15)}>
          {ui.text("lead-followups-" + (row[1] + 16), "Furnace oil (FO)")}
          <small data-native-key={"lead-followups-" + (row[1] + 17)}>
            {ui.text("lead-followups-" + (row[1] + 18), "to confirm")}
          </small>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 19)}>
          <span
            className={ui.className("lead-followups-" + (row[1] + 20), "due")}
            data-native-key={"lead-followups-" + (row[1] + 20)}
          >
            {ui.text("lead-followups-" + (row[1] + 21), "06 Dec 2026")}
          </span>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 22)}>
          {ui.text("lead-followups-" + (row[1] + 23), "03 Dec")}
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 24)}>{ui.text("lead-followups-" + (row[1] + 25), "1")}</td>
        <td data-native-key={"lead-followups-" + (row[1] + 26)}></td>
        <td data-native-key={"lead-followups-" + (row[1] + 27)}>
          <button
            className={ui.className("lead-followups-" + (row[1] + 28), "btn sm")}
            data-lrem={"L-0434"}
            type={"button"}
            data-native-key={"lead-followups-" + (row[1] + 28)}
            onClick={(event) => ui.activate("lead-followups-" + (row[1] + 28), event)}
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
              data-native-key={"lead-followups-" + (row[1] + 29)}
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key={"lead-followups-" + (row[1] + 30)}
              ></path>
            </svg>
            {ui.text("lead-followups-" + (row[1] + 31), "Remind")}
          </button>
        </td>
      </tr>
    ),
]

export const renderRectItem4 = [
  (ui, row) => (
    <rect
      key={row[1]}
      x={row[2]}
      y={row[3]}
      width={"7"}
      height={"7"}
      data-native-key={"lead-followups-" + row[1]}
    ></rect>
  ),
]

export const renderPathItem5 = [
  (ui, row) => <path key={row[1]} d={"M3 3v18h18"} data-native-key={"lead-followups-" + row[1]}></path>,
  (ui, row) => (
    <rect
      key={row[1]}
      x={row[2]}
      y={row[3]}
      width={"3"}
      height={row[4]}
      data-native-key={"lead-followups-" + row[1]}
    ></rect>
  ),
]

export const renderDivItem6 = [
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("lead-followups-" + row[1], "kpi")}
      data-native-key={"lead-followups-" + row[1]}
    >
      <div
        className={ui.className("lead-followups-" + (row[1] + 1), "l")}
        data-native-key={"lead-followups-" + (row[1] + 1)}
      >
        {ui.text("lead-followups-" + (row[1] + 2), row[2])}
      </div>
      <div
        className={ui.className("lead-followups-" + (row[1] + 3), "v")}
        data-native-key={"lead-followups-" + (row[1] + 3)}
      >
        {ui.text("lead-followups-" + (row[1] + 4), row[3])}
      </div>
      <div
        className={ui.className("lead-followups-" + (row[1] + 5), "s")}
        data-native-key={"lead-followups-" + (row[1] + 5)}
      >
        {ui.text("lead-followups-" + (row[1] + 6), row[4])}
      </div>
    </div>
  ),
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("lead-followups-" + row[1], "kpi")}
      data-native-key={"lead-followups-" + row[1]}
    >
      <div
        className={ui.className("lead-followups-" + (row[1] + 1), "l")}
        data-native-key={"lead-followups-" + (row[1] + 1)}
      >
        {ui.text("lead-followups-" + (row[1] + 2), "Follow-up overdue")}
      </div>
      <div
        className={ui.className("lead-followups-" + (row[1] + 3), "v")}
        style={{ color: "var(--red)" }}
        data-native-key={"lead-followups-" + (row[1] + 3)}
      >
        {ui.text("lead-followups-" + (row[1] + 4), "7")}
      </div>
      <div
        className={ui.className("lead-followups-" + (row[1] + 5), "s")}
        data-native-key={"lead-followups-" + (row[1] + 5)}
      >
        {ui.text("lead-followups-" + (row[1] + 6), "need a reminder")}
      </div>
    </div>
  ),
]

export const renderButtonItem7 = [
  (ui, row) => (
    <button
      key={row[1]}
      className={ui.className("lead-followups-" + row[1], row[2])}
      data-fu={row[3]}
      type={"button"}
      data-native-key={"lead-followups-" + row[1]}
      onClick={(event) => ui.activate("lead-followups-" + row[1], event)}
    >
      {ui.text("lead-followups-" + (row[1] + 1), row[4])}
    </button>
  ),
]

export const renderTableRow8 = [
  (ui, row) => (
    <tr
      key={row[1]}
      data-native-key={"lead-followups-" + row[1]}
      onClick={(event) => ui.activate("lead-followups-" + row[1], event)}
    >
      <th
        className={ui.className("lead-followups-" + (row[1] + 1), "sno")}
        data-native-key={"lead-followups-" + (row[1] + 1)}
        onClick={(event) => ui.activate("lead-followups-" + (row[1] + 1), event)}
      >
        {ui.text("lead-followups-" + (row[1] + 2), "S.No")}
      </th>
      <th
        data-native-key={"lead-followups-" + (row[1] + 3)}
        onClick={(event) => ui.activate("lead-followups-" + (row[1] + 3), event)}
      >
        {ui.text("lead-followups-" + (row[1] + 4), "Lead")}
      </th>
      <th
        data-native-key={"lead-followups-" + (row[1] + 5)}
        onClick={(event) => ui.activate("lead-followups-" + (row[1] + 5), event)}
      >
        {ui.text("lead-followups-" + (row[1] + 6), "Owner")}
      </th>
      <th
        data-native-key={"lead-followups-" + (row[1] + 7)}
        onClick={(event) => ui.activate("lead-followups-" + (row[1] + 7), event)}
      >
        {ui.text("lead-followups-" + (row[1] + 8), "Stage")}
      </th>
      <th
        data-native-key={"lead-followups-" + (row[1] + 9)}
        onClick={(event) => ui.activate("lead-followups-" + (row[1] + 9), event)}
      >
        {ui.text("lead-followups-" + (row[1] + 10), "Fuel · volume")}
      </th>
      <th
        data-native-key={"lead-followups-" + (row[1] + 11)}
        onClick={(event) => ui.activate("lead-followups-" + (row[1] + 11), event)}
      >
        {ui.text("lead-followups-" + (row[1] + 12), "Next follow-up")}
      </th>
      <th
        data-native-key={"lead-followups-" + (row[1] + 13)}
        onClick={(event) => ui.activate("lead-followups-" + (row[1] + 13), event)}
      >
        {ui.text("lead-followups-" + (row[1] + 14), "Last update")}
      </th>
      <th
        title={"Comments"}
        aria-label={"Comments"}
        style={{ textAlign: "center" }}
        data-native-key={"lead-followups-" + (row[1] + 15)}
        onClick={(event) => ui.activate("lead-followups-" + (row[1] + 15), event)}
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
          data-native-key={"lead-followups-" + (row[1] + 16)}
        >
          <path
            d={"M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"}
            data-native-key={"lead-followups-" + (row[1] + 17)}
          ></path>
        </svg>
      </th>
      <th
        title={"Reminders"}
        aria-label={"Reminders"}
        style={{ textAlign: "center" }}
        data-native-key={"lead-followups-" + (row[1] + 18)}
        onClick={(event) => ui.activate("lead-followups-" + (row[1] + 18), event)}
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
          data-native-key={"lead-followups-" + (row[1] + 19)}
        >
          <path
            d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
            data-native-key={"lead-followups-" + (row[1] + 20)}
          ></path>
        </svg>
      </th>
      <th
        data-native-key={"lead-followups-" + (row[1] + 21)}
        onClick={(event) => ui.activate("lead-followups-" + (row[1] + 21), event)}
      >Actions</th>
    </tr>
  ),
  (ui, row) =>
    ui.visible("lead-followups-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("lead-followups-" + row[1], "rw")}
        data-l={row[2]}
        data-native-key={"lead-followups-" + row[1]}
        onClick={(event) => ui.activate("lead-followups-" + row[1], event)}
      >
        <td
          className={ui.className("lead-followups-" + (row[1] + 1), "sno")}
          data-native-key={"lead-followups-" + (row[1] + 1)}
        >
          {ui.text("lead-followups-" + (row[1] + 2), row[3])}
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 3)}>
          <b data-native-key={"lead-followups-" + (row[1] + 4)}>{ui.text("lead-followups-" + (row[1] + 5), row[4])}</b>
          <small data-native-key={"lead-followups-" + (row[1] + 6)}>
            {ui.text("lead-followups-" + (row[1] + 7), row[5])}
          </small>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 8)}>
          <span
            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
            data-native-key={"lead-followups-" + (row[1] + 9)}
          >
            <span
              className={ui.className("lead-followups-" + (row[1] + 10), "avt")}
              title={row[6]}
              style={{
                background: row[7],
                width: "22px",
                height: "22px",
                fontSize: "8px",
              }}
              data-native-key={"lead-followups-" + (row[1] + 10)}
            >
              {ui.text("lead-followups-" + (row[1] + 11), row[8])}
            </span>
            {ui.text("lead-followups-" + (row[1] + 12), row[9])}
          </span>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 13)}>
          {ui.text("lead-followups-" + (row[1] + 14), row[10])}
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 15)}>
          {ui.text("lead-followups-" + (row[1] + 16), row[11])}
          <small data-native-key={"lead-followups-" + (row[1] + 17)}>
            {ui.text("lead-followups-" + (row[1] + 18), row[12])}
          </small>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 19)}>
          <span
            className={ui.className("lead-followups-" + (row[1] + 20), row[13])}
            data-native-key={"lead-followups-" + (row[1] + 20)}
          >
            {ui.text("lead-followups-" + (row[1] + 21), row[14])}
          </span>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 22)}>
          {ui.text("lead-followups-" + (row[1] + 23), row[15])}
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 24)}>
          {ui.text("lead-followups-" + (row[1] + 25), row[16])}
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 26)}></td>
        <td data-native-key={"lead-followups-" + (row[1] + 27)}>
          <button
            className={ui.className("lead-followups-" + (row[1] + 28), "btn sm")}
            data-lrem={row[17]}
            type={"button"}
            data-native-key={"lead-followups-" + (row[1] + 28)}
            onClick={(event) => ui.activate("lead-followups-" + (row[1] + 28), event)}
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
              data-native-key={"lead-followups-" + (row[1] + 29)}
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key={"lead-followups-" + (row[1] + 30)}
              ></path>
            </svg>
            {ui.text("lead-followups-" + (row[1] + 31), "Remind")}
          </button>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("lead-followups-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("lead-followups-" + row[1], "rw")}
        data-l={"L-0203"}
        data-native-key={"lead-followups-" + row[1]}
        onClick={(event) => ui.activate("lead-followups-" + row[1], event)}
      >
        <td
          className={ui.className("lead-followups-" + (row[1] + 1), "sno")}
          data-native-key={"lead-followups-" + (row[1] + 1)}
        >
          {ui.text("lead-followups-" + (row[1] + 2), "2")}
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 3)}>
          <b data-native-key={"lead-followups-" + (row[1] + 4)}>
            {ui.text("lead-followups-" + (row[1] + 5), "Hyderabad Forgings")}
          </b>
          <small data-native-key={"lead-followups-" + (row[1] + 6)}>
            {ui.text("lead-followups-" + (row[1] + 7), "L-0203 · Balanagar")}
          </small>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 8)}>
          <span
            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
            data-native-key={"lead-followups-" + (row[1] + 9)}
          >
            <span
              className={ui.className("lead-followups-" + (row[1] + 10), "avt")}
              title={"Akshay"}
              style={{
                background: "#A855F7",
                width: "22px",
                height: "22px",
                fontSize: "8px",
              }}
              data-native-key={"lead-followups-" + (row[1] + 10)}
            >
              {ui.text("lead-followups-" + (row[1] + 11), "A")}
            </span>
            {ui.text("lead-followups-" + (row[1] + 12), "Akshay")}
          </span>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 13)}>
          {ui.text("lead-followups-" + (row[1] + 14), "Contacted")}
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 15)}>
          {ui.text("lead-followups-" + (row[1] + 16), "Furnace oil (FO)")}
          <small data-native-key={"lead-followups-" + (row[1] + 17)}>
            {ui.text("lead-followups-" + (row[1] + 18), "30,000 L/month")}
          </small>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 19)}>
          <span
            className={ui.className("lead-followups-" + (row[1] + 20), "due over")}
            data-native-key={"lead-followups-" + (row[1] + 20)}
          >
            {ui.text("lead-followups-" + (row[1] + 21), "29 Nov 2026 · 4 d overdue")}
          </span>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 22)}>
          {ui.text("lead-followups-" + (row[1] + 23), "25 Nov")}
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 24)}></td>
        <td data-native-key={"lead-followups-" + (row[1] + 25)}>{ui.text("lead-followups-" + (row[1] + 26), "1")}</td>
        <td data-native-key={"lead-followups-" + (row[1] + 27)}>
          <button
            className={ui.className("lead-followups-" + (row[1] + 28), "btn sm")}
            data-lrem={"L-0203"}
            type={"button"}
            data-native-key={"lead-followups-" + (row[1] + 28)}
            onClick={(event) => ui.activate("lead-followups-" + (row[1] + 28), event)}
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
              data-native-key={"lead-followups-" + (row[1] + 29)}
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key={"lead-followups-" + (row[1] + 30)}
              ></path>
            </svg>
            {ui.text("lead-followups-" + (row[1] + 31), "Remind")}
          </button>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("lead-followups-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("lead-followups-" + row[1], "rw")}
        data-l={"L-0176"}
        data-native-key={"lead-followups-" + row[1]}
        onClick={(event) => ui.activate("lead-followups-" + row[1], event)}
      >
        <td
          className={ui.className("lead-followups-" + (row[1] + 1), "sno")}
          data-native-key={"lead-followups-" + (row[1] + 1)}
        >
          {ui.text("lead-followups-" + (row[1] + 2), "4")}
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 3)}>
          <b data-native-key={"lead-followups-" + (row[1] + 4)}>
            {ui.text("lead-followups-" + (row[1] + 5), "Bharat Polymers")}
          </b>
          <small data-native-key={"lead-followups-" + (row[1] + 6)}>
            {ui.text("lead-followups-" + (row[1] + 7), "L-0176 · Jeedimetla")}
          </small>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 8)}>
          <span
            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
            data-native-key={"lead-followups-" + (row[1] + 9)}
          >
            <span
              className={ui.className("lead-followups-" + (row[1] + 10), "avt")}
              title={"Ravi Kumar"}
              style={{
                background: "#0F766E",
                width: "22px",
                height: "22px",
                fontSize: "8px",
              }}
              data-native-key={"lead-followups-" + (row[1] + 10)}
            >
              {ui.text("lead-followups-" + (row[1] + 11), "RK")}
            </span>
            {ui.text("lead-followups-" + (row[1] + 12), "Ravi Kumar")}
          </span>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 13)}>
          {ui.text("lead-followups-" + (row[1] + 14), "Contacted")}
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 15)}>
          {ui.text("lead-followups-" + (row[1] + 16), "HSD / diesel")}
          <small data-native-key={"lead-followups-" + (row[1] + 17)}>
            {ui.text("lead-followups-" + (row[1] + 18), "6,000 L/month")}
          </small>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 19)}>
          <span
            className={ui.className("lead-followups-" + (row[1] + 20), "due over")}
            data-native-key={"lead-followups-" + (row[1] + 20)}
          >
            {ui.text("lead-followups-" + (row[1] + 21), "01 Dec 2026 · 2 d overdue")}
          </span>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 22)}>
          {ui.text("lead-followups-" + (row[1] + 23), "03 Dec")}
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 24)}>{ui.text("lead-followups-" + (row[1] + 25), "1")}</td>
        <td data-native-key={"lead-followups-" + (row[1] + 26)}>{ui.text("lead-followups-" + (row[1] + 27), "1")}</td>
        <td data-native-key={"lead-followups-" + (row[1] + 28)}>
          <button
            className={ui.className("lead-followups-" + (row[1] + 29), "btn sm")}
            data-lrem={"L-0176"}
            type={"button"}
            data-native-key={"lead-followups-" + (row[1] + 29)}
            onClick={(event) => ui.activate("lead-followups-" + (row[1] + 29), event)}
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
              data-native-key={"lead-followups-" + (row[1] + 30)}
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key={"lead-followups-" + (row[1] + 31)}
              ></path>
            </svg>
            {ui.text("lead-followups-" + (row[1] + 32), "Remind")}
          </button>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("lead-followups-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("lead-followups-" + row[1], "rw")}
        data-l={row[2]}
        data-native-key={"lead-followups-" + row[1]}
        onClick={(event) => ui.activate("lead-followups-" + row[1], event)}
      >
        <td
          className={ui.className("lead-followups-" + (row[1] + 1), "sno")}
          data-native-key={"lead-followups-" + (row[1] + 1)}
        >
          {ui.text("lead-followups-" + (row[1] + 2), row[3])}
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 3)}>
          <b data-native-key={"lead-followups-" + (row[1] + 4)}>{ui.text("lead-followups-" + (row[1] + 5), row[4])}</b>
          <small data-native-key={"lead-followups-" + (row[1] + 6)}>
            {ui.text("lead-followups-" + (row[1] + 7), row[5])}
          </small>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 8)}>
          <span
            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
            data-native-key={"lead-followups-" + (row[1] + 9)}
          >
            <span
              className={ui.className("lead-followups-" + (row[1] + 10), "avt")}
              title={row[6]}
              style={{
                background: row[7],
                width: "22px",
                height: "22px",
                fontSize: "8px",
              }}
              data-native-key={"lead-followups-" + (row[1] + 10)}
            >
              {ui.text("lead-followups-" + (row[1] + 11), row[8])}
            </span>
            {ui.text("lead-followups-" + (row[1] + 12), row[9])}
          </span>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 13)}>{ui.text("lead-followups-" + (row[1] + 14), "New")}</td>
        <td data-native-key={"lead-followups-" + (row[1] + 15)}>
          {ui.text("lead-followups-" + (row[1] + 16), row[10])}
          <small data-native-key={"lead-followups-" + (row[1] + 17)}>
            {ui.text("lead-followups-" + (row[1] + 18), row[11])}
          </small>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 19)}>
          <span
            className={ui.className("lead-followups-" + (row[1] + 20), row[12])}
            data-native-key={"lead-followups-" + (row[1] + 20)}
          >
            {ui.text("lead-followups-" + (row[1] + 21), row[13])}
          </span>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 22)}>
          {ui.text("lead-followups-" + (row[1] + 23), row[14])}
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 24)}>{ui.text("lead-followups-" + (row[1] + 25), "1")}</td>
        <td data-native-key={"lead-followups-" + (row[1] + 26)}></td>
        <td data-native-key={"lead-followups-" + (row[1] + 27)}>
          <button
            className={ui.className("lead-followups-" + (row[1] + 28), "btn sm")}
            data-lrem={row[15]}
            type={"button"}
            data-native-key={"lead-followups-" + (row[1] + 28)}
            onClick={(event) => ui.activate("lead-followups-" + (row[1] + 28), event)}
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
              data-native-key={"lead-followups-" + (row[1] + 29)}
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key={"lead-followups-" + (row[1] + 30)}
              ></path>
            </svg>
            {ui.text("lead-followups-" + (row[1] + 31), "Remind")}
          </button>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("lead-followups-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("lead-followups-" + row[1], "rw")}
        data-l={row[2]}
        data-native-key={"lead-followups-" + row[1]}
        onClick={(event) => ui.activate("lead-followups-" + row[1], event)}
      >
        <td
          className={ui.className("lead-followups-" + (row[1] + 1), "sno")}
          data-native-key={"lead-followups-" + (row[1] + 1)}
        >
          {ui.text("lead-followups-" + (row[1] + 2), row[3])}
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 3)}>
          <b data-native-key={"lead-followups-" + (row[1] + 4)}>{ui.text("lead-followups-" + (row[1] + 5), row[4])}</b>
          <small data-native-key={"lead-followups-" + (row[1] + 6)}>
            {ui.text("lead-followups-" + (row[1] + 7), row[5])}
          </small>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 8)}>
          <span
            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
            data-native-key={"lead-followups-" + (row[1] + 9)}
          >
            <span
              className={ui.className("lead-followups-" + (row[1] + 10), "avt")}
              title={row[6]}
              style={{
                background: row[7],
                width: "22px",
                height: "22px",
                fontSize: "8px",
              }}
              data-native-key={"lead-followups-" + (row[1] + 10)}
            >
              {ui.text("lead-followups-" + (row[1] + 11), row[8])}
            </span>
            {ui.text("lead-followups-" + (row[1] + 12), row[9])}
          </span>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 13)}>
          {ui.text("lead-followups-" + (row[1] + 14), row[10])}
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 15)}>
          {ui.text("lead-followups-" + (row[1] + 16), row[11])}
          <small data-native-key={"lead-followups-" + (row[1] + 17)}>
            {ui.text("lead-followups-" + (row[1] + 18), row[12])}
          </small>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 19)}>
          <span
            className={ui.className("lead-followups-" + (row[1] + 20), row[13])}
            data-native-key={"lead-followups-" + (row[1] + 20)}
          >
            {ui.text("lead-followups-" + (row[1] + 21), row[14])}
          </span>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 22)}>
          {ui.text("lead-followups-" + (row[1] + 23), row[15])}
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 24)}></td>
        <td data-native-key={"lead-followups-" + (row[1] + 25)}></td>
        <td data-native-key={"lead-followups-" + (row[1] + 26)}>
          <button
            className={ui.className("lead-followups-" + (row[1] + 27), "btn sm")}
            data-lrem={row[16]}
            type={"button"}
            data-native-key={"lead-followups-" + (row[1] + 27)}
            onClick={(event) => ui.activate("lead-followups-" + (row[1] + 27), event)}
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
              data-native-key={"lead-followups-" + (row[1] + 28)}
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key={"lead-followups-" + (row[1] + 29)}
              ></path>
            </svg>
            {ui.text("lead-followups-" + (row[1] + 30), "Remind")}
          </button>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("lead-followups-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("lead-followups-" + row[1], "rw")}
        data-l={row[2]}
        data-native-key={"lead-followups-" + row[1]}
        onClick={(event) => ui.activate("lead-followups-" + row[1], event)}
      >
        <td
          className={ui.className("lead-followups-" + (row[1] + 1), "sno")}
          data-native-key={"lead-followups-" + (row[1] + 1)}
        >
          {ui.text("lead-followups-" + (row[1] + 2), row[3])}
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 3)}>
          <b data-native-key={"lead-followups-" + (row[1] + 4)}>{ui.text("lead-followups-" + (row[1] + 5), row[4])}</b>
          <small data-native-key={"lead-followups-" + (row[1] + 6)}>
            {ui.text("lead-followups-" + (row[1] + 7), row[5])}
          </small>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 8)}>
          <span
            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
            data-native-key={"lead-followups-" + (row[1] + 9)}
          >
            <span
              className={ui.className("lead-followups-" + (row[1] + 10), "avt")}
              style={{
                background: "#B8BDB9",
                width: "22px",
                height: "22px",
                fontSize: "8px",
              }}
              data-native-key={"lead-followups-" + (row[1] + 10)}
            >
              {ui.text("lead-followups-" + (row[1] + 11), "?")}
            </span>
            {ui.text("lead-followups-" + (row[1] + 12), "Unassigned")}
          </span>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 13)}>{ui.text("lead-followups-" + (row[1] + 14), "New")}</td>
        <td data-native-key={"lead-followups-" + (row[1] + 15)}>
          {ui.text("lead-followups-" + (row[1] + 16), "Other / to confirm ask on first call")}
          <small data-native-key={"lead-followups-" + (row[1] + 17)}>
            {ui.text("lead-followups-" + (row[1] + 18), "to confirm")}
          </small>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 19)}>
          <span
            className={ui.className("lead-followups-" + (row[1] + 20), "due")}
            data-native-key={"lead-followups-" + (row[1] + 20)}
          >
            {ui.text("lead-followups-" + (row[1] + 21), row[6])}
          </span>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 22)}>
          {ui.text("lead-followups-" + (row[1] + 23), row[7])}
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 24)}>{ui.text("lead-followups-" + (row[1] + 25), "1")}</td>
        <td data-native-key={"lead-followups-" + (row[1] + 26)}></td>
        <td data-native-key={"lead-followups-" + (row[1] + 27)}>
          <button
            className={ui.className("lead-followups-" + (row[1] + 28), "btn sm")}
            data-lrem={row[8]}
            type={"button"}
            data-native-key={"lead-followups-" + (row[1] + 28)}
            onClick={(event) => ui.activate("lead-followups-" + (row[1] + 28), event)}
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
              data-native-key={"lead-followups-" + (row[1] + 29)}
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key={"lead-followups-" + (row[1] + 30)}
              ></path>
            </svg>
            {ui.text("lead-followups-" + (row[1] + 31), "Remind")}
          </button>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("lead-followups-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("lead-followups-" + row[1], "rw")}
        data-l={row[2]}
        data-native-key={"lead-followups-" + row[1]}
        onClick={(event) => ui.activate("lead-followups-" + row[1], event)}
      >
        <td
          className={ui.className("lead-followups-" + (row[1] + 1), "sno")}
          data-native-key={"lead-followups-" + (row[1] + 1)}
        >
          {ui.text("lead-followups-" + (row[1] + 2), row[3])}
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 3)}>
          <b data-native-key={"lead-followups-" + (row[1] + 4)}>{ui.text("lead-followups-" + (row[1] + 5), row[4])}</b>
          <small data-native-key={"lead-followups-" + (row[1] + 6)}>
            {ui.text("lead-followups-" + (row[1] + 7), row[5])}
          </small>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 8)}>
          <span
            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
            data-native-key={"lead-followups-" + (row[1] + 9)}
          >
            <span
              className={ui.className("lead-followups-" + (row[1] + 10), "avt")}
              title={row[6]}
              style={{
                background: row[7],
                width: "22px",
                height: "22px",
                fontSize: "8px",
              }}
              data-native-key={"lead-followups-" + (row[1] + 10)}
            >
              {ui.text("lead-followups-" + (row[1] + 11), row[8])}
            </span>
            {ui.text("lead-followups-" + (row[1] + 12), row[9])}
          </span>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 13)}>
          {ui.text("lead-followups-" + (row[1] + 14), row[10])}
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 15)}>
          {ui.text("lead-followups-" + (row[1] + 16), row[11])}
          <small data-native-key={"lead-followups-" + (row[1] + 17)}>
            {ui.text("lead-followups-" + (row[1] + 18), row[12])}
          </small>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 19)}>
          <span
            className={ui.className("lead-followups-" + (row[1] + 20), "due")}
            data-native-key={"lead-followups-" + (row[1] + 20)}
          >
            {ui.text("lead-followups-" + (row[1] + 21), row[13])}
          </span>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 22)}>
          {ui.text("lead-followups-" + (row[1] + 23), row[14])}
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 24)}>{ui.text("lead-followups-" + (row[1] + 25), "1")}</td>
        <td data-native-key={"lead-followups-" + (row[1] + 26)}></td>
        <td data-native-key={"lead-followups-" + (row[1] + 27)}>
          <button
            className={ui.className("lead-followups-" + (row[1] + 28), "btn sm")}
            data-lrem={row[15]}
            type={"button"}
            data-native-key={"lead-followups-" + (row[1] + 28)}
            onClick={(event) => ui.activate("lead-followups-" + (row[1] + 28), event)}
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
              data-native-key={"lead-followups-" + (row[1] + 29)}
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key={"lead-followups-" + (row[1] + 30)}
              ></path>
            </svg>
            {ui.text("lead-followups-" + (row[1] + 31), "Remind")}
          </button>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("lead-followups-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("lead-followups-" + row[1], "rw")}
        data-l={"L-0434"}
        data-native-key={"lead-followups-" + row[1]}
        onClick={(event) => ui.activate("lead-followups-" + row[1], event)}
      >
        <td
          className={ui.className("lead-followups-" + (row[1] + 1), "sno")}
          data-native-key={"lead-followups-" + (row[1] + 1)}
        >
          {ui.text("lead-followups-" + (row[1] + 2), "28")}
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 3)}>
          <b data-native-key={"lead-followups-" + (row[1] + 4)}>
            {ui.text("lead-followups-" + (row[1] + 5), "Vintage Coffee and Beverages Ltd")}
          </b>
          <small data-native-key={"lead-followups-" + (row[1] + 6)}>
            {ui.text("lead-followups-" + (row[1] + 7), "L-0434 · Mahabubnagar")}
          </small>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 8)}>
          <span
            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
            data-native-key={"lead-followups-" + (row[1] + 9)}
          >
            <span
              className={ui.className("lead-followups-" + (row[1] + 10), "avt")}
              style={{
                background: "#B8BDB9",
                width: "22px",
                height: "22px",
                fontSize: "8px",
              }}
              data-native-key={"lead-followups-" + (row[1] + 10)}
            >
              {ui.text("lead-followups-" + (row[1] + 11), "?")}
            </span>
            {ui.text("lead-followups-" + (row[1] + 12), "Unassigned")}
          </span>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 13)}>
          {ui.text("lead-followups-" + (row[1] + 14), "Contacted")}
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 15)}>
          {ui.text("lead-followups-" + (row[1] + 16), "Furnace oil (FO)")}
          <small data-native-key={"lead-followups-" + (row[1] + 17)}>
            {ui.text("lead-followups-" + (row[1] + 18), "to confirm")}
          </small>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 19)}>
          <span
            className={ui.className("lead-followups-" + (row[1] + 20), "due")}
            data-native-key={"lead-followups-" + (row[1] + 20)}
          >
            {ui.text("lead-followups-" + (row[1] + 21), "06 Dec 2026")}
          </span>
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 22)}>
          {ui.text("lead-followups-" + (row[1] + 23), "03 Dec")}
        </td>
        <td data-native-key={"lead-followups-" + (row[1] + 24)}>{ui.text("lead-followups-" + (row[1] + 25), "1")}</td>
        <td data-native-key={"lead-followups-" + (row[1] + 26)}></td>
        <td data-native-key={"lead-followups-" + (row[1] + 27)}>
          <button
            className={ui.className("lead-followups-" + (row[1] + 28), "btn sm")}
            data-lrem={"L-0434"}
            type={"button"}
            data-native-key={"lead-followups-" + (row[1] + 28)}
            onClick={(event) => ui.activate("lead-followups-" + (row[1] + 28), event)}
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
              data-native-key={"lead-followups-" + (row[1] + 29)}
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key={"lead-followups-" + (row[1] + 30)}
              ></path>
            </svg>
            {ui.text("lead-followups-" + (row[1] + 31), "Remind")}
          </button>
        </td>
      </tr>
    ),
]
