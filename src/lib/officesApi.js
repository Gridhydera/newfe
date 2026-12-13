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
    const offices = await listAll('/offices')
    return Promise.all(
      offices.map(async (office) => {
        const response = await apiRequest(`/offices/${encodeURIComponent(office.id)}`)
        return response?.data || response
      }),
    )
  },
  async peopleCount(officeId) {
    const response = await apiRequest(
      `/employees?officeId=${encodeURIComponent(officeId)}&page=1&pageSize=1`,
    )
    return response?.meta?.total ?? response?.data?.length ?? 0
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
