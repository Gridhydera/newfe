import { renderTrBlock } from "./blocks"

export default function TbodyBlock({ ui }) {
  return (
    <tbody data-native-key="proposal-saved-297">
      {ui.rows("proposal-saved-297", <>{ui.visible("proposal-saved-298") && renderTrBlock(ui)}</>)}
    </tbody>
  )
}
