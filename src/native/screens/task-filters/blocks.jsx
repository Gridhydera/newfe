// Table bodies and other blocks that ui.rows() / ui.boardColumn() read element by element.
// They are plain render functions (not components) so those helpers still see the real <tr>/<div> elements.

export function renderFt(ui) {
  return (
    <div className={ui.className("task-filters-1463", "ft")} data-native-key="task-filters-1463">
      <span className={ui.className("task-filters-1464", "due over")} data-native-key="task-filters-1464">
        <svg
          width={"12"}
          height={"12"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key="task-filters-1465"
        >
          <rect x={"4"} y={"5"} width={"16"} height={"16"} rx={"2"} data-native-key="task-filters-1466"></rect>
          <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-1467"></path>
        </svg>
        {ui.text("task-filters-1468", "02 Dec 2026")}
      </span>
      <span className={ui.className("task-filters-1469", "sp")} data-native-key="task-filters-1469"></span>
      <span className={ui.className("task-filters-1470", "icc")} title={"Comments"} data-native-key="task-filters-1470">
        <svg
          width={"12"}
          height={"12"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key="task-filters-1471"
        >
          <path d={"M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"} data-native-key="task-filters-1472"></path>
        </svg>
        {ui.text("task-filters-1473", "3")}
      </span>
      <span
        className={ui.className("task-filters-1474", "icc bl")}
        title={"Reminders sent"}
        data-native-key="task-filters-1474"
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
          data-native-key="task-filters-1475"
        >
          <path
            d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
            data-native-key="task-filters-1476"
          ></path>
        </svg>
        {ui.text("task-filters-1477", "1")}
      </span>
      <span className={ui.className("task-filters-1478", "avs")} title={"Anil"} data-native-key="task-filters-1478">
        <span
          style={{
            display: "inline-flex",
            marginLeft: "0px",
            borderRadius: "50%",
            boxShadow: "0 0 0 2px #fff",
          }}
          data-native-key="task-filters-1479"
        >
          <span
            className={ui.className("task-filters-1480", "avt")}
            title={"Anil"}
            style={{
              background: "#C2410C",
              width: "22px",
              height: "22px",
              fontSize: "8px",
            }}
            data-native-key="task-filters-1480"
          >
            {ui.text("task-filters-1481", "A")}
          </span>
        </span>
      </span>
    </div>
  )
}

export function renderTc(ui) {
  return (
    <div
      className={ui.className("task-filters-1450", "tc")}
      data-t={"TSK-1851"}
      data-native-key="task-filters-1450"
      onClick={(event) => ui.activate("task-filters-1450", event)}
    >
      <button
        className={ui.className("task-filters-1451", "qb")}
        data-rem={"TSK-1851"}
        title={"Send reminder"}
        type={"button"}
        data-native-key="task-filters-1451"
        onClick={(event) => ui.activate("task-filters-1451", event)}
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
          data-native-key="task-filters-1452"
        >
          <path
            d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
            data-native-key="task-filters-1453"
          ></path>
        </svg>
      </button>
      <div className={ui.className("task-filters-1454", "tt")} data-native-key="task-filters-1454">
        {ui.text("task-filters-1455", "Annapurna Rice Mills – burner trial report")}
      </div>
      <div className={ui.className("task-filters-1456", "mod")} data-native-key="task-filters-1456">
        {ui.text("task-filters-1457", "Modified: 01 Dec 2026")}
      </div>
      <div className={ui.className("task-filters-1458", "mt")} data-native-key="task-filters-1458">
        <span className={ui.className("task-filters-1459", "pr Urgent")} data-native-key="task-filters-1459">
          {ui.text("task-filters-1460", "Urgent")}
        </span>
        <span
          className={ui.className("task-filters-1461", "age")}
          title={"Created 10 Nov 2026"}
          data-native-key="task-filters-1461"
        >
          {ui.text("task-filters-1462", "23 d old")}
        </span>
      </div>
      {renderFt(ui)}
    </div>
  )
}

export function renderTc2(ui) {
  return (
    <div
      className={ui.className("task-filters-1482", "tc")}
      data-t={"TSK-1887"}
      data-native-key="task-filters-1482"
      onClick={(event) => ui.activate("task-filters-1482", event)}
    >
      <button
        className={ui.className("task-filters-1483", "qb")}
        data-rem={"TSK-1887"}
        title={"Send reminder"}
        type={"button"}
        data-native-key="task-filters-1483"
        onClick={(event) => ui.activate("task-filters-1483", event)}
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
          data-native-key="task-filters-1484"
        >
          <path
            d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
            data-native-key="task-filters-1485"
          ></path>
        </svg>
      </button>
      <div className={ui.className("task-filters-1486", "tt")} data-native-key="task-filters-1486">
        {ui.text("task-filters-1487", "Sri Venkateswara Industries – share site photos with design")}
      </div>
      <div className={ui.className("task-filters-1488", "mod")} data-native-key="task-filters-1488">
        {ui.text("task-filters-1489", "Modified: 03 Dec 2026")}
      </div>
      <div className={ui.className("task-filters-1490", "mt")} data-native-key="task-filters-1490">
        <span className={ui.className("task-filters-1491", "pr Low")} data-native-key="task-filters-1491">
          {ui.text("task-filters-1492", "Low")}
        </span>
        <span
          className={ui.className("task-filters-1493", "age")}
          title={"Created 03 Dec 2026"}
          data-native-key="task-filters-1493"
        >
          {ui.text("task-filters-1494", "0 d old")}
        </span>
      </div>
      <div className={ui.className("task-filters-1495", "ft")} data-native-key="task-filters-1495">
        <span className={ui.className("task-filters-1496", "due")} data-native-key="task-filters-1496">
          <svg
            width={"12"}
            height={"12"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            data-native-key="task-filters-1497"
          >
            <rect x={"4"} y={"5"} width={"16"} height={"16"} rx={"2"} data-native-key="task-filters-1498"></rect>
            <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-1499"></path>
          </svg>
          {ui.text("task-filters-1500", "04 Dec 2026")}
        </span>
        <span className={ui.className("task-filters-1501", "sp")} data-native-key="task-filters-1501"></span>
        <span className={ui.className("task-filters-1502", "avs")} title={"Anil"} data-native-key="task-filters-1502">
          <span
            style={{
              display: "inline-flex",
              marginLeft: "0px",
              borderRadius: "50%",
              boxShadow: "0 0 0 2px #fff",
            }}
            data-native-key="task-filters-1503"
          >
            <span
              className={ui.className("task-filters-1504", "avt")}
              title={"Anil"}
              style={{
                background: "#C2410C",
                width: "22px",
                height: "22px",
                fontSize: "8px",
              }}
              data-native-key="task-filters-1504"
            >
              {ui.text("task-filters-1505", "A")}
            </span>
          </span>
        </span>
      </div>
    </div>
  )
}

export function renderTc3(ui) {
  return (
    <div
      className={ui.className("task-filters-1506", "tc")}
      data-t={"TSK-1702"}
      data-native-key="task-filters-1506"
      onClick={(event) => ui.activate("task-filters-1506", event)}
    >
      <button
        className={ui.className("task-filters-1507", "qb")}
        data-rem={"TSK-1702"}
        title={"Send reminder"}
        type={"button"}
        data-native-key="task-filters-1507"
        onClick={(event) => ui.activate("task-filters-1507", event)}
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
          data-native-key="task-filters-1508"
        >
          <path
            d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
            data-native-key="task-filters-1509"
          ></path>
        </svg>
      </button>
      <div className={ui.className("task-filters-1510", "tt")} data-native-key="task-filters-1510">
        {ui.text("task-filters-1511", "Krupa Tiffin Centre – manifold installation")}
      </div>
      <div className={ui.className("task-filters-1512", "mod")} data-native-key="task-filters-1512">
        {ui.text("task-filters-1513", "Modified: 27 Nov 2026")}
      </div>
      <div className={ui.className("task-filters-1514", "mt")} data-native-key="task-filters-1514">
        <span className={ui.className("task-filters-1515", "pr High")} data-native-key="task-filters-1515">
          {ui.text("task-filters-1516", "High")}
        </span>
        <span
          className={ui.className("task-filters-1517", "age old")}
          title={"Created 27 Jun 2026"}
          data-native-key="task-filters-1517"
        >
          {ui.text("task-filters-1518", "159 d old")}
        </span>
      </div>
      <div className={ui.className("task-filters-1519", "ft")} data-native-key="task-filters-1519">
        <span className={ui.className("task-filters-1520", "due")} data-native-key="task-filters-1520">
          <svg
            width={"12"}
            height={"12"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            data-native-key="task-filters-1521"
          >
            <rect x={"4"} y={"5"} width={"16"} height={"16"} rx={"2"} data-native-key="task-filters-1522"></rect>
            <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-1523"></path>
          </svg>
          {ui.text("task-filters-1524", "08 Dec 2026")}
        </span>
        <span className={ui.className("task-filters-1525", "sp")} data-native-key="task-filters-1525"></span>
        <span
          className={ui.className("task-filters-1526", "avs")}
          title={"Naveen Kumar S"}
          data-native-key="task-filters-1526"
        >
          <span
            style={{
              display: "inline-flex",
              marginLeft: "0px",
              borderRadius: "50%",
              boxShadow: "0 0 0 2px #fff",
            }}
            data-native-key="task-filters-1527"
          >
            <span
              className={ui.className("task-filters-1528", "avt")}
              title={"Naveen Kumar S"}
              style={{
                background: "#6B5BD6",
                width: "22px",
                height: "22px",
                fontSize: "8px",
              }}
              data-native-key="task-filters-1528"
            >
              {ui.text("task-filters-1529", "NK")}
            </span>
          </span>
        </span>
      </div>
    </div>
  )
}
