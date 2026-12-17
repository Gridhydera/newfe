// Row renderers for this screen. Each entry in data.json is [variant, keyBase, ...values]:
// `variant` picks the layout below, `keyBase` is the ui key of the row's first element and
// the remaining values fill the cells. Keys are kept identical to the original design.
// These are plain render functions (not components) on purpose: ui.rows() reads the rows' children.

export const renderRectItem1 = [
  (ui, row) => (
    <rect key={row[1]} x={row[2]} y={row[3]} width={"7"} height={"7"} data-native-key={"tasks-list-" + row[1]}></rect>
  ),
]

export const renderPathItem2 = [
  (ui, row) => <path key={row[1]} d={"M3 3v18h18"} data-native-key={"tasks-list-" + row[1]}></path>,
  (ui, row) => (
    <rect
      key={row[1]}
      x={row[2]}
      y={row[3]}
      width={"3"}
      height={row[4]}
      data-native-key={"tasks-list-" + row[1]}
    ></rect>
  ),
]

export const renderOption3 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"tasks-list-" + row[1]}>
      {ui.text("tasks-list-" + (row[1] + 1), row[2])}
    </option>
  ),
  (ui, row) => (
    <option key={row[1]} data-native-key={"tasks-list-" + row[1]}>
      {ui.text("tasks-list-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderOption4 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"tasks-list-" + row[1]}>
      {ui.text("tasks-list-" + (row[1] + 1), row[2])}
    </option>
  ),
  (ui, row) => (
    <option key={row[1]} data-native-key={"tasks-list-" + row[1]}>
      {ui.text("tasks-list-" + (row[1] + 1), "More than 30 days")}
    </option>
  ),
]

export const renderButtonItem5 = [
  (ui, row) => (
    <button
      key={row[1]}
      className={ui.className("tasks-list-" + row[1], "pc")}
      data-pri={row[2]}
      type={"button"}
      data-native-key={"tasks-list-" + row[1]}
      onClick={(event) => ui.activate("tasks-list-" + row[1], event)}
    >
      <i style={{ background: row[3] }} data-native-key={"tasks-list-" + (row[1] + 1)}></i>
      {ui.text("tasks-list-" + (row[1] + 2), row[4])}
    </button>
  ),
]

export const renderTableRow6 = [
  (ui, row) => (
    <tr
      key={row[1]}
      data-native-key={"tasks-list-" + row[1]}
      onClick={(event) => ui.activate("tasks-list-" + row[1], event)}
    >
      <th
        style={{ width: "34px" }}
        data-native-key={"tasks-list-" + (row[1] + 1)}
        onClick={(event) => ui.activate("tasks-list-" + (row[1] + 1), event)}
      >
        <input
          type={"checkbox"}
          id={"selall"}
          data-native-key={"tasks-list-" + (row[1] + 2)}
          checked={ui.checked("tasks-list-" + (row[1] + 2), false)}
          onChange={(event) => ui.change("tasks-list-" + (row[1] + 2), event.target.checked, event)}
        />
      </th>
      <th
        data-native-key={"tasks-list-" + (row[1] + 3)}
        onClick={(event) => ui.activate("tasks-list-" + (row[1] + 3), event)}
      >
        {ui.text("tasks-list-" + (row[1] + 4), "Task")}
      </th>
      <th
        className={ui.className("tasks-list-" + (row[1] + 5), "s")}
        data-s={"pri"}
        data-native-key={"tasks-list-" + (row[1] + 5)}
        onClick={(event) => ui.activate("tasks-list-" + (row[1] + 5), event)}
      >
        {ui.text("tasks-list-" + (row[1] + 6), "Priority")}
      </th>
      <th
        className={ui.className("tasks-list-" + (row[1] + 7), "s")}
        data-s={"a"}
        data-native-key={"tasks-list-" + (row[1] + 7)}
        onClick={(event) => ui.activate("tasks-list-" + (row[1] + 7), event)}
      >
        {ui.text("tasks-list-" + (row[1] + 8), "Assignee")}
      </th>
      <th
        className={ui.className("tasks-list-" + (row[1] + 9), "s")}
        data-s={"age"}
        data-native-key={"tasks-list-" + (row[1] + 9)}
        onClick={(event) => ui.activate("tasks-list-" + (row[1] + 9), event)}
      >
        {ui.text("tasks-list-" + (row[1] + 10), "Age")}
      </th>
      <th
        className={ui.className("tasks-list-" + (row[1] + 11), "s")}
        data-s={"due"}
        data-native-key={"tasks-list-" + (row[1] + 11)}
        onClick={(event) => ui.activate("tasks-list-" + (row[1] + 11), event)}
      >
        {ui.text("tasks-list-" + (row[1] + 12), "Due ↑")}
      </th>
      <th
        data-native-key={"tasks-list-" + (row[1] + 13)}
        onClick={(event) => ui.activate("tasks-list-" + (row[1] + 13), event)}
      >
        {ui.text("tasks-list-" + (row[1] + 14), "Status")}
      </th>
      <th
        title={"Comments"}
        data-native-key={"tasks-list-" + (row[1] + 15)}
        onClick={(event) => ui.activate("tasks-list-" + (row[1] + 15), event)}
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
          data-native-key={"tasks-list-" + (row[1] + 16)}
        >
          <path
            d={"M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"}
            data-native-key={"tasks-list-" + (row[1] + 17)}
          ></path>
        </svg>
      </th>
      <th
        title={"Reminders"}
        data-native-key={"tasks-list-" + (row[1] + 18)}
        onClick={(event) => ui.activate("tasks-list-" + (row[1] + 18), event)}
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
          data-native-key={"tasks-list-" + (row[1] + 19)}
        >
          <path
            d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
            data-native-key={"tasks-list-" + (row[1] + 20)}
          ></path>
        </svg>
      </th>
      <th
        data-native-key={"tasks-list-" + (row[1] + 21)}
        onClick={(event) => ui.activate("tasks-list-" + (row[1] + 21), event)}
      ></th>
    </tr>
  ),
  (ui, row) =>
    ui.visible("tasks-list-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("tasks-list-" + row[1], "rw")}
        data-t={"TSK-1902"}
        data-native-key={"tasks-list-" + row[1]}
        onClick={(event) => ui.activate("tasks-list-" + row[1], event)}
      >
        <td data-native-key={"tasks-list-" + (row[1] + 1)}>
          <input
            type={"checkbox"}
            className={ui.className("tasks-list-" + (row[1] + 2), "rs")}
            data-native-key={"tasks-list-" + (row[1] + 2)}
            checked={ui.checked("tasks-list-" + (row[1] + 2), false)}
            onChange={(event) => ui.change("tasks-list-" + (row[1] + 2), event.target.checked, event)}
          />
        </td>
        <td data-native-key={"tasks-list-" + (row[1] + 3)}>
          <b data-native-key={"tasks-list-" + (row[1] + 4)}>
            {ui.text("tasks-list-" + (row[1] + 5), "Dwarka Tiffins, Lakdi-ka-pul – 19 kg cylinder trial")}
          </b>
          <small data-native-key={"tasks-list-" + (row[1] + 6)}>
            {ui.text("tasks-list-" + (row[1] + 7), "TSK-1902 · Dwarka Tiffins")}
          </small>
        </td>
        <td data-native-key={"tasks-list-" + (row[1] + 8)}>
          <span
            className={ui.className("tasks-list-" + (row[1] + 9), "pr High")}
            data-native-key={"tasks-list-" + (row[1] + 9)}
          >
            {ui.text("tasks-list-" + (row[1] + 10), "High")}
          </span>
        </td>
        <td data-native-key={"tasks-list-" + (row[1] + 11)}>
          <span
            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
            data-native-key={"tasks-list-" + (row[1] + 12)}
          >
            <span
              className={ui.className("tasks-list-" + (row[1] + 13), "avs")}
              title={"Sneha Verma"}
              data-native-key={"tasks-list-" + (row[1] + 13)}
            >
              <span
                style={{
                  display: "inline-flex",
                  marginLeft: "0px",
                  borderRadius: "50%",
                  boxShadow: "0 0 0 2px #fff",
                }}
                data-native-key={"tasks-list-" + (row[1] + 14)}
              >
                <span
                  className={ui.className("tasks-list-" + (row[1] + 15), "avt")}
                  title={"Sneha Verma"}
                  style={{
                    background: "#3B82F6",
                    width: "22px",
                    height: "22px",
                    fontSize: "8px",
                  }}
                  data-native-key={"tasks-list-" + (row[1] + 15)}
                >
                  {ui.text("tasks-list-" + (row[1] + 16), "SV")}
                </span>
              </span>
            </span>
            <span style={{ marginLeft: "7px" }} data-native-key={"tasks-list-" + (row[1] + 17)}>
              {ui.text("tasks-list-" + (row[1] + 18), "Sneha Verma")}
            </span>
          </span>
        </td>
        <td data-native-key={"tasks-list-" + (row[1] + 19)}>
          <span
            className={ui.className("tasks-list-" + (row[1] + 20), "age old")}
            data-native-key={"tasks-list-" + (row[1] + 20)}
          >
            {ui.text("tasks-list-" + (row[1] + 21), "48 d")}
          </span>
        </td>
        <td data-native-key={"tasks-list-" + (row[1] + 22)}>
          <span
            className={ui.className("tasks-list-" + (row[1] + 23), "due over")}
            data-native-key={"tasks-list-" + (row[1] + 23)}
          >
            {ui.text("tasks-list-" + (row[1] + 24), "28 Nov 2026 · 5 d late")}
          </span>
        </td>
        <td data-native-key={"tasks-list-" + (row[1] + 25)}>{ui.text("tasks-list-" + (row[1] + 26), "To-Do")}</td>
        <td data-native-key={"tasks-list-" + (row[1] + 27)}>{ui.text("tasks-list-" + (row[1] + 28), "1")}</td>
        <td data-native-key={"tasks-list-" + (row[1] + 29)}>{ui.text("tasks-list-" + (row[1] + 30), "1")}</td>
        <td data-native-key={"tasks-list-" + (row[1] + 31)}>
          <button
            className={ui.className("tasks-list-" + (row[1] + 32), "btn sm")}
            data-rem={"TSK-1902"}
            type={"button"}
            data-native-key={"tasks-list-" + (row[1] + 32)}
            onClick={(event) => ui.activate("tasks-list-" + (row[1] + 32), event)}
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
              data-native-key={"tasks-list-" + (row[1] + 33)}
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key={"tasks-list-" + (row[1] + 34)}
              ></path>
            </svg>
            {ui.text("tasks-list-" + (row[1] + 35), "Remind")}
          </button>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("tasks-list-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("tasks-list-" + row[1], "rw")}
        data-t={row[2]}
        data-native-key={"tasks-list-" + row[1]}
        onClick={(event) => ui.activate("tasks-list-" + row[1], event)}
      >
        <td data-native-key={"tasks-list-" + (row[1] + 1)}>
          <input
            type={"checkbox"}
            className={ui.className("tasks-list-" + (row[1] + 2), "rs")}
            data-native-key={"tasks-list-" + (row[1] + 2)}
            checked={ui.checked("tasks-list-" + (row[1] + 2), false)}
            onChange={(event) => ui.change("tasks-list-" + (row[1] + 2), event.target.checked, event)}
          />
        </td>
        <td data-native-key={"tasks-list-" + (row[1] + 3)}>
          <b data-native-key={"tasks-list-" + (row[1] + 4)}>{ui.text("tasks-list-" + (row[1] + 5), row[3])}</b>
          <small data-native-key={"tasks-list-" + (row[1] + 6)}>{ui.text("tasks-list-" + (row[1] + 7), row[4])}</small>
        </td>
        <td data-native-key={"tasks-list-" + (row[1] + 8)}>
          <span
            className={ui.className("tasks-list-" + (row[1] + 9), row[5])}
            data-native-key={"tasks-list-" + (row[1] + 9)}
          >
            {ui.text("tasks-list-" + (row[1] + 10), row[6])}
          </span>
        </td>
        <td data-native-key={"tasks-list-" + (row[1] + 11)}>
          <span
            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
            data-native-key={"tasks-list-" + (row[1] + 12)}
          >
            <span
              className={ui.className("tasks-list-" + (row[1] + 13), "avs")}
              title={row[7]}
              data-native-key={"tasks-list-" + (row[1] + 13)}
            >
              <span
                style={{
                  display: "inline-flex",
                  marginLeft: "0px",
                  borderRadius: "50%",
                  boxShadow: "0 0 0 2px #fff",
                }}
                data-native-key={"tasks-list-" + (row[1] + 14)}
              >
                <span
                  className={ui.className("tasks-list-" + (row[1] + 15), "avt")}
                  title={row[8]}
                  style={{
                    background: row[9],
                    width: "22px",
                    height: "22px",
                    fontSize: "8px",
                  }}
                  data-native-key={"tasks-list-" + (row[1] + 15)}
                >
                  {ui.text("tasks-list-" + (row[1] + 16), row[10])}
                </span>
              </span>
            </span>
            <span style={{ marginLeft: "7px" }} data-native-key={"tasks-list-" + (row[1] + 17)}>
              {ui.text("tasks-list-" + (row[1] + 18), row[11])}
            </span>
          </span>
        </td>
        <td data-native-key={"tasks-list-" + (row[1] + 19)}>
          <span
            className={ui.className("tasks-list-" + (row[1] + 20), row[12])}
            data-native-key={"tasks-list-" + (row[1] + 20)}
          >
            {ui.text("tasks-list-" + (row[1] + 21), row[13])}
          </span>
        </td>
        <td data-native-key={"tasks-list-" + (row[1] + 22)}>
          <span
            className={ui.className("tasks-list-" + (row[1] + 23), row[14])}
            data-native-key={"tasks-list-" + (row[1] + 23)}
          >
            {ui.text("tasks-list-" + (row[1] + 24), row[15])}
          </span>
        </td>
        <td data-native-key={"tasks-list-" + (row[1] + 25)}>{ui.text("tasks-list-" + (row[1] + 26), row[16])}</td>
        <td data-native-key={"tasks-list-" + (row[1] + 27)}></td>
        <td data-native-key={"tasks-list-" + (row[1] + 28)}></td>
        <td data-native-key={"tasks-list-" + (row[1] + 29)}>
          <button
            className={ui.className("tasks-list-" + (row[1] + 30), "btn sm")}
            data-rem={row[17]}
            type={"button"}
            data-native-key={"tasks-list-" + (row[1] + 30)}
            onClick={(event) => ui.activate("tasks-list-" + (row[1] + 30), event)}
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
              data-native-key={"tasks-list-" + (row[1] + 31)}
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key={"tasks-list-" + (row[1] + 32)}
              ></path>
            </svg>
            {ui.text("tasks-list-" + (row[1] + 33), "Remind")}
          </button>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("tasks-list-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("tasks-list-" + row[1], "rw")}
        data-t={row[2]}
        data-native-key={"tasks-list-" + row[1]}
        onClick={(event) => ui.activate("tasks-list-" + row[1], event)}
      >
        <td data-native-key={"tasks-list-" + (row[1] + 1)}>
          <input
            type={"checkbox"}
            className={ui.className("tasks-list-" + (row[1] + 2), "rs")}
            data-native-key={"tasks-list-" + (row[1] + 2)}
            checked={ui.checked("tasks-list-" + (row[1] + 2), false)}
            onChange={(event) => ui.change("tasks-list-" + (row[1] + 2), event.target.checked, event)}
          />
        </td>
        <td data-native-key={"tasks-list-" + (row[1] + 3)}>
          <b data-native-key={"tasks-list-" + (row[1] + 4)}>{ui.text("tasks-list-" + (row[1] + 5), row[3])}</b>
          <small data-native-key={"tasks-list-" + (row[1] + 6)}>{ui.text("tasks-list-" + (row[1] + 7), row[4])}</small>
        </td>
        <td data-native-key={"tasks-list-" + (row[1] + 8)}>
          <span
            className={ui.className("tasks-list-" + (row[1] + 9), "pr Urgent")}
            data-native-key={"tasks-list-" + (row[1] + 9)}
          >
            {ui.text("tasks-list-" + (row[1] + 10), "Urgent")}
          </span>
        </td>
        <td data-native-key={"tasks-list-" + (row[1] + 11)}>
          <span
            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
            data-native-key={"tasks-list-" + (row[1] + 12)}
          >
            <span
              className={ui.className("tasks-list-" + (row[1] + 13), "avs")}
              title={row[5]}
              data-native-key={"tasks-list-" + (row[1] + 13)}
            >
              <span
                style={{
                  display: "inline-flex",
                  marginLeft: "0px",
                  borderRadius: "50%",
                  boxShadow: "0 0 0 2px #fff",
                }}
                data-native-key={"tasks-list-" + (row[1] + 14)}
              >
                <span
                  className={ui.className("tasks-list-" + (row[1] + 15), "avt")}
                  title={row[6]}
                  style={{
                    background: row[7],
                    width: "22px",
                    height: "22px",
                    fontSize: "8px",
                  }}
                  data-native-key={"tasks-list-" + (row[1] + 15)}
                >
                  {ui.text("tasks-list-" + (row[1] + 16), row[8])}
                </span>
              </span>
            </span>
            <span style={{ marginLeft: "7px" }} data-native-key={"tasks-list-" + (row[1] + 17)}>
              {ui.text("tasks-list-" + (row[1] + 18), row[9])}
            </span>
          </span>
        </td>
        <td data-native-key={"tasks-list-" + (row[1] + 19)}>
          <span
            className={ui.className("tasks-list-" + (row[1] + 20), "age")}
            data-native-key={"tasks-list-" + (row[1] + 20)}
          >
            {ui.text("tasks-list-" + (row[1] + 21), row[10])}
          </span>
        </td>
        <td data-native-key={"tasks-list-" + (row[1] + 22)}>
          <span
            className={ui.className("tasks-list-" + (row[1] + 23), row[11])}
            data-native-key={"tasks-list-" + (row[1] + 23)}
          >
            {ui.text("tasks-list-" + (row[1] + 24), row[12])}
          </span>
        </td>
        <td data-native-key={"tasks-list-" + (row[1] + 25)}>{ui.text("tasks-list-" + (row[1] + 26), row[13])}</td>
        <td data-native-key={"tasks-list-" + (row[1] + 27)}>{ui.text("tasks-list-" + (row[1] + 28), "3")}</td>
        <td data-native-key={"tasks-list-" + (row[1] + 29)}>{ui.text("tasks-list-" + (row[1] + 30), "1")}</td>
        <td data-native-key={"tasks-list-" + (row[1] + 31)}>
          <button
            className={ui.className("tasks-list-" + (row[1] + 32), "btn sm")}
            data-rem={row[14]}
            type={"button"}
            data-native-key={"tasks-list-" + (row[1] + 32)}
            onClick={(event) => ui.activate("tasks-list-" + (row[1] + 32), event)}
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
              data-native-key={"tasks-list-" + (row[1] + 33)}
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key={"tasks-list-" + (row[1] + 34)}
              ></path>
            </svg>
            {ui.text("tasks-list-" + (row[1] + 35), "Remind")}
          </button>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("tasks-list-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("tasks-list-" + row[1], "rw")}
        data-t={"TSK-1866"}
        data-native-key={"tasks-list-" + row[1]}
        onClick={(event) => ui.activate("tasks-list-" + row[1], event)}
      >
        <td data-native-key={"tasks-list-" + (row[1] + 1)}>
          <input
            type={"checkbox"}
            className={ui.className("tasks-list-" + (row[1] + 2), "rs")}
            data-native-key={"tasks-list-" + (row[1] + 2)}
            checked={ui.checked("tasks-list-" + (row[1] + 2), false)}
            onChange={(event) => ui.change("tasks-list-" + (row[1] + 2), event.target.checked, event)}
          />
        </td>
        <td data-native-key={"tasks-list-" + (row[1] + 3)}>
          <b data-native-key={"tasks-list-" + (row[1] + 4)}>
            {ui.text("tasks-list-" + (row[1] + 5), "Site survey – Bharat Polymers, Jeedimetla")}
          </b>
          <small data-native-key={"tasks-list-" + (row[1] + 6)}>
            {ui.text("tasks-list-" + (row[1] + 7), "TSK-1866 · Bharat Polymers")}
          </small>
        </td>
        <td data-native-key={"tasks-list-" + (row[1] + 8)}>
          <span
            className={ui.className("tasks-list-" + (row[1] + 9), "pr High")}
            data-native-key={"tasks-list-" + (row[1] + 9)}
          >
            {ui.text("tasks-list-" + (row[1] + 10), "High")}
          </span>
        </td>
        <td data-native-key={"tasks-list-" + (row[1] + 11)}>
          <span
            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
            data-native-key={"tasks-list-" + (row[1] + 12)}
          >
            <span
              className={ui.className("tasks-list-" + (row[1] + 13), "avs")}
              title={"Ravi Kumar"}
              data-native-key={"tasks-list-" + (row[1] + 13)}
            >
              <span
                style={{
                  display: "inline-flex",
                  marginLeft: "0px",
                  borderRadius: "50%",
                  boxShadow: "0 0 0 2px #fff",
                }}
                data-native-key={"tasks-list-" + (row[1] + 14)}
              >
                <span
                  className={ui.className("tasks-list-" + (row[1] + 15), "avt")}
                  title={"Ravi Kumar"}
                  style={{
                    background: "#0F766E",
                    width: "22px",
                    height: "22px",
                    fontSize: "8px",
                  }}
                  data-native-key={"tasks-list-" + (row[1] + 15)}
                >
                  {ui.text("tasks-list-" + (row[1] + 16), "RK")}
                </span>
              </span>
            </span>
            <span style={{ marginLeft: "7px" }} data-native-key={"tasks-list-" + (row[1] + 17)}>
              {ui.text("tasks-list-" + (row[1] + 18), "Ravi Kumar")}
            </span>
          </span>
        </td>
        <td data-native-key={"tasks-list-" + (row[1] + 19)}>
          <span
            className={ui.className("tasks-list-" + (row[1] + 20), "age")}
            data-native-key={"tasks-list-" + (row[1] + 20)}
          >
            {ui.text("tasks-list-" + (row[1] + 21), "13 d")}
          </span>
        </td>
        <td data-native-key={"tasks-list-" + (row[1] + 22)}>
          <span
            className={ui.className("tasks-list-" + (row[1] + 23), "due")}
            data-native-key={"tasks-list-" + (row[1] + 23)}
          >
            {ui.text("tasks-list-" + (row[1] + 24), "03 Dec 2026")}
          </span>
        </td>
        <td data-native-key={"tasks-list-" + (row[1] + 25)}>{ui.text("tasks-list-" + (row[1] + 26), "To-Do")}</td>
        <td data-native-key={"tasks-list-" + (row[1] + 27)}>{ui.text("tasks-list-" + (row[1] + 28), "1")}</td>
        <td data-native-key={"tasks-list-" + (row[1] + 29)}></td>
        <td data-native-key={"tasks-list-" + (row[1] + 30)}>
          <button
            className={ui.className("tasks-list-" + (row[1] + 31), "btn sm")}
            data-rem={"TSK-1866"}
            type={"button"}
            data-native-key={"tasks-list-" + (row[1] + 31)}
            onClick={(event) => ui.activate("tasks-list-" + (row[1] + 31), event)}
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
              data-native-key={"tasks-list-" + (row[1] + 32)}
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key={"tasks-list-" + (row[1] + 33)}
              ></path>
            </svg>
            {ui.text("tasks-list-" + (row[1] + 34), "Remind")}
          </button>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("tasks-list-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("tasks-list-" + row[1], "rw")}
        data-t={row[2]}
        data-native-key={"tasks-list-" + row[1]}
        onClick={(event) => ui.activate("tasks-list-" + row[1], event)}
      >
        <td data-native-key={"tasks-list-" + (row[1] + 1)}>
          <input
            type={"checkbox"}
            className={ui.className("tasks-list-" + (row[1] + 2), "rs")}
            data-native-key={"tasks-list-" + (row[1] + 2)}
            checked={ui.checked("tasks-list-" + (row[1] + 2), false)}
            onChange={(event) => ui.change("tasks-list-" + (row[1] + 2), event.target.checked, event)}
          />
        </td>
        <td data-native-key={"tasks-list-" + (row[1] + 3)}>
          <b data-native-key={"tasks-list-" + (row[1] + 4)}>{ui.text("tasks-list-" + (row[1] + 5), row[3])}</b>
          <small data-native-key={"tasks-list-" + (row[1] + 6)}>{ui.text("tasks-list-" + (row[1] + 7), row[4])}</small>
        </td>
        <td data-native-key={"tasks-list-" + (row[1] + 8)}>
          <span
            className={ui.className("tasks-list-" + (row[1] + 9), row[5])}
            data-native-key={"tasks-list-" + (row[1] + 9)}
          >
            {ui.text("tasks-list-" + (row[1] + 10), row[6])}
          </span>
        </td>
        <td data-native-key={"tasks-list-" + (row[1] + 11)}>
          <span
            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
            data-native-key={"tasks-list-" + (row[1] + 12)}
          >
            <span
              className={ui.className("tasks-list-" + (row[1] + 13), "avs")}
              title={row[7]}
              data-native-key={"tasks-list-" + (row[1] + 13)}
            >
              <span
                style={{
                  display: "inline-flex",
                  marginLeft: "0px",
                  borderRadius: "50%",
                  boxShadow: "0 0 0 2px #fff",
                }}
                data-native-key={"tasks-list-" + (row[1] + 14)}
              >
                <span
                  className={ui.className("tasks-list-" + (row[1] + 15), "avt")}
                  title={row[8]}
                  style={{
                    background: row[9],
                    width: "22px",
                    height: "22px",
                    fontSize: "8px",
                  }}
                  data-native-key={"tasks-list-" + (row[1] + 15)}
                >
                  {ui.text("tasks-list-" + (row[1] + 16), row[10])}
                </span>
              </span>
            </span>
            <span style={{ marginLeft: "7px" }} data-native-key={"tasks-list-" + (row[1] + 17)}>
              {ui.text("tasks-list-" + (row[1] + 18), row[11])}
            </span>
          </span>
        </td>
        <td data-native-key={"tasks-list-" + (row[1] + 19)}>
          <span
            className={ui.className("tasks-list-" + (row[1] + 20), "age")}
            data-native-key={"tasks-list-" + (row[1] + 20)}
          >
            {ui.text("tasks-list-" + (row[1] + 21), row[12])}
          </span>
        </td>
        <td data-native-key={"tasks-list-" + (row[1] + 22)}>
          <span
            className={ui.className("tasks-list-" + (row[1] + 23), "due")}
            data-native-key={"tasks-list-" + (row[1] + 23)}
          >
            {ui.text("tasks-list-" + (row[1] + 24), row[13])}
          </span>
        </td>
        <td data-native-key={"tasks-list-" + (row[1] + 25)}>{ui.text("tasks-list-" + (row[1] + 26), row[14])}</td>
        <td data-native-key={"tasks-list-" + (row[1] + 27)}></td>
        <td data-native-key={"tasks-list-" + (row[1] + 28)}></td>
        <td data-native-key={"tasks-list-" + (row[1] + 29)}>
          <button
            className={ui.className("tasks-list-" + (row[1] + 30), "btn sm")}
            data-rem={row[15]}
            type={"button"}
            data-native-key={"tasks-list-" + (row[1] + 30)}
            onClick={(event) => ui.activate("tasks-list-" + (row[1] + 30), event)}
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
              data-native-key={"tasks-list-" + (row[1] + 31)}
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key={"tasks-list-" + (row[1] + 32)}
              ></path>
            </svg>
            {ui.text("tasks-list-" + (row[1] + 33), "Remind")}
          </button>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("tasks-list-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("tasks-list-" + row[1], "rw")}
        data-t={"TSK-1702"}
        data-native-key={"tasks-list-" + row[1]}
        onClick={(event) => ui.activate("tasks-list-" + row[1], event)}
      >
        <td data-native-key={"tasks-list-" + (row[1] + 1)}>
          <input
            type={"checkbox"}
            className={ui.className("tasks-list-" + (row[1] + 2), "rs")}
            data-native-key={"tasks-list-" + (row[1] + 2)}
            checked={ui.checked("tasks-list-" + (row[1] + 2), false)}
            onChange={(event) => ui.change("tasks-list-" + (row[1] + 2), event.target.checked, event)}
          />
        </td>
        <td data-native-key={"tasks-list-" + (row[1] + 3)}>
          <b data-native-key={"tasks-list-" + (row[1] + 4)}>
            {ui.text("tasks-list-" + (row[1] + 5), "Krupa Tiffin Centre – manifold installation")}
          </b>
          <small data-native-key={"tasks-list-" + (row[1] + 6)}>
            {ui.text("tasks-list-" + (row[1] + 7), "TSK-1702 · Krupa Tiffin Centre")}
          </small>
        </td>
        <td data-native-key={"tasks-list-" + (row[1] + 8)}>
          <span
            className={ui.className("tasks-list-" + (row[1] + 9), "pr High")}
            data-native-key={"tasks-list-" + (row[1] + 9)}
          >
            {ui.text("tasks-list-" + (row[1] + 10), "High")}
          </span>
        </td>
        <td data-native-key={"tasks-list-" + (row[1] + 11)}>
          <span
            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
            data-native-key={"tasks-list-" + (row[1] + 12)}
          >
            <span
              className={ui.className("tasks-list-" + (row[1] + 13), "avs")}
              title={"Naveen Kumar S"}
              data-native-key={"tasks-list-" + (row[1] + 13)}
            >
              <span
                style={{
                  display: "inline-flex",
                  marginLeft: "0px",
                  borderRadius: "50%",
                  boxShadow: "0 0 0 2px #fff",
                }}
                data-native-key={"tasks-list-" + (row[1] + 14)}
              >
                <span
                  className={ui.className("tasks-list-" + (row[1] + 15), "avt")}
                  title={"Naveen Kumar S"}
                  style={{
                    background: "#6B5BD6",
                    width: "22px",
                    height: "22px",
                    fontSize: "8px",
                  }}
                  data-native-key={"tasks-list-" + (row[1] + 15)}
                >
                  {ui.text("tasks-list-" + (row[1] + 16), "NK")}
                </span>
              </span>
            </span>
            <span style={{ marginLeft: "7px" }} data-native-key={"tasks-list-" + (row[1] + 17)}>
              {ui.text("tasks-list-" + (row[1] + 18), "Naveen Kumar S")}
            </span>
          </span>
        </td>
        <td data-native-key={"tasks-list-" + (row[1] + 19)}>
          <span
            className={ui.className("tasks-list-" + (row[1] + 20), "age old")}
            data-native-key={"tasks-list-" + (row[1] + 20)}
          >
            {ui.text("tasks-list-" + (row[1] + 21), "159 d")}
          </span>
        </td>
        <td data-native-key={"tasks-list-" + (row[1] + 22)}>
          <span
            className={ui.className("tasks-list-" + (row[1] + 23), "due")}
            data-native-key={"tasks-list-" + (row[1] + 23)}
          >
            {ui.text("tasks-list-" + (row[1] + 24), "08 Dec 2026")}
          </span>
        </td>
        <td data-native-key={"tasks-list-" + (row[1] + 25)}>{ui.text("tasks-list-" + (row[1] + 26), "In Progress")}</td>
        <td data-native-key={"tasks-list-" + (row[1] + 27)}></td>
        <td data-native-key={"tasks-list-" + (row[1] + 28)}></td>
        <td data-native-key={"tasks-list-" + (row[1] + 29)}>
          <button
            className={ui.className("tasks-list-" + (row[1] + 30), "btn sm")}
            data-rem={"TSK-1702"}
            type={"button"}
            data-native-key={"tasks-list-" + (row[1] + 30)}
            onClick={(event) => ui.activate("tasks-list-" + (row[1] + 30), event)}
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
              data-native-key={"tasks-list-" + (row[1] + 31)}
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key={"tasks-list-" + (row[1] + 32)}
              ></path>
            </svg>
            {ui.text("tasks-list-" + (row[1] + 33), "Remind")}
          </button>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("tasks-list-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("tasks-list-" + row[1], "rw")}
        data-t={row[2]}
        data-native-key={"tasks-list-" + row[1]}
        onClick={(event) => ui.activate("tasks-list-" + row[1], event)}
      >
        <td data-native-key={"tasks-list-" + (row[1] + 1)}></td>
        <td data-native-key={"tasks-list-" + (row[1] + 2)}>
          <b data-native-key={"tasks-list-" + (row[1] + 3)}>{ui.text("tasks-list-" + (row[1] + 4), row[3])}</b>
          <small data-native-key={"tasks-list-" + (row[1] + 5)}>{ui.text("tasks-list-" + (row[1] + 6), row[4])}</small>
        </td>
        <td data-native-key={"tasks-list-" + (row[1] + 7)}>
          <span
            className={ui.className("tasks-list-" + (row[1] + 8), row[5])}
            data-native-key={"tasks-list-" + (row[1] + 8)}
          >
            {ui.text("tasks-list-" + (row[1] + 9), row[6])}
          </span>
        </td>
        <td data-native-key={"tasks-list-" + (row[1] + 10)}>
          <span
            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
            data-native-key={"tasks-list-" + (row[1] + 11)}
          >
            <span
              className={ui.className("tasks-list-" + (row[1] + 12), "avs")}
              title={row[7]}
              data-native-key={"tasks-list-" + (row[1] + 12)}
            >
              <span
                style={{
                  display: "inline-flex",
                  marginLeft: "0px",
                  borderRadius: "50%",
                  boxShadow: "0 0 0 2px #fff",
                }}
                data-native-key={"tasks-list-" + (row[1] + 13)}
              >
                <span
                  className={ui.className("tasks-list-" + (row[1] + 14), "avt")}
                  title={row[8]}
                  style={{
                    background: row[9],
                    width: "22px",
                    height: "22px",
                    fontSize: "8px",
                  }}
                  data-native-key={"tasks-list-" + (row[1] + 14)}
                >
                  {ui.text("tasks-list-" + (row[1] + 15), row[10])}
                </span>
              </span>
            </span>
            <span style={{ marginLeft: "7px" }} data-native-key={"tasks-list-" + (row[1] + 16)}>
              {ui.text("tasks-list-" + (row[1] + 17), row[11])}
            </span>
          </span>
        </td>
        <td data-native-key={"tasks-list-" + (row[1] + 18)}>
          <span
            className={ui.className("tasks-list-" + (row[1] + 19), "note")}
            data-native-key={"tasks-list-" + (row[1] + 19)}
          >
            {ui.text("tasks-list-" + (row[1] + 20), "—")}
          </span>
        </td>
        <td data-native-key={"tasks-list-" + (row[1] + 21)}>
          <span
            className={ui.className("tasks-list-" + (row[1] + 22), "due")}
            data-native-key={"tasks-list-" + (row[1] + 22)}
          >
            {ui.text("tasks-list-" + (row[1] + 23), row[12])}
          </span>
        </td>
        <td data-native-key={"tasks-list-" + (row[1] + 24)}>{ui.text("tasks-list-" + (row[1] + 25), "Done")}</td>
        <td data-native-key={"tasks-list-" + (row[1] + 26)}></td>
        <td data-native-key={"tasks-list-" + (row[1] + 27)}></td>
        <td data-native-key={"tasks-list-" + (row[1] + 28)}></td>
      </tr>
    ),
]
