import { apiRequest } from './api'

async function listAll(path) {
  const data = []
  for (let page = 1; page <= 50; page++) {
    const response = await apiRequest(`${path}?page=${page}&pageSize=200`)
    data.push(...(response?.data || []))
    if (!response?.meta || data.length >= response.meta.total) break
  }
  return data
}

export const userRoleApi = {
  listUsers: () => listAll('/users'),
  listRoles: () => listAll('/roles'),
  listOffices: () => listAll('/offices'),
  listMasters: (type) => listAll(`/masters/${encodeURIComponent(type)}`),
  permissionCatalog: async () => (await apiRequest('/permissions/catalog'))?.data,
  permissionHistory: async () => {
    const [roles, employees] = await Promise.all([
      apiRequest('/activity?moduleCode=roles&page=1&pageSize=50'),
      apiRequest('/activity?moduleCode=employees&page=1&pageSize=50'),
    ])
    return [...(roles?.data || []), ...(employees?.data || [])].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    )
  },
  rolePermissions: async (id) =>
    (await apiRequest(`/roles/${encodeURIComponent(id)}/permissions`))?.data || [],
  saveRolePermissions: async (role, permissions) =>
    (
      await apiRequest(`/roles/${encodeURIComponent(role.id)}/permissions`, {
        method: 'PUT',
        body: { permissions, version: role.version },
      })
    )?.data,
  createRole: async (name) => (await apiRequest('/roles', { method: 'POST', body: { name } }))?.data,
  createEmployee: async (employee) =>
    (await apiRequest('/employees', { method: 'POST', body: employee }))?.data,
  renameRole: async (role, name) =>
    (
      await apiRequest(`/roles/${encodeURIComponent(role.id)}`, {
        method: 'PATCH',
        body: { name, version: role.version },
      })
    )?.data,
  updateAccess: async (employeeId, body) =>
    (await apiRequest(`/employees/${encodeURIComponent(employeeId)}/access`, { method: 'PATCH', body }))
      ?.data,
  invite: async (employeeId) =>
    (await apiRequest(`/employees/${encodeURIComponent(employeeId)}/invite`, { method: 'POST', body: {} }))
      ?.data,
  provisionZoho: async (employeeId) =>
    (await apiRequest(`/employees/${encodeURIComponent(employeeId)}/provision-zoho`, { method: 'POST', body: {} }))
      ?.data,
  revokeSessions: async (employeeId) =>
    (
      await apiRequest(`/employees/${encodeURIComponent(employeeId)}/revoke-sessions`, {
        method: 'POST',
        body: { reason: 'Revoked by an administrator from Users & Permissions' },
      })
    )?.data,
}
