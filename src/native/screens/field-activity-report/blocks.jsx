// Table bodies and other blocks that ui.rows() / ui.boardColumn() read element by element.
// They are plain render functions (not components) so those helpers still see the real <tr>/<div> elements.

export function renderPfr(ui) {
  return (
    <tr
      className={ui.className("field-activity-report-1888", "pfr")}
      data-pid={"ravi"}
      tabIndex={"0"}
      aria-expanded={"false"}
      data-native-key="field-activity-report-1888"
      onClick={(event) => ui.activate("field-activity-report-1888", event)}
    >
      {ui.text("field-activity-report-1889", "\n      ")}
      <th
        scope={"row"}
        data-native-key="field-activity-report-1890"
        onClick={(event) => ui.activate("field-activity-report-1890", event)}
      >
        <div className={ui.className("field-activity-report-1891", "pfp")} data-native-key="field-activity-report-1891">
          <span
            className={ui.className("field-activity-report-1892", "pfav")}
            style={{ background: "#1B5E3F" }}
            data-native-key="field-activity-report-1892"
          >
            {ui.text("field-activity-report-1893", "RK")}
          </span>
          <div data-native-key="field-activity-report-1894">
            <b data-native-key="field-activity-report-1895">{ui.text("field-activity-report-1896", "Ravi Kumar")}</b>
            <small data-native-key="field-activity-report-1897">
              {ui.text("field-activity-report-1898", "Field Sales Engineer · Mansoorabad")}
            </small>
          </div>
        </div>
      </th>
      {ui.text("field-activity-report-1899", "\n      ")}
      <td data-native-key="field-activity-report-1900">
        <b className={ui.className("field-activity-report-1901", "pfg")} data-native-key="field-activity-report-1901">
          {ui.text("field-activity-report-1902", "08:47")}
        </b>
        <span
          className={ui.className("field-activity-report-1903", "pftag ok")}
          data-native-key="field-activity-report-1903"
        >
          {ui.text("field-activity-report-1904", "on time")}
        </span>
        <small data-native-key="field-activity-report-1905">
          {ui.text("field-activity-report-1906", "Office · due 09:00")}
        </small>
      </td>
      {ui.text("field-activity-report-1907", "\n      ")}
      <td data-native-key="field-activity-report-1908">
        <span
          className={ui.className("field-activity-report-1909", "pfmut")}
          data-native-key="field-activity-report-1909"
        >
          {ui.text("field-activity-report-1910", "on duty")}
        </span>
        <small data-native-key="field-activity-report-1911">
          {ui.text("field-activity-report-1912", "4 h 28 m so far")}
        </small>
      </td>
      {ui.text("field-activity-report-1913", "\n      ")}
      <td data-native-key="field-activity-report-1914">
        <div
          className={ui.className("field-activity-report-1915", "pfvh")}
          data-native-key="field-activity-report-1915"
        >
          <b data-native-key="field-activity-report-1916">{ui.text("field-activity-report-1917", "3 of 5")}</b>
          <span
            className={ui.className("field-activity-report-1918", "pfmut")}
            data-native-key="field-activity-report-1918"
          >
            {ui.text("field-activity-report-1919", "3 of 3 in 200 m")}
          </span>
        </div>
        <div className={ui.className("field-activity-report-1920", "pfv")} data-native-key="field-activity-report-1920">
          <span
            className={ui.className("field-activity-report-1921", "pfvc")}
            title={"Nilachal Bakery · Vanasthalipuram · arrived 09:38 · Refill / order booked"}
            data-native-key="field-activity-report-1921"
          >
            <i data-native-key="field-activity-report-1922">{ui.text("field-activity-report-1923", "●")}</i>
            <b data-native-key="field-activity-report-1924">
              {ui.text("field-activity-report-1925", "Nilachal Bakery")}
            </b>
            <span data-native-key="field-activity-report-1926">
              {ui.text("field-activity-report-1927", "43 min · Refill / order booked")}
            </span>
          </span>
          <span
            className={ui.className("field-activity-report-1928", "pfvc")}
            title={"City Care Clinic · Nagole · arrived 10:58 · Decision maker away"}
            data-native-key="field-activity-report-1928"
          >
            <i data-native-key="field-activity-report-1929">{ui.text("field-activity-report-1930", "●")}</i>
            <b data-native-key="field-activity-report-1931">
              {ui.text("field-activity-report-1932", "City Care Clinic")}
            </b>
            <span data-native-key="field-activity-report-1933">
              {ui.text("field-activity-report-1934", "1 h 04 m · Decision maker away")}
            </span>
          </span>
          <span
            className={ui.className("field-activity-report-1935", "pfvc live")}
            title={"Vasavi Ladies Hostel · Kothapet · arrived 12:41 · On site now"}
            data-native-key="field-activity-report-1935"
          >
            <i data-native-key="field-activity-report-1936">{ui.text("field-activity-report-1937", "●")}</i>
            <b data-native-key="field-activity-report-1938">
              {ui.text("field-activity-report-1939", "Vasavi Ladies Hostel")}
            </b>
            <span data-native-key="field-activity-report-1940">
              {ui.text("field-activity-report-1941", "34 min · live · On site now")}
            </span>
          </span>
        </div>
      </td>
      {ui.text("field-activity-report-1942", "\n      ")}
      <td data-native-key="field-activity-report-1943">
        <span
          className={ui.className("field-activity-report-1944", "pfl")}
          data-native-key="field-activity-report-1944"
        >
          {ui.text("field-activity-report-1945", "0 new · 1 moved")}
        </span>
        <small data-native-key="field-activity-report-1946">
          {ui.text("field-activity-report-1947", "Follow-ups 1 done · 1 due · ")}
          <b className={ui.className("field-activity-report-1948", "pfw")} data-native-key="field-activity-report-1948">
            {ui.text("field-activity-report-1949", "1 missed")}
          </b>
        </small>
      </td>
      {ui.text("field-activity-report-1950", "\n      ")}
      <td data-native-key="field-activity-report-1951">
        <span
          className={ui.className("field-activity-report-1952", "pfl")}
          data-native-key="field-activity-report-1952"
        >
          {ui.text("field-activity-report-1953", "0 done")}
        </span>
        <small
          className={ui.className("field-activity-report-1954", "pfw")}
          data-native-key="field-activity-report-1954"
        >
          {ui.text("field-activity-report-1955", "2 overdue")}
        </small>
      </td>
      {ui.text("field-activity-report-1956", "\n      ")}
      <td data-native-key="field-activity-report-1957">
        <b data-native-key="field-activity-report-1958">{ui.text("field-activity-report-1959", "21.4 km")}</b>
        <small data-native-key="field-activity-report-1960">
          {ui.text("field-activity-report-1961", "1 h 40 m travel")}
        </small>
      </td>
      {ui.text("field-activity-report-1962", "\n      ")}
      <td data-native-key="field-activity-report-1963">
        <span
          className={ui.className("field-activity-report-1964", "pfmut")}
          data-native-key="field-activity-report-1964"
        >
          {ui.text("field-activity-report-1965", "no gaps")}
        </span>
        <small data-native-key="field-activity-report-1966">
          {ui.text("field-activity-report-1967", "last 13:14 · 🔋 36%")}
        </small>
      </td>
      {ui.text("field-activity-report-1968", "\n      ")}
      <td data-native-key="field-activity-report-1969">
        <span
          className={ui.className("field-activity-report-1970", "pill st-visit")}
          data-native-key="field-activity-report-1970"
        >
          {ui.text("field-activity-report-1971", "At a site")}
        </span>
        <small
          className={ui.className("field-activity-report-1972", "pfw")}
          data-native-key="field-activity-report-1972"
        >
          {ui.text("field-activity-report-1973", "1 flag")}
        </small>
      </td>
    </tr>
  )
}

