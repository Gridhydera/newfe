export default function TaskFilterChips({ ui }) {
  const chips = Array.isArray(ui.taskFilterChips) ? ui.taskFilterChips : []
  if (!chips.length) return null
  return (
    <div style={{ display: "inline-flex", flexWrap: "wrap", alignItems: "center", gap: 6, marginLeft: 8 }}>
      {chips.map((chip) => (
        <span
          key={chip.id}
          className="chip on"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 5,
            padding: "3px 9px",
            borderRadius: 999,
            fontSize: 11.5,
            fontWeight: 600,
            background: "#EAF3EE",
            color: "#0F4A3A",
            border: "1px solid #C6DDD2",
          }}
        >
          {chip.label}
          <button
            type="button"
            aria-label={`Remove ${chip.label} filter`}
            onClick={() => ui.removeTaskFilterChip?.(chip.id)}
            style={{
              border: 0,
              background: "transparent",
              color: "#0F4A3A",
              cursor: "pointer",
              padding: 0,
              fontSize: 13,
              lineHeight: 1,
            }}
          >
            ×
          </button>
        </span>
      ))}
      <button
        type="button"
        className="btn sm"
        style={{ padding: "3px 9px", fontSize: 11.5 }}
        onClick={() => ui.clearAllTaskFilters?.()}
      >
        Clear all
      </button>
    </div>
  )
}
