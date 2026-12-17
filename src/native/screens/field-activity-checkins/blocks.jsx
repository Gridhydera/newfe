// Table bodies and other blocks that ui.rows() / ui.boardColumn() read element by element.
// They are plain render functions (not components) so those helpers still see the real <tr>/<div> elements.

export function renderPfr(ui) {
  return (
    <tr
      className={ui.className("field-activity-checkins-1888", "pfr")}
      data-pid={"ravi"}
      tabIndex={"0"}
      aria-expanded={"false"}
      data-native-key="field-activity-checkins-1888"
      onClick={(event) => ui.activate("field-activity-checkins-1888", event)}
    >
      {ui.text("field-activity-checkins-1889", "\n      ")}
      <th
        scope={"row"}
        data-native-key="field-activity-checkins-1890"
        onClick={(event) => ui.activate("field-activity-checkins-1890", event)}
      >
        <div
          className={ui.className("field-activity-checkins-1891", "pfp")}
          data-native-key="field-activity-checkins-1891"
        >
          <span
            className={ui.className("field-activity-checkins-1892", "pfav")}
            style={{ background: "#1B5E3F" }}
            data-native-key="field-activity-checkins-1892"
          >
            {ui.text("field-activity-checkins-1893", "RK")}
          </span>
          <div data-native-key="field-activity-checkins-1894">
            <b data-native-key="field-activity-checkins-1895">
              {ui.text("field-activity-checkins-1896", "Ravi Kumar")}
            </b>
            <small data-native-key="field-activity-checkins-1897">
              {ui.text("field-activity-checkins-1898", "Field Sales Engineer · Mansoorabad")}
            </small>
          </div>
        </div>
      </th>
      {ui.text("field-activity-checkins-1899", "\n      ")}
      <td data-native-key="field-activity-checkins-1900">
        <b
          className={ui.className("field-activity-checkins-1901", "pfg")}
          data-native-key="field-activity-checkins-1901"
        >
          {ui.text("field-activity-checkins-1902", "08:47")}
        </b>
        <span
          className={ui.className("field-activity-checkins-1903", "pftag ok")}
          data-native-key="field-activity-checkins-1903"
        >
          {ui.text("field-activity-checkins-1904", "on time")}
        </span>
        <small data-native-key="field-activity-checkins-1905">
          {ui.text("field-activity-checkins-1906", "Office · due 09:00")}
        </small>
      </td>
      {ui.text("field-activity-checkins-1907", "\n      ")}
      <td data-native-key="field-activity-checkins-1908">
        <span
          className={ui.className("field-activity-checkins-1909", "pfmut")}
          data-native-key="field-activity-checkins-1909"
        >
          {ui.text("field-activity-checkins-1910", "on duty")}
        </span>
        <small data-native-key="field-activity-checkins-1911">
          {ui.text("field-activity-checkins-1912", "4 h 28 m so far")}
        </small>
      </td>
      {ui.text("field-activity-checkins-1913", "\n      ")}
      <td data-native-key="field-activity-checkins-1914">
        <div
          className={ui.className("field-activity-checkins-1915", "pfvh")}
          data-native-key="field-activity-checkins-1915"
        >
          <b data-native-key="field-activity-checkins-1916">{ui.text("field-activity-checkins-1917", "3 of 5")}</b>
          <span
            className={ui.className("field-activity-checkins-1918", "pfmut")}
            data-native-key="field-activity-checkins-1918"
          >
            {ui.text("field-activity-checkins-1919", "3 of 3 in 200 m")}
          </span>
        </div>
        <div
          className={ui.className("field-activity-checkins-1920", "pfv")}
          data-native-key="field-activity-checkins-1920"
        >
          <span
            className={ui.className("field-activity-checkins-1921", "pfvc")}
            title={"Nilachal Bakery · Vanasthalipuram · arrived 09:38 · Refill / order booked"}
            data-native-key="field-activity-checkins-1921"
          >
            <i data-native-key="field-activity-checkins-1922">{ui.text("field-activity-checkins-1923", "●")}</i>
            <b data-native-key="field-activity-checkins-1924">
              {ui.text("field-activity-checkins-1925", "Nilachal Bakery")}
            </b>
            <span data-native-key="field-activity-checkins-1926">
              {ui.text("field-activity-checkins-1927", "43 min · Refill / order booked")}
            </span>
          </span>
          <span
            className={ui.className("field-activity-checkins-1928", "pfvc")}
            title={"City Care Clinic · Nagole · arrived 10:58 · Decision maker away"}
            data-native-key="field-activity-checkins-1928"
          >
            <i data-native-key="field-activity-checkins-1929">{ui.text("field-activity-checkins-1930", "●")}</i>
            <b data-native-key="field-activity-checkins-1931">
              {ui.text("field-activity-checkins-1932", "City Care Clinic")}
            </b>
            <span data-native-key="field-activity-checkins-1933">
              {ui.text("field-activity-checkins-1934", "1 h 04 m · Decision maker away")}
            </span>
          </span>
          <span
            className={ui.className("field-activity-checkins-1935", "pfvc live")}
            title={"Vasavi Ladies Hostel · Kothapet · arrived 12:41 · On site now"}
            data-native-key="field-activity-checkins-1935"
          >
            <i data-native-key="field-activity-checkins-1936">{ui.text("field-activity-checkins-1937", "●")}</i>
            <b data-native-key="field-activity-checkins-1938">
              {ui.text("field-activity-checkins-1939", "Vasavi Ladies Hostel")}
            </b>
            <span data-native-key="field-activity-checkins-1940">
              {ui.text("field-activity-checkins-1941", "34 min · live · On site now")}
            </span>
          </span>
        </div>
      </td>
      {ui.text("field-activity-checkins-1942", "\n      ")}
      <td data-native-key="field-activity-checkins-1943">
        <span
          className={ui.className("field-activity-checkins-1944", "pfl")}
          data-native-key="field-activity-checkins-1944"
        >
          {ui.text("field-activity-checkins-1945", "0 new · 1 moved")}
        </span>
        <small data-native-key="field-activity-checkins-1946">
          {ui.text("field-activity-checkins-1947", "Follow-ups 1 done · 1 due · ")}
          <b
            className={ui.className("field-activity-checkins-1948", "pfw")}
            data-native-key="field-activity-checkins-1948"
          >
            {ui.text("field-activity-checkins-1949", "1 missed")}
          </b>
        </small>
      </td>
      {ui.text("field-activity-checkins-1950", "\n      ")}
      <td data-native-key="field-activity-checkins-1951">
        <span
          className={ui.className("field-activity-checkins-1952", "pfl")}
          data-native-key="field-activity-checkins-1952"
        >
          {ui.text("field-activity-checkins-1953", "0 done")}
        </span>
        <small
          className={ui.className("field-activity-checkins-1954", "pfw")}
          data-native-key="field-activity-checkins-1954"
        >
          {ui.text("field-activity-checkins-1955", "2 overdue")}
        </small>
      </td>
      {ui.text("field-activity-checkins-1956", "\n      ")}
      <td data-native-key="field-activity-checkins-1957">
        <b data-native-key="field-activity-checkins-1958">{ui.text("field-activity-checkins-1959", "21.4 km")}</b>
        <small data-native-key="field-activity-checkins-1960">
          {ui.text("field-activity-checkins-1961", "1 h 40 m travel")}
        </small>
      </td>
      {ui.text("field-activity-checkins-1962", "\n      ")}
      <td data-native-key="field-activity-checkins-1963">
        <span
          className={ui.className("field-activity-checkins-1964", "pfmut")}
          data-native-key="field-activity-checkins-1964"
        >
          {ui.text("field-activity-checkins-1965", "no gaps")}
        </span>
        <small data-native-key="field-activity-checkins-1966">
          {ui.text("field-activity-checkins-1967", "last 13:14 · 🔋 36%")}
        </small>
      </td>
      {ui.text("field-activity-checkins-1968", "\n      ")}
      <td data-native-key="field-activity-checkins-1969">
        <span
          className={ui.className("field-activity-checkins-1970", "pill st-visit")}
          data-native-key="field-activity-checkins-1970"
        >
          {ui.text("field-activity-checkins-1971", "At a site")}
        </span>
        <small
          className={ui.className("field-activity-checkins-1972", "pfw")}
          data-native-key="field-activity-checkins-1972"
        >
          {ui.text("field-activity-checkins-1973", "1 flag")}
        </small>
      </td>
    </tr>
  )
}

