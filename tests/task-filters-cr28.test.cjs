const test = require('node:test')
const assert = require('node:assert/strict')
const {
  filterTasks,
  buildTaskFilterChips,
  taskAgeDays,
} = require('../src/native/lib/taskManagementData.cjs')

const employees = [
  { id: 'e-1', fullName: 'Asha Rao' },
  { id: 'e-2', fullName: 'Bala Singh' },
]
const priorities = [
  { id: 'p-u', name: 'Urgent' },
  { id: 'p-h', name: 'High' },
  { id: 'p-l', name: 'Low' },
]
const leads = [{ id: 'l-1', companyName: 'Apex Steel' }]
const today = '2026-12-27'

const tasks = [
  { id: 't-1', title: 'Overdue boiler check', dueDate: '2026-12-20', createdAt: '2026-11-20T10:00:00Z', updatedAt: '2026-12-22T10:00:00Z', priorityId: 'p-u', assigneeIds: ['e-1'], leadId: 'l-1' },
  { id: 't-2', title: 'Today quote follow-up', dueDate: '2026-12-27', createdAt: '2026-12-25T10:00:00Z', updatedAt: '2026-12-27T08:00:00Z', priorityId: 'p-h', assigneeIds: ['e-2'], leadId: '' },
  { id: 't-3', title: 'Next week site visit', dueDate: '2027-01-01', createdAt: '2026-12-15T10:00:00Z', updatedAt: '2026-12-18T10:00:00Z', priorityId: 'p-l', assigneeIds: ['e-1', 'e-2'], leadId: '' },
]

test('CR-28 filterTasks combines dateMode, dateRange, age, member, priority, and search', () => {
  const opts = { today, employees, priorities, leads }
  assert.deepEqual(filterTasks(tasks, { dateMode: 'due', dateRange: 'overdue' }, opts).map((t) => t.id), ['t-1'])
  assert.deepEqual(filterTasks(tasks, { dateMode: 'due', dateRange: 'today' }, opts).map((t) => t.id), ['t-2'])
  assert.deepEqual(filterTasks(tasks, { dateMode: 'due', dateRange: 'next7' }, opts).map((t) => t.id), ['t-2', 't-3'])
  assert.deepEqual(filterTasks(tasks, { dateMode: 'created', dateRange: 'custom', customFrom: '2026-12-20', customTo: '2026-12-27' }, opts).map((t) => t.id), ['t-2'])
  assert.deepEqual(filterTasks(tasks, { dateMode: 'modified', dateRange: 'today' }, opts).map((t) => t.id), ['t-2'])
  assert.deepEqual(filterTasks(tasks, { age: '31+' }, opts).map((t) => t.id), ['t-1'])
  assert.deepEqual(filterTasks(tasks, { age: '0-7' }, opts).map((t) => t.id), ['t-2'])
  assert.deepEqual(filterTasks(tasks, { age: '8-15' }, opts).map((t) => t.id), ['t-3'])
  assert.deepEqual(filterTasks(tasks, { memberId: 'e-1', priority: 'Urgent' }, opts).map((t) => t.id), ['t-1'])
  assert.deepEqual(filterTasks(tasks, { search: 'Apex' }, opts).map((t) => t.id), ['t-1'])
  assert.equal(taskAgeDays(tasks[0], today), 37)
})

test('CR-28 buildTaskFilterChips generates removable chips for every active filter', () => {
  const chips = buildTaskFilterChips({
    search: 'boiler',
    dateMode: 'created',
    dateRange: 'custom',
    customFrom: '2026-12-01',
    customTo: '2026-12-15',
    age: '31+',
    memberId: 'e-1',
    priority: 'High',
  }, { employees })
  assert.deepEqual(chips, [
    { id: 'search', label: 'Search: boiler' },
    { id: 'date', label: 'Created: 2026-12-01 → 2026-12-15' },
    { id: 'age', label: 'Age: More than 30 days' },
    { id: 'member', label: 'Member: Asha Rao' },
    { id: 'priority', label: 'Priority: High' },
  ])
  assert.deepEqual(buildTaskFilterChips({ dateMode: 'due', dateRange: 'any', age: 'any' }, { employees }), [])
})
