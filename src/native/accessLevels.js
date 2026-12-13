export const PERMISSION_LABELS = [
  'No access',
  'View own',
  'Edit own',
  'View team',
  'Edit team',
  'Full access',
]
export const PERMISSION_PRESETS = {
  'No access': { actions: [], scope: 'none' },
  'View own': { actions: ['read'], scope: 'own' },
  'Edit own': { actions: ['read', 'write'], scope: 'own' },
  'View team': { actions: ['read'], scope: 'team' },
  'Edit team': { actions: ['read', 'write'], scope: 'team' },
  'Full access': {
    actions: ['read', 'write', 'approve', 'export', 'delete', 'restore', 'purge'],
    scope: 'all',
  },
}
export function permissionLevel(grant) {
  if (!grant) return 'Use backend default'
  if (!grant.actions?.length || grant.scope === 'none') return 'No access'
  const exact = (a, b) => a.length === b.length && a.every((x) => b.includes(x))
  return (
    Object.entries(PERMISSION_PRESETS).find(
      ([, preset]) => preset.scope === grant.scope && exact(preset.actions, grant.actions),
    )?.[0] || 'Custom'
  )
}