export function renderPfr2(ui) {
  return (
    <tr
      className={ui.className("field-activity-checkins-1974", "pfr")}
      data-pid={"anil"}
      tabIndex={"0"}
      aria-expanded={"false"}
      data-native-key="field-activity-checkins-1974"
      onClick={(event) => ui.activate("field-activity-checkins-1974", event)}
    >
      {ui.text("field-activity-checkins-1975", "\n      ")}
      <th
        scope={"row"}
        data-native-key="field-activity-checkins-1976"
        onClick={(event) => ui.activate("field-activity-checkins-1976", event)}
      >
        <div
          className={ui.className("field-activity-checkins-1977", "pfp")}
          data-native-key="field-activity-checkins-1977"
        >
          <span
            className={ui.className("field-activity-checkins-1978", "pfav")}
            style={{ background: "#B5462B" }}
            data-native-key="field-activity-checkins-1978"
          >
            {ui.text("field-activity-checkins-1979", "A")}
          </span>
          <div data-native-key="field-activity-checkins-1980">
            <b data-native-key="field-activity-checkins-1981">{ui.text("field-activity-checkins-1982", "Akshay")}</b>
            <small data-native-key="field-activity-checkins-1983">
              {ui.text("field-activity-checkins-1984", "Field Sales Engineer · Mansoorabad")}
            </small>
          </div>
        </div>
      </th>
      {ui.text("field-activity-checkins-1985", "\n      ")}
      <td data-native-key="field-activity-checkins-1986">
        <b
          className={ui.className("field-activity-checkins-1987", "pfg")}
          data-native-key="field-activity-checkins-1987"
        >
          {ui.text("field-activity-checkins-1988", "08:56")}
        </b>
        <span
          className={ui.className("field-activity-checkins-1989", "pftag ok")}
          data-native-key="field-activity-checkins-1989"
        >
          {ui.text("field-activity-checkins-1990", "on time")}
        </span>
        <small data-native-key="field-activity-checkins-1991">
          {ui.text("field-activity-checkins-1992", "Office · due 09:00")}
        </small>
      </td>
      {ui.text("field-activity-checkins-1993", "\n      ")}
      <td data-native-key="field-activity-checkins-1994">
        <span
          className={ui.className("field-activity-checkins-1995", "pfmut")}
          data-native-key="field-activity-checkins-1995"
        >
          {ui.text("field-activity-checkins-1996", "on duty")}
        </span>
        <small data-native-key="field-activity-checkins-1997">
          {ui.text("field-activity-checkins-1998", "4 h 19 m so far")}
        </small>
      </td>
      {ui.text("field-activity-checkins-1999", "\n      ")}
      <td data-native-key="field-activity-checkins-2000">
        <div
          className={ui.className("field-activity-checkins-2001", "pfvh")}
          data-native-key="field-activity-checkins-2001"
        >
          <b data-native-key="field-activity-checkins-2002">{ui.text("field-activity-checkins-2003", "2 of 4")}</b>
          <span
            className={ui.className("field-activity-checkins-2004", "pfmut")}
            data-native-key="field-activity-checkins-2004"
          >
            {ui.text("field-activity-checkins-2005", "2 of 2 in 200 m")}
          </span>
        </div>
        <div
          className={ui.className("field-activity-checkins-2006", "pfv")}
          data-native-key="field-activity-checkins-2006"
        >
          <span
            className={ui.className("field-activity-checkins-2007", "pfvc")}
            title={"Sagar Biryani House · Dilsukhnagar · arrived 09:52 · Follow-up fixed"}
            data-native-key="field-activity-checkins-2007"
          >
            <i data-native-key="field-activity-checkins-2008">{ui.text("field-activity-checkins-2009", "●")}</i>
            <b data-native-key="field-activity-checkins-2010">
              {ui.text("field-activity-checkins-2011", "Sagar Biryani House")}
            </b>
            <span data-native-key="field-activity-checkins-2012">
              {ui.text("field-activity-checkins-2013", "48 min · Follow-up fixed")}
            </span>
          </span>
          <span
            className={ui.className("field-activity-checkins-2014", "pfvc")}
            title={"Hotel Krishna Residency · Saroornagar · arrived 11:18 · Refill / order booked"}
            data-native-key="field-activity-checkins-2014"
          >
            <i data-native-key="field-activity-checkins-2015">{ui.text("field-activity-checkins-2016", "●")}</i>
            <b data-native-key="field-activity-checkins-2017">
              {ui.text("field-activity-checkins-2018", "Hotel Krishna Residency")}
            </b>
            <span data-native-key="field-activity-checkins-2019">
              {ui.text("field-activity-checkins-2020", "1 h 33 m · Refill / order booked")}
            </span>
          </span>
        </div>
      </td>
      {ui.text("field-activity-checkins-2021", "\n      ")}
      <td data-native-key="field-activity-checkins-2022">
        <span
          className={ui.className("field-activity-checkins-2023", "pfl")}
          data-native-key="field-activity-checkins-2023"
        >
          {ui.text("field-activity-checkins-2024", "0 new · 2 moved · 1 proposal")}
        </span>
        <small data-native-key="field-activity-checkins-2025">
          {ui.text("field-activity-checkins-2026", "Follow-ups 1 done · 0 due · ")}
          <b
            className={ui.className("field-activity-checkins-2027", "pfw")}
            data-native-key="field-activity-checkins-2027"
          >
            {ui.text("field-activity-checkins-2028", "1 missed")}
          </b>
        </small>
      </td>
      {ui.text("field-activity-checkins-2029", "\n      ")}
      <td data-native-key="field-activity-checkins-2030">
        <span
          className={ui.className("field-activity-checkins-2031", "pfl")}
          data-native-key="field-activity-checkins-2031"
        >
          {ui.text("field-activity-checkins-2032", "1 done")}
        </span>
        <small
          className={ui.className("field-activity-checkins-2033", "pfw")}
          data-native-key="field-activity-checkins-2033"
        >
          {ui.text("field-activity-checkins-2034", "2 overdue")}
        </small>
      </td>
      {ui.text("field-activity-checkins-2035", "\n      ")}
      <td data-native-key="field-activity-checkins-2036">
        <b data-native-key="field-activity-checkins-2037">{ui.text("field-activity-checkins-2038", "28.9 km")}</b>
        <small data-native-key="field-activity-checkins-2039">
          {ui.text("field-activity-checkins-2040", "1 h 27 m travel")}
        </small>
      </td>
      {ui.text("field-activity-checkins-2041", "\n      ")}
      <td data-native-key="field-activity-checkins-2042">
        <span
          className={ui.className("field-activity-checkins-2043", "pfmut")}
          data-native-key="field-activity-checkins-2043"
        >
          {ui.text("field-activity-checkins-2044", "no gaps")}
        </span>
        <small data-native-key="field-activity-checkins-2045">
          {ui.text("field-activity-checkins-2046", "last 13:14 · 🔋 83%")}
        </small>
      </td>
      {ui.text("field-activity-checkins-2047", "\n      ")}
      <td data-native-key="field-activity-checkins-2048">
        <span
          className={ui.className("field-activity-checkins-2049", "pill st-travel")}
          data-native-key="field-activity-checkins-2049"
        >
          {ui.text("field-activity-checkins-2050", "On the move")}
        </span>
        <small
          className={ui.className("field-activity-checkins-2051", "pfw")}
          data-native-key="field-activity-checkins-2051"
        >
          {ui.text("field-activity-checkins-2052", "1 flag")}
        </small>
      </td>
    </tr>
  )
}

