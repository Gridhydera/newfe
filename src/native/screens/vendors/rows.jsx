// Row renderers for this screen. Each entry in data.json is [variant, keyBase, ...values]:
// `variant` picks the layout below, `keyBase` is the ui key of the row's first element and
// the remaining values fill the cells. Keys are kept identical to the original design.
// These are plain render functions (not components) on purpose: ui.rows() reads the rows' children.

export const renderRectItem1 = [
  (ui, row) => (
    <rect key={row[1]} x={row[2]} y={row[3]} width={"7"} height={"7"} data-native-key={"vendors-" + row[1]}></rect>
  ),
]

export const renderPathItem2 = [
  (ui, row) => <path key={row[1]} d={"M3 3v18h18"} data-native-key={"vendors-" + row[1]}></path>,
  (ui, row) => (
    <rect key={row[1]} x={row[2]} y={row[3]} width={"3"} height={row[4]} data-native-key={"vendors-" + row[1]}></rect>
  ),
]

export const renderOption3 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"vendors-" + row[1]}>
      {ui.text("vendors-" + (row[1] + 1), row[2])}
    </option>
  ),
  (ui, row) => (
    <option key={row[1]} data-native-key={"vendors-" + row[1]}>
      {ui.text("vendors-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderOption4 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"vendors-" + row[1]}>
      {ui.text("vendors-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderRectItem5 = [
  (ui, row) => (
    <rect key={row[1]} x={row[2]} y={row[3]} width={"7"} height={"7"} data-native-key={"vendors-" + row[1]}></rect>
  ),
]

export const renderHeaderCell6 = [
  (ui, row) => (
    <th
      key={row[1]}
      className={ui.className("vendors-" + row[1], row[2])}
      tabIndex={"0"}
      title={row[3]}
      aria-sort={"none"}
      data-native-key={"vendors-" + row[1]}
      onClick={(event) => ui.activate("vendors-" + row[1], event)}
    >
      {ui.text("vendors-" + (row[1] + 1), row[4])}
      <span className={ui.className("vendors-" + (row[1] + 2), "mk")} data-native-key={"vendors-" + (row[1] + 2)}>
        {ui.text("vendors-" + (row[1] + 3), row[5])}
      </span>
    </th>
  ),
  (ui, row) => (
    <th
      key={row[1]}
      className={ui.className("vendors-" + row[1], "gs-h")}
      tabIndex={"0"}
      title={row[2]}
      aria-sort={"none"}
      data-native-key={"vendors-" + row[1]}
      onClick={(event) => ui.activate("vendors-" + row[1], event)}
    >
      {ui.text("vendors-" + (row[1] + 1), row[3])}
    </th>
  ),
  (ui, row) => (
    <th
      key={row[1]}
      data-native-key={"vendors-" + row[1]}
      onClick={(event) => ui.activate("vendors-" + row[1], event)}
    ></th>
  ),
]

export const renderCell7 = [
  (ui, row) => (
    <td key={row[1]} style={{ minWidth: "260px" }} data-native-key={"vendors-" + row[1]}>
      <select
        className={ui.className("vendors-" + (row[1] + 1), "select")}
        data-native-key={"vendors-" + (row[1] + 1)}
        value={ui.value("vendors-" + (row[1] + 1), "▼ Select item / service — all 928 items")}
        onChange={(event) => ui.change("vendors-" + (row[1] + 1), event.target.value, event)}
      >
        <option data-native-key={"vendors-" + (row[1] + 2)}>
          {ui.text("vendors-" + (row[1] + 3), "▼ Select item / service — all 928 items")}
        </option>
        <optgroup
          label={"Cylinders & LPG › LPG cylinders (filled & empty, 2–47.5 kg, 425 kg) (19)"}
          data-native-key={"vendors-" + (row[1] + 4)}
        >
          <option data-native-key={"vendors-" + (row[1] + 5)}>
            {ui.text("vendors-" + (row[1] + 6), "19 KG FILLED HP GAS RAZOR")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 7)}>
            {ui.text("vendors-" + (row[1] + 8), "19 Kg Flame Plus")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 9)}>
            {ui.text("vendors-" + (row[1] + 10), "19Kg Empty HP Cylinder")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 11)}>
            {ui.text("vendors-" + (row[1] + 12), "19Kg LPG")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 13)}>
            {ui.text("vendors-" + (row[1] + 14), "2 KG  FTL FILLED")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 15)}>
            {ui.text("vendors-" + (row[1] + 16), "2 KG REFILL FILLED")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 17)}>
            {ui.text("vendors-" + (row[1] + 18), "2kg Filled LPG Cylinder")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 19)}>
            {ui.text("vendors-" + (row[1] + 20), "2Kg LPG Cylinder")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 21)}>
            {ui.text("vendors-" + (row[1] + 22), "35Kg LPG Cylinder")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 23)}>
            {ui.text("vendors-" + (row[1] + 24), "425 KGS IN 450 FILLED LPG CYL")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 25)}>
            {ui.text("vendors-" + (row[1] + 26), "425KG FILLED HP GAS FLAME PLUS")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 27)}>
            {ui.text("vendors-" + (row[1] + 28), "425Kg Flameplus SUMO Cylinder")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 29)}>
            {ui.text("vendors-" + (row[1] + 30), "425Kg LPG Cylinder")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 31)}>
            {ui.text("vendors-" + (row[1] + 32), "47.5Kg LPG Cylinder")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 33)}>
            {ui.text("vendors-" + (row[1] + 34), "5KG CYLINDER BLUE (NON DOM)FUL")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 35)}>
            {ui.text("vendors-" + (row[1] + 36), "5Kg Empty")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 37)}>
            {ui.text("vendors-" + (row[1] + 38), "5kg LPG Cylinder")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 39)}>
            {ui.text("vendors-" + (row[1] + 40), "5Kg ND New Connection")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 41)}>
            {ui.text("vendors-" + (row[1] + 42), "Dummy 19 Kg Cylinder")}
          </option>
        </optgroup>
        <optgroup
          label={"Cylinders & LPG › Bulk LPG, propane & industrial gases (4)"}
          data-native-key={"vendors-" + (row[1] + 43)}
        >
          <option data-native-key={"vendors-" + (row[1] + 44)}>
            {ui.text("vendors-" + (row[1] + 45), "Bulk Propane")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 46)}>{ui.text("vendors-" + (row[1] + 47), "LPG")}</option>
          <option data-native-key={"vendors-" + (row[1] + 48)}>
            {ui.text("vendors-" + (row[1] + 49), "Nitrogen Cylinders")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 50)}>
            {ui.text("vendors-" + (row[1] + 51), "Razor Metal Cutting Gas")}
          </option>
        </optgroup>
        <optgroup
          label={"Cylinders & LPG › Bulk storage, tanks & tankers (4)"}
          data-native-key={"vendors-" + (row[1] + 52)}
        >
          <option data-native-key={"vendors-" + (row[1] + 53)}>
            {ui.text(
              "vendors-" + (row[1] + 54),
              "19.8 MT (45.3m3) Propane Road Tanker with mounting on Primover - CA 1.0mm",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 55)}>
            {ui.text("vendors-" + (row[1] + 56), "LPG Bullet Tank - 28213.66 kg")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 57)}>
            {ui.text("vendors-" + (row[1] + 58), "LPG Bullet Tank :  47022.77 kg LPG Tank")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 59)}>
            {ui.text("vendors-" + (row[1] + 60), "LPG Shed")}
          </option>
        </optgroup>
        <optgroup label={"Cylinders & LPG › Hoses, adaptors & pipes (7)"} data-native-key={"vendors-" + (row[1] + 61)}>
          <option data-native-key={"vendors-" + (row[1] + 62)}>
            {ui.text("vendors-" + (row[1] + 63), "20mm ID 1.2 Meter LPG Hose meets EN BS  4089 Type D")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 64)}>
            {ui.text("vendors-" + (row[1] + 65), "3/4'' LPG Hose")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 66)}>
            {ui.text("vendors-" + (row[1] + 67), "3/8 unreduced pressure LPG adapter")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 68)}>
            {ui.text("vendors-" + (row[1] + 69), "7/8 unreduced pressure LPG adapter")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 70)}>
            {ui.text("vendors-" + (row[1] + 71), "Copper pipe for Domestic LPG")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 72)}>
            {ui.text("vendors-" + (row[1] + 73), "LPG Adaptor")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 74)}>
            {ui.text("vendors-" + (row[1] + 75), "SS316 3/8 inch LPG Hose Pipe")}
          </option>
        </optgroup>
        <optgroup
          label={"Cylinders & LPG › Pressure reducing stations (5)"}
          data-native-key={"vendors-" + (row[1] + 76)}
        >
          <option data-native-key={"vendors-" + (row[1] + 77)}>
            {ui.text(
              "vendors-" + (row[1] + 78),
              "Pressure Reducing Station up to 150 kg/hr  with Standby (L&T) for LPG",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 79)}>
            {ui.text("vendors-" + (row[1] + 80), "Pressure Reducing Station up to 150 kg/hr  with Standby for LPG")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 81)}>
            {ui.text(
              "vendors-" + (row[1] + 82),
              "Pressure Reducing Station up to 250 kg/hr  with Standby (L&T) for LPG",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 83)}>
            {ui.text("vendors-" + (row[1] + 84), "Pressure Reducing Station up to 30 kg/hr for LPG")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 85)}>
            {ui.text(
              "vendors-" + (row[1] + 86),
              "Pressure Reducing Station up to 500 kg/hr  with Standby (L&T) for LPG",
            )}
          </option>
        </optgroup>
        <optgroup
          label={"Cylinders & LPG › Liquid off-take & vaporiser units (5)"}
          data-native-key={"vendors-" + (row[1] + 87)}
        >
          <option data-native-key={"vendors-" + (row[1] + 88)}>
            {ui.text(
              "vendors-" + (row[1] + 89),
              "FlowRight mini Plug & Use Self Standing Stationary LPG Liquid Off Take System Nos (FRMAA-430)",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 90)}>
            {ui.text(
              "vendors-" + (row[1] + 91),
              "FlowRight mini Plug & Use Self Standing Stationary LPG Liquid Off Take System Nos (FRMAA-6630)",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 92)}>
            {ui.text(
              "vendors-" + (row[1] + 93),
              "FlowRight mini-AA Plug & Use Self Standing Stationary LPG Liquid Off Take System (FRMAA-515)",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 94)}>
            {ui.text(
              "vendors-" + (row[1] + 95),
              "FlowRight mini-FDAA Plug & Use Self Standing Stationary LPG Liquid Off Take System (FRMFDAA-7750)",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 96)}>
            {ui.text("vendors-" + (row[1] + 97), "LPG VAPOURISER MINIVAP 30KG/HR")}
          </option>
        </optgroup>
        <optgroup label={"Cylinders & LPG › Filtration & liquid trap (4)"} data-native-key={"vendors-" + (row[1] + 98)}>
          <option data-native-key={"vendors-" + (row[1] + 99)}>
            {ui.text("vendors-" + (row[1] + 100), "LPG GAS FILTRATION SYSTEMS - FILTRATION LEVEL: 0.01 MICRON")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 101)}>
            {ui.text("vendors-" + (row[1] + 102), "LPG GAS FILTRATION SYSTEMS - FILTRATION LEVEL: 0.1 TO 0.2 MICRON")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 103)}>
            {ui.text("vendors-" + (row[1] + 104), "LPG GAS FILTRATION SYSTEMS - FILTRATION LEVEL: 05 TO 10 MICRON")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 105)}>
            {ui.text("vendors-" + (row[1] + 106), "LPG Liquid Trap")}
          </option>
        </optgroup>
        <optgroup
          label={"Cylinders & LPG › Cylinder handling (dock, stacker) (2)"}
          data-native-key={"vendors-" + (row[1] + 107)}
        >
          <option data-native-key={"vendors-" + (row[1] + 108)}>
            {ui.text(
              "vendors-" + (row[1] + 109),
              "Elevating Dock for loading and unloading ofLPG 425/450 kg cylinders",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 110)}>
            {ui.text(
              "vendors-" + (row[1] + 111),
              "Manual Stacker for loading and unloading ofLPG 425/450 kg cylinders",
            )}
          </option>
        </optgroup>
        <optgroup
          label={"Cylinders & LPG › Deposits, recoveries & returns (8)"}
          data-native-key={"vendors-" + (row[1] + 112)}
        >
          <option data-native-key={"vendors-" + (row[1] + 113)}>
            {ui.text("vendors-" + (row[1] + 114), "Cylinder Deposit")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 115)}>
            {ui.text("vendors-" + (row[1] + 116), "DEF RETURN LPG IN 19 KG CYL")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 117)}>
            {ui.text("vendors-" + (row[1] + 118), "DEF RETURN LPG IN 35 KG CYL")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 119)}>
            {ui.text("vendors-" + (row[1] + 120), "DEF RETURN LPG IN 425 KG CYL")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 121)}>
            {ui.text("vendors-" + (row[1] + 122), "DEF RETURN LPG IN 425 KG FLAMEPLUS CYL")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 123)}>
            {ui.text("vendors-" + (row[1] + 124), "DEF RETURN LPG IN 47.5 KG CYL")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 125)}>
            {ui.text("vendors-" + (row[1] + 126), "RECOVERY FOR CAPS SHORTAGE")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 127)}>
            {ui.text("vendors-" + (row[1] + 128), "STANDARD RECOVERY 19 KG CYLINDER")}
          </option>
        </optgroup>
        <optgroup
          label={"Vaporisers › Manifold + vaporiser packages (2)"}
          data-native-key={"vendors-" + (row[1] + 129)}
        >
          <option data-native-key={"vendors-" + (row[1] + 130)}>
            {ui.text(
              "vendors-" + (row[1] + 131),
              "2+2 Cyl Manifold with Ambient Air Vaporizer 15Kg/hr with Stand by regulation",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 132)}>
            {ui.text(
              "vendors-" + (row[1] + 133),
              "4 Cyl Manifold with Ambient Air Vaporizer 30Kg/hr with Stand by regulation & OPSO",
            )}
          </option>
        </optgroup>
        <optgroup label={"Vaporisers › Heaterless / indirect-heated (3)"} data-native-key={"vendors-" + (row[1] + 134)}>
          <option data-native-key={"vendors-" + (row[1] + 135)}>
            {ui.text("vendors-" + (row[1] + 136), "Vapo Right Heaterless Type  LPG Vaporiser 150 Kg/hr")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 137)}>
            {ui.text("vendors-" + (row[1] + 138), "Vapo Right Heaterless Type  LPG Vaporiser 250 Kg/hr")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 139)}>
            {ui.text(
              "vendors-" + (row[1] + 140),
              "VapoRight (HLHWPE) - Heater-less, indirect heated LPG/Propane Vaporizer",
            )}
          </option>
        </optgroup>
        <optgroup label={"Vaporisers › Forced-draft ambient air (12)"} data-native-key={"vendors-" + (row[1] + 141)}>
          <option data-native-key={"vendors-" + (row[1] + 142)}>
            {ui.text("vendors-" + (row[1] + 143), "Forced Draft Ambient Air LPG Vaporizer 150 kg/hr")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 144)}>
            {ui.text(
              "vendors-" + (row[1] + 145),
              "Forced Draft Ambient Air LPG Vaporizer 200 kg/hr with standby Forced draft fan (Dual Fan)",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 146)}>
            {ui.text("vendors-" + (row[1] + 147), "Forced Draft Ambient Air Vaporizer 100Kg/hr")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 148)}>
            {ui.text("vendors-" + (row[1] + 149), "Forced Draft Ambient Air Vaporizer 10Kg/hr")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 150)}>
            {ui.text("vendors-" + (row[1] + 151), "Forced Draft Ambient Air Vaporizer 250Kg/hr")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 152)}>
            {ui.text("vendors-" + (row[1] + 153), "Forced Draft Ambient Air Vaporizer 30Kg/hr")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 154)}>
            {ui.text("vendors-" + (row[1] + 155), "Forced Draft Ambient Air Vaporizer 50Kg/hr")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 156)}>
            {ui.text("vendors-" + (row[1] + 157), "Forced Draft Ambient Air Vaporizer 65Kg/hr")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 158)}>
            {ui.text(
              "vendors-" + (row[1] + 159),
              "VapoRight FAA Forced Draft Ambient Air LPG  Vaporizer250 kg/hr with Standby Forced Draft  fan(Dual fan)",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 160)}>
            {ui.text(
              "vendors-" + (row[1] + 161),
              "VapoRight FAA Forced Draft Ambient Air LPG Vaporizer250 kg/hr with Standby Forced Draft fan",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 162)}>
            {ui.text("vendors-" + (row[1] + 163), "VapoRight FDAA Forced Draft Ambient Air LPG Vaporizer 150 kg/hr")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 164)}>
            {ui.text("vendors-" + (row[1] + 165), "VapoRight FDAA Forced Draft Ambient Air LPG Vaporizer 50 kg/hr")}
          </option>
        </optgroup>
        <optgroup label={"Vaporisers › Hot-water bath type (11)"} data-native-key={"vendors-" + (row[1] + 166)}>
          <option data-native-key={"vendors-" + (row[1] + 167)}>
            {ui.text(
              "vendors-" + (row[1] + 168),
              "Add on for FlowRight mini - 60 kg/hr Water  Bath Compact Vaporizer as standby",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 169)}>
            {ui.text("vendors-" + (row[1] + 170), "Vapo Right WB Classic Hot Water Bath Type  LPG Vaporiser 150 Kg/hr")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 171)}>
            {ui.text("vendors-" + (row[1] + 172), "Vapo Right WB Classic Hot Water Bath Type  LPG Vaporiser 250 Kg/hr")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 173)}>
            {ui.text("vendors-" + (row[1] + 174), "VapoRight WB Hot Water Bath Type LPG Vaporiser 300 Kg/hr")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 175)}>
            {ui.text("vendors-" + (row[1] + 176), "VapoRight WBC Compact Hot Water Bath Type LPG Vaporiser 100 Kg/hr")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 177)}>
            {ui.text("vendors-" + (row[1] + 178), "VapoRight WBC Compact Hot Water Bath Type LPG Vaporiser 150 Kg/hr")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 179)}>
            {ui.text("vendors-" + (row[1] + 180), "VapoRight WBC Compact Hot Water Bath Type LPG Vaporiser 30 Kg/hr")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 181)}>
            {ui.text("vendors-" + (row[1] + 182), "VapoRight WBC Compact Hot Water Bath Type LPG Vaporiser 50 Kg/hr")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 183)}>
            {ui.text("vendors-" + (row[1] + 184), "VapoRight WBC Compact Water Bath Vaporizer 60 Kg/hr")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 185)}>
            {ui.text("vendors-" + (row[1] + 186), "VapoRight WBC Hot Water Bath Type LPG Vaporiser 150 Kg/hr")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 187)}>
            {ui.text("vendors-" + (row[1] + 188), "VapoRight WBC Hot Water Bath Type LPG Vaporiser 200 Kg/hr")}
          </option>
        </optgroup>
        <optgroup label={"Vaporisers › LOT & mini vaporisers (2)"} data-native-key={"vendors-" + (row[1] + 189)}>
          <option data-native-key={"vendors-" + (row[1] + 190)}>
            {ui.text("vendors-" + (row[1] + 191), "LPG Lot Gas  Vaporizer 250Kg -Ultra Model")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 192)}>
            {ui.text("vendors-" + (row[1] + 193), "LPG LOT Gas Vaporizer")}
          </option>
        </optgroup>
        <optgroup label={"Vaporisers › Ambient air (natural draft) (2)"} data-native-key={"vendors-" + (row[1] + 194)}>
          <option data-native-key={"vendors-" + (row[1] + 195)}>
            {ui.text("vendors-" + (row[1] + 196), "Ambient Air Vaporizer 15Kg/hr")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 197)}>
            {ui.text("vendors-" + (row[1] + 198), "VapoRight AA Ambient Air LPG Vaporizer 30 kg/hr")}
          </option>
        </optgroup>
        <optgroup
          label={"Vaporisers › Other vaporisers (by capacity) (2)"}
          data-native-key={"vendors-" + (row[1] + 199)}
        >
          <option data-native-key={"vendors-" + (row[1] + 200)}>
            {ui.text("vendors-" + (row[1] + 201), "Vaporiser 10 Kg/hr")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 202)}>
            {ui.text("vendors-" + (row[1] + 203), "Vaporizer - 30 kg/hr")}
          </option>
        </optgroup>
        <optgroup
          label={"Burners › Burner regulation (pressure train per burner) (7)"}
          data-native-key={"vendors-" + (row[1] + 204)}
        >
          <option data-native-key={"vendors-" + (row[1] + 205)}>
            {ui.text("vendors-" + (row[1] + 206), "Burner Regulation 25MM upto 100 kg/hr with OPSO & Liquid Trap")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 207)}>
            {ui.text("vendors-" + (row[1] + 208), "Burner Regulation 50MM upto 300 kg/hr with OPSO & Liquid Trap")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 209)}>
            {ui.text("vendors-" + (row[1] + 210), "Burner Regulation with Safety shut off valve")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 211)}>
            {ui.text("vendors-" + (row[1] + 212), "Burner Regulation with Safety shut off valve  100MM")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 213)}>
            {ui.text("vendors-" + (row[1] + 214), "Burner Regulation with Safety shut off valve 80MM")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 215)}>
            {ui.text("vendors-" + (row[1] + 216), "Burner Regulation with Slam shut off valve 50MM")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 217)}>
            {ui.text("vendors-" + (row[1] + 218), "Vanaz Burner Regulation 25MM upto 100 kg/hr with Liquid Trap")}
          </option>
        </optgroup>
        <optgroup
          label={"Burners › Burner controllers, monitors & panels (5)"}
          data-native-key={"vendors-" + (row[1] + 219)}
        >
          <option data-native-key={"vendors-" + (row[1] + 220)}>
            {ui.text("vendors-" + (row[1] + 221), "Burner Monitor Controller")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 222)}>
            {ui.text("vendors-" + (row[1] + 223), "Burner Sequence Controller")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 224)}>
            {ui.text("vendors-" + (row[1] + 225), "Control Panel Board for Burner")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 226)}>
            {ui.text(
              "vendors-" + (row[1] + 227),
              "Control Panel for the Burner with Honeywell PID Controller & Burner controller",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 228)}>
            {ui.text("vendors-" + (row[1] + 229), "GAS BURNER SEQUENCE CONTROLLER")}
          </option>
        </optgroup>
        <optgroup
          label={"Burners › Packaged boiler (burner separate) (1)"}
          data-native-key={"vendors-" + (row[1] + 230)}
        >
          <option data-native-key={"vendors-" + (row[1] + 231)}>
            {ui.text(
              "vendors-" + (row[1] + 232),
              "Forbes Marshall Make Modular 4 TPH LPG Fired Boiler without burner, 10.5 Kg/cm2 (g)",
            )}
          </option>
        </optgroup>
        <optgroup
          label={"Burners › Modulating burners for TFH / hot-water boilers (8)"}
          data-native-key={"vendors-" + (row[1] + 233)}
        >
          <option data-native-key={"vendors-" + (row[1] + 234)}>
            {ui.text("vendors-" + (row[1] + 235), "Dual Block Burner – BI-3X # 2500 KW, Dual Fuel LDO/Gas for DM50")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 236)}>
            {ui.text("vendors-" + (row[1] + 237), "E-RS/M BLU modulating gas burner  for Thermic Fluid Heater")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 238)}>
            {ui.text(
              "vendors-" + (row[1] + 239),
              "E-RS/M BLU modulating gas burner for Thermic Fluid Heater 500/ KW/hr (Min)",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 240)}>
            {ui.text("vendors-" + (row[1] + 241), "Modulating gas burner for 10,00,000K cal Thermic fluid heater")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 242)}>
            {ui.text("vendors-" + (row[1] + 243), "Modulating gas burner for 15,00,000K cal Hot Water Boiler")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 244)}>
            {ui.text("vendors-" + (row[1] + 245), "Modulating gas burner for 15,00,000K cal Thermic fluid heater")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 246)}>
            {ui.text("vendors-" + (row[1] + 247), "Modulating gas burner for 20,00,000K cal Thermic fluid heater")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 248)}>
            {ui.text("vendors-" + (row[1] + 249), "Modulating gas burner for 30,00,000K cal Thermic fluid heater")}
          </option>
        </optgroup>
        <optgroup label={"Burners › Kiln & open-flame burners (3)"} data-native-key={"vendors-" + (row[1] + 250)}>
          <option data-native-key={"vendors-" + (row[1] + 251)}>
            {ui.text("vendors-" + (row[1] + 252), "Linofire burner")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 253)}>
            {ui.text("vendors-" + (row[1] + 254), "REKO-NxT-SIK-FF series open flame burner")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 255)}>
            {ui.text("vendors-" + (row[1] + 256), "RKG Rotary Kiln Burner")}
          </option>
        </optgroup>
        <optgroup label={"Burners › Riello burners (8)"} data-native-key={"vendors-" + (row[1] + 257)}>
          <option data-native-key={"vendors-" + (row[1] + 258)}>
            {ui.text("vendors-" + (row[1] + 259), "BP N 18 GV Riello High Temperature Gas Burner")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 260)}>
            {ui.text("vendors-" + (row[1] + 261), "Riello Gas Burner FS10")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 262)}>
            {ui.text("vendors-" + (row[1] + 263), "Riello Gas Burner FS20")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 264)}>
            {ui.text("vendors-" + (row[1] + 265), "Riello Gas Burner FS20 Long Blast Tube")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 266)}>
            {ui.text("vendors-" + (row[1] + 267), "Riello Gas Burner Gas 3")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 268)}>
            {ui.text("vendors-" + (row[1] + 269), "RIELLO GAS BURNER GAS 4")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 270)}>
            {ui.text("vendors-" + (row[1] + 271), "RIELLO GAS BURNER GAS4")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 272)}>
            {ui.text("vendors-" + (row[1] + 273), "RIELLO Industrial Modulating Gas Burner Model: DB 2 S/E TC FS1")}
          </option>
        </optgroup>
        <optgroup label={"Burners › Flame Right duo-bloc burners (4)"} data-native-key={"vendors-" + (row[1] + 274)}>
          <option data-native-key={"vendors-" + (row[1] + 275)}>
            {ui.text(
              "vendors-" + (row[1] + 276),
              "Flame Right DuoBloc LPG/NG Burner with  Single Stage operation with MultiBloc multi  functional gas controls - VBCB-VFDBPO1SLN1352",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 277)}>
            {ui.text(
              "vendors-" + (row[1] + 278),
              "Flame Right DuoBloc LPG/NG Burner with  Single Stage operation with MultiBloc multi  functional gas controls - VFDBPO1SLN1770",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 279)}>
            {ui.text(
              "vendors-" + (row[1] + 280),
              "Flame Right DuoBloc LPG/NG Burner with Single Stage operation - 1SVB167668",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 281)}>
            {ui.text(
              "vendors-" + (row[1] + 282),
              "Flame Right DuoBloc LPG/NG Burner with Single Stage operation with MultiBloc multi functional gas controls - VFDBPO1SLN1770",
            )}
          </option>
        </optgroup>
        <optgroup label={"Burners › Wesman burners & jackets (4)"} data-native-key={"vendors-" + (row[1] + 283)}>
          <option data-native-key={"vendors-" + (row[1] + 284)}>
            {ui.text("vendors-" + (row[1] + 285), "AISI-304 JACKET FOR WESMAN4425-3 BURNER")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 286)}>
            {ui.text("vendors-" + (row[1] + 287), "Gas Burner 25 - 6 (30-400KW) - Wesman")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 288)}>
            {ui.text("vendors-" + (row[1] + 289), "WESMAN 4425-3 GAS BURNER WITH STANDARD CI MOUNTING")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 290)}>
            {ui.text(
              "vendors-" + (row[1] + 291),
              "WESMAN SQUARE WHYTHEAT-KOR EQUIVALENT BURNER BLOCKB4-2121/2 BURNER MODEL 44253",
            )}
          </option>
        </optgroup>
        <optgroup label={"Burners › Tecflame burners (4)"} data-native-key={"vendors-" + (row[1] + 292)}>
          <option data-native-key={"vendors-" + (row[1] + 293)}>
            {ui.text("vendors-" + (row[1] + 294), "Tecflame burner")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 295)}>
            {ui.text("vendors-" + (row[1] + 296), "Tecflame burner 400 Kw")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 297)}>
            {ui.text("vendors-" + (row[1] + 298), "Tecflame burner 439Kw")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 299)}>
            {ui.text("vendors-" + (row[1] + 300), "Tecflame burner 550 Kw")}
          </option>
        </optgroup>
        <optgroup label={"Burners › Burner accessories & spares (3)"} data-native-key={"vendors-" + (row[1] + 301)}>
          <option data-native-key={"vendors-" + (row[1] + 302)}>
            {ui.text("vendors-" + (row[1] + 303), "2nd Stage Gas Train for Burner")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 304)}>
            {ui.text("vendors-" + (row[1] + 305), "3/8 Burner Flexible")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 306)}>
            {ui.text("vendors-" + (row[1] + 307), "Wall spacer Adaptor for REKO-70 Burner")}
          </option>
        </optgroup>
        <optgroup
          label={"Burners › Other-make gas burners (Baltur, FBR, TBR, Dual-block) (10)"}
          data-native-key={"vendors-" + (row[1] + 308)}
        >
          <option data-native-key={"vendors-" + (row[1] + 309)}>
            {ui.text("vendors-" + (row[1] + 310), "12T -E-RB9SMC03T250 modulating gas burner including blower")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 311)}>
            {ui.text("vendors-" + (row[1] + 312), "Baltur TBG 85 P - 80 LX P")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 313)}>
            {ui.text("vendors-" + (row[1] + 314), "BTG20 Burner")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 315)}>
            {ui.text("vendors-" + (row[1] + 316), "E-RB Dual Block Burner")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 317)}>
            {ui.text("vendors-" + (row[1] + 318), "FBR Bruciatori Burner Model GAS P 150/2 CE-03")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 319)}>
            {ui.text("vendors-" + (row[1] + 320), "FBR Bruciatori Gas Burner Model GASP150/2")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 321)}>
            {ui.text("vendors-" + (row[1] + 322), "Fully Automatic, Dual Block Gas Burner")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 323)}>
            {ui.text("vendors-" + (row[1] + 324), "Gas Burner Modal BI-07-B-G-M-S (6,000 KW)")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 325)}>
            {ui.text("vendors-" + (row[1] + 326), "GAS FIRED BURNER")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 327)}>
            {ui.text("vendors-" + (row[1] + 328), "LPG Burner With Regulation")}
          </option>
        </optgroup>
        <optgroup
          label={"Gas trains & controls › Gas trains & multiblocks (6)"}
          data-native-key={"vendors-" + (row[1] + 329)}
        >
          <option data-native-key={"vendors-" + (row[1] + 330)}>
            {ui.text("vendors-" + (row[1] + 331), "GAS MULTI BLOCK")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 332)}>
            {ui.text("vendors-" + (row[1] + 333), "Gas Train")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 334)}>
            {ui.text(
              "vendors-" + (row[1] + 335),
              "Low Pressure (Lp) Gas Train For 3.5 Tph Boiler. Complete Assembly Of Multiblock And Pilot Block VPS .",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 336)}>
            {ui.text("vendors-" + (row[1] + 337), "Multi Block SKU : CUST-MBS MB-DLE 412 B01 S50 AC 230V")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 338)}>
            {ui.text("vendors-" + (row[1] + 339), "MULTI BLOCK SOLENOID VALVE")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 340)}>
            {ui.text("vendors-" + (row[1] + 341), "Multiblock Solenoid Valve")}
          </option>
        </optgroup>
        <optgroup
          label={"Gas trains & controls › Ignition (transformers, rods, cables) (8)"}
          data-native-key={"vendors-" + (row[1] + 342)}
        >
          <option data-native-key={"vendors-" + (row[1] + 343)}>
            {ui.text("vendors-" + (row[1] + 344), "Ignition cable")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 345)}>
            {ui.text("vendors-" + (row[1] + 346), "IGNITION CABLE WITH LUGS")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 347)}>
            {ui.text("vendors-" + (row[1] + 348), "Ignition Rod")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 349)}>
            {ui.text("vendors-" + (row[1] + 350), "Ignition Rod SKU : GCTS-IGROD Ceramic tube & ferule included")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 351)}>
            {ui.text("vendors-" + (row[1] + 352), "Ignition Transformer")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 353)}>
            {ui.text("vendors-" + (row[1] + 354), "Ignition transformer")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 355)}>
            {ui.text("vendors-" + (row[1] + 356), "IGNITION TRANSFORMER - MAKE COFI MODEL TRE 820")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 357)}>
            {ui.text("vendors-" + (row[1] + 358), "IGNITION TRANSFORMER - MAKE COFI MODEL TRE 830")}
          </option>
        </optgroup>
        <optgroup
          label={"Gas trains & controls › Sequence & temperature controllers (3)"}
          data-native-key={"vendors-" + (row[1] + 359)}
        >
          <option data-native-key={"vendors-" + (row[1] + 360)}>
            {ui.text("vendors-" + (row[1] + 361), "Sequence Controller(LME11.330C2)")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 362)}>
            {ui.text("vendors-" + (row[1] + 363), "Temp Controller 72X72 PT-100")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 364)}>
            {ui.text("vendors-" + (row[1] + 365), "Temp Controller 96X96 PT-100 SKU : SVAP-TC9696")}
          </option>
        </optgroup>
        <optgroup
          label={"Gas trains & controls › Leak-detection controllers & auto changeover (11)"}
          data-native-key={"vendors-" + (row[1] + 366)}
        >
          <option data-native-key={"vendors-" + (row[1] + 367)}>
            {ui.text("vendors-" + (row[1] + 368), "Addressable Gas Leak Monitoring Controller")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 369)}>
            {ui.text(
              "vendors-" + (row[1] + 370),
              "Addressable Gas Leak Monitoring Controllerwith Cylinder Auto Changeover System",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 371)}>
            {ui.text("vendors-" + (row[1] + 372), "Auto Changeover Module for DetectRight  Controller Pro/Plus")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 373)}>
            {ui.text("vendors-" + (row[1] + 374), "Auto Changeover Module for Gas Leak Monitoring Controller")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 375)}>
            {ui.text("vendors-" + (row[1] + 376), "Auto Changeover Solenoid Valve Skid 25MM with bypass")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 377)}>
            {ui.text("vendors-" + (row[1] + 378), "Detect Right Controller Pro")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 379)}>
            {ui.text("vendors-" + (row[1] + 380), "DetectRight Controller Plus")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 381)}>
            {ui.text("vendors-" + (row[1] + 382), "Flame Proof Gas Leak Detector (CatalyticType)")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 383)}>
            {ui.text("vendors-" + (row[1] + 384), "Indian Controller")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 385)}>
            {ui.text("vendors-" + (row[1] + 386), "Leak Detection System Controller")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 387)}>
            {ui.text(
              "vendors-" + (row[1] + 388),
              "Leak Detector system with 16 channels + 8 sensors & Monitoring Controller",
            )}
          </option>
        </optgroup>
        <optgroup
          label={"Gas trains & controls › Solenoid & shut-off valves (7)"}
          data-native-key={"vendors-" + (row[1] + 389)}
        >
          <option data-native-key={"vendors-" + (row[1] + 390)}>
            {ui.text(
              "vendors-" + (row[1] + 391),
              "Air Solenoid flow control valve (3 position High/Low/OFF or ON/OFF)",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 392)}>
            {ui.text("vendors-" + (row[1] + 393), "Dungs Gas Solenoid Valve MVDLE 210/5")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 394)}>
            {ui.text("vendors-" + (row[1] + 395), "EVPCF06V-008 - Solenoid Valve")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 396)}>
            {ui.text("vendors-" + (row[1] + 397), "EWF02V-008 - Solenoid Valve")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 398)}>
            {ui.text("vendors-" + (row[1] + 399), "Flame Proof PESO Approved 40mm Solenoid\nvalve")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 400)}>
            {ui.text("vendors-" + (row[1] + 401), "Gas shut off solenoid valve")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 402)}>
            {ui.text("vendors-" + (row[1] + 403), "Solenoid Valve")}
          </option>
        </optgroup>
        <optgroup
          label={"Gas trains & controls › Flame-proof accessories (hooter, switch, enclosure) (4)"}
          data-native-key={"vendors-" + (row[1] + 404)}
        >
          <option data-native-key={"vendors-" + (row[1] + 405)}>
            {ui.text("vendors-" + (row[1] + 406), "Flame Proof Heater Enclosure 3/4''")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 407)}>
            {ui.text("vendors-" + (row[1] + 408), "Flame Proof Hooter")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 409)}>
            {ui.text(
              "vendors-" + (row[1] + 410),
              "Flame Proof PESO approved Pressure Switch\nAssembly for low pressure indication",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 411)}>
            {ui.text("vendors-" + (row[1] + 412), "Pressure Switch Flame Proof PESO Approved  Assembly")}
          </option>
        </optgroup>
        <optgroup
          label={"Manifolds & LOT › Auto changeover & PLC control (2)"}
          data-native-key={"vendors-" + (row[1] + 413)}
        >
          <option data-native-key={"vendors-" + (row[1] + 414)}>
            {ui.text("vendors-" + (row[1] + 415), "Auto Changeover with Bypass 40MM")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 416)}>
            {ui.text("vendors-" + (row[1] + 417), "PLC Based Cylinder Auto Changeover Control\nPanel")}
          </option>
        </optgroup>
        <optgroup label={"Manifolds & LOT › VOT manifolds (5)"} data-native-key={"vendors-" + (row[1] + 418)}>
          <option data-native-key={"vendors-" + (row[1] + 419)}>
            {ui.text("vendors-" + (row[1] + 420), "10 Point VOT Manifold")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 421)}>
            {ui.text(
              "vendors-" + (row[1] + 422),
              '20 Cylinder LPG VOT (SS316 SCH80 Seamless) Manifold with 1" ASA300 Fire Safe Ball Valve',
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 423)}>
            {ui.text("vendors-" + (row[1] + 424), "4 point VOT manifold")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 425)}>
            {ui.text("vendors-" + (row[1] + 426), "5 No. VOT Manifold")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 427)}>
            {ui.text("vendors-" + (row[1] + 428), "5 Point VOT Manifold")}
          </option>
        </optgroup>
        <optgroup
          label={"Manifolds & LOT › LOT cylinder manifolds (SCH80) (18)"}
          data-native-key={"vendors-" + (row[1] + 429)}
        >
          <option data-native-key={"vendors-" + (row[1] + 430)}>
            {ui.text(
              "vendors-" + (row[1] + 431),
              '10 Cylinder LPG LOT (SCH80 Seamless) Manifold with 1" ASA300 Fire Safe Ball Valve',
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 432)}>
            {ui.text(
              "vendors-" + (row[1] + 433),
              '12 Cylinder LPG LOT (SCH80 Seamless) Manifold with 1" ASA300 Fire Safe Ball Valve',
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 434)}>
            {ui.text(
              "vendors-" + (row[1] + 435),
              '15 Cylinder LPG LOT (SCH80 Seamless) Manifold with 1" ASA300 Fire Safe Ball Valve',
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 436)}>
            {ui.text(
              "vendors-" + (row[1] + 437),
              '20 Cylinder LPG LOT (SCH80 Seamless) Manifold with 1" ASA300 Fire Safe Ball Valve',
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 438)}>
            {ui.text(
              "vendors-" + (row[1] + 439),
              '5 Cylinder LPG LOT (SCH80 Seamless) Manifold with 1" ASA300 Fire Safe Ball Valve',
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 440)}>
            {ui.text("vendors-" + (row[1] + 441), "5*2 CYLINDER MANIFOLD SYSTEM")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 442)}>
            {ui.text(
              "vendors-" + (row[1] + 443),
              '6 Cylinder LPG LOT (SCH80 Seamless) Manifold with 1" ASA300 Fire Safe Ball Valve',
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 444)}>
            {ui.text(
              "vendors-" + (row[1] + 445),
              "7 Cylinder LPG LOT (SCH80 Seamless) Manifold for 47.5KG LOT Cylinders",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 446)}>
            {ui.text(
              "vendors-" + (row[1] + 447),
              '8 Cylinder LPG LOT (SCH80 Seamless) Manifold with 1" ASA300 Fire Safe Ball Valve',
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 448)}>
            {ui.text(
              "vendors-" + (row[1] + 449),
              "8 Cylinder LPG LOT (SCH80 Seamless) Manifold with 20mm ASA300 Fire Safe Ball Valve",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 450)}>
            {ui.text(
              "vendors-" + (row[1] + 451),
              "LOT Cylinder Header System for 2 Nos of 425 / 450 Kg Cylinders with isolation valve (Hydro- tested at 25 Kgf/cm2)",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 452)}>
            {ui.text(
              "vendors-" + (row[1] + 453),
              "LOT Cylinder Manifold for 1 No of 425/450 Kg  Cylinders with 25MM outlet",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 454)}>
            {ui.text(
              "vendors-" + (row[1] + 455),
              "LOT Cylinder Manifold for 2 Nos of 422/425 /450 Kg Cylinders with 25MM outlet",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 456)}>
            {ui.text(
              "vendors-" + (row[1] + 457),
              "LOT Cylinder Manifold for 2 Nos of 425/450 Kg  Cylinders with 25MM outlet",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 458)}>
            {ui.text(
              "vendors-" + (row[1] + 459),
              "LOT Cylinder Manifold System for 16 Nos of 33/35  /47.5 kg Cylinders with 25MM outlet",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 460)}>
            {ui.text(
              "vendors-" + (row[1] + 461),
              "LOT Cylinder Manifold System for 20Nos of 33/35/47.5 kg Cylinder with 25MM outlet",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 462)}>
            {ui.text(
              "vendors-" + (row[1] + 463),
              "LOT Cylinder Manifold System for 4 Nos of 33/35  /47.5 kg Cylinders with 25MM outlet",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 464)}>
            {ui.text(
              "vendors-" + (row[1] + 465),
              "LOT Cylinder Manifold System for 6 Nos of 33/35  /47.5 kg Cylinders with 25MM outlet",
            )}
          </option>
        </optgroup>
        <optgroup
          label={"Manifolds & LOT › Manifold points (5 / 15 point) (2)"}
          data-native-key={"vendors-" + (row[1] + 466)}
        >
          <option data-native-key={"vendors-" + (row[1] + 467)}>
            {ui.text("vendors-" + (row[1] + 468), "Manifold 15 point")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 469)}>
            {ui.text("vendors-" + (row[1] + 470), "Manifold 5 Point")}
          </option>
        </optgroup>
        <optgroup
          label={"Manifolds & LOT › LOT valves (ball, non-return) (4)"}
          data-native-key={"vendors-" + (row[1] + 471)}
        >
          <option data-native-key={"vendors-" + (row[1] + 472)}>
            {ui.text("vendors-" + (row[1] + 473), "1/2 BALL VALVE THREADED LOT")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 474)}>
            {ui.text("vendors-" + (row[1] + 475), "Lot Non Return Valve 1/2")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 476)}>
            {ui.text("vendors-" + (row[1] + 477), "LOT Non-Return Valve 15mm")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 478)}>
            {ui.text("vendors-" + (row[1] + 479), "LOT NRV")}
          </option>
        </optgroup>
        <optgroup
          label={"Manifolds & LOT › LOT adaptors, hoses & pigtails (5)"}
          data-native-key={"vendors-" + (row[1] + 480)}
        >
          <option data-native-key={"vendors-" + (row[1] + 481)}>
            {ui.text("vendors-" + (row[1] + 482), "15mm ID 1 Meter LPG LOT Hose meets EN 1762 Type D")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 483)}>
            {ui.text("vendors-" + (row[1] + 484), "LOT Adapter Brass Forged Ribbed 3/8 F X ACME")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 485)}>
            {ui.text("vendors-" + (row[1] + 486), "LOT ADAPTOR")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 487)}>
            {ui.text("vendors-" + (row[1] + 488), "Lot Adaptor Nitco")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 489)}>
            {ui.text("vendors-" + (row[1] + 490), 'SPECIAL BUILT HOUSE 36" CYLINDER PIGTAIL')}
          </option>
        </optgroup>
        <optgroup
          label={"Filters & strainers › Liquid-line filter skids (valve + strainer + sight glass) (3)"}
          data-native-key={"vendors-" + (row[1] + 491)}
        >
          <option data-native-key={"vendors-" + (row[1] + 492)}>
            {ui.text(
              "vendors-" + (row[1] + 493),
              "Class 300 Fire Safe ball Valve,Y Strainer, Sight Glass Indicator for LPG Liquid Line 25MM",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 494)}>
            {ui.text(
              "vendors-" + (row[1] + 495),
              "Socket Weld Fire Safe ball Valve, Y Strainer,  Sight Flow Indicator with bypass for LPG  Liquid Line 25MM",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 496)}>
            {ui.text(
              "vendors-" + (row[1] + 497),
              "Socket Weld Fire Safe ball Valve, Y Strainer, Sight Flow Indicator with bypass for LPG Liquid Line 25MM",
            )}
          </option>
        </optgroup>
        <optgroup
          label={"Filters & strainers › Contaminant separators (Filter Right) (4)"}
          data-native-key={"vendors-" + (row[1] + 498)}
        >
          <option data-native-key={"vendors-" + (row[1] + 499)}>
            {ui.text("vendors-" + (row[1] + 500), "Filter Right Contaminant Separator (up to 100 Kg/hr)")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 501)}>
            {ui.text("vendors-" + (row[1] + 502), "Filter Right Contaminant Separator (up to 150  Kg/hr.)")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 503)}>
            {ui.text("vendors-" + (row[1] + 504), "Filter Right Contaminant Separator (up to 200 Kg/hr)")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 505)}>
            {ui.text("vendors-" + (row[1] + 506), "Filter Right Contaminant Separator (up to 400 Kg/hr)")}
          </option>
        </optgroup>
        <optgroup label={"Filters & strainers › Y-strainers (5)"} data-native-key={"vendors-" + (row[1] + 507)}>
          <option data-native-key={"vendors-" + (row[1] + 508)}>
            {ui.text("vendors-" + (row[1] + 509), "25mm Y Strainer")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 510)}>
            {ui.text("vendors-" + (row[1] + 511), "50 mm Y-Strainer")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 512)}>
            {ui.text("vendors-" + (row[1] + 513), "80mm Class 150 flanged 'Y' Strainer")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 514)}>
            {ui.text("vendors-" + (row[1] + 515), "C I \"Y Strainer Flange End Size 3''")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 516)}>
            {ui.text("vendors-" + (row[1] + 517), "Y Strainer 25MM 300# Flanged")}
          </option>
        </optgroup>
        <optgroup
          label={"Filters & strainers › Gas filters & filter elements (16)"}
          data-native-key={"vendors-" + (row[1] + 518)}
        >
          <option data-ni={"NI-0008"} data-native-key={"vendors-" + (row[1] + 519)}>
            {ui.text("vendors-" + (row[1] + 520), "Gas filter Madas FM25 (DN25, 6 bar, 50 µ) — pending approval")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 521)}>
            {ui.text("vendors-" + (row[1] + 522), "DN50 Eska Filter")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 523)}>
            {ui.text("vendors-" + (row[1] + 524), 'F-0112 III ORANGE FILTER 1" 6BAR')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 525)}>
            {ui.text("vendors-" + (row[1] + 526), "FF10A000 - M20- Gas Filter 20 micron")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 527)}>
            {ui.text("vendors-" + (row[1] + 528), "Filter")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 529)}>
            {ui.text("vendors-" + (row[1] + 530), "FM060000-D20 Madas Make, Gas Filter")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 531)}>
            {ui.text("vendors-" + (row[1] + 532), "GAS Filter")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 533)}>
            {ui.text("vendors-" + (row[1] + 534), "GAS FILTER - 50 Micron")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 535)}>
            {ui.text("vendors-" + (row[1] + 536), "Gas Filter - DN50")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 537)}>
            {ui.text("vendors-" + (row[1] + 538), "Gas Filter - FM060000-D20")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 539)}>
            {ui.text("vendors-" + (row[1] + 540), "GAS FILTER SS316L - 0.2 Micron")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 541)}>
            {ui.text("vendors-" + (row[1] + 542), "GAS FILTER SS316L - 0.4 Micron")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 543)}>
            {ui.text("vendors-" + (row[1] + 544), "GAS FILTER SS316L - 1 Micron")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 545)}>
            {ui.text("vendors-" + (row[1] + 546), "GAS FILTER SS316L - 10 Micron")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 547)}>
            {ui.text("vendors-" + (row[1] + 548), "Gas Filter- DN25")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 549)}>
            {ui.text("vendors-" + (row[1] + 550), "Orange Filter 1 Inch 6 bar")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 551)}>
            {ui.text("vendors-" + (row[1] + 552), "Tanish Filter Element")}
          </option>
        </optgroup>
        <optgroup
          label={"Regulators › Pressure reducing stations (Regu Right) (8)"}
          data-native-key={"vendors-" + (row[1] + 553)}
        >
          <option data-native-key={"vendors-" + (row[1] + 554)}>
            {ui.text(
              "vendors-" + (row[1] + 555),
              "Pressure Reducing Station from 6 Bar to 30 mBar for flow up to 60 kg/hr",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 556)}>
            {ui.text("vendors-" + (row[1] + 557), "Regu Right Pressure Reducing Station - 16ERG1EGF15025")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 558)}>
            {ui.text("vendors-" + (row[1] + 559), "Regu Right Pressure Reducing Station - 16ERG1EGF15025 - Shenco")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 560)}>
            {ui.text("vendors-" + (row[1] + 561), "Regu Right Pressure Reducing Station - APR1-15GTS1SRV1")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 562)}>
            {ui.text("vendors-" + (row[1] + 563), "Regu Right Pressure Reducing Station Model:  16ERG1EGF15025")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 564)}>
            {ui.text(
              "vendors-" + (row[1] + 565),
              "Regu Right Pressure Reducing Station upto 200 kg/hr with Stand-by for immediate use.",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 566)}>
            {ui.text(
              "vendors-" + (row[1] + 567),
              "Regu Right Pressure Reducing Station upto 250 kg/hr with Stand-by for immediate use.",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 568)}>
            {ui.text(
              "vendors-" + (row[1] + 569),
              "Regu Right Pressure Reducing Station upto 500 kg/hr with Stand-by for immediate use.",
            )}
          </option>
        </optgroup>
        <optgroup label={"Regulators › Slam-shut & ratio regulators (2)"} data-native-key={"vendors-" + (row[1] + 570)}>
          <option data-native-key={"vendors-" + (row[1] + 571)}>
            {ui.text("vendors-" + (row[1] + 572), "Eska ERG EH 5040 - Regulator with inbuilt slam shut valve")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 573)}>
            {ui.text("vendors-" + (row[1] + 574), "Gas ratio regulator")}
          </option>
        </optgroup>
        <optgroup label={"Regulators › Vanaz regulators (5)"} data-native-key={"vendors-" + (row[1] + 575)}>
          <option data-native-key={"vendors-" + (row[1] + 576)}>
            {ui.text("vendors-" + (row[1] + 577), "R2301 Pressure Regulator")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 578)}>
            {ui.text("vendors-" + (row[1] + 579), "Regulator - Vanaz R-2301")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 580)}>
            {ui.text("vendors-" + (row[1] + 581), "Regulator - Vanaz R-5106")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 582)}>
            {ui.text("vendors-" + (row[1] + 583), "vanaz Low pressure gas Regulator")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 584)}>
            {ui.text("vendors-" + (row[1] + 585), "VANAZ Regulator")}
          </option>
        </optgroup>
        <optgroup label={"Regulators › Standby / add-on regulators (1)"} data-native-key={"vendors-" + (row[1] + 586)}>
          <option data-native-key={"vendors-" + (row[1] + 587)}>
            {ui.text(
              "vendors-" + (row[1] + 588),
              "Add on for FlowRight mini - Adjustable  Pressure Regulator as Standby",
            )}
          </option>
        </optgroup>
        <optgroup
          label={"Regulators › Line & cylinder regulators (BSP / flanged / low-pressure) (9)"}
          data-native-key={"vendors-" + (row[1] + 589)}
        >
          <option data-native-key={"vendors-" + (row[1] + 590)}>
            {ui.text("vendors-" + (row[1] + 591), "1/2 Inch regulator")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 592)}>
            {ui.text("vendors-" + (row[1] + 593), "30 PSI Regulator")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 594)}>
            {ui.text("vendors-" + (row[1] + 595), "5/8 Unreduced Pressure Regulator")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 596)}>
            {ui.text("vendors-" + (row[1] + 597), 'BSP Regulator 1"')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 598)}>
            {ui.text("vendors-" + (row[1] + 599), 'Flanged Regulator - 2"')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 600)}>
            {ui.text("vendors-" + (row[1] + 601), "GAS Regulator")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 602)}>
            {ui.text("vendors-" + (row[1] + 603), "Regulator")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 604)}>
            {ui.text("vendors-" + (row[1] + 605), "Regulator Low Pressure - BSP")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 606)}>
            {ui.text("vendors-" + (row[1] + 607), "Regulator R10/S AP diaphragm SKU : PRGHPR-R10APD")}
          </option>
        </optgroup>
        <optgroup
          label={"Valves › Ball valves – stainless & brass (Omega, threaded) (10)"}
          data-native-key={"vendors-" + (row[1] + 608)}
        >
          <option data-native-key={"vendors-" + (row[1] + 609)}>
            {ui.text("vendors-" + (row[1] + 610), '1/2" Omega M x F T Handle Ball valve')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 611)}>
            {ui.text("vendors-" + (row[1] + 612), '3/8" Omega Enolgas ball valve M x F')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 613)}>
            {ui.text("vendors-" + (row[1] + 614), '3/8" omega M x F ball Valve')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 615)}>
            {ui.text("vendors-" + (row[1] + 616), 'M/F OMEGA BALL VALVE 3/8" THANDLE')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 617)}>
            {ui.text("vendors-" + (row[1] + 618), 'S.S BALL VALVE 1"')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 619)}>
            {ui.text("vendors-" + (row[1] + 620), 'S.S BALL VALVE 1/2"')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 621)}>
            {ui.text("vendors-" + (row[1] + 622), 'SS BALL VALVE 1.5"')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 623)}>
            {ui.text("vendors-" + (row[1] + 624), 'SS BALL VALVE 1/4"')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 625)}>
            {ui.text("vendors-" + (row[1] + 626), 'SS BALL VALVE 3/8"( DMCM1969)')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 627)}>
            {ui.text("vendors-" + (row[1] + 628), 'SS BALL VALVE 3/8"(DMCM1969)')}
          </option>
        </optgroup>
        <optgroup
          label={"Valves › Excess-flow & remote-operated valves (4)"}
          data-native-key={"vendors-" + (row[1] + 629)}
        >
          <option data-native-key={"vendors-" + (row[1] + 630)}>
            {ui.text("vendors-" + (row[1] + 631), "25 mm - Excess Flow Check valve")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 632)}>
            {ui.text("vendors-" + (row[1] + 633), "40 mm - Remote Operated Valve")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 634)}>
            {ui.text("vendors-" + (row[1] + 635), "50 mm - Excess Flow Check valve")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 636)}>
            {ui.text("vendors-" + (row[1] + 637), "50 mm - Remote Operated Valve")}
          </option>
        </optgroup>
        <optgroup label={"Valves › Non-return & check valves (17)"} data-native-key={"vendors-" + (row[1] + 638)}>
          <option data-native-key={"vendors-" + (row[1] + 639)}>
            {ui.text("vendors-" + (row[1] + 640), '1-1/2" SCREWED-TYPE BUTTERFLY VALVE WITH MS FLAPPER AND SHAFT')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 641)}>
            {ui.text("vendors-" + (row[1] + 642), '1/2" Valstop Enolgas NRV')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 643)}>
            {ui.text("vendors-" + (row[1] + 644), "150 mm Non return valve of 300# Rating")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 645)}>
            {ui.text("vendors-" + (row[1] + 646), '3/4" Valstop Nrv Enolgas Make')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 647)}>
            {ui.text("vendors-" + (row[1] + 648), "3/8 NCV Valve")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 649)}>
            {ui.text("vendors-" + (row[1] + 650), "3/8 NRV")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 651)}>
            {ui.text("vendors-" + (row[1] + 652), "40 mm Non return valve of 300# Rating")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 653)}>
            {ui.text("vendors-" + (row[1] + 654), "50 mm Non return valve of 300# Rating,Design Standards API 600")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 655)}>
            {ui.text("vendors-" + (row[1] + 656), "80 mm Non return valve of 300# Rating")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 657)}>
            {ui.text("vendors-" + (row[1] + 658), "Flap type NRV")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 659)}>
            {ui.text("vendors-" + (row[1] + 660), "NC Valve Short")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 661)}>{ui.text("vendors-" + (row[1] + 662), "NRV")}</option>
          <option data-native-key={"vendors-" + (row[1] + 663)}>
            {ui.text("vendors-" + (row[1] + 664), 'NRV 3/4"')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 665)}>
            {ui.text("vendors-" + (row[1] + 666), "NRV Valve 1/2 inch")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 667)}>
            {ui.text("vendors-" + (row[1] + 668), "VALSTOP CHECK VALVE 1/2")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 669)}>
            {ui.text("vendors-" + (row[1] + 670), 'Valstop Foot valve Enolgas-1/2"')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 671)}>
            {ui.text("vendors-" + (row[1] + 672), 'Valstop Nrv Enolgas Make-3/4"')}
          </option>
        </optgroup>
        <optgroup label={"Valves › Butterfly valves (8)"} data-native-key={"vendors-" + (row[1] + 673)}>
          <option data-native-key={"vendors-" + (row[1] + 674)}>
            {ui.text("vendors-" + (row[1] + 675), "'L&T/LTV' Aquaseal PN10 C I Body & Disc Wafer Type Butterfly Valve")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 676)}>
            {ui.text("vendors-" + (row[1] + 677), "25mm CI Butterfly Valve")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 678)}>
            {ui.text("vendors-" + (row[1] + 679), "40mm CI Butterfly Valve")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 680)}>
            {ui.text("vendors-" + (row[1] + 681), "50mm Class 150 Cast Iron Butterfly Valve")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 682)}>
            {ui.text("vendors-" + (row[1] + 683), "65MM Butterfly Valve (Wafer Type) PN 1.6 with S.G  Iron Disc")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 684)}>
            {ui.text("vendors-" + (row[1] + 685), "80mm Class 150 Cast Iron Butterfly Valve")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 686)}>
            {ui.text("vendors-" + (row[1] + 687), "ButterflyValve 3/8''")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 688)}>
            {ui.text("vendors-" + (row[1] + 689), "Manual butterfly valve")}
          </option>
        </optgroup>
        <optgroup
          label={"Valves › Over-pressure, pop-action & limiting orifice (4)"}
          data-native-key={"vendors-" + (row[1] + 690)}
        >
          <option data-native-key={"vendors-" + (row[1] + 691)}>
            {ui.text("vendors-" + (row[1] + 692), "LIMITING ORIFICE VALVE")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 693)}>
            {ui.text("vendors-" + (row[1] + 694), "Over Pressure Shut-Off valve with Bypass skid")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 695)}>
            {ui.text("vendors-" + (row[1] + 696), "Pop Action Valve")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 697)}>
            {ui.text("vendors-" + (row[1] + 698), "WESMAN 1807-1 (1'') LIMITING ORIFICE VALVE")}
          </option>
        </optgroup>
        <optgroup
          label={"Valves › Ball valves – carbon steel (flanged, socket-weld, threaded) (18)"}
          data-native-key={"vendors-" + (row[1] + 699)}
        >
          <option data-native-key={"vendors-" + (row[1] + 700)}>
            {ui.text("vendors-" + (row[1] + 701), "'L&T/LTV' 800 LBS CS (WCB) BALL VALVE")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 702)}>
            {ui.text("vendors-" + (row[1] + 703), "1 1/2 inch Carbon Steel Ball Valve Flanged - L&T make")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 704)}>
            {ui.text("vendors-" + (row[1] + 705), "1 inch L & T Ball Valve")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 706)}>
            {ui.text("vendors-" + (row[1] + 707), "15MM - A-105 800# 3PC BALL VALVE Threaded")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 708)}>
            {ui.text("vendors-" + (row[1] + 709), "2 inch Carbon Steel Ball Valve Flanged - L&T make")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 710)}>
            {ui.text("vendors-" + (row[1] + 711), "20MM -A-105 800# 3PC BALL VALVE 5/E")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 712)}>
            {ui.text("vendors-" + (row[1] + 713), "25MM - A-105 800# 3PC BALL VALVE Socket Welded")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 714)}>
            {ui.text("vendors-" + (row[1] + 715), "25MM Ball Valve Single Piece Flanged Firesafe WCB (CS) ASA150")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 716)}>
            {ui.text("vendors-" + (row[1] + 717), "25mm L&T Three Piece Socket Welded Ball Valve")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 718)}>
            {ui.text("vendors-" + (row[1] + 719), "3 inch Carbon Steel Ball Valve Flanged - L&T make")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 720)}>
            {ui.text("vendors-" + (row[1] + 721), "40 MM Three Piece Carbon Steel Fire-safe Ball Valve")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 722)}>
            {ui.text("vendors-" + (row[1] + 723), "40MM - A-105 800# 3PC BALL VALVE Socket welded")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 724)}>
            {ui.text("vendors-" + (row[1] + 725), "40MM Cast steel ball valve S/W Others")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 726)}>
            {ui.text("vendors-" + (row[1] + 727), "40MM Two Piece Carbon Steel Fire-safe #150 Flanged Ball Valves")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 728)}>
            {ui.text(
              "vendors-" + (row[1] + 729),
              "50MM L&T Single Piece Carbon Steel Firesafe ASA 150 Flanged Ball Valve",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 730)}>
            {ui.text("vendors-" + (row[1] + 731), "Ball Valve")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 732)}>
            {ui.text("vendors-" + (row[1] + 733), 'BALL VALVE 1" FOR GAS/AIR SCREWED-TYPE')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 734)}>
            {ui.text("vendors-" + (row[1] + 735), 'C.S ball Valve 1" DRP')}
          </option>
        </optgroup>
        <optgroup
          label={"Valves › Drain, deluge, diaphragm & other valves (10)"}
          data-native-key={"vendors-" + (row[1] + 736)}
        >
          <option data-native-key={"vendors-" + (row[1] + 737)}>
            {ui.text("vendors-" + (row[1] + 738), "AUTO DRAIN VALVE WITH DIGITAL TIMER")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 739)}>
            {ui.text("vendors-" + (row[1] + 740), "AUTODRAIN VALVE WITH DIGITAL TIMER")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 741)}>
            {ui.text("vendors-" + (row[1] + 742), "Bleed valve 3/8")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 743)}>
            {ui.text("vendors-" + (row[1] + 744), "BOILER MOUNTED VALVES")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 745)}>
            {ui.text("vendors-" + (row[1] + 746), "Deluge Valve")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 747)}>
            {ui.text(
              "vendors-" + (row[1] + 748),
              "Deluge Valve -A, 80 NB, Flanged ANSI B16.1, with DI Clapper (Catalogue No. HD 101)",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 749)}>
            {ui.text("vendors-" + (row[1] + 750), "Diaphragm Valve")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 751)}>
            {ui.text("vendors-" + (row[1] + 752), "GAS VALVE 3/8")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 753)}>
            {ui.text("vendors-" + (row[1] + 754), "RECOVERY FOR VALVE DAMAGE")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 755)}>
            {ui.text("vendors-" + (row[1] + 756), "Valves")}
          </option>
        </optgroup>
        <optgroup
          label={"Pipes & fittings › Flow Right Mini off-take systems (4)"}
          data-native-key={"vendors-" + (row[1] + 757)}
        >
          <option data-native-key={"vendors-" + (row[1] + 758)}>
            {ui.text("vendors-" + (row[1] + 759), "Flow Right Mini Plug & Use Liquid Off-take  System WBC60V1212C")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 760)}>
            {ui.text("vendors-" + (row[1] + 761), "Flow Right Mini Plug & Use Liquid Off-take System WBC30M55")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 762)}>
            {ui.text("vendors-" + (row[1] + 763), "Flow Right Mini Plug & Use Liquid Off-take System WBC50M1010")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 764)}>
            {ui.text(
              "vendors-" + (row[1] + 765),
              "MLC Pipe 15 meters with standard fittings for SRV Vent Line for FlowRight mini",
            )}
          </option>
        </optgroup>
        <optgroup
          label={"Pipes & fittings › Pipe supply & erection (labour included) (2)"}
          data-native-key={"vendors-" + (row[1] + 766)}
        >
          <option data-native-key={"vendors-" + (row[1] + 767)}>
            {ui.text("vendors-" + (row[1] + 768), "Supply and fabrication of 100 MM MS pipes including errection")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 769)}>
            {ui.text("vendors-" + (row[1] + 770), "Supply and fabrication of 125 MM MS pipes including errection")}
          </option>
        </optgroup>
        <optgroup
          label={"Pipes & fittings › Hoses & quick couplings (17)"}
          data-native-key={"vendors-" + (row[1] + 771)}
        >
          <option data-native-key={"vendors-" + (row[1] + 772)}>
            {ui.text("vendors-" + (row[1] + 773), "1 Metre Suraksha Hose pipe 3/8")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 774)}>
            {ui.text("vendors-" + (row[1] + 775), "1 Metre Suraksha Hose pipe 7/8")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 776)}>
            {ui.text("vendors-" + (row[1] + 777), "1.5 Metre Suraksha Hose pipe 3/8")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 778)}>
            {ui.text("vendors-" + (row[1] + 779), "1.5 Metre Suraksha Hose pipe 7/8")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 780)}>
            {ui.text("vendors-" + (row[1] + 781), "3 Feet Hose Pipe")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 782)}>
            {ui.text("vendors-" + (row[1] + 783), "3/8 Suraksha Hose Pipe")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 784)}>
            {ui.text("vendors-" + (row[1] + 785), "40 mm Unloading Hose")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 786)}>
            {ui.text("vendors-" + (row[1] + 787), "5/8 Industrial Hose Pipe")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 788)}>
            {ui.text("vendors-" + (row[1] + 789), "50 mm Unloading Hose")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 790)}>
            {ui.text("vendors-" + (row[1] + 791), "FLEXIBLE MS AIR HOSE 1-1/2'' BSPX 500 MM WITH CONNECTOR")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 792)}>
            {ui.text("vendors-" + (row[1] + 793), "Hose Pipe")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 794)}>
            {ui.text("vendors-" + (row[1] + 795), "Hydrolic Hose Pipe")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 796)}>
            {ui.text("vendors-" + (row[1] + 797), "QRC Coupling - Male")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 798)}>
            {ui.text("vendors-" + (row[1] + 799), "QRC Coupling as per ISO 14245")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 800)}>
            {ui.text("vendors-" + (row[1] + 801), "Quick Connect Coupling")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 802)}>
            {ui.text("vendors-" + (row[1] + 803), "R1 3/4 Hose pipe 1.5mtr")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 804)}>
            {ui.text("vendors-" + (row[1] + 805), "R1 3/4X3/4 Hose Pipe 1mtr")}
          </option>
        </optgroup>
        <optgroup
          label={"Pipes & fittings › Welding, cutting tools & consumables (17)"}
          data-native-key={"vendors-" + (row[1] + 806)}
        >
          <option data-native-key={"vendors-" + (row[1] + 807)}>
            {ui.text("vendors-" + (row[1] + 808), "25.NB SOCKET WELDING 90* ELBOW 3000#.")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 809)}>
            {ui.text("vendors-" + (row[1] + 810), "3.15 welding rod")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 811)}>
            {ui.text("vendors-" + (row[1] + 812), "cutting dish bosch 14''")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 813)}>
            {ui.text("vendors-" + (row[1] + 814), "NBP Electrode BPN18 R-20178571")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 815)}>{ui.text("vendors-" + (row[1] + 816), "Rods")}</option>
          <option data-native-key={"vendors-" + (row[1] + 817)}>
            {ui.text("vendors-" + (row[1] + 818), "Taparia socket bit")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 819)}>
            {ui.text("vendors-" + (row[1] + 820), "Teflon Tape")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 821)}>
            {ui.text("vendors-" + (row[1] + 822), "Welding Black Glass")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 823)}>
            {ui.text("vendors-" + (row[1] + 824), "Welding Electrode 3.15X350 MM(8 Packets)")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 825)}>
            {ui.text("vendors-" + (row[1] + 826), "Welding electrode packet")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 827)}>
            {ui.text("vendors-" + (row[1] + 828), "welding glass plate")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 829)}>
            {ui.text("vendors-" + (row[1] + 830), "WELDING HEAD SCREN")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 831)}>
            {ui.text("vendors-" + (row[1] + 832), "welding helmet")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 833)}>
            {ui.text("vendors-" + (row[1] + 834), "welding holder")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 835)}>
            {ui.text("vendors-" + (row[1] + 836), "Welding Machine")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 837)}>
            {ui.text("vendors-" + (row[1] + 838), "Welding Rod")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 839)}>
            {ui.text("vendors-" + (row[1] + 840), "Welding Rod 3.15mm")}
          </option>
        </optgroup>
        <optgroup label={"Pipes & fittings › Flanges & gaskets (24)"} data-native-key={"vendors-" + (row[1] + 841)}>
          <option data-native-key={"vendors-" + (row[1] + 842)}>
            {ui.text("vendors-" + (row[1] + 843), "1 inch MS Flange")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 844)}>
            {ui.text("vendors-" + (row[1] + 845), "20MM MS Flange ASA 150")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 846)}>
            {ui.text("vendors-" + (row[1] + 847), "25mm MS FLANGE ASA 150")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 848)}>
            {ui.text("vendors-" + (row[1] + 849), "40MM MS Dummy Flange ASA 150")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 850)}>
            {ui.text("vendors-" + (row[1] + 851), "40MM MS Flange ASA 150")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 852)}>
            {ui.text("vendors-" + (row[1] + 853), "50MM MS Dummy Flange ASA 150")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 854)}>
            {ui.text("vendors-" + (row[1] + 855), "50MM MS Flange ASA 150")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 856)}>
            {ui.text("vendors-" + (row[1] + 857), "65MM MS Flange ASA 150")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 858)}>
            {ui.text("vendors-" + (row[1] + 859), "80MM M.S. Siplon Flange ASA 150")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 860)}>
            {ui.text("vendors-" + (row[1] + 861), "Flange")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 862)}>
            {ui.text("vendors-" + (row[1] + 863), "Flange 25mm")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 864)}>
            {ui.text("vendors-" + (row[1] + 865), "flange 40mm")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 866)}>
            {ui.text("vendors-" + (row[1] + 867), "flange 50mm")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 868)}>
            {ui.text("vendors-" + (row[1] + 869), "Gasket 40mm")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 870)}>
            {ui.text("vendors-" + (row[1] + 871), "IBR Flange Asa Class 150")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 872)}>
            {ui.text("vendors-" + (row[1] + 873), 'M.S FLANGE 1.5"')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 874)}>
            {ui.text("vendors-" + (row[1] + 875), "Miscellaneous items like Nails, flanges, dummy, sockets")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 876)}>
            {ui.text("vendors-" + (row[1] + 877), "MS Flange")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 878)}>
            {ui.text("vendors-" + (row[1] + 879), 'Ms Flange 1" (’c’ Class)')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 880)}>
            {ui.text("vendors-" + (row[1] + 881), 'MS FLANGE 2"')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 882)}>
            {ui.text("vendors-" + (row[1] + 883), "MS FLANGE ASA 150 40MM")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 884)}>
            {ui.text("vendors-" + (row[1] + 885), "ms flange Asa Class 150")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 886)}>
            {ui.text("vendors-" + (row[1] + 887), "MS Flange Asa Hy 250mm")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 888)}>
            {ui.text("vendors-" + (row[1] + 889), "Spiral Wound Metallic Gasket")}
          </option>
        </optgroup>
        <optgroup label={"Pipes & fittings › Nipples (26)"} data-native-key={"vendors-" + (row[1] + 890)}>
          <option data-native-key={"vendors-" + (row[1] + 891)}>
            {ui.text("vendors-" + (row[1] + 892), '1" LPS Hex Nipple')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 893)}>
            {ui.text("vendors-" + (row[1] + 894), "10MM MS Forged Hex Nipple")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 895)}>
            {ui.text("vendors-" + (row[1] + 896), '1M.S Nipple 1/2" x 6"')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 897)}>
            {ui.text("vendors-" + (row[1] + 898), "1X9 GI Nipple")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 899)}>
            {ui.text("vendors-" + (row[1] + 900), "20MM MS Forged Hex Nipple")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 901)}>
            {ui.text("vendors-" + (row[1] + 902), "20mm X 225mm M.S Nipple C Class")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 903)}>
            {ui.text("vendors-" + (row[1] + 904), "3/4X6 MS Nipple")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 905)}>
            {ui.text("vendors-" + (row[1] + 906), "50mm X 150mm M.S Nipple C Class")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 907)}>
            {ui.text("vendors-" + (row[1] + 908), 'Fulx1/2"Schedue Collor Seamless Nipples')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 909)}>
            {ui.text("vendors-" + (row[1] + 910), "Hex Nipple")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 911)}>
            {ui.text("vendors-" + (row[1] + 912), 'Hex Nipple 1"')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 913)}>
            {ui.text("vendors-" + (row[1] + 914), "Hex Nipple 1''")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 915)}>
            {ui.text("vendors-" + (row[1] + 916), "Hex Nipple 3/8")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 917)}>
            {ui.text("vendors-" + (row[1] + 918), "Hex Nipple 50MM")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 919)}>
            {ui.text("vendors-" + (row[1] + 920), "Hyd Hex Nipple 40mm")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 921)}>
            {ui.text("vendors-" + (row[1] + 922), 'M S Hex Nipple 1"x 1/2"')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 923)}>
            {ui.text("vendors-" + (row[1] + 924), "M.S Hex Nipple 1/2 x 3/8")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 925)}>
            {ui.text("vendors-" + (row[1] + 926), 'M.S Nipple 1"X6"')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 927)}>
            {ui.text("vendors-" + (row[1] + 928), 'M.S Nipple 3/4" x 6"')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 929)}>
            {ui.text("vendors-" + (row[1] + 930), "MS Hex Nipple 1/2''")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 931)}>
            {ui.text("vendors-" + (row[1] + 932), 'MS HEX NIPPLE 3/4"')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 933)}>
            {ui.text("vendors-" + (row[1] + 934), 'MS Nipple - 1.5"x9"')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 935)}>
            {ui.text("vendors-" + (row[1] + 936), "MS NIPPLE 1 X 9")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 937)}>
            {ui.text("vendors-" + (row[1] + 938), 'MS NIPPLE 1.5" X 9"')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 939)}>
            {ui.text("vendors-" + (row[1] + 940), "Nipple 150mm Long x 25mm")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 941)}>
            {ui.text("vendors-" + (row[1] + 942), "SS Hex 1/2 X 1/4")}
          </option>
        </optgroup>
        <optgroup label={"Pipes & fittings › Adaptors (6)"} data-native-key={"vendors-" + (row[1] + 943)}>
          <option data-native-key={"vendors-" + (row[1] + 944)}>
            {ui.text("vendors-" + (row[1] + 945), 'ADAPTOR 1" X 1"')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 946)}>
            {ui.text("vendors-" + (row[1] + 947), "ADAPTOR 1/4 X 1/4")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 948)}>
            {ui.text("vendors-" + (row[1] + 949), "Adaptor 25.6mm")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 950)}>
            {ui.text("vendors-" + (row[1] + 951), "Adaptor 3/8x3/8")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 952)}>
            {ui.text("vendors-" + (row[1] + 953), "HYDROLIC ADAPTOR 1/2 X 1/2")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 954)}>
            {ui.text("vendors-" + (row[1] + 955), "TVL 3/8 inch Adapter")}
          </option>
        </optgroup>
        <optgroup
          label={"Pipes & fittings › Clamps, U-bolts, brackets & supports (15)"}
          data-native-key={"vendors-" + (row[1] + 956)}
        >
          <option data-native-key={"vendors-" + (row[1] + 957)}>
            {ui.text("vendors-" + (row[1] + 958), "1 GI Clamp")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 959)}>
            {ui.text("vendors-" + (row[1] + 960), "1 Inch Clamp")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 961)}>
            {ui.text("vendors-" + (row[1] + 962), "1''/25MM U bolts nuts &/ U Clamps")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 963)}>
            {ui.text("vendors-" + (row[1] + 964), "11/2''/40MM U  Bolts & Nuts/ U Clamps")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 965)}>
            {ui.text("vendors-" + (row[1] + 966), "2 Universal Clamp")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 967)}>
            {ui.text("vendors-" + (row[1] + 968), "4 Wall Bracket")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 969)}>
            {ui.text("vendors-" + (row[1] + 970), "6 wall Bracket")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 971)}>
            {ui.text("vendors-" + (row[1] + 972), "8X1mtr Tai Rod")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 973)}>
            {ui.text("vendors-" + (row[1] + 974), 'Clamp 1" x 2"')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 975)}>
            {ui.text("vendors-" + (row[1] + 976), 'Clamp 1.5"')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 977)}>
            {ui.text("vendors-" + (row[1] + 978), "Fabrication of brackets")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 979)}>
            {ui.text("vendors-" + (row[1] + 980), "Fabrication of roof pipe")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 981)}>
            {ui.text("vendors-" + (row[1] + 982), "GI U Clamp")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 983)}>
            {ui.text("vendors-" + (row[1] + 984), "Grouting of brackets")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 985)}>
            {ui.text("vendors-" + (row[1] + 986), "Stand for Mainfold & Pipe Supports")}
          </option>
        </optgroup>
        <optgroup
          label={"Pipes & fittings › Nuts, bolts & fasteners (4)"}
          data-native-key={"vendors-" + (row[1] + 987)}
        >
          <option data-native-key={"vendors-" + (row[1] + 988)}>
            {ui.text("vendors-" + (row[1] + 989), "HEX BOLT 12 X 50")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 990)}>
            {ui.text("vendors-" + (row[1] + 991), 'HEX NUT 1/2"')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 992)}>
            {ui.text("vendors-" + (row[1] + 993), "HEX NUT BOLT & WASHER 1/2X50")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 994)}>
            {ui.text("vendors-" + (row[1] + 995), "MS Hex Bolt FT 1/4 X Associated Sizes")}
          </option>
        </optgroup>
        <optgroup
          label={"Pipes & fittings › Elbows, tees, sockets, reducers & bends (56)"}
          data-native-key={"vendors-" + (row[1] + 996)}
        >
          <option data-native-key={"vendors-" + (row[1] + 997)}>
            {ui.text("vendors-" + (row[1] + 998), "1 inch Forged Bends")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 999)}>
            {ui.text("vendors-" + (row[1] + 1000), "1 inch Forged Tee")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1001)}>
            {ui.text("vendors-" + (row[1] + 1002), "100MM Mild Steel 'C' Class ERW Piping")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1003)}>
            {ui.text("vendors-" + (row[1] + 1004), "100mm X 50mm MS B/W Reducer C Class")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1005)}>
            {ui.text("vendors-" + (row[1] + 1006), "10MM MS Forged Socket Threaded")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1007)}>
            {ui.text("vendors-" + (row[1] + 1008), "150 Mild Steel 'C' Class ERW Piping")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1009)}>
            {ui.text("vendors-" + (row[1] + 1010), "20MM Mild Steel SCH80 Seamless Pipeline")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1011)}>
            {ui.text("vendors-" + (row[1] + 1012), "20MM MS Forged Socket Weld Elbow")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1013)}>
            {ui.text("vendors-" + (row[1] + 1014), "20MM MS Forged Socket Weld Tee")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1015)}>
            {ui.text("vendors-" + (row[1] + 1016), "20MM NB 'C' Heavy Jindal Steel Tubes")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1017)}>
            {ui.text("vendors-" + (row[1] + 1018), "25 NB NPS SOCKET - WEDING TEE 3000#.")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1019)}>
            {ui.text("vendors-" + (row[1] + 1020), "25MM Mild Steel 'C' Class ERW Pipeline")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1021)}>
            {ui.text("vendors-" + (row[1] + 1022), "25MM Mild Steel SCH80 Seamless Pipeline")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1023)}>
            {ui.text("vendors-" + (row[1] + 1024), "25MM MS forged Socket Weld Elbow")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1025)}>
            {ui.text("vendors-" + (row[1] + 1026), "25MM MS Forged Socket Weld Tee")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1027)}>
            {ui.text("vendors-" + (row[1] + 1028), "25MM NB ’C’ HEAVY MS JINDAL STEEL TUBES")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1029)}>
            {ui.text("vendors-" + (row[1] + 1030), "25MM Socket Weld Elbow")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1031)}>
            {ui.text("vendors-" + (row[1] + 1032), "40MM MS Forged Socket Weld Elbow")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1033)}>
            {ui.text("vendors-" + (row[1] + 1034), "40MM NB 'C' Heavy MS Jindal Steel Tubes")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1035)}>
            {ui.text("vendors-" + (row[1] + 1036), "40MM Socket Weld Elbow")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1037)}>
            {ui.text("vendors-" + (row[1] + 1038), "40MM Socket Weld TEE")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1039)}>
            {ui.text("vendors-" + (row[1] + 1040), "40X25MM MS FORGED RED SOCKET")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1041)}>
            {ui.text("vendors-" + (row[1] + 1042), "50MM Mild Steel 'C' Class Pipeline")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1043)}>
            {ui.text("vendors-" + (row[1] + 1044), "50MM MS Forged Socket Weld Elbow")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1045)}>
            {ui.text("vendors-" + (row[1] + 1046), "50MM MS Forged Socket Weld Tee")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1047)}>
            {ui.text("vendors-" + (row[1] + 1048), "65MM Mild Steel 'C' Class Pipeline")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1049)}>
            {ui.text("vendors-" + (row[1] + 1050), "80MM Mild Steel 'C' Class ERW Pipeline")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1051)}>
            {ui.text("vendors-" + (row[1] + 1052), "80mm X 40mm MS B/W Reducer C Class")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1053)}>
            {ui.text("vendors-" + (row[1] + 1054), "Elbow 40MM")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1055)}>
            {ui.text("vendors-" + (row[1] + 1056), "GI B/W Elbow 80mm")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1057)}>
            {ui.text("vendors-" + (row[1] + 1058), "IBR Reducer 3X4")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1059)}>
            {ui.text("vendors-" + (row[1] + 1060), 'M.S Elbow 1/2 "THR')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1061)}>
            {ui.text("vendors-" + (row[1] + 1062), 'M.S Forged Socket 1/2"')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1063)}>
            {ui.text("vendors-" + (row[1] + 1064), 'M.S Forged Socket 3/8"')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1065)}>
            {ui.text("vendors-" + (row[1] + 1066), 'M.S Socket 1/2"')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1067)}>
            {ui.text("vendors-" + (row[1] + 1068), "M.S Tee 1/2 ThrMS")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1069)}>
            {ui.text("vendors-" + (row[1] + 1070), 'MS forged Socket 3/4"')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1071)}>
            {ui.text("vendors-" + (row[1] + 1072), 'MS R SOCKET 1.5" X 1"')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1073)}>
            {ui.text("vendors-" + (row[1] + 1074), 'MS REDUCER 1.5" X 1"')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1075)}>
            {ui.text("vendors-" + (row[1] + 1076), "MS S/W Socket 25mm")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1077)}>
            {ui.text("vendors-" + (row[1] + 1078), "MS S/Weld Bend 25mm")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1079)}>
            {ui.text("vendors-" + (row[1] + 1080), "MS Short Bend 3/4'")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1081)}>
            {ui.text("vendors-" + (row[1] + 1082), 'MS SOCKET 1/2"')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1083)}>
            {ui.text("vendors-" + (row[1] + 1084), 'MS SOCKET 1/4"')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1085)}>
            {ui.text("vendors-" + (row[1] + 1086), "Ms Socket 3/8x3/8")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1087)}>
            {ui.text("vendors-" + (row[1] + 1088), 'MS SW ELBOW 1.5"')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1089)}>
            {ui.text("vendors-" + (row[1] + 1090), 'MS SW REDUCER 2" x 1"')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1091)}>
            {ui.text("vendors-" + (row[1] + 1092), "MS SW TEE 40 MM")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1093)}>
            {ui.text("vendors-" + (row[1] + 1094), 'MS SWL ELBOW 1"')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1095)}>
            {ui.text("vendors-" + (row[1] + 1096), 'MS TEE 1"')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1097)}>
            {ui.text("vendors-" + (row[1] + 1098), "socket")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1099)}>
            {ui.text("vendors-" + (row[1] + 1100), "SS Elbow")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1101)}>
            {ui.text("vendors-" + (row[1] + 1102), "SS IC Socket 1/2")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1103)}>
            {ui.text("vendors-" + (row[1] + 1104), "SS Sockets 3/8''")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1105)}>
            {ui.text("vendors-" + (row[1] + 1106), "SS TEE")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1107)}>
            {ui.text("vendors-" + (row[1] + 1108), "SS Union")}
          </option>
        </optgroup>
        <optgroup label={"Pipes & fittings › SS pipes (9)"} data-native-key={"vendors-" + (row[1] + 1109)}>
          <option data-native-key={"vendors-" + (row[1] + 1110)}>
            {ui.text("vendors-" + (row[1] + 1111), "1 inch Seamless Pipe 25mm")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1112)}>
            {ui.text("vendors-" + (row[1] + 1113), "20MM Seamless Pipes Sch 80MSL/Jindal")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1114)}>
            {ui.text("vendors-" + (row[1] + 1115), "25mm GI 'B' Class Pipeline")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1116)}>
            {ui.text("vendors-" + (row[1] + 1117), "25MM SEAM LESS PIPES SCH 80 MSL/ JINDAL")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1118)}>
            {ui.text("vendors-" + (row[1] + 1119), "25MM SS316L ERW Pipeline")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1120)}>
            {ui.text("vendors-" + (row[1] + 1121), "50mm GI 'B' Class Pipeline")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1122)}>
            {ui.text("vendors-" + (row[1] + 1123), "80mm GI 'B' Class Pipeline")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1124)}>
            {ui.text("vendors-" + (row[1] + 1125), "SEAMLESS PIPE 25 MM")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1126)}>
            {ui.text("vendors-" + (row[1] + 1127), "SS PIPE 316")}
          </option>
        </optgroup>
        <optgroup
          label={"Pipes & fittings › Square-section MS pipes (2)"}
          data-native-key={"vendors-" + (row[1] + 1128)}
        >
          <option data-native-key={"vendors-" + (row[1] + 1129)}>
            {ui.text("vendors-" + (row[1] + 1130), "MS SQUARE SECTION PIPES 50 x 50 x 3 MM")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1131)}>
            {ui.text("vendors-" + (row[1] + 1132), "MS SQUARE SECTION PIPES 72 x 72 x 4 MM")}
          </option>
        </optgroup>
        <optgroup
          label={"Pipes & fittings › Seamless pipes (SCH 80) (6)"}
          data-native-key={"vendors-" + (row[1] + 1133)}
        >
          <option data-native-key={"vendors-" + (row[1] + 1134)}>
            {ui.text("vendors-" + (row[1] + 1135), "100mm Dia (SCH 80)")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1136)}>
            {ui.text("vendors-" + (row[1] + 1137), "25 mm Dia (SCH 80)")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1138)}>
            {ui.text("vendors-" + (row[1] + 1139), "25.NB ROUND SCH 80 PIPE SEMLESS.")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1140)}>
            {ui.text("vendors-" + (row[1] + 1141), "40 mm Dia (SCH 80)")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1142)}>
            {ui.text("vendors-" + (row[1] + 1143), "50 mm Dia (SCH 80)")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1144)}>
            {ui.text("vendors-" + (row[1] + 1145), 'MS PIPE SEAMLESS SCH-80 025MM (1")')}
          </option>
        </optgroup>
        <optgroup
          label={"Pipes & fittings › MS pipes – 'C' class / ERW / general (7)"}
          data-native-key={"vendors-" + (row[1] + 1146)}
        >
          <option data-native-key={"vendors-" + (row[1] + 1147)}>
            {ui.text("vendors-" + (row[1] + 1148), "1/2 inch pipeline")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1149)}>
            {ui.text("vendors-" + (row[1] + 1150), "Level Pipe")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1151)}>
            {ui.text("vendors-" + (row[1] + 1152), 'MS PIPE "C" 040 MM (1.5")')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1153)}>
            {ui.text("vendors-" + (row[1] + 1154), 'MS PIPE 1" C CLASS')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1155)}>
            {ui.text("vendors-" + (row[1] + 1156), 'MS PIPE 1.5" (’C’ CLASS)')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1157)}>
            {ui.text("vendors-" + (row[1] + 1158), "MS PIPES 73066100")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1159)}>
            {ui.text("vendors-" + (row[1] + 1160), "PIPE")}
          </option>
        </optgroup>
        <optgroup
          label={"Pipes & fittings › Insurance, packing & miscellaneous (3)"}
          data-native-key={"vendors-" + (row[1] + 1161)}
        >
          <option data-native-key={"vendors-" + (row[1] + 1162)}>
            {ui.text("vendors-" + (row[1] + 1163), "[600101] Carton Box Cost forProduct")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1164)}>
            {ui.text(
              "vendors-" + (row[1] + 1165),
              "[620001] Insurance @ 0.15%Insurance for Product items at0.15% of Basic Cost",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1166)}>
            {ui.text("vendors-" + (row[1] + 1167), "Landis GYR G10 With MS Fittings")}
          </option>
        </optgroup>
        <optgroup
          label={"Gauges & instruments › Level gauges & switches (2)"}
          data-native-key={"vendors-" + (row[1] + 1168)}
        >
          <option data-native-key={"vendors-" + (row[1] + 1169)}>
            {ui.text(
              "vendors-" + (row[1] + 1170),
              "Magnetel Liquid Level Gauge with remote readout and display from Rouchester Guages Int.",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1171)}>
            {ui.text("vendors-" + (row[1] + 1172), "Side Mounted Magnetic Float Type Level  Switch (SMT-SS316-FLP")}
          </option>
        </optgroup>
        <optgroup
          label={"Gauges & instruments › Gas meters, flow meters & volume converters (9)"}
          data-native-key={"vendors-" + (row[1] + 1173)}
        >
          <option data-native-key={"vendors-" + (row[1] + 1174)}>
            {ui.text("vendors-" + (row[1] + 1175), '2" Flow meter Bypass skid')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1176)}>
            {ui.text("vendors-" + (row[1] + 1177), "[270213] Gas Flow Meter M1010 (1.5 Bar)")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1178)}>
            {ui.text("vendors-" + (row[1] + 1179), "Electronic Volume Converter for Rotary Gas Meter ELCOR")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1180)}>
            {ui.text("vendors-" + (row[1] + 1181), "Electronic Volume Converter for Rotary Gas Meter MACBAT 5")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1182)}>
            {ui.text("vendors-" + (row[1] + 1183), "G65 DN50 FMG RPD Flowmeter")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1184)}>
            {ui.text("vendors-" + (row[1] + 1185), "Manual Hydraulic Stacker 1 Ton 1.6 meter")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1186)}>
            {ui.text("vendors-" + (row[1] + 1187), "Rotary Gas Flow Meter G160 | DN80 | Qmax 250 M3")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1188)}>
            {ui.text("vendors-" + (row[1] + 1189), "Rotary Gas Flow Meter G40 | DN40")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1190)}>
            {ui.text("vendors-" + (row[1] + 1191), "Rotary Gas Flow Meter G65 | DN50 | Qmax 100 NM3")}
          </option>
        </optgroup>
        <optgroup
          label={"Gauges & instruments › Pressure transmitters (3)"}
          data-native-key={"vendors-" + (row[1] + 1192)}
        >
          <option data-native-key={"vendors-" + (row[1] + 1193)}>
            {ui.text("vendors-" + (row[1] + 1194), "Pressure Transmitter")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1195)}>
            {ui.text("vendors-" + (row[1] + 1196), "Pressure Transmitter - Analogue & Flameproof")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1197)}>
            {ui.text("vendors-" + (row[1] + 1198), "Pressure Transmitter - Digital & Flameproof")}
          </option>
        </optgroup>
        <optgroup
          label={"Gauges & instruments › Pressure switches & DP indicators (7)"}
          data-native-key={"vendors-" + (row[1] + 1199)}
        >
          <option data-native-key={"vendors-" + (row[1] + 1200)}>
            {ui.text("vendors-" + (row[1] + 1201), "DPG/ DPI INDICATOR")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1202)}>
            {ui.text("vendors-" + (row[1] + 1203), "DPG/DPI INDICATOR")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1204)}>
            {ui.text("vendors-" + (row[1] + 1205), "Pressure Switch -  2 To 14Kg/Cm Range")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1206)}>
            {ui.text("vendors-" + (row[1] + 1207), "Pressure Switch - O.7 To 7Kg/Cm Range")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1208)}>
            {ui.text("vendors-" + (row[1] + 1209), "Pressure Switch assembly")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1210)}>
            {ui.text("vendors-" + (row[1] + 1211), "Pressure Switch SKU : SVAP-0004 Make: Danfoss 0-10 kg")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1212)}>
            {ui.text("vendors-" + (row[1] + 1213), "Pressure Switch SKU : SVAP-0004 Make: Danfoss 0-4 kg")}
          </option>
        </optgroup>
        <optgroup
          label={"Gauges & instruments › Temperature gauges (1)"}
          data-native-key={"vendors-" + (row[1] + 1214)}
        >
          <option data-native-key={"vendors-" + (row[1] + 1215)}>
            {ui.text("vendors-" + (row[1] + 1216), "Temperature Gauge")}
          </option>
        </optgroup>
        <optgroup label={"Gauges & instruments › Pressure gauges (13)"} data-native-key={"vendors-" + (row[1] + 1217)}>
          <option data-ni={"NI-0006"} data-native-key={"vendors-" + (row[1] + 1218)}>
            {ui.text("vendors-" + (row[1] + 1219), "Pressure gauge 0–4 bar, 100 mm dial, glycerine filled")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1220)}>
            {ui.text("vendors-" + (row[1] + 1221), "0-6000MMWC Pressure Gauge")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1222)}>
            {ui.text("vendors-" + (row[1] + 1223), "Capsule Pressure Gauge")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1224)}>
            {ui.text("vendors-" + (row[1] + 1225), "Gauge")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1226)}>
            {ui.text("vendors-" + (row[1] + 1227), "Glycerin Filled Bourdon Tube Pressure Gauge  0 to 21 Kg/cm2")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1228)}>
            {ui.text(
              "vendors-" + (row[1] + 1229),
              "Glycerin Filled Bourdon Tube Pressure Gauge  0 to 4/10/21 Kg/cm2 as per requirement",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1230)}>
            {ui.text("vendors-" + (row[1] + 1231), "Industrial Pressure Gauge Akvalo Make")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1232)}>
            {ui.text("vendors-" + (row[1] + 1233), "P Gauge 60 psi")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1234)}>
            {ui.text("vendors-" + (row[1] + 1235), "Pressure Gauge 0 - 400 m Bar")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1236)}>
            {ui.text("vendors-" + (row[1] + 1237), "Pressure Gauge 0-10kg/cm")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1238)}>
            {ui.text("vendors-" + (row[1] + 1239), "Pressure Gauge 10Kg")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1240)}>
            {ui.text("vendors-" + (row[1] + 1241), "Pressure Gauge 4Kg")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1242)}>
            {ui.text("vendors-" + (row[1] + 1243), "Pressure Gauges")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1244)}>
            {ui.text("vendors-" + (row[1] + 1245), "WAAX4400 Baumer Make Capsul, Gauge SS")}
          </option>
        </optgroup>
        <optgroup
          label={"Detection & safety › Safety relief & pop-action valves (6)"}
          data-native-key={"vendors-" + (row[1] + 1246)}
        >
          <option data-native-key={"vendors-" + (row[1] + 1247)}>
            {ui.text(
              "vendors-" + (row[1] + 1248),
              "15mm POP Action Valve 225 Psi with 800# Fire Safe Isolation Ball Valve",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1249)}>
            {ui.text("vendors-" + (row[1] + 1250), "50 mm Safety Relief Valve")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1251)}>
            {ui.text("vendors-" + (row[1] + 1252), "Pop Action Type Safety Relief Valve 16 Bar  with Isolation Valve")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1253)}>
            {ui.text("vendors-" + (row[1] + 1254), "Safety Relief Pop Action Valve")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1255)}>
            {ui.text("vendors-" + (row[1] + 1256), "Safety Valve")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1257)}>
            {ui.text("vendors-" + (row[1] + 1258), "Safety Valve 1/2 inch")}
          </option>
        </optgroup>
        <optgroup
          label={"Detection & safety › Slam-shut, over-pressure & emergency shut-off (5)"}
          data-native-key={"vendors-" + (row[1] + 1259)}
        >
          <option data-native-key={"vendors-" + (row[1] + 1260)}>
            {ui.text("vendors-" + (row[1] + 1261), "DN 25MM Slam Shut off Valve")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1262)}>
            {ui.text("vendors-" + (row[1] + 1263), "Emergency Stop System")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1264)}>
            {ui.text("vendors-" + (row[1] + 1265), "Gas shut off ball valve")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1266)}>
            {ui.text("vendors-" + (row[1] + 1267), "Over Pressure Shut Off Valve 2''")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1268)}>
            {ui.text("vendors-" + (row[1] + 1269), "V-4322 SLAM SHUT-OFF VALVE")}
          </option>
        </optgroup>
        <optgroup
          label={"Detection & safety › Fire-safe ball valves (13)"}
          data-native-key={"vendors-" + (row[1] + 1270)}
        >
          <option data-native-key={"vendors-" + (row[1] + 1271)}>
            {ui.text(
              "vendors-" + (row[1] + 1272),
              "100 Fire Safe reduce bore Ball valve 150# with single piece construction",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1273)}>
            {ui.text("vendors-" + (row[1] + 1274), "100 MM 150# Two Piece Fire Safe")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1275)}>
            {ui.text("vendors-" + (row[1] + 1276), "15MM BSP Fire Safe Design Three Piece 800#  CS Ball Valve")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1277)}>
            {ui.text("vendors-" + (row[1] + 1278), "15mm CF8 (SS304) Three Piece Fire Safe Design Ball Valve")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1279)}>
            {ui.text("vendors-" + (row[1] + 1280), "20MM SW 800# Fire Safe CS Ball Valve")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1281)}>
            {ui.text("vendors-" + (row[1] + 1282), "20MM SW 800# Three Piece Fire Safe CS Full  Bore Ball Valve")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1283)}>
            {ui.text(
              "vendors-" + (row[1] + 1284),
              "25 mm Fire Safe reduce bore Ball valve 300# with single piece construction",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1285)}>
            {ui.text("vendors-" + (row[1] + 1286), "25 MM Three Piece Fire Safe ball valve")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1287)}>
            {ui.text("vendors-" + (row[1] + 1288), "25mm 150 Class Fire Safe Ball Valve")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1289)}>
            {ui.text(
              "vendors-" + (row[1] + 1290),
              "40 mm Fire Safe reduce bore Ball valve 300# with single piece construction",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1291)}>
            {ui.text(
              "vendors-" + (row[1] + 1292),
              "50 mm Fire Safe reduce bore Ball valve 300# with single piece construction",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1293)}>
            {ui.text("vendors-" + (row[1] + 1294), "50 MM Three Piece Fire Safe Ball Valve")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1295)}>
            {ui.text("vendors-" + (row[1] + 1296), 'Isolating Fire Safe Ball Valve 1"300#25NB')}
          </option>
        </optgroup>
        <optgroup
          label={"Detection & safety › Fire detection & extinguishing (7)"}
          data-native-key={"vendors-" + (row[1] + 1297)}
        >
          <option data-native-key={"vendors-" + (row[1] + 1298)}>
            {ui.text("vendors-" + (row[1] + 1299), "Fire Create Super.")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1300)}>
            {ui.text("vendors-" + (row[1] + 1301), "Fire Extinguisher | ABC Type")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1302)}>
            {ui.text("vendors-" + (row[1] + 1303), "Fire Extinguisher | CO2 Type")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1304)}>
            {ui.text("vendors-" + (row[1] + 1305), "Fire Safety System")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1306)}>
            {ui.text(
              "vendors-" + (row[1] + 1307),
              "GST 1 Loop panel with inbuilt loop card and\nhooter(excluding battery)",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1308)}>
            {ui.text("vendors-" + (row[1] + 1309), "GST Smoke and heat detector system")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1310)}>
            {ui.text("vendors-" + (row[1] + 1311), "Standard Response Pendant Sprinklers Bulbs")}
          </option>
        </optgroup>
        <optgroup
          label={"Detection & safety › Gas leak detectors & alarms (3)"}
          data-native-key={"vendors-" + (row[1] + 1312)}
        >
          <option data-native-key={"vendors-" + (row[1] + 1313)}>
            {ui.text(
              "vendors-" + (row[1] + 1314),
              "Detect Right Fixed Type Gas Detector for LPG /NG (Catalytic sensing)",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1315)}>
            {ui.text("vendors-" + (row[1] + 1316), "Hooter - 230V AC")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1317)}>
            {ui.text("vendors-" + (row[1] + 1318), "Portable leak detector")}
          </option>
        </optgroup>
        <optgroup
          label={"Detection & safety › Sensors (RTD, water level) (2)"}
          data-native-key={"vendors-" + (row[1] + 1319)}
        >
          <option data-native-key={"vendors-" + (row[1] + 1320)}>
            {ui.text("vendors-" + (row[1] + 1321), "RTD Sensor 100mm SKU : VSVAP-RS100")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1322)}>
            {ui.text("vendors-" + (row[1] + 1323), "Water Level Sensor 150MM SKU : VRSP-W150")}
          </option>
        </optgroup>
        <optgroup
          label={"Detection & safety › Safety signage & SOP boards (1)"}
          data-native-key={"vendors-" + (row[1] + 1324)}
        >
          <option data-native-key={"vendors-" + (row[1] + 1325)}>
            {ui.text("vendors-" + (row[1] + 1326), "Safety and Standard Operation Procedure Boards")}
          </option>
        </optgroup>
        <optgroup
          label={"Electrical & cables › Instrument, signal & data cables (4)"}
          data-native-key={"vendors-" + (row[1] + 1327)}
        >
          <option data-native-key={"vendors-" + (row[1] + 1328)}>
            {ui.text("vendors-" + (row[1] + 1329), "Cabling for Gas Leak Detection System - Datacable")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1330)}>
            {ui.text("vendors-" + (row[1] + 1331), "CCTV Cable")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1332)}>
            {ui.text("vendors-" + (row[1] + 1333), "Instrument Signal cable")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1334)}>
            {ui.text("vendors-" + (row[1] + 1335), "RTD Cable")}
          </option>
        </optgroup>
        <optgroup
          label={"Electrical & cables › Cable trays, earthing & lighting (4)"}
          data-native-key={"vendors-" + (row[1] + 1336)}
        >
          <option data-native-key={"vendors-" + (row[1] + 1337)}>
            {ui.text("vendors-" + (row[1] + 1338), "350 mm tie cable avs")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1339)}>
            {ui.text("vendors-" + (row[1] + 1340), "Cable Tray")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1341)}>
            {ui.text("vendors-" + (row[1] + 1342), "Earthing")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1343)}>
            {ui.text("vendors-" + (row[1] + 1344), "Flameproof, Weatherproof Single Light")}
          </option>
        </optgroup>
        <optgroup
          label={"Electrical & cables › Control panels, starters & MCB (5)"}
          data-native-key={"vendors-" + (row[1] + 1345)}
        >
          <option data-native-key={"vendors-" + (row[1] + 1346)}>
            {ui.text("vendors-" + (row[1] + 1347), "Control Panel")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1348)}>
            {ui.text("vendors-" + (row[1] + 1349), "CONTROL PANEL BOX ASSEMBLY-of instruments mounted in the panel")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1350)}>
            {ui.text("vendors-" + (row[1] + 1351), "CONTROL PANEL BOX ASSEMBLY-Panel box specification")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1352)}>
            {ui.text("vendors-" + (row[1] + 1353), "MCB 3 Pole 40 amps")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1354)}>
            {ui.text("vendors-" + (row[1] + 1355), "Starter Cum Control Panel suitable for safe area")}
          </option>
        </optgroup>
        <optgroup
          label={"Electrical & cables › Blowers, pumps & motors (6)"}
          data-native-key={"vendors-" + (row[1] + 1356)}
        >
          <option data-native-key={"vendors-" + (row[1] + 1357)}>
            {ui.text("vendors-" + (row[1] + 1358), "Blower along with motor 7.5 HP with Ducting")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1359)}>
            {ui.text("vendors-" + (row[1] + 1360), "Blower Impeller")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1361)}>
            {ui.text("vendors-" + (row[1] + 1362), "Boiler Feed Water Pump And Motor")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1363)}>
            {ui.text("vendors-" + (row[1] + 1364), "FEED WATER PUMP ASSEMBLY")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1365)}>
            {ui.text("vendors-" + (row[1] + 1366), "Pumping Unit")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1367)}>
            {ui.text("vendors-" + (row[1] + 1368), "Wesman Blower RSZI - 010")}
          </option>
        </optgroup>
        <optgroup label={"Electrical & cables › Boiler electricals (1)"} data-native-key={"vendors-" + (row[1] + 1369)}>
          <option data-native-key={"vendors-" + (row[1] + 1370)}>
            {ui.text("vendors-" + (row[1] + 1371), "Boiler Electricals –Pre Wired")}
          </option>
        </optgroup>
        <optgroup
          label={"Electrical & cables › Masonry (filed here in Zoho — to review) (1)"}
          data-native-key={"vendors-" + (row[1] + 1372)}
        >
          <option data-native-key={"vendors-" + (row[1] + 1373)}>
            {ui.text(
              "vendors-" + (row[1] + 1374),
              "Construction of CC block masonry with 1:6 cement motor using robo sand",
            )}
          </option>
        </optgroup>
        <optgroup
          label={"Electrical & cables › Power & control cables, wires (18)"}
          data-native-key={"vendors-" + (row[1] + 1375)}
        >
          <option data-native-key={"vendors-" + (row[1] + 1376)}>
            {ui.text("vendors-" + (row[1] + 1377), "1.1 kv Grade XLPE, FRLS Control cables (Armoured) 3x2.5 sqmm (cu)")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1378)}>
            {ui.text("vendors-" + (row[1] + 1379), "1.1 kv Grade XLPE, FRLS Control cables (Armoured) 4x4 sqmm (cu)")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1380)}>
            {ui.text("vendors-" + (row[1] + 1381), "1.1 kv Grade XLPE, FRLS Control cables (Armoured) 4x6 sqmm (cu)")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1382)}>
            {ui.text("vendors-" + (row[1] + 1383), "1.5 Sqmm 2 core Armored cable")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1384)}>
            {ui.text("vendors-" + (row[1] + 1385), "1.5 sqmm X3 Core Copper Arm Cable")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1386)}>
            {ui.text("vendors-" + (row[1] + 1387), "Armoured Cable 1.5Sqmm X 3Core")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1388)}>
            {ui.text("vendors-" + (row[1] + 1389), "Cable 6 Sqmm X 2 Core Alluminium")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1390)}>
            {ui.text("vendors-" + (row[1] + 1391), "Core Copper Arm Cable")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1392)}>
            {ui.text("vendors-" + (row[1] + 1393), "core copper flexible wire")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1394)}>
            {ui.text("vendors-" + (row[1] + 1395), "Core Copper Sheilded Arm Cable")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1396)}>
            {ui.text("vendors-" + (row[1] + 1397), "Electric Wire")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1398)}>
            {ui.text("vendors-" + (row[1] + 1399), "Polycab PVC Arm Cable")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1400)}>
            {ui.text(
              "vendors-" + (row[1] + 1401),
              "Power and Control Cables - 7 stranded / 0.53 mm dia (1.5 mm2) annealed tinned copper conductors of electrolytic grade copper.",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1402)}>
            {ui.text(
              "vendors-" + (row[1] + 1403),
              "Power and Control Cables - 7 stranded / 0.67 mm dia. (2.5 mm2) annealed tinned copper conductors of electrolytic grade copper.",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1404)}>
            {ui.text(
              "vendors-" + (row[1] + 1405),
              "Power and Control Cables - 7 stranded/ 4x4 sqmm annealed tinned copper conductors of electrolytic grade copper.",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1406)}>
            {ui.text(
              "vendors-" + (row[1] + 1407),
              "Power and Control Cables - 7 stranded/ 4x6 sqmm annealed tinned copper conductors of electrolytic grade copper.",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1408)}>
            {ui.text("vendors-" + (row[1] + 1409), "Wire 1.0 Sqr MM 2 Core")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1410)}>
            {ui.text("vendors-" + (row[1] + 1411), "Wire 1.0Sq MM 2 Core")}
          </option>
        </optgroup>
        <optgroup label={"Boilers & heaters › Packaged boilers (2)"} data-native-key={"vendors-" + (row[1] + 1412)}>
          <option data-native-key={"vendors-" + (row[1] + 1413)}>
            {ui.text("vendors-" + (row[1] + 1414), "Boiler Model SMG Ultra DB 40 capable of generating 4000 Kg/hr")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1415)}>
            {ui.text("vendors-" + (row[1] + 1416), "Marshall B Packaged Boiler 5TPH(F&A100°C)/ SMG Ultra_DB_17.5_NG")}
          </option>
        </optgroup>
        <optgroup
          label={"Boilers & heaters › Hot-water generators & heaters (2)"}
          data-native-key={"vendors-" + (row[1] + 1417)}
        >
          <option data-native-key={"vendors-" + (row[1] + 1418)}>
            {ui.text("vendors-" + (row[1] + 1419), "Gassol Hot Water Generator | 2,50,000 kCal/h")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1420)}>
            {ui.text("vendors-" + (row[1] + 1421), "Heater Coil 12kW 350MM SKU : VRSP-HC123-2211")}
          </option>
        </optgroup>
        <optgroup
          label={"Boilers & heaters › Boiler tests & mounted instruments (2)"}
          data-native-key={"vendors-" + (row[1] + 1422)}
        >
          <option data-native-key={"vendors-" + (row[1] + 1423)}>
            {ui.text("vendors-" + (row[1] + 1424), "BOILER MOUNTED INSTRUMENTS")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1425)}>
            {ui.text("vendors-" + (row[1] + 1426), "Boiler Steam Test")}
          </option>
        </optgroup>
        <optgroup
          label={"Civil & fabrication › Lifting & handling (scissor lift, pallet truck) (5)"}
          data-native-key={"vendors-" + (row[1] + 1427)}
        >
          <option data-native-key={"vendors-" + (row[1] + 1428)}>
            {ui.text("vendors-" + (row[1] + 1429), "Hydraulic Hand Pallet Truck")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1430)}>
            {ui.text("vendors-" + (row[1] + 1431), "Manual Hydraulic Hand Pallet Truck with 2500 kg Capacity")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1432)}>
            {ui.text("vendors-" + (row[1] + 1433), "Powerlift")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1434)}>
            {ui.text("vendors-" + (row[1] + 1435), "Scissor Lift")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1436)}>
            {ui.text("vendors-" + (row[1] + 1437), "Scissor Lift with Hydraulic Power Pack for  electrical operation")}
          </option>
        </optgroup>
        <optgroup
          label={"Civil & fabrication › Earthwork & backfilling (3)"}
          data-native-key={"vendors-" + (row[1] + 1438)}
        >
          <option data-native-key={"vendors-" + (row[1] + 1439)}>
            {ui.text("vendors-" + (row[1] + 1440), "Back filling and Consolidation of Earth")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1441)}>
            {ui.text("vendors-" + (row[1] + 1442), "Earth filling with exacavated")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1443)}>
            {ui.text("vendors-" + (row[1] + 1444), "Earth work excavation")}
          </option>
        </optgroup>
        <optgroup
          label={"Civil & fabrication › Concrete, masonry, plaster & flooring (11)"}
          data-native-key={"vendors-" + (row[1] + 1445)}
        >
          <option data-native-key={"vendors-" + (row[1] + 1446)}>
            {ui.text("vendors-" + (row[1] + 1447), "50mm thickness Mastic Flooring")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1448)}>
            {ui.text("vendors-" + (row[1] + 1449), "construction of CC brick")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1450)}>
            {ui.text("vendors-" + (row[1] + 1451), "Fabrication of steel/Reinforcement")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1452)}>
            {ui.text("vendors-" + (row[1] + 1453), "Layering of RCC with M20(1:1:5:3) concrete with 20mm")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1454)}>
            {ui.text("vendors-" + (row[1] + 1455), "Plastering for outside CC Brick Wall")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1456)}>
            {ui.text("vendors-" + (row[1] + 1457), "plastering of outside brickwall 20mm")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1458)}>
            {ui.text("vendors-" + (row[1] + 1459), "RCC concrete (M20) for Column beam pedestral")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1460)}>
            {ui.text("vendors-" + (row[1] + 1461), "RMC M20")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1462)}>
            {ui.text("vendors-" + (row[1] + 1463), "Shuttering Material")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1464)}>
            {ui.text("vendors-" + (row[1] + 1465), "Solid brick Work - Stone Masnory/CC Brick")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1466)}>
            {ui.text("vendors-" + (row[1] + 1467), "Steel For Reinforcement")}
          </option>
        </optgroup>
        <optgroup
          label={"Civil & fabrication › Roofing & insert plates (2)"}
          data-native-key={"vendors-" + (row[1] + 1468)}
        >
          <option data-native-key={"vendors-" + (row[1] + 1469)}>
            {ui.text("vendors-" + (row[1] + 1470), "Supply and fixing of insert plate")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1471)}>
            {ui.text("vendors-" + (row[1] + 1472), "Supply and laying and fixing of ACC sheet roofing per sqm")}
          </option>
        </optgroup>
        <optgroup
          label={"Civil & fabrication › Anchor bolts, nuts & fasteners (14)"}
          data-native-key={"vendors-" + (row[1] + 1473)}
        >
          <option data-native-key={"vendors-" + (row[1] + 1474)}>
            {ui.text("vendors-" + (row[1] + 1475), "8X50M Anchor Bolt")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1476)}>
            {ui.text("vendors-" + (row[1] + 1477), "Anchor Bolt")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1478)}>
            {ui.text("vendors-" + (row[1] + 1479), "Anchor Bolt 10x100")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1480)}>
            {ui.text("vendors-" + (row[1] + 1481), "Anchor Bolt 8 x 100")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1482)}>
            {ui.text("vendors-" + (row[1] + 1483), "Anchor Fast 8X100mm Wedge")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1484)}>
            {ui.text("vendors-" + (row[1] + 1485), "Anchor fastner")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1486)}>
            {ui.text("vendors-" + (row[1] + 1487), "Bolt Nut Washer")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1488)}>
            {ui.text("vendors-" + (row[1] + 1489), "GI Nut Bolt")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1490)}>
            {ui.text("vendors-" + (row[1] + 1491), "Ms Nut & Bolts")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1492)}>
            {ui.text("vendors-" + (row[1] + 1493), "Nuts & Bolts")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1494)}>
            {ui.text("vendors-" + (row[1] + 1495), "Studs and Bolts")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1496)}>
            {ui.text("vendors-" + (row[1] + 1497), "U BOLT 20 MM")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1498)}>
            {ui.text("vendors-" + (row[1] + 1499), "U Bolt 25")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1500)}>
            {ui.text("vendors-" + (row[1] + 1501), "U Bolt 40")}
          </option>
        </optgroup>
        <optgroup
          label={"Civil & fabrication › Fire-fighting nozzles, sight glass & orifice (7)"}
          data-native-key={"vendors-" + (row[1] + 1502)}
        >
          <option data-native-key={"vendors-" + (row[1] + 1503)}>
            {ui.text("vendors-" + (row[1] + 1504), "50 mm Sight Glass")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1505)}>
            {ui.text("vendors-" + (row[1] + 1506), "BRASS NOZZEL")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1507)}>
            {ui.text(
              "vendors-" + (row[1] + 1508),
              'Medium Velocity Spray Nozzle MV-A, brass,\nnickel chrome plated , 1/2" BSPT/NPT, Kfactor-\n102 & Spray Angle- 65deg UL & FM\nApproved',
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1509)}>
            {ui.text("vendors-" + (row[1] + 1510), "Medium Velocity Spray Nozzles(Open Type)")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1511)}>
            {ui.text("vendors-" + (row[1] + 1512), "METERING ORIFICE WITH PLATE-324")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1513)}>
            {ui.text("vendors-" + (row[1] + 1514), 'SS PG 4"D, 21 kg BAUMER')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1515)}>
            {ui.text("vendors-" + (row[1] + 1516), "WESMAN 8697-1-A (1'') METERING ORIFICE WITH PLATE- 387")}
          </option>
        </optgroup>
        <optgroup
          label={"Civil & fabrication › Structural steel – angles, channels, plates, bars (16)"}
          data-native-key={"vendors-" + (row[1] + 1517)}
        >
          <option data-native-key={"vendors-" + (row[1] + 1518)}>
            {ui.text("vendors-" + (row[1] + 1519), "25MM MS Angle")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1520)}>
            {ui.text("vendors-" + (row[1] + 1521), "6 Right Angle")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1522)}>
            {ui.text("vendors-" + (row[1] + 1523), "angle grinder")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1524)}>
            {ui.text("vendors-" + (row[1] + 1525), "Channels-721610")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1526)}>
            {ui.text("vendors-" + (row[1] + 1527), "Copper Sheet Strip Plate")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1528)}>
            {ui.text("vendors-" + (row[1] + 1529), "M.S Plate")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1530)}>
            {ui.text("vendors-" + (row[1] + 1531), "MS Angle")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1532)}>
            {ui.text("vendors-" + (row[1] + 1533), "MS ANGLE 40 MM")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1534)}>
            {ui.text("vendors-" + (row[1] + 1535), "MS Angle Mtr")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1536)}>
            {ui.text("vendors-" + (row[1] + 1537), "MS Bar")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1538)}>
            {ui.text("vendors-" + (row[1] + 1539), "MS CHANNELS 72165000")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1540)}>
            {ui.text("vendors-" + (row[1] + 1541), "MS Flat")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1542)}>
            {ui.text("vendors-" + (row[1] + 1543), "PVC Channel 45X60")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1544)}>
            {ui.text("vendors-" + (row[1] + 1545), "right Angle 8''")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1546)}>
            {ui.text("vendors-" + (row[1] + 1547), "Steel grey ASPA")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1548)}>
            {ui.text(
              "vendors-" + (row[1] + 1549),
              "Supply and fabrication of 50mmx50mm 5mm thick angles for intermediate bracings",
            )}
          </option>
        </optgroup>
        <optgroup
          label={"Civil & fabrication › MS pipe short pieces & weld fittings (9)"}
          data-native-key={"vendors-" + (row[1] + 1550)}
        >
          <option data-native-key={"vendors-" + (row[1] + 1551)}>
            {ui.text("vendors-" + (row[1] + 1552), "20MM NB MS 'C' Heavy Others")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1553)}>
            {ui.text("vendors-" + (row[1] + 1554), "MS B/W/R 1'' X 3/4''")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1555)}>
            {ui.text("vendors-" + (row[1] + 1556), "MS C Class 1'' Tata")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1557)}>
            {ui.text("vendors-" + (row[1] + 1558), "MS S/W/E 1''")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1559)}>
            {ui.text("vendors-" + (row[1] + 1560), "MS S/W/E 3/4''")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1561)}>
            {ui.text("vendors-" + (row[1] + 1562), "MS S/W/T 1''")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1563)}>
            {ui.text("vendors-" + (row[1] + 1564), 'MS SHORT PIECE 11/2" x 9" Medium')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1565)}>
            {ui.text("vendors-" + (row[1] + 1566), 'MS SHORT PIECE 2" x 9"')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1567)}>
            {ui.text("vendors-" + (row[1] + 1568), "Multi Layered Composite Piping 1216")}
          </option>
        </optgroup>
        <optgroup
          label={"Civil & fabrication › Paint, signage, jointing sheets & tools (7)"}
          data-native-key={"vendors-" + (row[1] + 1569)}
        >
          <option data-native-key={"vendors-" + (row[1] + 1570)}>
            {ui.text("vendors-" + (row[1] + 1571), "Cathodic Protection")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1572)}>
            {ui.text("vendors-" + (row[1] + 1573), "HSS Drill Bit 3/8")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1574)}>
            {ui.text("vendors-" + (row[1] + 1575), "MS Profile Cutting")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1576)}>
            {ui.text("vendors-" + (row[1] + 1577), "Paint")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1578)}>
            {ui.text("vendors-" + (row[1] + 1579), "Paints")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1580)}>
            {ui.text("vendors-" + (row[1] + 1581), "statutory signages/SOP/displays")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1582)}>
            {ui.text("vendors-" + (row[1] + 1583), "Style 20 5 MM Met Jointing Sheet Champion Make")}
          </option>
        </optgroup>
        <optgroup
          label={"Services & labour › Civil labour & site works (12)"}
          data-native-key={"vendors-" + (row[1] + 1584)}
        >
          <option data-native-key={"vendors-" + (row[1] + 1585)}>
            {ui.text("vendors-" + (row[1] + 1586), "Civil work for  SKU : CWGB-0001")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1587)}>
            {ui.text(
              "vendors-" + (row[1] + 1588),
              "Labour charge for earthwork excavation for footings and basement foundation etc. per cft",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1589)}>
            {ui.text(
              "vendors-" + (row[1] + 1590),
              "Labour charges for laying of 1:2:4 PCC with 20mm metal and robo sand",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1591)}>
            {ui.text(
              "vendors-" + (row[1] + 1592),
              "Labour charges for laying of 1:3:6 PCC with 20mm metal and robo sand",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1593)}>
            {ui.text(
              "vendors-" + (row[1] + 1594),
              "Labour charges for laying of 1:3:6 PCC with 50mm metal and robo sand",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1595)}>
            {ui.text(
              "vendors-" + (row[1] + 1596),
              "Laying of RCC with 1:1.5:3 concrete and 10mm steel including shuttering and labour",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1597)}>
            {ui.text(
              "vendors-" + (row[1] + 1598),
              "supply and erection of Chain linking fencing with 12 gauge, 50mm x 50mm",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1599)}>
            {ui.text("vendors-" + (row[1] + 1600), "Supply and fabrication of 150 ISMB including erection")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1601)}>
            {ui.text(
              "vendors-" + (row[1] + 1602),
              "Supply and fabrication of 75mm dia pipe trusses including erection",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1603)}>
            {ui.text("vendors-" + (row[1] + 1604), "Supply and laying of GI sheets including labour charges")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1605)}>
            {ui.text("vendors-" + (row[1] + 1606), "Supply and transportation of red soil")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1607)}>
            {ui.text("vendors-" + (row[1] + 1608), "Top PCC work with Material (M15) and Labour")}
          </option>
        </optgroup>
        <optgroup
          label={"Services & labour › Installation, testing & commissioning (10)"}
          data-native-key={"vendors-" + (row[1] + 1609)}
        >
          <option data-native-key={"vendors-" + (row[1] + 1610)}>
            {ui.text("vendors-" + (row[1] + 1611), "Commissioning charges")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1612)}>
            {ui.text("vendors-" + (row[1] + 1613), "DONT USE Installation & commissioning (Day basis)")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1614)}>
            {ui.text("vendors-" + (row[1] + 1615), "Installation & commissioning")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1616)}>
            {ui.text("vendors-" + (row[1] + 1617), "Installation & Pressure Testing")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1618)}>
            {ui.text("vendors-" + (row[1] + 1619), "Installation, Pressure Testing & Commissioning")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1620)}>
            {ui.text(
              "vendors-" + (row[1] + 1621),
              "Labour Charges for erection, installation and commissioning of LPG system",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1622)}>
            {ui.text("vendors-" + (row[1] + 1623), "leakage and testing")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1624)}>
            {ui.text("vendors-" + (row[1] + 1625), "Nitrogen Testing")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1626)}>
            {ui.text("vendors-" + (row[1] + 1627), "Supervision Charges (Day Basis)")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1628)}>
            {ui.text("vendors-" + (row[1] + 1629), "Supervision of installation and Commissioning")}
          </option>
        </optgroup>
        <optgroup
          label={"Services & labour › Freight, transport & loading (8)"}
          data-native-key={"vendors-" + (row[1] + 1630)}
        >
          <option data-native-key={"vendors-" + (row[1] + 1631)}>
            {ui.text("vendors-" + (row[1] + 1632), "Delivery Charges")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1633)}>
            {ui.text("vendors-" + (row[1] + 1634), "eicher pro 6028")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1635)}>
            {ui.text("vendors-" + (row[1] + 1636), "Freight Charges")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1637)}>
            {ui.text("vendors-" + (row[1] + 1638), "Loading Charges")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1639)}>
            {ui.text("vendors-" + (row[1] + 1640), "Packing/Forwarding charges")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1641)}>
            {ui.text("vendors-" + (row[1] + 1642), "Transportation Charges")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1643)}>
            {ui.text("vendors-" + (row[1] + 1644), "Transportation Charges.")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1645)}>
            {ui.text("vendors-" + (row[1] + 1646), "Travelling Charges.")}
          </option>
        </optgroup>
        <optgroup
          label={"Services & labour › Licences, certification & consultancy (4)"}
          data-native-key={"vendors-" + (row[1] + 1647)}
        >
          <option data-native-key={"vendors-" + (row[1] + 1648)}>
            {ui.text("vendors-" + (row[1] + 1649), "Certification Services")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1650)}>
            {ui.text("vendors-" + (row[1] + 1651), "GST Consultancy")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1652)}>
            {ui.text("vendors-" + (row[1] + 1653), "PESO License Charges (Including 5 Years License Fees)")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1654)}>
            {ui.text("vendors-" + (row[1] + 1655), "Tax Audit Fees")}
          </option>
        </optgroup>
        <optgroup
          label={"Services & labour › Pipeline, painting & job-work labour (7)"}
          data-native-key={"vendors-" + (row[1] + 1656)}
        >
          <option data-native-key={"vendors-" + (row[1] + 1657)}>
            {ui.text("vendors-" + (row[1] + 1658), "40MM Mild Steel 'C' Class Pipeline including Labour Charges")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1659)}>
            {ui.text("vendors-" + (row[1] + 1660), "80MM Mild Steel 'C' Class Pipeline including Labour Charges")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1661)}>
            {ui.text("vendors-" + (row[1] + 1662), "JOB WORK CHARGES")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1663)}>
            {ui.text("vendors-" + (row[1] + 1664), "Labour Charges")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1665)}>
            {ui.text("vendors-" + (row[1] + 1666), "Painting Charges")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1667)}>
            {ui.text("vendors-" + (row[1] + 1668), "Painting Charges - Service")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1669)}>
            {ui.text("vendors-" + (row[1] + 1670), "Service Charge for Pipeline Rework")}
          </option>
        </optgroup>
        <optgroup
          label={"Services & labour › Insurance, rentals & service fees (10)"}
          data-native-key={"vendors-" + (row[1] + 1671)}
        >
          <option data-native-key={"vendors-" + (row[1] + 1672)}>
            {ui.text("vendors-" + (row[1] + 1673), "Ad Services")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1674)}>
            {ui.text("vendors-" + (row[1] + 1675), "Cylinder Rent")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1676)}>
            {ui.text("vendors-" + (row[1] + 1677), "DOC. CHARGES PART DEF. RETURN")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1678)}>
            {ui.text(
              "vendors-" + (row[1] + 1679),
              "Growth Level 1 Monthly fixed or 0.35% of sales whichever is higher",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1680)}>
            {ui.text("vendors-" + (row[1] + 1681), "INSURANCE FOR LPG")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1682)}>
            {ui.text("vendors-" + (row[1] + 1683), "Material Charges")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1684)}>
            {ui.text("vendors-" + (row[1] + 1685), "Material charges")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1686)}>
            {ui.text("vendors-" + (row[1] + 1687), "Miscellaneous.")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1688)}>
            {ui.text("vendors-" + (row[1] + 1689), "Rental recovery")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1690)}>
            {ui.text("vendors-" + (row[1] + 1691), "Service Charges")}
          </option>
        </optgroup>
        <optgroup
          label={"Adjustments › Energy-saving & recovery equipment (2)"}
          data-native-key={"vendors-" + (row[1] + 1692)}
        >
          <option data-native-key={"vendors-" + (row[1] + 1693)}>
            {ui.text("vendors-" + (row[1] + 1694), "Heat Recovery Unit(Economiser)")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1695)}>
            {ui.text("vendors-" + (row[1] + 1696), "Vapour Recovery Compresso")}
          </option>
        </optgroup>
        <optgroup label={"Adjustments › Charges & adjustments (3)"} data-native-key={"vendors-" + (row[1] + 1697)}>
          <option data-native-key={"vendors-" + (row[1] + 1698)}>
            {ui.text("vendors-" + (row[1] + 1699), "Custom Item")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1700)}>
            {ui.text("vendors-" + (row[1] + 1701), "HPCL Interest")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1702)}>
            {ui.text("vendors-" + (row[1] + 1703), "Penalty")}
          </option>
        </optgroup>
        <optgroup
          label={"Other › To be reviewed (unclear names / part codes) (6)"}
          data-native-key={"vendors-" + (row[1] + 1704)}
        >
          <option data-native-key={"vendors-" + (row[1] + 1705)}>
            {ui.text("vendors-" + (row[1] + 1706), "02F3331SG")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1707)}>
            {ui.text("vendors-" + (row[1] + 1708), "05F3331SN")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1709)}>
            {ui.text("vendors-" + (row[1] + 1710), "06F3331CG")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1711)}>
            {ui.text("vendors-" + (row[1] + 1712), "Jalaram Lock")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1713)}>
            {ui.text("vendors-" + (row[1] + 1714), "Mijagra")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1715)}>
            {ui.text("vendors-" + (row[1] + 1716), "odamba")}
          </option>
        </optgroup>
        <optgroup label={"Other › Vehicles & trailers (4)"} data-native-key={"vendors-" + (row[1] + 1717)}>
          <option data-native-key={"vendors-" + (row[1] + 1718)}>
            {ui.text("vendors-" + (row[1] + 1719), "ASHOK LEYLAND 1415 HE, 14.05T GVW")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1720)}>
            {ui.text("vendors-" + (row[1] + 1721), "Bharat Benz 4032T AMT")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1722)}>
            {ui.text("vendors-" + (row[1] + 1723), "Supply of Tripple Axle Running Gear/Semi Trailer (Length 6000mm)")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1724)}>
            {ui.text("vendors-" + (row[1] + 1725), "TATA Infra EV FB LX White")}
          </option>
        </optgroup>
        <optgroup
          label={"Other › Insurance, audit & statutory fees (6)"}
          data-native-key={"vendors-" + (row[1] + 1726)}
        >
          <option data-native-key={"vendors-" + (row[1] + 1727)}>
            {ui.text("vendors-" + (row[1] + 1728), "Fuel Expenses")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1729)}>
            {ui.text("vendors-" + (row[1] + 1730), "GSTR 9 & 9C - Audit Fee")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1731)}>
            {ui.text("vendors-" + (row[1] + 1732), "Insurance")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1733)}>
            {ui.text(
              "vendors-" + (row[1] + 1734),
              "Layout approval from CCOE & Grant of License including Certification",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1735)}>
            {ui.text("vendors-" + (row[1] + 1736), "Steam")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1737)}>
            {ui.text("vendors-" + (row[1] + 1738), "Transit Insurance")}
          </option>
        </optgroup>
        <optgroup
          label={"Other › Burner, boiler & combustion equipment (11)"}
          data-native-key={"vendors-" + (row[1] + 1739)}
        >
          <option data-native-key={"vendors-" + (row[1] + 1740)}>
            {ui.text(
              "vendors-" + (row[1] + 1741),
              "1000 Kg/hr Water-cooled premix flat-flame low-NOx steam generator - Clear Energy Make",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1742)}>
            {ui.text("vendors-" + (row[1] + 1743), "AIR /GAS REGULATING ASSEMBLY")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1744)}>
            {ui.text("vendors-" + (row[1] + 1745), "BI.01.X.1.G.S  for Bitumen Tank Heating of 15 to 25 Tons")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1746)}>
            {ui.text("vendors-" + (row[1] + 1747), "Champion Gas Kit")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1748)}>
            {ui.text("vendors-" + (row[1] + 1749), "CONVERSION KIT FROM WESMAN")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1750)}>
            {ui.text("vendors-" + (row[1] + 1751), "Corken Coro-Vane")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1752)}>
            {ui.text("vendors-" + (row[1] + 1753), "Efficiency Monitoring System")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1754)}>
            {ui.text("vendors-" + (row[1] + 1755), "FORCED DRAFT COMBUSTION AIR FAN")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1756)}>
            {ui.text(
              "vendors-" + (row[1] + 1757),
              "Oxygen Control kit QGO2 (Siemens) With QGO2 Probe & PLL Module (Optional)",
            )}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1758)}>
            {ui.text("vendors-" + (row[1] + 1759), "TBR FGR 16 A.C.250 with Adjustable Flame Geometry")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1760)}>
            {ui.text("vendors-" + (row[1] + 1761), "vaporighVapoRight FDAA Forced Draft Ambientt")}
          </option>
        </optgroup>
        <optgroup
          label={"Other › Gas spares (PCB, multiblock, probes, RTD) (8)"}
          data-native-key={"vendors-" + (row[1] + 1762)}
        >
          <option data-native-key={"vendors-" + (row[1] + 1763)}>
            {ui.text("vendors-" + (row[1] + 1764), "ERS.LP.KPL.MB 410/412/415 AC230V GEM.")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1765)}>
            {ui.text("vendors-" + (row[1] + 1766), "EWF04V-008 NORMALLY CLOSED FOFC AUTOMATICRESET GAS")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1767)}>
            {ui.text("vendors-" + (row[1] + 1768), "N.C.V (S) 3/8")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1769)}>
            {ui.text("vendors-" + (row[1] + 1770), "NBP Sonda BPN 18 R-20178574")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1771)}>
            {ui.text("vendors-" + (row[1] + 1772), "O ring")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1773)}>
            {ui.text("vendors-" + (row[1] + 1774), "PCB for MB-DLE 410 B01 S20")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1775)}>
            {ui.text("vendors-" + (row[1] + 1776), "RTD Assly 475Lg")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1777)}>
            {ui.text("vendors-" + (row[1] + 1778), "Spare PCB for MBDLE410")}
          </option>
        </optgroup>
        <optgroup
          label={"Other › Regulation, liquid traps, arrestors & flexibles (20)"}
          data-native-key={"vendors-" + (row[1] + 1779)}
        >
          <option data-native-key={"vendors-" + (row[1] + 1780)}>
            {ui.text("vendors-" + (row[1] + 1781), '1"Liquidtorap with Accessories')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1782)}>
            {ui.text("vendors-" + (row[1] + 1783), "19Kg Opening Stock")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1784)}>
            {ui.text("vendors-" + (row[1] + 1785), "1ST STAGE GAS REGULATION STATION")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1786)}>
            {ui.text("vendors-" + (row[1] + 1787), "32X1'' MTA")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1788)}>
            {ui.text("vendors-" + (row[1] + 1789), "ACCESSORIES")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1790)}>
            {ui.text("vendors-" + (row[1] + 1791), "ADBLUE GAULF ( 20 L)")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1792)}>
            {ui.text("vendors-" + (row[1] + 1793), "Connector")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1794)}>
            {ui.text("vendors-" + (row[1] + 1795), 'Double Doom Liquid trap 1.5"')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1796)}>
            {ui.text("vendors-" + (row[1] + 1797), "Flexible Connector")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1798)}>
            {ui.text("vendors-" + (row[1] + 1799), "Flexible Connector - F50")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1800)}>
            {ui.text("vendors-" + (row[1] + 1801), "GAS Flow Mater M1010 - 1.5 Bar Landis GYR")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1802)}>
            {ui.text("vendors-" + (row[1] + 1803), 'Liquid Trap - 1"')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1804)}>
            {ui.text("vendors-" + (row[1] + 1805), "P. Guage")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1806)}>
            {ui.text("vendors-" + (row[1] + 1807), "Qrc Female")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1808)}>
            {ui.text("vendors-" + (row[1] + 1809), "R1 Flexible 3/4''")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1810)}>
            {ui.text("vendors-" + (row[1] + 1811), 'R9102Vanaz Flame Arrestor 1"BSP')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1812)}>
            {ui.text("vendors-" + (row[1] + 1813), "Suraksha Flexible -3 Cyl")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1814)}>
            {ui.text("vendors-" + (row[1] + 1815), "Vanaz Flame Arrestor")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1816)}>
            {ui.text("vendors-" + (row[1] + 1817), "vanaz R-2301")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1818)}>
            {ui.text("vendors-" + (row[1] + 1819), "Y Type Stainner")}
          </option>
        </optgroup>
        <optgroup
          label={"Other › Electrical & control (contactors, MCB, batteries) (16)"}
          data-native-key={"vendors-" + (row[1] + 1820)}
        >
          <option data-native-key={"vendors-" + (row[1] + 1821)}>
            {ui.text("vendors-" + (row[1] + 1822), "16AMP 3PIN TOP")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1823)}>
            {ui.text("vendors-" + (row[1] + 1824), "4-6X6 Copper Lug")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1825)}>
            {ui.text("vendors-" + (row[1] + 1826), "6 sq mm 4 core CU Flexi")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1827)}>
            {ui.text("vendors-" + (row[1] + 1828), "ACO Display")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1829)}>
            {ui.text("vendors-" + (row[1] + 1830), "BNC (JASCOM)")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1831)}>
            {ui.text("vendors-" + (row[1] + 1832), "CCTV Camera")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1833)}>
            {ui.text("vendors-" + (row[1] + 1834), "Contactor")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1835)}>
            {ui.text("vendors-" + (row[1] + 1836), "EXIDE")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1837)}>
            {ui.text("vendors-" + (row[1] + 1838), "EXIDE EEZY")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1839)}>
            {ui.text("vendors-" + (row[1] + 1840), "GLD Board")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1841)}>
            {ui.text("vendors-" + (row[1] + 1842), "GLD unit with TFT Display")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1843)}>
            {ui.text("vendors-" + (row[1] + 1844), "MCC cum ICP")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1845)}>
            {ui.text("vendors-" + (row[1] + 1846), "MNX25 3 Pole Contractor [ CS941122a]")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1847)}>
            {ui.text("vendors-" + (row[1] + 1848), "MNX25 3 Pole Contractor[CS9411 Orl 10a]")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1849)}>
            {ui.text("vendors-" + (row[1] + 1850), "RCBO 40 A 4 Pole")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1851)}>
            {ui.text("vendors-" + (row[1] + 1852), "Straco 12 Modular Box")}
          </option>
        </optgroup>
        <optgroup label={"Other › Paints, thinners & adhesives (14)"} data-native-key={"vendors-" + (row[1] + 1853)}>
          <option data-native-key={"vendors-" + (row[1] + 1854)}>
            {ui.text("vendors-" + (row[1] + 1855), "Apcolite")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1856)}>
            {ui.text("vendors-" + (row[1] + 1857), "Araldite 90 Gm")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1858)}>
            {ui.text("vendors-" + (row[1] + 1859), "Black Japan")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1860)}>
            {ui.text("vendors-" + (row[1] + 1861), "brush 50mm")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1862)}>
            {ui.text("vendors-" + (row[1] + 1863), "Dordu Industrial Yellow")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1864)}>
            {ui.text("vendors-" + (row[1] + 1865), "G P thinner")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1866)}>
            {ui.text("vendors-" + (row[1] + 1867), "Golden Yellow")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1868)}>
            {ui.text("vendors-" + (row[1] + 1869), "GP Thinner 5ltr")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1870)}>
            {ui.text("vendors-" + (row[1] + 1871), "M-Seal (90gm) (P06010013)")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1872)}>
            {ui.text("vendors-" + (row[1] + 1873), "Roller Brush")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1874)}>
            {ui.text("vendors-" + (row[1] + 1875), "TARFLED (18 %)")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1876)}>
            {ui.text("vendors-" + (row[1] + 1877), "THINNER(DFBM0041)")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1878)}>
            {ui.text("vendors-" + (row[1] + 1879), "Unvulcanised Rubber Black Neoprene")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1880)}>
            {ui.text("vendors-" + (row[1] + 1881), "yellow metal primer")}
          </option>
        </optgroup>
        <optgroup label={"Other › Civil, flooring & site work (5)"} data-native-key={"vendors-" + (row[1] + 1882)}>
          <option data-native-key={"vendors-" + (row[1] + 1883)}>
            {ui.text("vendors-" + (row[1] + 1884), "Form Work for Column pedestal beams")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1885)}>
            {ui.text("vendors-" + (row[1] + 1886), "Laying of 1:3:6 PCC with 40mm metal")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1887)}>
            {ui.text("vendors-" + (row[1] + 1888), "RCC M25 over PCC work for flooring work")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1889)}>
            {ui.text("vendors-" + (row[1] + 1890), "supply and filling of murrum")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1891)}>
            {ui.text("vendors-" + (row[1] + 1892), "VDF Flooring")}
          </option>
        </optgroup>
        <optgroup label={"Other › MS weld fittings & short pieces (6)"} data-native-key={"vendors-" + (row[1] + 1893)}>
          <option data-native-key={"vendors-" + (row[1] + 1894)}>
            {ui.text("vendors-" + (row[1] + 1895), 'M.S B/W/R 1" x 3/4"')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1896)}>
            {ui.text("vendors-" + (row[1] + 1897), 'M.S B/w/r 1.5 " x 1"')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1898)}>
            {ui.text("vendors-" + (row[1] + 1899), 'M.S S/W/E 1"')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1900)}>
            {ui.text("vendors-" + (row[1] + 1901), "M.S S/W/E 3''")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1902)}>
            {ui.text("vendors-" + (row[1] + 1903), "M.S S/W/S 50mm")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1904)}>
            {ui.text("vendors-" + (row[1] + 1905), 'M.S S/W/T 1"')}
          </option>
        </optgroup>
        <optgroup
          label={"Other › Tools, cutting wheels, PPE & consumables (38)"}
          data-native-key={"vendors-" + (row[1] + 1906)}
        >
          <option data-native-key={"vendors-" + (row[1] + 1907)}>
            {ui.text("vendors-" + (row[1] + 1908), "1 LB Hammer")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1909)}>
            {ui.text("vendors-" + (row[1] + 1910), '12" Leather Canvas Handgloves')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1911)}>
            {ui.text("vendors-" + (row[1] + 1912), "4 Cutting wheel")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1913)}>
            {ui.text("vendors-" + (row[1] + 1914), "4 Grending wheel")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1915)}>
            {ui.text("vendors-" + (row[1] + 1916), "4*1 MM cut off wheel Slim Cut Green D/Net")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1917)}>
            {ui.text("vendors-" + (row[1] + 1918), "4X1MM CUT OFF WHEEL GREEN")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1919)}>
            {ui.text("vendors-" + (row[1] + 1920), "Black Glass")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1921)}>
            {ui.text("vendors-" + (row[1] + 1922), "chisel")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1923)}>
            {ui.text("vendors-" + (row[1] + 1924), "Cut off Machine GCO 220")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1925)}>
            {ui.text("vendors-" + (row[1] + 1926), "cutting disc 4'' freemens")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1927)}>
            {ui.text("vendors-" + (row[1] + 1928), 'CUTTING WHEEL 4"(DFBM977)')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1929)}>
            {ui.text("vendors-" + (row[1] + 1930), "DC Wheel 4X6(Black)")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1931)}>
            {ui.text("vendors-" + (row[1] + 1932), 'Fastener 8mm x 3"')}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1933)}>
            {ui.text("vendors-" + (row[1] + 1934), "Fix Spenner")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1935)}>
            {ui.text("vendors-" + (row[1] + 1936), "grainding disc 4''")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1937)}>
            {ui.text("vendors-" + (row[1] + 1938), "hammer")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1939)}>
            {ui.text("vendors-" + (row[1] + 1940), "Hammer Drill Bit")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1941)}>
            {ui.text("vendors-" + (row[1] + 1942), "Hammer Drill Bit 8mm")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1943)}>
            {ui.text("vendors-" + (row[1] + 1944), "Jeans Hand Gloves( 50004127)")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1945)}>
            {ui.text("vendors-" + (row[1] + 1946), "kach paper 150")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1947)}>
            {ui.text("vendors-" + (row[1] + 1948), "Kach Paper for Metal")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1949)}>
            {ui.text("vendors-" + (row[1] + 1950), "Leval Bottle")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1951)}>
            {ui.text("vendors-" + (row[1] + 1952), "line dori cotton")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1953)}>
            {ui.text("vendors-" + (row[1] + 1954), "Major tape 3mtrs")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1955)}>
            {ui.text("vendors-" + (row[1] + 1956), "Major tape 5mtrs")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1957)}>
            {ui.text("vendors-" + (row[1] + 1958), "Metal Screw 25*8")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1959)}>
            {ui.text("vendors-" + (row[1] + 1960), "RAWL FASTENER 10 MM")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1961)}>
            {ui.text("vendors-" + (row[1] + 1962), "roller")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1963)}>
            {ui.text("vendors-" + (row[1] + 1964), "self drilling screw 20*10")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1965)}>
            {ui.text("vendors-" + (row[1] + 1966), "Taflon Tape")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1967)}>
            {ui.text("vendors-" + (row[1] + 1968), "Taparia Fix Spainer 24X26")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1969)}>
            {ui.text("vendors-" + (row[1] + 1970), "Taparia ring spainer 24'27")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1971)}>
            {ui.text("vendors-" + (row[1] + 1972), "Taparia Screw Driver 905")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1973)}>
            {ui.text("vendors-" + (row[1] + 1974), "Taparia Tester 814")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1975)}>
            {ui.text("vendors-" + (row[1] + 1976), "Tape")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1977)}>
            {ui.text("vendors-" + (row[1] + 1978), "tiles cutter")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1979)}>
            {ui.text("vendors-" + (row[1] + 1980), "WASHER M-12")}
          </option>
          <option data-native-key={"vendors-" + (row[1] + 1981)}>
            {ui.text("vendors-" + (row[1] + 1982), "White Glass")}
          </option>
        </optgroup>
        <optgroup
          className={ui.className("vendors-" + (row[1] + 1983), "v10og")}
          label={"Not in the list?"}
          data-native-key={"vendors-" + (row[1] + 1983)}
        >
          {ui.itemApprovalQuoteItems().map((row) => (
            <option key={row.id} value={row.id}>
              {row.name}
              {row.pending ? " · Pending approval" : ""}
            </option>
          ))}
          <option data-native-key={"vendors-" + (row[1] + 1984)}>
            {ui.text("vendors-" + (row[1] + 1985), "+ Create new item…")}
          </option>
        </optgroup>
      </select>
      <span className={ui.className("vendors-" + (row[1] + 1986), "mk")} data-native-key={"vendors-" + (row[1] + 1986)}>
        {ui.text("vendors-" + (row[1] + 1987), "6")}
      </span>
    </td>
  ),
  (ui, row) => (
    <td key={row[1]} data-native-key={"vendors-" + row[1]}>
      <select
        className={ui.className("vendors-" + (row[1] + 1), "select")}
        data-native-key={"vendors-" + (row[1] + 1)}
        value={ui.value("vendors-" + (row[1] + 1), "Category…")}
        onChange={(event) => ui.change("vendors-" + (row[1] + 1), event.target.value, event)}
      >
        <option data-native-key={"vendors-" + (row[1] + 2)}>{ui.text("vendors-" + (row[1] + 3), "Category…")}</option>
        <option data-native-key={"vendors-" + (row[1] + 4)}>{ui.text("vendors-" + (row[1] + 5), "Burner")}</option>
        <option data-native-key={"vendors-" + (row[1] + 6)}>{ui.text("vendors-" + (row[1] + 7), "Vaporiser")}</option>
        <option data-native-key={"vendors-" + (row[1] + 8)}>
          {ui.text("vendors-" + (row[1] + 9), "Cylinder manifold / LOT")}
        </option>
        <option data-native-key={"vendors-" + (row[1] + 10)}>
          {ui.text("vendors-" + (row[1] + 11), "Gas detection")}
        </option>
        <option data-native-key={"vendors-" + (row[1] + 12)}>
          {ui.text("vendors-" + (row[1] + 13), "Fire protection")}
        </option>
        <option data-native-key={"vendors-" + (row[1] + 14)}>
          {ui.text("vendors-" + (row[1] + 15), "Pipeline & fittings")}
        </option>
        <option data-native-key={"vendors-" + (row[1] + 16)}>
          {ui.text("vendors-" + (row[1] + 17), "Valves & instrumentation")}
        </option>
        <option data-native-key={"vendors-" + (row[1] + 18)}>
          {ui.text("vendors-" + (row[1] + 19), "Civil & shed")}
        </option>
        <option data-native-key={"vendors-" + (row[1] + 20)}>
          {ui.text("vendors-" + (row[1] + 21), "Electrical & cabling")}
        </option>
        <option data-native-key={"vendors-" + (row[1] + 22)}>
          {ui.text("vendors-" + (row[1] + 23), "Installation contractor")}
        </option>
        <option data-native-key={"vendors-" + (row[1] + 24)}>
          {ui.text("vendors-" + (row[1] + 25), "Scissor lift / equipment")}
        </option>
        <option data-native-key={"vendors-" + (row[1] + 26)}>{ui.text("vendors-" + (row[1] + 27), "Transport")}</option>
        <option data-native-key={"vendors-" + (row[1] + 28)}>
          {ui.text("vendors-" + (row[1] + 29), "PESO / consultant")}
        </option>
        <option data-native-key={"vendors-" + (row[1] + 30)}>{ui.text("vendors-" + (row[1] + 31), "Other")}</option>
      </select>
    </td>
  ),
  (ui, row) => (
    <td key={row[1]} data-native-key={"vendors-" + row[1]}>
      <input
        className={ui.className("vendors-" + (row[1] + 1), row[2])}
        placeholder={row[3]}
        data-native-key={"vendors-" + (row[1] + 1)}
        value={ui.value("vendors-" + (row[1] + 1), "")}
        onChange={(event) => ui.change("vendors-" + (row[1] + 1), event.target.value, event)}
      />
    </td>
  ),
  (ui, row) => (
    <td key={row[1]} data-native-key={"vendors-" + row[1]}>
      <select
        className={ui.className("vendors-" + (row[1] + 1), "select")}
        data-native-key={"vendors-" + (row[1] + 1)}
        value={ui.value("vendors-" + (row[1] + 1), "Terms…")}
        onChange={(event) => ui.change("vendors-" + (row[1] + 1), event.target.value, event)}
      >
        <option data-native-key={"vendors-" + (row[1] + 2)}>{ui.text("vendors-" + (row[1] + 3), "Terms…")}</option>
        <option data-native-key={"vendors-" + (row[1] + 4)}>{ui.text("vendors-" + (row[1] + 5), "Against PI")}</option>
        <option data-native-key={"vendors-" + (row[1] + 6)}>
          {ui.text("vendors-" + (row[1] + 7), "50 % advance")}
        </option>
        <option data-native-key={"vendors-" + (row[1] + 8)}>{ui.text("vendors-" + (row[1] + 9), "15 days")}</option>
        <option data-native-key={"vendors-" + (row[1] + 10)}>{ui.text("vendors-" + (row[1] + 11), "30 days")}</option>
        <option data-native-key={"vendors-" + (row[1] + 12)}>{ui.text("vendors-" + (row[1] + 13), "RA bills")}</option>
      </select>
    </td>
  ),
  (ui, row) => (
    <td key={row[1]} data-native-key={"vendors-" + row[1]}>
      <label
        className={ui.className("vendors-" + (row[1] + 1), "btn sm")}
        style={{ cursor: "pointer" }}
        data-native-key={"vendors-" + (row[1] + 1)}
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
          data-native-key={"vendors-" + (row[1] + 2)}
        >
          <path d={"M12 21V9M6 13l6-6 6 6M4 3h16"} data-native-key={"vendors-" + (row[1] + 3)}></path>
        </svg>
        {ui.text("vendors-" + (row[1] + 4), " Upload quotation")}
        <input
          type={"file"}
          style={{ display: "none" }}
          data-native-key={"vendors-" + (row[1] + 5)}
          onChange={(event) => ui.file("vendors-" + (row[1] + 5), event.target.files)}
        />
      </label>
    </td>
  ),
  (ui, row) => (
    <td key={row[1]} data-native-key={"vendors-" + row[1]}>
      <select
        className={ui.className("vendors-" + (row[1] + 1), "select")}
        data-native-key={"vendors-" + (row[1] + 1)}
        value={ui.value("vendors-" + (row[1] + 1), "Active")}
        onChange={(event) => ui.change("vendors-" + (row[1] + 1), event.target.value, event)}
      >
        <option data-native-key={"vendors-" + (row[1] + 2)}>{ui.text("vendors-" + (row[1] + 3), "Active")}</option>
        <option data-native-key={"vendors-" + (row[1] + 4)}>{ui.text("vendors-" + (row[1] + 5), "On Hold")}</option>
      </select>
    </td>
  ),
  (ui, row) => (
    <td key={row[1]} className={ui.className("vendors-" + row[1], "muted")} data-native-key={"vendors-" + row[1]}>
      {ui.text("vendors-" + (row[1] + 1), "—")}
    </td>
  ),
  (ui, row) => (
    <td key={row[1]} data-native-key={"vendors-" + row[1]}>
      <button
        className={ui.className("vendors-" + (row[1] + 1), "btn sm primary")}
        type={"button"}
        data-native-key={"vendors-" + (row[1] + 1)}
        onClick={(event) => ui.activate("vendors-" + (row[1] + 1), event)}
      >
        {ui.text("vendors-" + (row[1] + 2), "Save")}
      </button>
    </td>
  ),
]
