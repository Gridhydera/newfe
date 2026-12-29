import { useEffect, useState } from 'react'
import WhatsappSendModal from './WhatsappSendModal'

export default function GlobalWhatsappSender() {
  const [payload, setPayload] = useState(null)

  useEffect(() => {
    const onOpen = (e) => {
      setPayload(e?.detail || {})
    }
    window.addEventListener('grid:whatsapp-send', onOpen)
    return () => window.removeEventListener('grid:whatsapp-send', onOpen)
  }, [])

  return (
    <WhatsappSendModal
      open={Boolean(payload)}
      onClose={() => setPayload(null)}
      recipientName={payload?.recipientName || ''}
      recipientPhone={payload?.recipientPhone || ''}
      sourceModule={payload?.sourceModule || 'whatsapp'}
      relatedEntityId={payload?.relatedEntityId || null}
      relatedEntityType={payload?.relatedEntityType || null}
      defaultText={payload?.defaultText || ''}
    />
  )
}