export function renderPfr3(ui) {
  return (
    <tr
      className={ui.className("field-activity-checkins-2053", "pfr")}
      data-pid={"priya"}
      tabIndex={"0"}
      aria-expanded={"false"}
      data-native-key="field-activity-checkins-2053"
      onClick={(event) => ui.activate("field-activity-checkins-2053", event)}
    >
      {ui.text("field-activity-checkins-2054", "\n      ")}
      <th
        scope={"row"}
        data-native-key="field-activity-checkins-2055"
        onClick={(event) => ui.activate("field-activity-checkins-2055", event)}
      >
        <div
          className={ui.className("field-activity-checkins-2056", "pfp")}
          data-native-key="field-activity-checkins-2056"
        >
          <span
            className={ui.className("field-activity-checkins-2057", "pfav")}
            style={{ background: "#C9A14A" }}
            data-native-key="field-activity-checkins-2057"
          >
            {ui.text("field-activity-checkins-2058", "SV")}
          </span>
          <div data-native-key="field-activity-checkins-2059">
            <b data-native-key="field-activity-checkins-2060">
              {ui.text("field-activity-checkins-2061", "Sneha Verma")}
            </b>
            <small data-native-key="field-activity-checkins-2062">
              {ui.text("field-activity-checkins-2063", "Field Sales Engineer · Mansoorabad")}
            </small>
          </div>
        </div>
      </th>
      {ui.text("field-activity-checkins-2064", "\n      ")}
      <td data-native-key="field-activity-checkins-2065">
        <b
          className={ui.className("field-activity-checkins-2066", "pfg")}
          data-native-key="field-activity-checkins-2066"
        >
          {ui.text("field-activity-checkins-2067", "09:05")}
        </b>
        <span
          className={ui.className("field-activity-checkins-2068", "pftag ok")}
          data-native-key="field-activity-checkins-2068"
        >
          {ui.text("field-activity-checkins-2069", "on time")}
        </span>
        <small data-native-key="field-activity-checkins-2070">
          {ui.text("field-activity-checkins-2071", "Office · due 09:00")}
        </small>
      </td>
      {ui.text("field-activity-checkins-2072", "\n      ")}
      <td data-native-key="field-activity-checkins-2073">
        <span
          className={ui.className("field-activity-checkins-2074", "pfmut")}
          data-native-key="field-activity-checkins-2074"
        >
          {ui.text("field-activity-checkins-2075", "on duty")}
        </span>
        <small data-native-key="field-activity-checkins-2076">
          {ui.text("field-activity-checkins-2077", "4 h 10 m so far")}
        </small>
      </td>
      {ui.text("field-activity-checkins-2078", "\n      ")}
      <td data-native-key="field-activity-checkins-2079">
        <div
          className={ui.className("field-activity-checkins-2080", "pfvh")}
          data-native-key="field-activity-checkins-2080"
        >
          <b data-native-key="field-activity-checkins-2081">{ui.text("field-activity-checkins-2082", "3 of 4")}</b>
          <span
            className={ui.className("field-activity-checkins-2083", "pfmut")}
            data-native-key="field-activity-checkins-2083"
          >
            {ui.text("field-activity-checkins-2084", "3 of 3 in 200 m")}
          </span>
        </div>
        <div
          className={ui.className("field-activity-checkins-2085", "pfv")}
          data-native-key="field-activity-checkins-2085"
        >
          <span
            className={ui.className("field-activity-checkins-2086", "pfvc")}
            title={"Sangam Dhaba · Nagole · arrived 09:40 · Decision maker away"}
            data-native-key="field-activity-checkins-2086"
          >
            <i data-native-key="field-activity-checkins-2087">{ui.text("field-activity-checkins-2088", "●")}</i>
            <b data-native-key="field-activity-checkins-2089">
              {ui.text("field-activity-checkins-2090", "Sangam Dhaba")}
            </b>
            <span data-native-key="field-activity-checkins-2091">
              {ui.text("field-activity-checkins-2092", "52 min · Decision maker away")}
            </span>
          </span>
          <span
            className={ui.className("field-activity-checkins-2093", "pfvc")}
            title={"Deccan Alloys · Cherlapally · arrived 10:51 · Decision maker away"}
            data-native-key="field-activity-checkins-2093"
          >
            <i data-native-key="field-activity-checkins-2094">{ui.text("field-activity-checkins-2095", "●")}</i>
            <b data-native-key="field-activity-checkins-2096">
              {ui.text("field-activity-checkins-2097", "Deccan Alloys")}
            </b>
            <span data-native-key="field-activity-checkins-2098">
              {ui.text("field-activity-checkins-2099", "1 h 40 m · Decision maker away")}
            </span>
          </span>
          <span
            className={ui.className("field-activity-checkins-2100", "pfvc live")}
            title={"Khadyam Tiffins · Uppal · arrived 13:02 · On site now"}
            data-native-key="field-activity-checkins-2100"
          >
            <i data-native-key="field-activity-checkins-2101">{ui.text("field-activity-checkins-2102", "●")}</i>
            <b data-native-key="field-activity-checkins-2103">
              {ui.text("field-activity-checkins-2104", "Khadyam Tiffins")}
            </b>
            <span data-native-key="field-activity-checkins-2105">
              {ui.text("field-activity-checkins-2106", "13 min · live · On site now")}
            </span>
          </span>
        </div>
      </td>
      {ui.text("field-activity-checkins-2107", "\n      ")}
      <td data-native-key="field-activity-checkins-2108">
        <span
          className={ui.className("field-activity-checkins-2109", "pfl")}
          data-native-key="field-activity-checkins-2109"
        >
          {ui.text("field-activity-checkins-2110", "1 new · 2 moved")}
        </span>
        <small data-native-key="field-activity-checkins-2111">
          {ui.text("field-activity-checkins-2112", "Follow-ups 2 done · 1 due · ")}
          <b
            className={ui.className("field-activity-checkins-2113", "pfw")}
            data-native-key="field-activity-checkins-2113"
          >
            {ui.text("field-activity-checkins-2114", "2 missed")}
          </b>
        </small>
      </td>
      {ui.text("field-activity-checkins-2115", "\n      ")}
      <td data-native-key="field-activity-checkins-2116">
        <span
          className={ui.className("field-activity-checkins-2117", "pfl")}
          data-native-key="field-activity-checkins-2117"
        >
          {ui.text("field-activity-checkins-2118", "1 done")}
        </span>
        <small
          className={ui.className("field-activity-checkins-2119", "pfw")}
          data-native-key="field-activity-checkins-2119"
        >
          {ui.text("field-activity-checkins-2120", "2 overdue")}
        </small>
      </td>
      {ui.text("field-activity-checkins-2121", "\n      ")}
      <td data-native-key="field-activity-checkins-2122">
        <b data-native-key="field-activity-checkins-2123">{ui.text("field-activity-checkins-2124", "15.4 km")}</b>
        <small data-native-key="field-activity-checkins-2125">
          {ui.text("field-activity-checkins-2126", "1 h 09 m travel")}
        </small>
      </td>
      {ui.text("field-activity-checkins-2127", "\n      ")}
      <td data-native-key="field-activity-checkins-2128">
        <span
          className={ui.className("field-activity-checkins-2129", "pfmut")}
          data-native-key="field-activity-checkins-2129"
        >
          {ui.text("field-activity-checkins-2130", "no gaps")}
        </span>
        <small data-native-key="field-activity-checkins-2131">
          {ui.text("field-activity-checkins-2132", "last 13:15 · 🔋 64%")}
        </small>
      </td>
      {ui.text("field-activity-checkins-2133", "\n      ")}
      <td data-native-key="field-activity-checkins-2134">
        <span
          className={ui.className("field-activity-checkins-2135", "pill st-visit")}
          data-native-key="field-activity-checkins-2135"
        >
          {ui.text("field-activity-checkins-2136", "At a site")}
        </span>
        <small
          className={ui.className("field-activity-checkins-2137", "pfw")}
          data-native-key="field-activity-checkins-2137"
        >
          {ui.text("field-activity-checkins-2138", "2 flags")}
        </small>
      </td>
    </tr>
  )
}

