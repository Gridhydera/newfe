function csvCell(value) {
  if (typeof value === 'number') return Number.isFinite(value) ? String(value) : ''
  let text = value == null ? '' : String(value)
  if (/^\s*[=+\-@\t\r]/.test(text)) text = "'" + text
  return '"' + text.replace(/"/g, '""') + '"'
}
function csv(columns, records) {
  return '\ufeff' + [columns.map((column) => column.label), ...records.map((record) => columns.map((column) => typeof column.value === 'function' ? column.value(record) : record[column.key]))].map((row) => row.map(csvCell).join(',')).join('\r\n')
}
function estimateRows(lead, estimate) {
  const calc = estimate || lead.calculation
  if (!calc) throw new Error('The selected lead estimate is unavailable.')
  return [{ Company: lead.companyName, Lead: lead.code || lead.id, Fuel: calc.fuelName, FuelUnit: calc.fuelUnitCode, FuelPrice: calc.customerFuelPrice, MonthlyConsumption: calc.monthlyConsumptionBase, LPGKgPerHour: calc.lpgKgPerHour, LPGKgPerDay: calc.lpgKgPerDay, LPGKgPerMonth: calc.lpgKgPerMonth, Cylinders425KgPerDay: calc.cylindersPerDay, MonthlySavings: calc.monthlySavings, AnnualSavings: calc.annualSavings, CO2AvoidedKg: calc.co2AvoidedKg, PriceBasis: calc.priceBasisId, Score: calc.score, Priority: calc.priorityBand }]
}
module.exports = { csvCell, csv, estimateRows }
