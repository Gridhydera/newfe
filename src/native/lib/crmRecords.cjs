function reportingManagers(employees, employeeId = '') {
  const byId = new Map(employees.map((employee) => [String(employee.id || employee.employeeId), employee]))
  return employees.filter((employee) => {
    const id = String(employee.id || employee.employeeId)
    if (employee.active === false || employee.employeeActive === false || employee.isUserOnly === true || id === String(employeeId)) return false
    let cursor = employee; const seen = new Set()
    while (cursor?.reportingManagerId) {
      const manager = String(cursor.reportingManagerId)
      if (manager === String(employeeId) || seen.has(manager)) return false
      seen.add(manager); cursor = byId.get(manager)
    }
    return true
  })
}
function monthlyConsumption(lead) {
  // Calculated monthlyConsumptionBase is in the canonical fuel unit. Raw monthly input may use KL/tonnes.
  return lead?.calculation?.monthlyConsumptionBase ?? lead?.monthlyConsumption ?? null
}
function stageOfficeRemoval(offices, id, assigned = 0) {
  if (assigned > 0) throw new Error('Move assigned people to another office first.')
  return offices.map((office) => office.id === id ? { ...office, _removed: true, _dirty: true } : office)
}
module.exports = { reportingManagers, monthlyConsumption, stageOfficeRemoval }
