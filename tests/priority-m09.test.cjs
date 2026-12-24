const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { pathToFileURL } = require('node:url')

async function loadPriorityHelpers() {
  const filePath = path.join(__dirname, '..', 'src', 'native', 'lib', 'priorityHelpers.js')
  return import(pathToFileURL(filePath).href)
}

test('findPriorityRuleBySegment selects retail rule without falling back to indRule', async () => {
  const { findPriorityRuleBySegment } = await loadPriorityHelpers()
  const leadTypes = [
    { id: 'lt-ind', code: 'ind' },
    { id: 'lt-ret', code: 'retail' },
  ]
  const rules = [
    { id: 'r-ind', leadTypeId: 'lt-ind', retailMarginZeroPoint: 9999, retailMarginFullPoint: 88888 },
    { id: 'r-ret', leadTypeId: 'lt-ret', retailMarginZeroPoint: 15000, retailMarginFullPoint: 450000 },
  ]
  assert.equal(findPriorityRuleBySegment(rules, leadTypes, 'retail')?.id, 'r-ret')
  assert.equal(findPriorityRuleBySegment([rules[0]], leadTypes, 'retail'), null)
})

test('dynamic fuel and cylinder payload builders use master records instead of hardcoded names', async () => {
  const { buildFuelPricePayload, buildCylinderPricePayload, fuelInputKey, cylinderInputKey } = await loadPriorityHelpers()
  const fuels = [{ id: 'f1', name: 'Custom Bio-Oil', active: true }, { id: 'f2', name: 'Inactive', active: false }]
  const cylinders = [{ id: 'c1', capacityKg: 42.5, active: true }]
  const values = {
    [fuelInputKey('f1', 'price')]: '64.5',
    [fuelInputKey('f1', 'adder')]: '1.5',
    [cylinderInputKey('c1', 'price')]: '1850',
    [cylinderInputKey('c1', 'margin')]: '210',
  }
  assert.deepEqual(buildFuelPricePayload({ fuels, basis: null, values }), [
    { fuelId: 'f1', benchmarkPrice: 64.5, adderPerUnit: 1.5 },
  ])
  assert.deepEqual(buildCylinderPricePayload({ cylinders, basis: null, values }), [
    { cylinderTypeId: 'c1', sellingPrice: 1850, marginPerCylinder: 210 },
  ])
})

test('validatePriceBasisDates and formatPriorityRubricRows validate dates and format configured rules', async () => {
  const { validatePriceBasisDates, formatPriorityRubricRows } = await loadPriorityHelpers()
  assert.deepEqual(validatePriceBasisDates({ effectiveFrom: '2027-01-01', effectiveUntil: '2027-01-31' }), {
    effectiveFrom: '2027-01-01',
    effectiveUntil: '2027-01-31',
  })
  assert.throws(() => validatePriceBasisDates({ effectiveFrom: '2027-02-01', effectiveUntil: '2027-01-15' }), /cannot be before/)

  const rubric = formatPriorityRubricRows({
    rules: [
      { factorCode: 'heatLoad', conditionType: 'bands', maximumPoints: 30, bands: [{ comparison: '>=', threshold: 3000000, points: 30 }] },
      { factorCode: 'fuelFit', conditionType: 'mapping', maximumPoints: 15 },
    ],
  })
  assert.equal(rubric.length, 2)
  assert.equal(rubric[0].factorLabel, 'Heat load')
  assert.equal(rubric[0].maxPoints, 30)
  assert.match(rubric[0].ruleSummary, />= 3000000 = 30/)
})

test('M09 frontend files persist priority rules, wire priority-1305, and preserve M11 cadence + onMutate', () => {
  const hookSrc = fs.readFileSync(path.join(__dirname, '..', 'src', 'native', 'hooks', 'usePriorityManagement.js'), 'utf8')
  const uiSrc = fs.readFileSync(path.join(__dirname, '..', 'src', 'native', 'hooks', 'useScreenUI.jsx'), 'utf8')
  const contentSrc = fs.readFileSync(path.join(__dirname, '..', 'src', 'native', 'screens', 'priority', 'Content.jsx'), 'utf8')

  assert.match(hookSrc, /findPriorityRuleBySegment\(scoreRows, leadTypeRows, 'retail'\)/)
  assert.match(hookSrc, /\/priority-rules\/\$\{encodeURIComponent\(retailRule\.id\)\}/)
  assert.match(hookSrc, /\/follow-up-rules\/\$\{encodeURIComponent\(update\.stageId\)\}/)
  assert.match(hookSrc, /onMutate\?\.\(\['leads'\]\)/)
  assert.match(uiSrc, /priority-1305/)
  assert.match(uiSrc, /formatPriorityRubricRows/)
  assert.match(contentSrc, /ui\.priorityNewRecord\?\.active/)
})
