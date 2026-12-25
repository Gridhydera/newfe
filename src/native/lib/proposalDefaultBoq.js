// Exact V101 reference standard BOQ generator (extracted from pbSrc PE.defaultBoq)
const ASPHALT_STD_BOQ = [
  ['TBR FGR 16 A.C.250 burner with adjustable flame geometry, flue gas recirculation, 500–10,000 kW, 1:8 modulation, UV/IR flame detection', '1 No.', 2890102, 18],
  ['Baltur TBG 85 P – 80 LX P two-stage burner with MVDLE 207/5 multi-block gas train, 120–850 kW', '1 No.', 158943, 18],
  ['LOT cylinder manifold for 2 × 425/450 kg cylinders, 25 mm outlet, fire-safe ball valves, EN 1762 hoses, NRVs', '9 Nos.', 258714, 18],
  ['Forced draft ambient air vaporiser, 250 kg/hr, 25 kg/cm² design pressure, with pressure switch and solenoid shut-off', '3 Nos.', 1967235, 18],
  ['Detect Right Controller Pro — addressable multi-channel gas detection panel with TFT display, SMS and email alerts, MODBUS, flameproof hooter', '1 No.', 64443, 18],
  ['Detect Right fixed catalytic gas detectors, PESO/CCOE flameproof, 0–100 LEL', '6 Nos.', 100050, 18],
  ['Scissor lift, 1,000 kg', '1 No.', 230000, 18],
  ['65 mm MS ‘C’ class ERW pipeline to IS 1239 with bends, tees, clamps, supports, welding and painting', '140 m', 490000, 18],
  ['25 mm MS SCH80 seamless pipeline to IS 1239 with socket-welded joints and painting', '70 m', 130200, 18],
  ['65 mm wafer-type butterfly valve, PN 1.6, SG iron disc', '1 No.', 11421, 18],
  ['RS 485 data cabling for gas leak detection system', '140 m', 24920, 18],
  ['1.5 sqmm 2-core armoured copper power cable', '140 m', 23100, 18],
  ['GI perforated cable tray, 60 × 40 mm, 1.60 mm, with cover and supports', '100 m', 84500, 18],
  ['Standard response pendant sprinkler bulbs, 68 °C, UL listed / FM approved', '30 Nos.', 11670, 5],
  ['LPG shed', '150 sqm', 770000, 18],
  ['Installation and commissioning', '{days} days', 400000, 18],
]

export function computeV101DefaultBoq({ industry = '', equipmentRows = [], cylinders, vaporisers, installDays = 45 }) {
  const isAsphalt = /asphalt|hot\s*mix|road/i.test(String(industry || ''))
  const days = Number(installDays) > 0 ? Math.round(Number(installDays)) : 45
  const cyl = Number(cylinders) > 0 ? Math.round(Number(cylinders)) : (isAsphalt ? 18 : 2)
  const vap = vaporisers != null && vaporisers !== '' && Number.isFinite(Number(vaporisers))
    ? Math.max(0, Math.round(Number(vaporisers)))
    : (isAsphalt ? 3 : 1)
  const man = Math.max(1, Math.ceil(cyl / 2))

  if (isAsphalt) {
    return ASPHALT_STD_BOQ.map(([item, rawQty, rawAmount, gst], idx) => {
      let qty = String(rawQty).replace('{days}', String(days))
      let amount = rawAmount
      if (/^LOT cylinder manifold/i.test(item) && man !== 9) {
        qty = `${man} No${man > 1 ? 's' : ''}.`
        amount = Math.round((258714 / 9) * man)
      }
      if (/^Forced draft ambient air vaporiser/i.test(item) && vap !== 3) {
        qty = vap > 0 ? `${vap} No${vap > 1 ? 's' : ''}.` : '—'
        amount = Math.round((1967235 / 3) * vap)
      }
      return { id: `boq-std-${idx}`, item, qty, amount, gst }
    })
  }

  const validEq = (equipmentRows || []).filter((r) => String(r.eq || r.other || '').trim())
  const burnerLines = validEq.length === 0
    ? [{ item: 'LPG burners with complete gas trains for the plant’s heating equipment (make and model as per site survey)', qty: 'Lot', amount: 0, gst: 18 }]
    : validEq.map((it) => {
        const noun = it.eq === 'Other equipment (type it)' ? (it.other || 'equipment') : (it.eq || it.other || 'equipment')
        const capStr = it.capacity ? ` (${it.capacity}${it.unit ? ' ' + it.unit : ''})` : ''
        const qtyN = Number(it.qty) > 0 ? Math.round(Number(it.qty)) : 1
        return {
          item: `LPG burner with complete gas train for the ${noun}${capStr} (make and model as per site survey)`,
          qty: `${qtyN} No${qtyN > 1 ? 's' : ''}.`,
          amount: 0,
          gst: 18,
        }
      })

  const rows = [
    ...burnerLines,
    { item: 'LOT cylinder manifold for 2 × 425/450 kg cylinders, 25 mm outlet, fire-safe ball valves, EN 1762 hoses, NRVs', qty: `${man} No${man > 1 ? 's' : ''}.`, amount: Math.round((258714 / 9) * man), gst: 18 },
  ]
  if (vap > 0) {
    rows.push({ item: 'Forced draft ambient air vaporiser, 250 kg/hr, 25 kg/cm² design pressure, with pressure switch and solenoid shut-off', qty: `${vap} No${vap > 1 ? 's' : ''}.`, amount: Math.round((1967235 / 3) * vap), gst: 18 })
  }
  rows.push(
    { item: 'Detect Right Controller Pro — addressable multi-channel gas detection panel with TFT display, SMS and email alerts, MODBUS, flameproof hooter', qty: '1 No.', amount: 64443, gst: 18 },
    { item: 'Detect Right fixed catalytic gas detectors, PESO/CCOE flameproof, 0–100 LEL', qty: '4 Nos.', amount: Math.round((100050 / 6) * 4), gst: 18 },
    { item: 'Scissor lift, 1,000 kg', qty: '1 No.', amount: 230000, gst: 18 },
    { item: 'MS ‘C’ class ERW / SCH80 seamless LPG pipeline to IS 1239 with bends, tees, clamps, supports, welding and painting', qty: '— m', amount: 0, gst: 18 },
    { item: 'RS 485 data cabling and armoured power cabling for gas detection, with GI cable tray', qty: 'Lot', amount: 0, gst: 18 },
    { item: 'Standard response pendant sprinkler bulbs, 68 °C, UL listed / FM approved', qty: '— Nos.', amount: 0, gst: 5 },
    { item: 'LPG shed over the cylinder bank', qty: '— sqm', amount: 0, gst: 18 },
    { item: 'Installation and commissioning', qty: `${days} days`, amount: 400000, gst: 18 },
  )
  return rows.map((r, idx) => ({ id: `boq-std-${idx}`, ...r }))
}
