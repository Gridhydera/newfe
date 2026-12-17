import { apiRequest } from './api'

async function listAll(path) {
  const rows = []
  for (let page = 1; page <= 50; page += 1) {
    const response = await apiRequest(`${path}?page=${page}&pageSize=200`)
    rows.push(...(response?.data || []))
    if (!response?.meta || rows.length >= response.meta.total) break
  }
  return rows
}

export const officesApi = {
  async list() {
    return listAll('/offices')
  },
  listEmployees() {
    return listAll('/employees')
  },
  async peopleCount(officeId) {
    const employees = await listAll('/employees')
    return employees.filter((row) => row.officeId === officeId).length
  },
  async create(office) {
    return (await apiRequest('/offices', { method: 'POST', body: office }))?.data
  },
  async update(office) {
    const { id, version, ...changes } = office
    return (
      await apiRequest(`/offices/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        body: { ...changes, version },
      })
    )?.data
  },
  async remove(id, version) {
    return apiRequest(`/offices/${encodeURIComponent(id)}?version=${encodeURIComponent(version)}`, {
      method: 'DELETE',
    })
  },
  async getFieldPolicy() {
    return (await apiRequest('/settings/field-policy'))?.data
  },
  async updateFieldPolicy(policy) {
    return (
      await apiRequest('/settings/field-policy', { method: 'PUT', body: policy })
    )?.data
  },
}
