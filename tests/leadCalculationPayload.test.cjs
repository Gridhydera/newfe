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

test('parseLeadConsumptionRange accepts single-box range and computes derived daily/monthly/L-per-hr', async () => {
  const { parseLeadConsumptionRange, computeDerivedConsumption } = await import('../src/native/lib/leadCalculationPayload.js')
  const range = parseLeadConsumptionRange('1.8–2.2', '')
  assert.deepEqual(range, { minimum: 1.8, maximum: 2.2 })
  const fromDaily = computeDerivedConsumption({
    dailyRange: range,
    monthlyRange: null,
    workingDays: 26,
    hoursPerDay: 10,
    dailyMultiplier: 1000,
    monthlyMultiplier: 1,
  })
  assert.equal(fromDaily.derivedMonthly, 52000)
  assert.equal(fromDaily.derivedDaily, null)
  assert.equal(fromDaily.perHourBase, 200)

  const fromMonthly = computeDerivedConsumption({
    dailyRange: null,
    monthlyRange: { minimum: 52000, maximum: 52000 },
    workingDays: 26,
    hoursPerDay: 10,
    dailyMultiplier: 1000,
    monthlyMultiplier: 1,
  })
  assert.equal(fromMonthly.derivedDaily, 2)
  assert.equal(fromMonthly.perHourBase, 200)
})

test('validateGstin enforces 15 chars, valid Indian state code and checksum digit', async () => {
  const { validateGstin } = await import('../src/native/lib/leadCalculationPayload.js')
  assert.equal(validateGstin('').empty, true)
  assert.equal(validateGstin('36AABCU9603R1ZM').valid, false)
  // Valid checksum GSTIN (state 36 = Telangana): compute valid check digit via algorithm or test known valid 27AAPFU0939F1ZV
  assert.equal(validateGstin('27AAPFU0939F1ZV').valid, true)
  // Invalid state code 99
  assert.equal(validateGstin('99AAPFU0939F1Z0').valid, false)
  // Wrong length
  assert.equal(validateGstin('27AAPFU0939F1Z').valid, false)
})
