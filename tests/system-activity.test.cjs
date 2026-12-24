const test = require('node:test')
const assert = require('node:assert/strict')
const {
  canViewSystemActivity,
  sanitizeActivityChanges,
  normalizeActivityEvent,
  filterActivityEvents,
  buildActivitySummary,
} = require('../src/native/lib/systemActivityData.cjs')

test('canViewSystemActivity enforces Admin or activity read+approve permission', () => {
  assert.equal(canViewSystemActivity({ roleCode: 'Admin' }), true)
  assert.equal(canViewSystemActivity({ roleCode: 'Member', modulePermissions: [] }), false)
  assert.equal(canViewSystemActivity({ roleCode: 'Manager', modulePermissions: [{ moduleCode: 'activity', actions: ['read'], scope: 'team' }] }), false)
  assert.equal(canViewSystemActivity({ roleCode: 'Auditor', modulePermissions: [{ moduleCode: 'activity', actions: ['read', 'approve'], scope: 'all' }] }), true)
})

test('sanitizeActivityChanges strips passwords, tokens, credentials, and hashes', () => {
  const safe = sanitizeActivityChanges({
    after: {
      fullName: 'Ravi Kumar',
      passwordHash: 'secret-hash',
      tokenHash: 'tok',
      credentialValues: { apiKey: '123' },
      ciphertext: 'abc',
    },
  })
  assert.equal(safe.after.fullName, 'Ravi Kumar')
  assert.equal(safe.after.passwordHash, undefined)
  assert.equal(safe.after.tokenHash, undefined)
  assert.equal(safe.after.credentialValues, undefined)
  assert.equal(safe.after.ciphertext, undefined)
})

test('normalizeActivityEvent resolves employee, office, description, and relatedRoute', () => {
  const employeesById = new Map([
    ['u1', { id: 'e1', userId: 'u1', fullName: 'Sneha Verma', officeId: 'off1', roleCode: 'Member' }],
  ])
  const officesById = new Map([
    ['off1', { id: 'off1', name: 'Hyderabad' }],
  ])
  const ev = normalizeActivityEvent(
    {
      id: 'ev-1',
      actorId: 'u1',
      moduleCode: 'leads',
      actionCode: 'update',
      entityId: 'lead-123',
      changes: { after: { stageId: 'st-2', passwordHash: 'hidden' } },
      createdAt: '2026-12-20T05:30:00.000Z',
    },
    { employeesById, officesById },
  )
  assert.equal(ev.actorName, 'Sneha Verma')
  assert.equal(ev.officeName, 'Hyderabad')
  assert.equal(ev.relatedRoute, '/lead/lead-123')
  assert.ok(ev.description.includes('stageId'))
  assert.ok(!ev.description.includes('passwordHash'))
})

test('filterActivityEvents and buildActivitySummary filter, sort, and summarize real events', () => {
  const events = [
    { id: '1', actorId: 'a1', actorName: 'Ravi', officeId: 'o1', officeName: 'Hyd', moduleCode: 'visits', moduleLabel: 'Visits', actionCode: 'check-in', entityId: 'v1', description: 'Checked in', createdAt: '2026-12-20T04:00:00Z', istDate: '2026-12-20' },
    { id: '2', actorId: 'a2', actorName: 'Anil', officeId: 'o2', officeName: 'Blr', moduleCode: 'tasks', moduleLabel: 'Tasks', actionCode: 'create', entityId: 't1', description: 'Created task', createdAt: '2026-12-20T06:00:00Z', istDate: '2026-12-20' },
    { id: '3', actorId: 'a1', actorName: 'Ravi', officeId: 'o1', officeName: 'Hyd', moduleCode: 'leads', moduleLabel: 'Leads', actionCode: 'update', entityId: 'l1', description: 'Updated stage', createdAt: '2026-12-19T06:00:00Z', istDate: '2026-12-19' },
  ]
  const filtered = filterActivityEvents(events, { date: '2026-12-20', officeId: 'o1', sortOrder: 'asc' })
  assert.equal(filtered.length, 1)
  assert.equal(filtered[0].id, '1')

  const summary = buildActivitySummary(events)
  assert.equal(summary.total, 3)
  assert.equal(summary.creates, 2)
  assert.equal(summary.updates, 1)
  assert.equal(summary.topActors[0].name, 'Ravi')
})
