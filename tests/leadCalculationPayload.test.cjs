const test = require('node:test')
const assert = require('node:assert/strict')

test('lead form normalizes range text and carries selected units', async () => {
  const { parseLeadConsumption, buildLeadConsumptionFields } = await import('../src/native/lib/leadCalculationPayload.js')
  const daily = parseLeadConsumption('1.8–2.2', true)
  const monthly = parseLeadConsumption('52,000')
  assert.deepEqual(daily, { minimum: 1.8, maximum: 2.2 })
  assert.deepEqual(monthly, { minimum: 52000, maximum: 52000 })
  assert.deepEqual(buildLeadConsumptionFields({ daily, monthly, dailyUnitId: 'unit-kl-id', monthlyUnitId: 'unit-l-id' }), {
    dailyConsumption: '1.8',
    dailyConsumptionMax: '2.2',
    dailyUnitId: 'unit-kl-id',
    monthlyConsumption: '52000',
    monthlyUnitId: 'unit-l-id',
  })
})

test('lead form rejects malformed or reversed ranges', async () => {
  const { parseLeadConsumption, buildLeadConsumptionFields } = await import('../src/native/lib/leadCalculationPayload.js')
  assert.equal(parseLeadConsumption('1.8–x', true), null)
  assert.throws(() => buildLeadConsumptionFields({ daily: parseLeadConsumption('2.2–1.8', true), monthly: null }), /ordered range/)
})
