import Inventory from "./inventory/Inventory"
// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function InventoryScreen({ ui }) {
  return (
    <div className="native-document native-outer" data-native-screen="inventory">
      <Inventory ui={ui} />
    </div>
  )
}
