export const COMMON_TIMEZONES = [
  'Asia/Kolkata',
  'UTC',
  'Asia/Dubai',
  'Asia/Singapore',
  'Europe/London',
  'America/New_York',
]

export function validateOfficeDraft(office) {
  if (!String(office?.name || '').trim() || !String(office?.address || '').trim()) {
    throw new Error('Enter an office name and address before saving.')
  }
  if (office?.timezone) {
    try {
      Intl.DateTimeFormat(undefined, { timeZone: String(office.timezone).trim() })
    } catch {
      throw new Error(`Invalid timezone identifier: ${office.timezone}`)
    }
  }
  return true
}

export function buildOrgTree(nodes = []) {
  const list = Array.isArray(nodes) ? nodes : []
  const byId = new Map()
  for (const raw of list) {
    if (!raw?.id) continue
    byId.set(raw.id, { ...raw, children: [] })
  }
  const roots = []
  for (const node of byId.values()) {
    const mgrId = node.reportingManagerId
    if (mgrId && mgrId !== node.id && byId.has(mgrId)) {
      byId.get(mgrId).children.push(node)
    } else {
      roots.push(node)
    }
  }
  // Break any cycle defensively if malformed input exists
  const seen = new Set()
  const walk = (node, trail = new Set()) => {
    if (seen.has(node.id) || trail.has(node.id)) return null
    seen.add(node.id)
    const nextTrail = new Set(trail)
    nextTrail.add(node.id)
    return {
      ...node,
      children: node.children.map((c) => walk(c, nextTrail)).filter(Boolean),
    }
  }
  return roots.map((r) => walk(r)).filter(Boolean)
}

export function summarizeOrgChart(nodes = []) {
  const list = Array.isArray(nodes) ? nodes : []
  const offices = new Set(list.map((n) => n.officeId).filter(Boolean))
  const managers = new Set(list.map((n) => n.reportingManagerId).filter(Boolean))
  return {
    peopleCount: list.length,
    officeCount: offices.size,
    managerCount: managers.size,
  }
}