export function renderPfr2(ui) {
  return (
    <tr
      className={ui.className("field-activity-report-1974", "pfr")}
      data-pid={"anil"}
      tabIndex={"0"}
      aria-expanded={"false"}
      data-native-key="field-activity-report-1974"
      onClick={(event) => ui.activate("field-activity-report-1974", event)}
    >
      {ui.text("field-activity-report-1975", "\n      ")}
      <th
        scope={"row"}
        data-native-key="field-activity-report-1976"
        onClick={(event) => ui.activate("field-activity-report-1976", event)}
      >
        <div className={ui.className("field-activity-report-1977", "pfp")} data-native-key="field-activity-report-1977">
          <span
            className={ui.className("field-activity-report-1978", "pfav")}
            style={{ background: "#B5462B" }}
            data-native-key="field-activity-report-1978"
          >
            {ui.text("field-activity-report-1979", "A")}
          </span>
          <div data-native-key="field-activity-report-1980">
            <b data-native-key="field-activity-report-1981">{ui.text("field-activity-report-1982", "Akshay")}</b>
            <small data-native-key="field-activity-report-1983">
              {ui.text("field-activity-report-1984", "Field Sales Engineer · Mansoorabad")}
            </small>
          </div>
        </div>
      </th>
      {ui.text("field-activity-report-1985", "\n      ")}
      <td data-native-key="field-activity-report-1986">
        <b className={ui.className("field-activity-report-1987", "pfg")} data-native-key="field-activity-report-1987">
          {ui.text("field-activity-report-1988", "08:56")}
        </b>
        <span
          className={ui.className("field-activity-report-1989", "pftag ok")}
          data-native-key="field-activity-report-1989"
        >
          {ui.text("field-activity-report-1990", "on time")}
        </span>
        <small data-native-key="field-activity-report-1991">
          {ui.text("field-activity-report-1992", "Office · due 09:00")}
        </small>
      </td>
      {ui.text("field-activity-report-1993", "\n      ")}
      <td data-native-key="field-activity-report-1994">
        <span
          className={ui.className("field-activity-report-1995", "pfmut")}
          data-native-key="field-activity-report-1995"
        >
          {ui.text("field-activity-report-1996", "on duty")}
        </span>
        <small data-native-key="field-activity-report-1997">
          {ui.text("field-activity-report-1998", "4 h 19 m so far")}
        </small>
      </td>
      {ui.text("field-activity-report-1999", "\n      ")}
      <td data-native-key="field-activity-report-2000">
        <div
          className={ui.className("field-activity-report-2001", "pfvh")}
          data-native-key="field-activity-report-2001"
        >
          <b data-native-key="field-activity-report-2002">{ui.text("field-activity-report-2003", "2 of 4")}</b>
          <span
            className={ui.className("field-activity-report-2004", "pfmut")}
            data-native-key="field-activity-report-2004"
          >
            {ui.text("field-activity-report-2005", "2 of 2 in 200 m")}
          </span>
        </div>
        <div className={ui.className("field-activity-report-2006", "pfv")} data-native-key="field-activity-report-2006">
          <span
            className={ui.className("field-activity-report-2007", "pfvc")}
            title={"Sagar Biryani House · Dilsukhnagar · arrived 09:52 · Follow-up fixed"}
            data-native-key="field-activity-report-2007"
          >
            <i data-native-key="field-activity-report-2008">{ui.text("field-activity-report-2009", "●")}</i>
            <b data-native-key="field-activity-report-2010">
              {ui.text("field-activity-report-2011", "Sagar Biryani House")}
            </b>
            <span data-native-key="field-activity-report-2012">
              {ui.text("field-activity-report-2013", "48 min · Follow-up fixed")}
            </span>
          </span>
          <span
            className={ui.className("field-activity-report-2014", "pfvc")}
            title={"Hotel Krishna Residency · Saroornagar · arrived 11:18 · Refill / order booked"}
            data-native-key="field-activity-report-2014"
          >
            <i data-native-key="field-activity-report-2015">{ui.text("field-activity-report-2016", "●")}</i>
            <b data-native-key="field-activity-report-2017">
              {ui.text("field-activity-report-2018", "Hotel Krishna Residency")}
            </b>
            <span data-native-key="field-activity-report-2019">
              {ui.text("field-activity-report-2020", "1 h 33 m · Refill / order booked")}
            </span>
          </span>
        </div>
      </td>
      {ui.text("field-activity-report-2021", "\n      ")}
      <td data-native-key="field-activity-report-2022">
        <span
          className={ui.className("field-activity-report-2023", "pfl")}
          data-native-key="field-activity-report-2023"
        >
          {ui.text("field-activity-report-2024", "0 new · 2 moved · 1 proposal")}
        </span>
        <small data-native-key="field-activity-report-2025">
          {ui.text("field-activity-report-2026", "Follow-ups 1 done · 0 due · ")}
          <b className={ui.className("field-activity-report-2027", "pfw")} data-native-key="field-activity-report-2027">
            {ui.text("field-activity-report-2028", "1 missed")}
          </b>
        </small>
      </td>
      {ui.text("field-activity-report-2029", "\n      ")}
      <td data-native-key="field-activity-report-2030">
        <span
          className={ui.className("field-activity-report-2031", "pfl")}
          data-native-key="field-activity-report-2031"
        >
          {ui.text("field-activity-report-2032", "1 done")}
        </span>
        <small
          className={ui.className("field-activity-report-2033", "pfw")}
          data-native-key="field-activity-report-2033"
        >
          {ui.text("field-activity-report-2034", "2 overdue")}
        </small>
      </td>
      {ui.text("field-activity-report-2035", "\n      ")}
      <td data-native-key="field-activity-report-2036">
        <b data-native-key="field-activity-report-2037">{ui.text("field-activity-report-2038", "28.9 km")}</b>
        <small data-native-key="field-activity-report-2039">
          {ui.text("field-activity-report-2040", "1 h 27 m travel")}
        </small>
      </td>
      {ui.text("field-activity-report-2041", "\n      ")}
      <td data-native-key="field-activity-report-2042">
        <span
          className={ui.className("field-activity-report-2043", "pfmut")}
          data-native-key="field-activity-report-2043"
        >
          {ui.text("field-activity-report-2044", "no gaps")}
        </span>
        <small data-native-key="field-activity-report-2045">
          {ui.text("field-activity-report-2046", "last 13:14 · 🔋 83%")}
        </small>
      </td>
      {ui.text("field-activity-report-2047", "\n      ")}
      <td data-native-key="field-activity-report-2048">
        <span
          className={ui.className("field-activity-report-2049", "pill st-travel")}
          data-native-key="field-activity-report-2049"
        >
          {ui.text("field-activity-report-2050", "On the move")}
        </span>
        <small
          className={ui.className("field-activity-report-2051", "pfw")}
          data-native-key="field-activity-report-2051"
        >
          {ui.text("field-activity-report-2052", "1 flag")}
        </small>
      </td>
    </tr>
  )
}