export function renderPfr4(ui) {
  return (
    <tr
      className={ui.className("field-activity-checkins-2139", "pfr")}
      data-pid={"kiran"}
      tabIndex={"0"}
      aria-expanded={"false"}
      data-native-key="field-activity-checkins-2139"
      onClick={(event) => ui.activate("field-activity-checkins-2139", event)}
    >
      {ui.text("field-activity-checkins-2140", "\n      ")}
      <th
        scope={"row"}
        data-native-key="field-activity-checkins-2141"
        onClick={(event) => ui.activate("field-activity-checkins-2141", event)}
      >
        <div
          className={ui.className("field-activity-checkins-2142", "pfp")}
          data-native-key="field-activity-checkins-2142"
        >
          <span
            className={ui.className("field-activity-checkins-2143", "pfav")}
            style={{ background: "#2F5D8A" }}
            data-native-key="field-activity-checkins-2143"
          >
            {ui.text("field-activity-checkins-2144", "A")}
          </span>
          <div data-native-key="field-activity-checkins-2145">
            <b data-native-key="field-activity-checkins-2146">{ui.text("field-activity-checkins-2147", "Anil")}</b>
            <small data-native-key="field-activity-checkins-2148">
              {ui.text("field-activity-checkins-2149", "Site Engineer · Pashamylaram site")}
            </small>
          </div>
        </div>
      </th>
      {ui.text("field-activity-checkins-2150", "\n      ")}
      <td data-native-key="field-activity-checkins-2151">
        <b
          className={ui.className("field-activity-checkins-2152", "pfg")}
          data-native-key="field-activity-checkins-2152"
        >
          {ui.text("field-activity-checkins-2153", "07:55")}
        </b>
        <span
          className={ui.className("field-activity-checkins-2154", "pftag ok")}
          data-native-key="field-activity-checkins-2154"
        >
          {ui.text("field-activity-checkins-2155", "on time")}
        </span>
        <small data-native-key="field-activity-checkins-2156">
          {ui.text("field-activity-checkins-2157", "At site · due 08:00")}
        </small>
      </td>
      {ui.text("field-activity-checkins-2158", "\n      ")}
      <td data-native-key="field-activity-checkins-2159">
        <span
          className={ui.className("field-activity-checkins-2160", "pfmut")}
          data-native-key="field-activity-checkins-2160"
        >
          {ui.text("field-activity-checkins-2161", "on duty")}
        </span>
        <small data-native-key="field-activity-checkins-2162">
          {ui.text("field-activity-checkins-2163", "5 h 20 m so far")}
        </small>
      </td>
      {ui.text("field-activity-checkins-2164", "\n      ")}
      <td data-native-key="field-activity-checkins-2165">
        <div
          className={ui.className("field-activity-checkins-2166", "pfvh")}
          data-native-key="field-activity-checkins-2166"
        >
          <b data-native-key="field-activity-checkins-2167">{ui.text("field-activity-checkins-2168", "1 of 2")}</b>
          <span
            className={ui.className("field-activity-checkins-2169", "pfmut")}
            data-native-key="field-activity-checkins-2169"
          >
            {ui.text("field-activity-checkins-2170", "1 of 1 in 200 m")}
          </span>
        </div>
        <div
          className={ui.className("field-activity-checkins-2171", "pfv")}
          data-native-key="field-activity-checkins-2171"
        >
          <span
            className={ui.className("field-activity-checkins-2172", "pfvc")}
            title={"Krupa Tiffin Centre · Hayathnagar · arrived 09:20 · Refill / order booked"}
            data-native-key="field-activity-checkins-2172"
          >
            <i data-native-key="field-activity-checkins-2173">{ui.text("field-activity-checkins-2174", "●")}</i>
            <b data-native-key="field-activity-checkins-2175">
              {ui.text("field-activity-checkins-2176", "Krupa Tiffin Centre")}
            </b>
            <span data-native-key="field-activity-checkins-2177">
              {ui.text("field-activity-checkins-2178", "2 h 50 m · Refill / order booked")}
            </span>
          </span>
        </div>
      </td>
      {ui.text("field-activity-checkins-2179", "\n      ")}
      <td data-native-key="field-activity-checkins-2180">
        <span
          className={ui.className("field-activity-checkins-2181", "pfl")}
          data-native-key="field-activity-checkins-2181"
        >
          {ui.text("field-activity-checkins-2182", "0 new · 0 moved")}
        </span>
        <small data-native-key="field-activity-checkins-2183">
          {ui.text("field-activity-checkins-2184", "Follow-ups 1 done · 0 due · ")}
          <b
            className={ui.className("field-activity-checkins-2185", "pfw")}
            data-native-key="field-activity-checkins-2185"
          >
            {ui.text("field-activity-checkins-2186", "1 missed")}
          </b>
        </small>
      </td>
      {ui.text("field-activity-checkins-2187", "\n      ")}
      <td data-native-key="field-activity-checkins-2188">
        <span
          className={ui.className("field-activity-checkins-2189", "pfl")}
          data-native-key="field-activity-checkins-2189"
        >
          {ui.text("field-activity-checkins-2190", "1 done")}
        </span>
        <small
          className={ui.className("field-activity-checkins-2191", "pfw")}
          data-native-key="field-activity-checkins-2191"
        >
          {ui.text("field-activity-checkins-2192", "1 overdue")}
        </small>
      </td>
      {ui.text("field-activity-checkins-2193", "\n      ")}
      <td data-native-key="field-activity-checkins-2194">
        <b data-native-key="field-activity-checkins-2195">{ui.text("field-activity-checkins-2196", "18.3 km")}</b>
        <small data-native-key="field-activity-checkins-2197">
          {ui.text("field-activity-checkins-2198", "1 h 11 m travel")}
        </small>
      </td>
      {ui.text("field-activity-checkins-2199", "\n      ")}
      <td data-native-key="field-activity-checkins-2200">
        <span
          className={ui.className("field-activity-checkins-2201", "pfmut")}
          data-native-key="field-activity-checkins-2201"
        >
          {ui.text("field-activity-checkins-2202", "no gaps")}
        </span>
        <small data-native-key="field-activity-checkins-2203">
          {ui.text("field-activity-checkins-2204", "last 13:15 · 🔋 83%")}
        </small>
      </td>
      {ui.text("field-activity-checkins-2205", "\n      ")}
      <td data-native-key="field-activity-checkins-2206">
        <span
          className={ui.className("field-activity-checkins-2207", "pill st-idle")}
          data-native-key="field-activity-checkins-2207"
        >
          {ui.text("field-activity-checkins-2208", "Stopped · 22 min")}
        </span>
        <small
          className={ui.className("field-activity-checkins-2209", "pfw")}
          data-native-key="field-activity-checkins-2209"
        >
          {ui.text("field-activity-checkins-2210", "2 flags")}
        </small>
      </td>
    </tr>
  )
}

