const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { pathToFileURL } = require('node:url')

async function loadLeadPayloadModule() {
  const filePath = path.join(__dirname, '..', 'src', 'native', 'lib', 'leadCalculationPayload.js')
  return import(pathToFileURL(filePath).href)
}

test('teaasCalculationMetrics normalizes monthlyBill vs monthlyBilling and computes steamKgPerHour fallback', async () => {
  const { teaasCalculationMetrics } = await loadLeadPayloadModule()

  const withCalc = teaasCalculationMetrics({
    calculation: {
      heatKcalPerHour: 1200000,
      steamKgPerHour: 1500,
      monthlyBill: '1326000.00',
      monthlySavings: '2674000.00',
    },
  })
  assert.equal(withCalc.heatKcalPerHour, 1200000)
  assert.equal(withCalc.steamKgPerHour, 1500)
  assert.equal(withCalc.monthlyBill, 1326000)
  assert.equal(withCalc.monthlySavings, 2674000)
  assert.equal(withCalc.annualSavings, 2674000 * 12)

  const withFallback = teaasCalculationMetrics({
    thermalEquipment: [{ steamKgPerHour: 800 }, { steamKgPerHour: 700 }],
    calculation: { monthlyBilling: 500000 },
  })
  assert.equal(withFallback.steamKgPerHour, 1500)
  assert.equal(withFallback.monthlyBill, 500000)
})

test('resolveTeaasProposedFuelIds and decodeTeaasProposedFuels round-trip Gas and Biomass selections', async () => {
  const { resolveTeaasProposedFuelIds, decodeTeaasProposedFuels } = await loadLeadPayloadModule()
  const fuels = [
    { id: 'fuel-fo', code: 'FO', name: 'Furnace oil (FO)' },
    { id: 'fuel-lpg', code: 'LPG', name: 'LPG / Gas' },
    { id: 'fuel-bio', code: 'BIOMASS', name: 'Biomass' },
  ]

  const both = resolveTeaasProposedFuelIds(fuels, { gasChecked: true, biomassChecked: true })
  assert.deepEqual(both, ['fuel-lpg', 'fuel-bio'])
  assert.deepEqual(decodeTeaasProposedFuels(fuels, both), { gasChecked: true, biomassChecked: true })

  const bioOnly = resolveTeaasProposedFuelIds(fuels, { gasChecked: false, biomassChecked: true })
  assert.deepEqual(bioOnly, ['fuel-bio'])
  assert.deepEqual(decodeTeaasProposedFuels(fuels, bioOnly), { gasChecked: false, biomassChecked: true })
})

test('buildTeaasEstimateDisplay maps TEaaS estimate preview cards instead of Industrial placeholders', async () => {
  const { buildTeaasEstimateDisplay } = await loadLeadPayloadModule()
  const display = buildTeaasEstimateDisplay({
    monthlySavings: '250000.00',
    monthlyBill: '800000.00',
    heatKcalPerHour: 1200000,
    steamKgPerHour: 2000,
  })
  assert.equal(display['lead-form-886'], '₹2,50,000')
  assert.equal(display['lead-form-892'], '₹8,00,000')
  assert.equal(display['lead-form-894'], 'monthly bill')
  assert.equal(display['lead-form-898'], '12,00,000 kcal/hr')
  assert.equal(display['lead-form-900'], 'heat load')
  assert.equal(display['lead-form-904'], '2.00 TPH')
  assert.equal(display['lead-form-906'], 'steam capacity')
  assert.equal(buildTeaasEstimateDisplay({ lpgKgPerMonth: 1000 }), null)
})

test('useScreenUI wires TEaaS KPIs, heatLoad score breakdown, biomassTypeId enablement and proposedFuelIds', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'src', 'native', 'hooks', 'useScreenUI.jsx'), 'utf8')
  assert.match(src, /teaasCalculationMetrics\(lead\)\.monthlyBill/)
  assert.match(src, /teaasCalculationMetrics\(lead\)\.steamKgPerHour/)
  assert.match(src, /estimate\?\.parts\?\.heatLoad != null \? 'heatLoad' : 'volume'/)
  assert.match(src, /key === 'lead-form-527'[\s\S]*?!leadFormChecked\('lead-form-522', false\)/)
  assert.match(src, /proposedFuelIds:[\s\S]*?resolveTeaasProposedFuelIds/)
  assert.match(src, /buildTeaasEstimateDisplay\(estimate, number\)/)
})