export function renderPfr3(ui) {
  return (
    <tr
      className={ui.className("field-activity-report-2053", "pfr")}
      data-pid={"priya"}
      tabIndex={"0"}
      aria-expanded={"false"}
      data-native-key="field-activity-report-2053"
      onClick={(event) => ui.activate("field-activity-report-2053", event)}
    >
      {ui.text("field-activity-report-2054", "\n      ")}
      <th
        scope={"row"}
        data-native-key="field-activity-report-2055"
        onClick={(event) => ui.activate("field-activity-report-2055", event)}
      >
        <div className={ui.className("field-activity-report-2056", "pfp")} data-native-key="field-activity-report-2056">
          <span
            className={ui.className("field-activity-report-2057", "pfav")}
            style={{ background: "#C9A14A" }}
            data-native-key="field-activity-report-2057"
          >
            {ui.text("field-activity-report-2058", "SV")}
          </span>
          <div data-native-key="field-activity-report-2059">
            <b data-native-key="field-activity-report-2060">{ui.text("field-activity-report-2061", "Sneha Verma")}</b>
            <small data-native-key="field-activity-report-2062">
              {ui.text("field-activity-report-2063", "Field Sales Engineer · Mansoorabad")}
            </small>
          </div>
        </div>
      </th>
      {ui.text("field-activity-report-2064", "\n      ")}
      <td data-native-key="field-activity-report-2065">
        <b className={ui.className("field-activity-report-2066", "pfg")} data-native-key="field-activity-report-2066">
          {ui.text("field-activity-report-2067", "09:05")}
        </b>
        <span
          className={ui.className("field-activity-report-2068", "pftag ok")}
          data-native-key="field-activity-report-2068"
        >
          {ui.text("field-activity-report-2069", "on time")}
        </span>
        <small data-native-key="field-activity-report-2070">
          {ui.text("field-activity-report-2071", "Office · due 09:00")}
        </small>
      </td>
      {ui.text("field-activity-report-2072", "\n      ")}
      <td data-native-key="field-activity-report-2073">
        <span
          className={ui.className("field-activity-report-2074", "pfmut")}
          data-native-key="field-activity-report-2074"
        >
          {ui.text("field-activity-report-2075", "on duty")}
        </span>
        <small data-native-key="field-activity-report-2076">
          {ui.text("field-activity-report-2077", "4 h 10 m so far")}
        </small>
      </td>
      {ui.text("field-activity-report-2078", "\n      ")}
      <td data-native-key="field-activity-report-2079">
        <div
          className={ui.className("field-activity-report-2080", "pfvh")}
          data-native-key="field-activity-report-2080"
        >
          <b data-native-key="field-activity-report-2081">{ui.text("field-activity-report-2082", "3 of 4")}</b>
          <span
            className={ui.className("field-activity-report-2083", "pfmut")}
            data-native-key="field-activity-report-2083"
          >
            {ui.text("field-activity-report-2084", "3 of 3 in 200 m")}
          </span>
        </div>
        <div className={ui.className("field-activity-report-2085", "pfv")} data-native-key="field-activity-report-2085">
          <span
            className={ui.className("field-activity-report-2086", "pfvc")}
            title={"Sangam Dhaba · Nagole · arrived 09:40 · Decision maker away"}
            data-native-key="field-activity-report-2086"
          >
            <i data-native-key="field-activity-report-2087">{ui.text("field-activity-report-2088", "●")}</i>
            <b data-native-key="field-activity-report-2089">{ui.text("field-activity-report-2090", "Sangam Dhaba")}</b>
            <span data-native-key="field-activity-report-2091">
              {ui.text("field-activity-report-2092", "52 min · Decision maker away")}
            </span>
          </span>
          <span
            className={ui.className("field-activity-report-2093", "pfvc")}
            title={"Deccan Alloys · Cherlapally · arrived 10:51 · Decision maker away"}
            data-native-key="field-activity-report-2093"
          >
            <i data-native-key="field-activity-report-2094">{ui.text("field-activity-report-2095", "●")}</i>
            <b data-native-key="field-activity-report-2096">{ui.text("field-activity-report-2097", "Deccan Alloys")}</b>
            <span data-native-key="field-activity-report-2098">
              {ui.text("field-activity-report-2099", "1 h 40 m · Decision maker away")}
            </span>
          </span>
          <span
            className={ui.className("field-activity-report-2100", "pfvc live")}
            title={"Khadyam Tiffins · Uppal · arrived 13:02 · On site now"}
            data-native-key="field-activity-report-2100"
          >
            <i data-native-key="field-activity-report-2101">{ui.text("field-activity-report-2102", "●")}</i>
            <b data-native-key="field-activity-report-2103">
              {ui.text("field-activity-report-2104", "Khadyam Tiffins")}
            </b>
            <span data-native-key="field-activity-report-2105">
              {ui.text("field-activity-report-2106", "13 min · live · On site now")}
            </span>
          </span>
        </div>
      </td>
      {ui.text("field-activity-report-2107", "\n      ")}
      <td data-native-key="field-activity-report-2108">
        <span
          className={ui.className("field-activity-report-2109", "pfl")}
          data-native-key="field-activity-report-2109"
        >
          {ui.text("field-activity-report-2110", "1 new · 2 moved")}
        </span>
        <small data-native-key="field-activity-report-2111">
          {ui.text("field-activity-report-2112", "Follow-ups 2 done · 1 due · ")}
          <b className={ui.className("field-activity-report-2113", "pfw")} data-native-key="field-activity-report-2113">
            {ui.text("field-activity-report-2114", "2 missed")}
          </b>
        </small>
      </td>
      {ui.text("field-activity-report-2115", "\n      ")}
      <td data-native-key="field-activity-report-2116">
        <span
          className={ui.className("field-activity-report-2117", "pfl")}
          data-native-key="field-activity-report-2117"
        >
          {ui.text("field-activity-report-2118", "1 done")}
        </span>
        <small
          className={ui.className("field-activity-report-2119", "pfw")}
          data-native-key="field-activity-report-2119"
        >
          {ui.text("field-activity-report-2120", "2 overdue")}
        </small>
      </td>
      {ui.text("field-activity-report-2121", "\n      ")}
      <td data-native-key="field-activity-report-2122">
        <b data-native-key="field-activity-report-2123">{ui.text("field-activity-report-2124", "15.4 km")}</b>
        <small data-native-key="field-activity-report-2125">
          {ui.text("field-activity-report-2126", "1 h 09 m travel")}
        </small>
      </td>
      {ui.text("field-activity-report-2127", "\n      ")}
      <td data-native-key="field-activity-report-2128">
        <span
          className={ui.className("field-activity-report-2129", "pfmut")}
          data-native-key="field-activity-report-2129"
        >
          {ui.text("field-activity-report-2130", "no gaps")}
        </span>
        <small data-native-key="field-activity-report-2131">
          {ui.text("field-activity-report-2132", "last 13:15 · 🔋 64%")}
        </small>
      </td>
      {ui.text("field-activity-report-2133", "\n      ")}
      <td data-native-key="field-activity-report-2134">
        <span
          className={ui.className("field-activity-report-2135", "pill st-visit")}
          data-native-key="field-activity-report-2135"
        >
          {ui.text("field-activity-report-2136", "At a site")}
        </span>
        <small
          className={ui.className("field-activity-report-2137", "pfw")}
          data-native-key="field-activity-report-2137"
        >
          {ui.text("field-activity-report-2138", "2 flags")}
        </small>
      </td>
    </tr>
  )
}