export function renderPfr5(ui) {
  return (
    <tr
      className={ui.className("field-activity-checkins-2211", "pfr")}
      data-pid={"suresh"}
      tabIndex={"0"}
      aria-expanded={"false"}
      data-native-key="field-activity-checkins-2211"
      onClick={(event) => ui.activate("field-activity-checkins-2211", event)}
    >
      {ui.text("field-activity-checkins-2212", "\n      ")}
      <th
        scope={"row"}
        data-native-key="field-activity-checkins-2213"
        onClick={(event) => ui.activate("field-activity-checkins-2213", event)}
      >
        <div
          className={ui.className("field-activity-checkins-2214", "pfp")}
          data-native-key="field-activity-checkins-2214"
        >
          <span
            className={ui.className("field-activity-checkins-2215", "pfav")}
            style={{ background: "#6B4E8C" }}
            data-native-key="field-activity-checkins-2215"
          >
            {ui.text("field-activity-checkins-2216", "P")}
          </span>
          <div data-native-key="field-activity-checkins-2217">
            <b data-native-key="field-activity-checkins-2218">{ui.text("field-activity-checkins-2219", "Priya")}</b>
            <small data-native-key="field-activity-checkins-2220">
              {ui.text("field-activity-checkins-2221", "Sales Manager · Commercial · Mansoorabad")}
            </small>
          </div>
        </div>
      </th>
      {ui.text("field-activity-checkins-2222", "\n      ")}
      <td data-native-key="field-activity-checkins-2223">
        <b
          className={ui.className("field-activity-checkins-2224", "pfg")}
          data-native-key="field-activity-checkins-2224"
        >
          {ui.text("field-activity-checkins-2225", "09:30")}
        </b>
        <span
          className={ui.className("field-activity-checkins-2226", "pftag warn")}
          data-native-key="field-activity-checkins-2226"
        >
          {ui.text("field-activity-checkins-2227", "30 min late")}
        </span>
        <small data-native-key="field-activity-checkins-2228">
          {ui.text("field-activity-checkins-2229", "Office · due 09:00")}
        </small>
      </td>
      {ui.text("field-activity-checkins-2230", "\n      ")}
      <td data-native-key="field-activity-checkins-2231">
        <span
          className={ui.className("field-activity-checkins-2232", "pfmut")}
          data-native-key="field-activity-checkins-2232"
        >
          {ui.text("field-activity-checkins-2233", "on duty")}
        </span>
        <small data-native-key="field-activity-checkins-2234">
          {ui.text("field-activity-checkins-2235", "3 h 45 m so far")}
        </small>
      </td>
      {ui.text("field-activity-checkins-2236", "\n      ")}
      <td data-native-key="field-activity-checkins-2237">
        <div
          className={ui.className("field-activity-checkins-2238", "pfvh")}
          data-native-key="field-activity-checkins-2238"
        >
          <b data-native-key="field-activity-checkins-2239">{ui.text("field-activity-checkins-2240", "1 of 4")}</b>
          <span
            className={ui.className("field-activity-checkins-2241", "pfw")}
            data-native-key="field-activity-checkins-2241"
          >
            {ui.text("field-activity-checkins-2242", "0 of 1 in 200 m")}
          </span>
        </div>
        <div
          className={ui.className("field-activity-checkins-2243", "pfv")}
          data-native-key="field-activity-checkins-2243"
        >
          <span
            className={ui.className("field-activity-checkins-2244", "pfvc out")}
            title={"Karachi Bakery · Saroornagar · arrived 10:05 · Follow-up fixed"}
            data-native-key="field-activity-checkins-2244"
          >
            <i data-native-key="field-activity-checkins-2245">{ui.text("field-activity-checkins-2246", "●")}</i>
            <b data-native-key="field-activity-checkins-2247">
              {ui.text("field-activity-checkins-2248", "Karachi Bakery")}
            </b>
            <span data-native-key="field-activity-checkins-2249">
              {ui.text("field-activity-checkins-2250", "1 h 15 m · outside 200 m · Follow-up fixed")}
            </span>
          </span>
        </div>
      </td>
      {ui.text("field-activity-checkins-2251", "\n      ")}
      <td data-native-key="field-activity-checkins-2252">
        <span
          className={ui.className("field-activity-checkins-2253", "pfl")}
          data-native-key="field-activity-checkins-2253"
        >
          {ui.text("field-activity-checkins-2254", "1 new · 2 moved")}
        </span>
        <small data-native-key="field-activity-checkins-2255">
          {ui.text("field-activity-checkins-2256", "Follow-ups 1 done · 0 due")}
        </small>
      </td>
      {ui.text("field-activity-checkins-2257", "\n      ")}
      <td data-native-key="field-activity-checkins-2258">
        <span
          className={ui.className("field-activity-checkins-2259", "pfl")}
          data-native-key="field-activity-checkins-2259"
        >
          {ui.text("field-activity-checkins-2260", "0 done")}
        </span>
        <small data-native-key="field-activity-checkins-2261">
          {ui.text("field-activity-checkins-2262", "0 overdue")}
        </small>
      </td>
      {ui.text("field-activity-checkins-2263", "\n      ")}
      <td data-native-key="field-activity-checkins-2264">
        <b data-native-key="field-activity-checkins-2265">{ui.text("field-activity-checkins-2266", "10.6 km")}</b>
        <small data-native-key="field-activity-checkins-2267">
          {ui.text("field-activity-checkins-2268", "1 h 01 m travel")}
        </small>
      </td>
      {ui.text("field-activity-checkins-2269", "\n      ")}
      <td data-native-key="field-activity-checkins-2270">
        <span
          className={ui.className("field-activity-checkins-2271", "pftag warn")}
          data-native-key="field-activity-checkins-2271"
        >
          {ui.text("field-activity-checkins-2272", "gap 1 h 27 m")}
        </span>
        <small data-native-key="field-activity-checkins-2273">
          {ui.text("field-activity-checkins-2274", "last 11:48 · 🔋 6%")}
        </small>
      </td>
      {ui.text("field-activity-checkins-2275", "\n      ")}
      <td data-native-key="field-activity-checkins-2276">
        <span
          className={ui.className("field-activity-checkins-2277", "pill st-off")}
          data-native-key="field-activity-checkins-2277"
        >
          {ui.text("field-activity-checkins-2278", "Offline · 1 h 27 m")}
        </span>
        <small
          className={ui.className("field-activity-checkins-2279", "pfw")}
          data-native-key="field-activity-checkins-2279"
        >
          {ui.text("field-activity-checkins-2280", "3 flags")}
        </small>
      </td>
    </tr>
  )
}
