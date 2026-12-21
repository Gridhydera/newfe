import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { apiRequest } from '../lib/api'
import { userRoleApi } from '../lib/userRoleApi'

export function useUserRoleManagement() {
  const [users, setUsers] = useState([])
  const [roles, setRoles] = useState([])
  const [offices, setOffices] = useState([])
  const [employeeLookups, setEmployeeLookups] = useState({ departments: [], designations: [], employmentTypes: [] })
  const [catalog, setCatalog] = useState({ modules: [], actions: [], scopes: [] })
  const [permissions, setPermissions] = useState({})
  const [history, setHistory] = useState([])
  const [selectedRoleId, setSelectedRoleId] = useState('')
  const [loading, setLoading] = useState(true)
  const hasLoadedRef = useRef(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const load = useCallback(async () => {
    if (!hasLoadedRef.current) setLoading(true)
    setError('')
    try {
      const [nextUsers, nextRoles, nextCatalog, nextOffices, departments, designations, employmentTypes, nextHistory] = await Promise.all([
        userRoleApi.listUsers(),
        userRoleApi.listRoles(),
        userRoleApi.permissionCatalog(),
        userRoleApi.listOffices(),
        userRoleApi.listMasters('departments'),
        userRoleApi.listMasters('designations'),
        userRoleApi.listMasters('employment-types'),
        userRoleApi.permissionHistory().catch(() => []),
      ])
      const matrices = await Promise.all(
        nextRoles.map(async (role) => ({
          roleId: role.id,
          rows: Array.isArray(role.permissions) ? role.permissions : await userRoleApi.rolePermissions(role.id),
        })),
      )
      hasLoadedRef.current = true
      setUsers(nextUsers)
      setRoles(nextRoles)
      setOffices(nextOffices)
      setEmployeeLookups({ departments, designations, employmentTypes })
      setCatalog(nextCatalog || { modules: [], actions: [], scopes: [] })
      setPermissions(Object.fromEntries(matrices.map(({ roleId, rows }) => [roleId, rows])))
      setHistory(nextHistory)
      setSelectedRoleId((current) =>
        nextRoles.some((role) => role.id === current) ? current : nextRoles[0]?.id || '',
      )
    } catch (cause) {
      setError(cause.message || 'Could not load users and roles.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])
  const selectedRole = useMemo(
    () => roles.find((role) => role.id === selectedRoleId) || null,
    [roles, selectedRoleId],
  )
  const refreshUsers = useCallback(async () => setUsers(await userRoleApi.listUsers()), [])
  const refreshHistory = useCallback(async () => {
    try {
      setHistory(await userRoleApi.permissionHistory())
    } catch {
      // Keep the last successfully loaded history if a refresh fails.
    }
  }, [])

  const savePermissions = useCallback(async (role, rows) => {
    setBusy(true)
    setError('')
    setNotice('')
    try {
      const saved = await userRoleApi.saveRolePermissions(role, rows)
      await refreshHistory()
      setPermissions((current) => ({ ...current, [role.id]: saved?.permissions || rows }))
      if (saved?.version)
        setRoles((current) => current.map((item) => (item.id === role.id ? { ...item, ...saved } : item)))
      setNotice(`Permissions for ${role.name} saved.`)
      return true
    } catch (cause) {
      setError(cause.message || 'Could not save permissions.')
    } finally {
      setBusy(false)
    }
  }, [refreshHistory])

  const updateAccess = useCallback(
    async (row, change) => {
      if (!row.employeeId || !row.employeeVersion)
        throw new Error('This account is not linked to an employee record.')
      const nextRoleId =
        change.roleId ||
        row.roleId ||
        roles.find((role) => role.code === row.roleCode || role.name === row.roleCode)?.id
      if (!nextRoleId) throw new Error('Choose an assigned role before changing this account.')
      setBusy(true)
      setError('')
      setNotice('')
      try {
        const body = { roleId: nextRoleId, version: row.employeeVersion, ...change }
        if (row.userId) await userRoleApi.updateAccess(row.employeeId, body)
        else if (change.active === true) await userRoleApi.provisionZoho(row.employeeId)
        else await apiRequest(`/employees/${encodeURIComponent(row.employeeId)}`, {method:'PATCH',body})
        await Promise.all([refreshUsers(), refreshHistory()])
        setNotice(
          !row.userId && change.active === true
            ? `${row.fullName} is now enabled for Zoho sign-in.`
            : `${row.fullName}’s access was updated.`,
        )
        return true
      } catch (cause) {
        setError(cause.message || 'Could not update account access.')
      } finally {
        setBusy(false)
      }
    },
    [refreshHistory, refreshUsers, roles],
  )

  const provisionZoho = useCallback(
    async (row) => {
      if (!row?.employeeId) throw new Error('This person does not have an employee record to provision.')
      setBusy(true)
      setError('')
      setNotice('')
      try {
        const result = await userRoleApi.provisionZoho(row.employeeId)
        await Promise.all([refreshUsers(), refreshHistory()])
        const status = result?.status
        setNotice(
          status === 'already_provisioned'
            ? `${row.fullName} is already enabled for Zoho sign-in.`
            : `${row.fullName} is now enabled for Zoho sign-in.`,
        )
        return result
      } catch (cause) {
        setError(cause.message || 'Could not enable Zoho sign-in.')
      } finally {
        setBusy(false)
      }
    },
    [refreshHistory, refreshUsers],
  )

  const invite = useCallback(
    async (row) => {
      if (!row.employeeId) throw new Error('This person does not have an employee record to invite.')
      setBusy(true)
      setError('')
      setNotice('')
      try {
        await userRoleApi.invite(row.employeeId)
        await Promise.all([refreshUsers(), refreshHistory()])
        setNotice(`Invitation queued for ${row.email || row.fullName}.`)
        return true
      } catch (cause) {
        setError(cause.message || 'Could not queue the invitation.')
      } finally {
        setBusy(false)
      }
    },
    [refreshHistory, refreshUsers],
  )

  const createEmployee = useCallback(
    async (employee) => {
      setBusy(true)
      setError('')
      setNotice('')
      try {
        await userRoleApi.createEmployee(employee)
        await Promise.all([refreshUsers(), refreshHistory()])
        setNotice(employee.canSignIn ? `${employee.fullName} was added with sign-in enabled.` : `${employee.fullName} was added to People and roles.`)
        return true
      } catch (cause) {
        setError(cause.message || 'Could not add this person.')
        throw cause
      } finally {
        setBusy(false)
      }
    },
    [refreshHistory, refreshUsers],
  )

  const revokeSessions = useCallback(async (row) => {
    if (!row.employeeId) throw new Error('This account is not linked to an employee record.')
    setBusy(true)
    setError('')
    setNotice('')
    try {
      const result = await userRoleApi.revokeSessions(row.employeeId)
      setNotice(
        `${result?.revoked || 0} session${result?.revoked === 1 ? '' : 's'} revoked for ${row.fullName}.`,
      )
      return true
    } catch (cause) {
      setError(cause.message || 'Could not revoke sessions.')
    } finally {
      setBusy(false)
    }
  }, [])

  const createRole = useCallback(async (name) => {
    setBusy(true)
    setError('')
    setNotice('')
    try {
      const role = await userRoleApi.createRole(name)
      if (!role?.id) throw new Error('The server did not return the created role.')
      setRoles((current) => [...current, role])
      setPermissions((current) => ({ ...current, [role.id]: [] }))
      setSelectedRoleId(role.id)
      setNotice(`Role ${role.name} created. Set its action grants and record scope before assigning it.`)
      return true
    } catch (cause) {
      setError(cause.message || 'Could not create the role.')
    } finally {
      setBusy(false)
    }
  }, [])

  const renameRole = useCallback(async (role, name) => {
    setBusy(true)
    setError('')
    setNotice('')
    try {
      const saved = await userRoleApi.renameRole(role, name)
      await refreshHistory()
      setRoles((current) => current.map((item) => (item.id === role.id ? { ...item, ...saved } : item)))
      setNotice(`Role renamed to ${saved?.name || name}.`)
      return true
    } catch (cause) {
      setError(cause.message || 'Could not rename the role.')
    } finally {
      setBusy(false)
    }
  }, [refreshHistory])

  return {
    users,
    roles,
    offices,
    employeeLookups,
    catalog,
    permissions,
    history,
    selectedRole,
    selectedRoleId,
    setSelectedRoleId,
    loading,
    busy,
    error,
    notice,
    setNotice,
    load,
    savePermissions,
    updateAccess,
    invite,
    provisionZoho,
    createEmployee,
    revokeSessions,
    createRole,
    renameRole,
  }
}