export function renderPfr4(ui) {
  return (
    <tr
      className={ui.className("field-activity-report-2139", "pfr")}
      data-pid={"kiran"}
      tabIndex={"0"}
      aria-expanded={"false"}
      data-native-key="field-activity-report-2139"
      onClick={(event) => ui.activate("field-activity-report-2139", event)}
    >
      {ui.text("field-activity-report-2140", "\n      ")}
      <th
        scope={"row"}
        data-native-key="field-activity-report-2141"
        onClick={(event) => ui.activate("field-activity-report-2141", event)}
      >
        <div className={ui.className("field-activity-report-2142", "pfp")} data-native-key="field-activity-report-2142">
          <span
            className={ui.className("field-activity-report-2143", "pfav")}
            style={{ background: "#2F5D8A" }}
            data-native-key="field-activity-report-2143"
          >
            {ui.text("field-activity-report-2144", "A")}
          </span>
          <div data-native-key="field-activity-report-2145">
            <b data-native-key="field-activity-report-2146">{ui.text("field-activity-report-2147", "Anil")}</b>
            <small data-native-key="field-activity-report-2148">
              {ui.text("field-activity-report-2149", "Site Engineer · Pashamylaram site")}
            </small>
          </div>
        </div>
      </th>
      {ui.text("field-activity-report-2150", "\n      ")}
      <td data-native-key="field-activity-report-2151">
        <b className={ui.className("field-activity-report-2152", "pfg")} data-native-key="field-activity-report-2152">
          {ui.text("field-activity-report-2153", "07:55")}
        </b>
        <span
          className={ui.className("field-activity-report-2154", "pftag ok")}
          data-native-key="field-activity-report-2154"
        >
          {ui.text("field-activity-report-2155", "on time")}
        </span>
        <small data-native-key="field-activity-report-2156">
          {ui.text("field-activity-report-2157", "At site · due 08:00")}
        </small>
      </td>
      {ui.text("field-activity-report-2158", "\n      ")}
      <td data-native-key="field-activity-report-2159">
        <span
          className={ui.className("field-activity-report-2160", "pfmut")}
          data-native-key="field-activity-report-2160"
        >
          {ui.text("field-activity-report-2161", "on duty")}
        </span>
        <small data-native-key="field-activity-report-2162">
          {ui.text("field-activity-report-2163", "5 h 20 m so far")}
        </small>
      </td>
      {ui.text("field-activity-report-2164", "\n      ")}
      <td data-native-key="field-activity-report-2165">
        <div
          className={ui.className("field-activity-report-2166", "pfvh")}
          data-native-key="field-activity-report-2166"
        >
          <b data-native-key="field-activity-report-2167">{ui.text("field-activity-report-2168", "1 of 2")}</b>
          <span
            className={ui.className("field-activity-report-2169", "pfmut")}
            data-native-key="field-activity-report-2169"
          >
            {ui.text("field-activity-report-2170", "1 of 1 in 200 m")}
          </span>
        </div>
        <div className={ui.className("field-activity-report-2171", "pfv")} data-native-key="field-activity-report-2171">
          <span
            className={ui.className("field-activity-report-2172", "pfvc")}
            title={"Krupa Tiffin Centre · Hayathnagar · arrived 09:20 · Refill / order booked"}
            data-native-key="field-activity-report-2172"
          >
            <i data-native-key="field-activity-report-2173">{ui.text("field-activity-report-2174", "●")}</i>
            <b data-native-key="field-activity-report-2175">
              {ui.text("field-activity-report-2176", "Krupa Tiffin Centre")}
            </b>
            <span data-native-key="field-activity-report-2177">
              {ui.text("field-activity-report-2178", "2 h 50 m · Refill / order booked")}
            </span>
          </span>
        </div>
      </td>
      {ui.text("field-activity-report-2179", "\n      ")}
      <td data-native-key="field-activity-report-2180">
        <span
          className={ui.className("field-activity-report-2181", "pfl")}
          data-native-key="field-activity-report-2181"
        >
          {ui.text("field-activity-report-2182", "0 new · 0 moved")}
        </span>
        <small data-native-key="field-activity-report-2183">
          {ui.text("field-activity-report-2184", "Follow-ups 1 done · 0 due · ")}
          <b className={ui.className("field-activity-report-2185", "pfw")} data-native-key="field-activity-report-2185">
            {ui.text("field-activity-report-2186", "1 missed")}
          </b>
        </small>
      </td>
      {ui.text("field-activity-report-2187", "\n      ")}
      <td data-native-key="field-activity-report-2188">
        <span
          className={ui.className("field-activity-report-2189", "pfl")}
          data-native-key="field-activity-report-2189"
        >
          {ui.text("field-activity-report-2190", "1 done")}
        </span>
        <small
          className={ui.className("field-activity-report-2191", "pfw")}
          data-native-key="field-activity-report-2191"
        >
          {ui.text("field-activity-report-2192", "1 overdue")}
        </small>
      </td>
      {ui.text("field-activity-report-2193", "\n      ")}
      <td data-native-key="field-activity-report-2194">
        <b data-native-key="field-activity-report-2195">{ui.text("field-activity-report-2196", "18.3 km")}</b>
        <small data-native-key="field-activity-report-2197">
          {ui.text("field-activity-report-2198", "1 h 11 m travel")}
        </small>
      </td>
      {ui.text("field-activity-report-2199", "\n      ")}
      <td data-native-key="field-activity-report-2200">
        <span
          className={ui.className("field-activity-report-2201", "pfmut")}
          data-native-key="field-activity-report-2201"
        >
          {ui.text("field-activity-report-2202", "no gaps")}
        </span>
        <small data-native-key="field-activity-report-2203">
          {ui.text("field-activity-report-2204", "last 13:15 · 🔋 83%")}
        </small>
      </td>
      {ui.text("field-activity-report-2205", "\n      ")}
      <td data-native-key="field-activity-report-2206">
        <span
          className={ui.className("field-activity-report-2207", "pill st-idle")}
          data-native-key="field-activity-report-2207"
        >
          {ui.text("field-activity-report-2208", "Stopped · 22 min")}
        </span>
        <small
          className={ui.className("field-activity-report-2209", "pfw")}
          data-native-key="field-activity-report-2209"
        >
          {ui.text("field-activity-report-2210", "2 flags")}
        </small>
      </td>
    </tr>
  )
}

