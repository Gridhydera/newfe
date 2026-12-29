import { useEffect, useRef, useState } from "react"
import { renderOption3, renderOption4, renderRectItem5 } from "./rows"
import data from "./data.json"

export default function Toolbar({ ui }) {
  const [catMenuOpen, setCatMenuOpen] = useState(false)
  const menuWrapRef = useRef(null)

  useEffect(() => {
    if (!catMenuOpen) return
    const onDocClick = (event) => {
      if (menuWrapRef.current && !menuWrapRef.current.contains(event.target)) {
        setCatMenuOpen(false)
      }
    }
    const onKey = (event) => {
      if (event.key === "Escape") setCatMenuOpen(false)
    }
    document.addEventListener("mousedown", onDocClick)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("mousedown", onDocClick)
      document.removeEventListener("keydown", onKey)
    }
  }, [catMenuOpen])

  const pickMenuAction = (actionKey, event) => {
    setCatMenuOpen(false)
    ui.activate(actionKey, event)
  }

  return (
    <div className={ui.className("vendors-211", "toolbar")} data-native-key="vendors-211">
      {ui.text("vendors-212", "\n    ")}
      <div className={ui.className("vendors-213", "grow")} data-native-key="vendors-213">
        <input
          className={ui.className("vendors-214", "input")}
          placeholder={"Search vendor, item, category, city…"}
          data-native-key="vendors-214"
          value={ui.value("vendors-214", "")}
          onChange={(event) => ui.change("vendors-214", event.target.value, event)}
        />
      </div>
      {ui.text("vendors-215", "\n    ")}
      <select
        className={ui.className("vendors-216", "select")}
        style={{ width: "190px" }}
        data-native-key="vendors-216"
        value={ui.value("vendors-216", "All categories (BOQ heads)")}
        onChange={(event) => ui.change("vendors-216", event.target.value, event)}
      >
        {data.option3.map((row) => renderOption3[row[0]](ui, row))}
      </select>
      <span className={ui.className("vendors-247", "mk")} data-native-key="vendors-247">
        {ui.text("vendors-248", "1")}
      </span>
      {ui.text("vendors-249", "\n    ")}
      <select
        className={ui.className("vendors-250", "select")}
        style={{ width: "130px" }}
        data-native-key="vendors-250"
        value={ui.value("vendors-250", "All statuses")}
        onChange={(event) => ui.change("vendors-250", event.target.value, event)}
      >
        {data.option4.map((row) => renderOption4[row[0]](ui, row))}
      </select>
      {ui.text("vendors-259", "\n    ")}
      <span
        className={ui.className("vendors-260", "chip v4c")}
        role={"button"}
        tabIndex={"0"}
        aria-pressed={"false"}
        title={"Show only items quoted by two or more vendors"}
        data-native-key="vendors-260"
        onClick={(event) => ui.activate("vendors-260", event)}
      >
        {ui.text("vendors-261", "Items with 2+ quotes ")}
        <span className={ui.className("vendors-262", "cnt")} data-native-key="vendors-262">
          {ui.text("vendors-263", "2")}
        </span>
      </span>
      {ui.text("vendors-264", "\n    ")}
      <span className={ui.className("vendors-265", "count")} data-native-key="vendors-265">
        {ui.text("vendors-266", "11 quotations · 9 vendors")}
      </span>
      {ui.text("vendors-267", "\n    ")}
      <button
        className={ui.className("vendors-268", "btn")}
        type={"button"}
        data-native-key="vendors-268"
        onClick={(event) => ui.activate("vendors-268", event)}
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
          data-native-key="vendors-269"
        >
          <path d={"M12 21V9M6 13l6-6 6 6M4 3h16"} data-native-key="vendors-270"></path>
        </svg>
        {ui.text("vendors-271", " Import vendor list (Excel)")}
      </button>
      {ui.text("vendors-272", "\n    ")}
      <button
        className={ui.className("vendors-273", "btn")}
        type={"button"}
        data-native-key="vendors-273"
        onClick={(event) => ui.activate("vendors-273", event)}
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
          data-native-key="vendors-274"
        >
          <path d={"M12 3v12M6 11l6 6 6-6M4 21h16"} data-native-key="vendors-275"></path>
        </svg>
        {ui.text("vendors-276", " Download CSV")}
      </button>
      {ui.text("vendors-277", "\n    ")}
      <button
        className={ui.className("vendors-278", "btn")}
        type={"button"}
        data-native-key="vendors-278"
        onClick={(event) => ui.activate("vendors-278", event)}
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
          data-native-key="vendors-279"
        >
          {data.rectItem5.map((row) => renderRectItem5[row[0]](ui, row))}
        </svg>
        {ui.text("vendors-284", " Items & quotes")}
      </button>
      {ui.text("vendors-285", "\n    ")}
      <span ref={menuWrapRef} className={ui.className("vendors-286", "v7addw")} data-native-key="vendors-286">
        <button
          className={ui.className("vendors-287", "btn v4menu-b")}
          type={"button"}
          role={"button"}
          tabIndex={"0"}
          aria-haspopup={"menu"}
          aria-expanded={catMenuOpen}
          title={"Add a category, sub-category or item to the item master"}
          data-native-key="vendors-287"
          onClick={(event) => {
            event.stopPropagation()
            setCatMenuOpen((open) => !open)
          }}
        >
          {ui.text("vendors-288", "+ Category / item")}
        </button>
        {catMenuOpen && (
          <div className="dropdown v4dd" role="menu" aria-label="Add to item master">
            <button
              type="button"
              role="menuitem"
              onClick={(event) => pickMenuAction("vendors-cat-new", event)}
            >
              New category
            </button>
            <button
              type="button"
              role="menuitem"
              onClick={(event) => pickMenuAction("vendors-subcat-new", event)}
            >
              New sub-category
            </button>
            <button
              type="button"
              role="menuitem"
              onClick={(event) => pickMenuAction("vendors-item-new", event)}
            >
              New item
            </button>
          </div>
        )}
      </span>
      <button
        className={ui.className("vendors-289", "btn primary")}
        type={"button"}
        data-native-key="vendors-289"
        onClick={(event) => ui.activate("vendors-289", event)}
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
          data-native-key="vendors-290"
        >
          <path d={"M12 5v14M5 12h14"} data-native-key="vendors-291"></path>
        </svg>
        {ui.text("vendors-292", " Add vendor")}
      </button>
      <span className={ui.className("vendors-293", "mk")} data-native-key="vendors-293">
        {ui.text("vendors-294", "6")}
      </span>
      {ui.text("vendors-295", "\n  ")}
    </div>
  )
}
