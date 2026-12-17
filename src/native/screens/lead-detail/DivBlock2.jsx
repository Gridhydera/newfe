import TableBlock from "./TableBlock"

export default function DivBlock2({ ui }) {
  return (
    <div
      style={{
        overflowX: "auto",
        marginTop: "12px",
        border: "1px solid var(--border)",
        borderRadius: "10px",
      }}
      data-native-key="lead-detail-650"
    >
      <TableBlock ui={ui} />
    </div>
  )
}