export function renderPfr5(ui) {
  return (
    <tr
      className={ui.className("field-activity-report-2211", "pfr")}
      data-pid={"suresh"}
      tabIndex={"0"}
      aria-expanded={"false"}
      data-native-key="field-activity-report-2211"
      onClick={(event) => ui.activate("field-activity-report-2211", event)}
    >
      {ui.text("field-activity-report-2212", "\n      ")}
      <th
        scope={"row"}
        data-native-key="field-activity-report-2213"
        onClick={(event) => ui.activate("field-activity-report-2213", event)}
      >
        <div className={ui.className("field-activity-report-2214", "pfp")} data-native-key="field-activity-report-2214">
          <span
            className={ui.className("field-activity-report-2215", "pfav")}
            style={{ background: "#6B4E8C" }}
            data-native-key="field-activity-report-2215"
          >
            {ui.text("field-activity-report-2216", "P")}
          </span>
          <div data-native-key="field-activity-report-2217">
            <b data-native-key="field-activity-report-2218">{ui.text("field-activity-report-2219", "Priya")}</b>
            <small data-native-key="field-activity-report-2220">
              {ui.text("field-activity-report-2221", "Sales Manager · Commercial · Mansoorabad")}
            </small>
          </div>
        </div>
      </th>
      {ui.text("field-activity-report-2222", "\n      ")}
      <td data-native-key="field-activity-report-2223">
        <b className={ui.className("field-activity-report-2224", "pfg")} data-native-key="field-activity-report-2224">
          {ui.text("field-activity-report-2225", "09:30")}
        </b>
        <span
          className={ui.className("field-activity-report-2226", "pftag warn")}
          data-native-key="field-activity-report-2226"
        >
          {ui.text("field-activity-report-2227", "30 min late")}
        </span>
        <small data-native-key="field-activity-report-2228">
          {ui.text("field-activity-report-2229", "Office · due 09:00")}
        </small>
      </td>
      {ui.text("field-activity-report-2230", "\n      ")}
      <td data-native-key="field-activity-report-2231">
        <span
          className={ui.className("field-activity-report-2232", "pfmut")}
          data-native-key="field-activity-report-2232"
        >
          {ui.text("field-activity-report-2233", "on duty")}
        </span>
        <small data-native-key="field-activity-report-2234">
          {ui.text("field-activity-report-2235", "3 h 45 m so far")}
        </small>
      </td>
      {ui.text("field-activity-report-2236", "\n      ")}
      <td data-native-key="field-activity-report-2237">
        <div
          className={ui.className("field-activity-report-2238", "pfvh")}
          data-native-key="field-activity-report-2238"
        >
          <b data-native-key="field-activity-report-2239">{ui.text("field-activity-report-2240", "1 of 4")}</b>
          <span
            className={ui.className("field-activity-report-2241", "pfw")}
            data-native-key="field-activity-report-2241"
          >
            {ui.text("field-activity-report-2242", "0 of 1 in 200 m")}
          </span>
        </div>
        <div className={ui.className("field-activity-report-2243", "pfv")} data-native-key="field-activity-report-2243">
          <span
            className={ui.className("field-activity-report-2244", "pfvc out")}
            title={"Karachi Bakery · Saroornagar · arrived 10:05 · Follow-up fixed"}
            data-native-key="field-activity-report-2244"
          >
            <i data-native-key="field-activity-report-2245">{ui.text("field-activity-report-2246", "●")}</i>
            <b data-native-key="field-activity-report-2247">
              {ui.text("field-activity-report-2248", "Karachi Bakery")}
            </b>
            <span data-native-key="field-activity-report-2249">
              {ui.text("field-activity-report-2250", "1 h 15 m · outside 200 m · Follow-up fixed")}
            </span>
          </span>
        </div>
      </td>
      {ui.text("field-activity-report-2251", "\n      ")}
      <td data-native-key="field-activity-report-2252">
        <span
          className={ui.className("field-activity-report-2253", "pfl")}
          data-native-key="field-activity-report-2253"
        >
          {ui.text("field-activity-report-2254", "1 new · 2 moved")}
        </span>
        <small data-native-key="field-activity-report-2255">
          {ui.text("field-activity-report-2256", "Follow-ups 1 done · 0 due")}
        </small>
      </td>
      {ui.text("field-activity-report-2257", "\n      ")}
      <td data-native-key="field-activity-report-2258">
        <span
          className={ui.className("field-activity-report-2259", "pfl")}
          data-native-key="field-activity-report-2259"
        >
          {ui.text("field-activity-report-2260", "0 done")}
        </span>
        <small data-native-key="field-activity-report-2261">{ui.text("field-activity-report-2262", "0 overdue")}</small>
      </td>
      {ui.text("field-activity-report-2263", "\n      ")}
      <td data-native-key="field-activity-report-2264">
        <b data-native-key="field-activity-report-2265">{ui.text("field-activity-report-2266", "10.6 km")}</b>
        <small data-native-key="field-activity-report-2267">
          {ui.text("field-activity-report-2268", "1 h 01 m travel")}
        </small>
      </td>
      {ui.text("field-activity-report-2269", "\n      ")}
      <td data-native-key="field-activity-report-2270">
        <span
          className={ui.className("field-activity-report-2271", "pftag warn")}
          data-native-key="field-activity-report-2271"
        >
          {ui.text("field-activity-report-2272", "gap 1 h 27 m")}
        </span>
        <small data-native-key="field-activity-report-2273">
          {ui.text("field-activity-report-2274", "last 11:48 · 🔋 6%")}
        </small>
      </td>
      {ui.text("field-activity-report-2275", "\n      ")}
      <td data-native-key="field-activity-report-2276">
        <span
          className={ui.className("field-activity-report-2277", "pill st-off")}
          data-native-key="field-activity-report-2277"
        >
          {ui.text("field-activity-report-2278", "Offline · 1 h 27 m")}
        </span>
        <small
          className={ui.className("field-activity-report-2279", "pfw")}
          data-native-key="field-activity-report-2279"
        >
          {ui.text("field-activity-report-2280", "3 flags")}
        </small>
      </td>
    </tr>
  )
}
