import { useEffect, useMemo, useState } from 'react'
import { userRoleApi } from '../lib/userRoleApi'
import { authApi } from '../lib/api'
import { useUserRoleManagement } from '../hooks/useUserRoleManagement'
import { useNative } from './NativeContext'
const names = {
  today: 'Today',
  dashboard: 'Dashboard',
  tasks: 'Tasks',
  leads: 'Leads',
  vendors: 'Vendors & quotes',
  items: 'Items & price comparison',
  proposals: 'Proposal builder',
  employees: 'People',
  visits: 'Field Activity',
  leave: 'Leave',
  'leave-requests': 'Leave',
  attendance: 'Attendance',
  announcements: 'Announcements',
  reports: 'Reports',
  'priority-rules': 'Priority parameters',
  masters: 'Masters',
  trash: 'Trash',
  activity: 'System activity',
  settings: 'Settings',
  offices: 'Offices',
  warehouses: 'Inventory',
  roles: 'Roles & permissions',
  'reporting-timings': 'Reporting timings',
  holidays: 'Holidays',
  notifications: 'Notifications',
  'notification-templates': 'Notification templates',
  'document-templates': 'Document templates',
  'proposal-templates': 'Proposal templates',
  'price-bases': 'Price bases',
  'follow-up-rules': 'Follow-up rules',
  'item-requests': 'Item approvals',
  'purchase-orders': 'Purchase orders',
  'comp-off-claims': 'Comp-off',
  reminders: 'Reminders',
  quotes: 'Quotes',
  search: 'Search',
  files: 'Files',
}
const order = [
  'today',
  'dashboard',
  'tasks',
  'leads',
  'vendors',
  'items',
  'proposals',
  'employees',
  'visits',
  'leave',
  'attendance',
  'announcements',
  'reports',
  'priority-rules',
  'masters',
  'roles',
  'offices',
  'activity',
  'settings',
  'trash',
]
import { permissionLevel, PERMISSION_LABELS as levels, PERMISSION_PRESETS as grants } from './accessLevels'

function permissionDiff(before = [], after = []) {
  const previous = new Map(before.map((grant) => [grant.moduleCode, grant]))
  const current = new Map(after.map((grant) => [grant.moduleCode, grant]))
  return [...new Set([...previous.keys(), ...current.keys()])]
    .filter((code) => JSON.stringify(previous.get(code) || null) !== JSON.stringify(current.get(code) || null))
    .map((code) => `${names[code] || code}: ${permissionLevel(previous.get(code))} → ${permissionLevel(current.get(code))}`)
}

function historyTime(value) {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true,
  }).format(date)
}

function historyDescription(event, data, user) {
  const actor = data.users.find((person) => person.userId === event.actorId || person.id === event.actorId)
  const actorName = actor?.fullName || (event.actorId === user?.id ? user.fullName : 'A team member')
  const changes = event.changes || {}
  if (event.moduleCode === 'roles') {
    const role = data.roles.find((item) => item.id === event.entityId)
    const diffs = permissionDiff(changes.before?.permissions, changes.after?.permissions)
    return {
      actorName,
      detail: diffs.length
        ? `${role?.name || 'Role'} · ${diffs.slice(0, 3).join('; ')}${diffs.length > 3 ? `; +${diffs.length - 3} more` : ''}`
        : `${role?.name || 'Role'} ${event.actionCode === 'create' ? 'created' : 'updated'}`,
    }
  }
  const person = data.users.find((item) => item.employeeId === event.entityId)
  const before = changes.before || {}
  const after = changes.after || {}
  const labels = { roleId: 'Role', reportingManagerId: 'Reports to', officeId: 'Office', active: 'Can sign in' }
  const valueFor = (key, value) => {
    if (key === 'roleId') return data.roles.find((item) => item.id === value)?.name || '—'
    if (key === 'reportingManagerId') return data.users.find((item) => item.employeeId === value)?.fullName || '—'
    if (key === 'officeId') return data.offices.find((item) => item.id === value)?.name || '—'
    if (key === 'active') return value ? 'Enabled' : 'Disabled'
    return value || '—'
  }
  const diffs = Object.keys(labels)
    .filter((key) => before[key] !== after[key])
    .map((key) => `${labels[key]}: ${valueFor(key, before[key])} → ${valueFor(key, after[key])}`)
  return {
    actorName,
    detail: diffs.length
      ? `${person?.fullName || 'Team member'} · ${diffs.join('; ')}`
      : event.actionCode === 'invite'
        ? `${person?.fullName || 'Team member'} · Sign-in invitation queued`
        : event.actionCode === 'revoke-sessions'
          ? `${person?.fullName || 'Team member'} · ${changes.sessionsRevoked || 0} sign-in session${changes.sessionsRevoked === 1 ? '' : 's'} revoked`
          : `${person?.fullName || 'Team member'} ${event.actionCode === 'create' ? 'added to People and roles' : 'access updated'}`,
  }
}

export function useNativeRoles() {
  const data = useUserRoleManagement(),
    { user, Dialog, Toast } = useNative(),
    [draft, Draft] = useState({}),
    [newOpen, NewOpen] = useState(false),
    [newName, NewName] = useState(''),
    [baseId, BaseId] = useState(''),
    [newError, NewError] = useState(''),
    [creating, Creating] = useState(false),
    [userQuery, UserQuery] = useState(''),
    [authConfig, AuthConfig] = useState({ authMode: 'hybrid', allowedDomains: ['clearenergy.ai'] })
  useEffect(() => {
    let active = true
    authApi.config().then((cfg) => { if (active && cfg) AuthConfig(cfg) }).catch(() => {})
    return () => { active = false }
  }, [])
  const roles = useMemo(
    () =>
      [...data.roles].sort((a, b) => {
        const rank = (r) => ['Admin', 'Manager', 'Member'].indexOf(r.code || r.name)
        return (rank(a) < 0 ? 99 : rank(a)) - (rank(b) < 0 ? 99 : rank(b))
      }),
    [data.roles],
  )
  const modules = [...new Set([...(data.catalog.modules || [])])].sort(
    (a, b) => (order.includes(a) ? order.indexOf(a) : 99) - (order.includes(b) ? order.indexOf(b) : 99),
  )
  function updateRole(role, moduleCode, level) {
    const selected = grants[level]
    if (!selected) return
    const original = (draft[role.id] || data.permissions[role.id] || []).find(
      (p) => p.moduleCode === moduleCode,
    )
    const current = (draft[role.id] || data.permissions[role.id] || []).filter(
      (p) => p.moduleCode !== moduleCode,
    )
    Draft((v) => ({ ...v, [role.id]: [...current, { ...original, moduleCode, ...selected }] }))
  }
  async function save() {
    for (const [id, rows] of Object.entries(draft)) {
      const role = roles.find((r) => r.id === id)
      if (!(await data.savePermissions(role, rows))) return
    }
    Draft({})
    Toast('Permissions saved')
  }
  const newRole = () => NewOpen(true)
  async function createNativeRole() {
    Creating(true)
    NewError('')
    try {
      if (!newName.trim()) throw new Error('Enter a role name')
      const role = await userRoleApi.createRole(newName.trim())
      if (baseId) {
        const rows = data.permissions[baseId] || []
        await userRoleApi.saveRolePermissions(role, rows)
      }
      await data.load()
      NewOpen(false)
      NewName('')
      Toast('Role created')
    } catch (error) {
      NewError(error.message)
    } finally {
      Creating(false)
    }
  }
  const rolePanel = (
    <div className="v8nr" onClick={(event) => event.stopPropagation()}>
      {newOpen ? (
        <>
          <div className="fl">
            <label htmlFor="v8rn">Role name</label>
            <input
              className="inp"
              id="v8rn"
              maxLength={100}
              placeholder="e.g. Accounts, Purchase, Site supervisor"
              value={newName}
              onChange={(e) => NewName(e.target.value)}
            />
          </div>
          <div className="fl">
            <label htmlFor="v8rc">Start with the access of</label>
            <select className="sel" id="v8rc" value={baseId} onChange={(e) => BaseId(e.target.value)}>
              <option value="">No access to anything</option>
              {roles.map((role) => (
                <option key={role.id} value={role.id}>
                  {role.name}
                </option>
              ))}
            </select>
          </div>
          <button type="button" className="btn pri" id="v8rok" onClick={createNativeRole} disabled={creating}>
            Create role
          </button>
          <button
            type="button"
            className="btn"
            id="v8rcan"
            onClick={() => NewOpen(false)}
            disabled={creating}
          >
            Cancel
          </button>
          <span className="v8rerr" role="alert">
            {newError}
          </span>
        </>
      ) : (
        <>
          <button type="button" className="btn pri" id="v8radd" onClick={newRole}>
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
            New custom role
          </button>
          <span className="note" style={{ margin: 0 }}>
            Create a role, then pick for every module whether it can view or edit — own records, the team's,
            or everything. Assign it to people in the table below.
          </span>
        </>
      )}
    </div>
  )

  const matrix = data.loading ? (
    <tbody>
      <tr>
        <td>Loading roles…</td>
      </tr>
    </tbody>
  ) : null
  const permissionMatrix = (
    <PermissionsMatrix
      roles={roles}
      modules={modules}
      permissions={data.permissions}
      draft={draft}
      busy={data.busy}
      canEdit={user.roleCode === 'Admin'}
      loading={data.loading}
      onChange={updateRole}
    />
  )
  const filteredUsers = useMemo(() => {
    const q = userQuery.trim().toLowerCase()
    if (!q) return data.users
    return data.users.filter((row) => {
      const roleName = roles.find((r) => r.id === row.roleId)?.name || row.roleCode || ''
      const officeName = data.offices.find((o) => o.id === row.officeId)?.name || ''
      const managerName = data.users.find((m) => m.employeeId && m.employeeId === row.reportingManagerId)?.fullName || ''
      return [row.fullName, row.email, row.employeeCode, roleName, officeName, managerName]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
        .includes(q)
    })
  }, [data.users, data.offices, roles, userQuery])
  const usersTable = (
    <>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 10 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, flex: 1, maxWidth: 340 }}>
        <input
          type="search"
          className="inp"
          aria-label="Search users"
          placeholder="Search users by name, email, role or office…"
          value={userQuery}
          onChange={(e) => UserQuery(e.target.value)}
          style={{ width: '100%' }}
        />
        {userQuery && (
          <button type="button" className="btn sm" onClick={() => UserQuery('')}>
            Clear
          </button>
        )}
      </div>
      <button
        type="button"
        className="btn pri"
        onClick={() =>
          Dialog({
            kind: 'form',
            title: 'Add people',
            fields: [
              { name: 'Employee code', key: 'employeeCode', maxLength: 64 },
              { name: 'Full name', key: 'fullName', required: true, maxLength: 160 },
              { name: authConfig?.authMode === 'zoho_only' ? 'Zoho email · used to sign in' : 'Work email', key: 'workEmail', type: 'email', required: true, maxLength: 254, autoComplete: 'off' },
              { name: 'Role', key: 'roleId', type: 'select', required: true, options: roles.map((role) => ({ value: role.id, label: role.name })) },
              { name: 'Office', key: 'officeId', type: 'select', required: true, options: data.offices.map((office) => ({ value: office.id, label: office.name })) },
              { name: 'Reports to', key: 'reportingManagerId', type: 'select', options: [{ value: '', label: 'No manager' }, ...data.users.filter((person) => {
                if (!person.employeeId || person.employeeActive === false) return false
                const role = roles.find((r) => r.id === person.roleId || (r.code || r.name) === person.roleCode)
                if (!role) return true
                if (role.code === 'Admin' || role.name === 'Admin') return true
                const perms = data.permissions[role.id] || role.permissions
                return !Array.isArray(perms) || perms.some((p) => p.scope === 'team' || p.scope === 'all')
              }).map((person) => ({ value: person.employeeId, label: person.fullName }))] },
              { name: 'Department', key: 'departmentId', type: 'select', resets: ['designationId'], options: [{ value: '', label: data.employeeLookups.departments.filter((item) => item.active !== false).length ? 'No department' : 'No department (configure in Masters)' }, ...data.employeeLookups.departments.filter((item) => item.active !== false).map((item) => ({ value: item.id, label: item.name }))] },
              { name: 'Designation', key: 'designationId', type: 'select', options: (values) => [{ value: '', label: data.employeeLookups.designations.filter((item) => item.active !== false).length ? 'No designation' : 'No designation (configure in Masters)' }, ...data.employeeLookups.designations.filter((item) => item.active !== false && (!values.departmentId || !item.departmentId || item.departmentId === values.departmentId)).map((item) => ({ value: item.id, label: item.name }))] },
              { name: 'Employment type', key: 'employmentTypeId', type: 'select', options: [{ value: '', label: data.employeeLookups.employmentTypes.filter((item) => item.active !== false).length ? 'Not specified' : 'Not specified (configure in Masters)' }, ...data.employeeLookups.employmentTypes.filter((item) => item.active !== false).map((item) => ({ value: item.id, label: item.name }))] },
              { name: 'Mobile', key: 'phone', type: 'tel' },
              { name: 'Joining date', key: 'joiningDate', type: 'date' },
              { name: 'Base location', key: 'baseLocation' },
              { name: 'Can sign in now', key: 'canSignIn', type: 'checkbox' },
              ...(authConfig?.authMode === 'zoho_only' ? [] : [{ name: 'Initial password', key: 'password', type: 'password', minLength: 8, maxLength: 128, autoComplete: 'new-password', required: (values) => !!values.canSignIn }]),
            ],
            onSave: (values) => {
              const email = values.workEmail.trim().toLowerCase()
              const allowed = authConfig?.allowedDomains || []
              if (values.canSignIn && allowed.length && !allowed.includes(email.split('@')[1])) {
                throw new Error(`Use their @${allowed[0]} email — allowed domains: ${allowed.join(', ')}`)
              }
              const employee = {
                employeeCode: values.employeeCode?.trim() || undefined,
                fullName: values.fullName.trim(),
                workEmail: email,
                roleId: values.roleId,
                officeId: values.officeId,
                canSignIn: !!values.canSignIn,
              }
              for (const key of ['reportingManagerId', 'departmentId', 'designationId', 'employmentTypeId', 'phone', 'joiningDate', 'baseLocation'])
                if (values[key]?.trim()) employee[key] = values[key].trim()
              if (values.canSignIn && values.password) employee.password = values.password
              return data.createEmployee(employee)
            },
          })
        }
        disabled={data.loading || data.busy || !roles.length || !data.offices.length}
      >
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <path d="M12 5v14M5 12h14" />
        </svg>
        Add people
      </button>
    </div>
    <table className="at">
      <tbody>
        <tr>
          <th>Person</th>
          <th>Role</th>
          <th>Reports to</th>
          <th>Office</th>
          <th>Can sign in</th>
        </tr>
        {!filteredUsers.length ? (
          <tr>
            <td colSpan={5} className="muted">
              {userQuery.trim() ? `No users match “${userQuery.trim()}”.` : 'No users found.'}
            </td>
          </tr>
        ) : filteredUsers.map((row) => {
          const roleId =
              row.roleId || roles.find((role) => (role.code || role.name) === row.roleCode)?.id || '',
            self = row.userId === user.id,
            initials = (row.fullName || '')
              .split(/\s+/)
              .map((x) => x[0])
              .join('')
              .slice(0, 2)
              .toUpperCase()
          return (
            <tr key={row.id}>
              <td>
                <span style={{ display: 'inline-flex', gap: 9, alignItems: 'center' }}>
                  <button
                    type="button"
                    aria-label={'Account actions for ' + row.fullName}
                    style={{ padding: 0, border: 0, background: 'none', cursor: 'pointer' }}
                    onClick={() =>
                      Dialog({
                        kind: 'actions',
                        title: row.fullName,
                        actions: [
                          {
                            label: row.userId ? 'Revoke sessions' : 'Invite',
                            run: () => (row.userId ? data.revokeSessions(row) : data.invite(row)),
                          },
                        ],
                      })
                    }
                  >
                    <span
                      className="avt"
                      style={{ background: '#C8183A', width: 26, height: 26, fontSize: 10 }}
                    >
                      {initials}
                    </span>
                  </button>
                  <span>
                    <b>{row.fullName}</b>
                    <small>
                      {row.employeeCode ? `${row.employeeCode} · ` : ''}{row.designationName || row.roleCode || 'Employee'}
                      {self ? ' · you' : ''}
                    </small>
                  </span>
                </span>
              </td>
              <td>
                <select
                  className="sel"
                  aria-label={'Role for ' + row.fullName}
                  value={roleId}
                  disabled={!row.userId || self || data.busy}
                  onChange={(e) => data.updateAccess(row, { roleId: e.target.value })}
                >
                  <option value="">Invite first</option>
                  {roles.map((role) => (
                    <option key={role.id} value={role.id}>
                      {role.name}
                    </option>
                  ))}
                </select>
              </td>
              <td>
                <select
                  className="sel"
                  aria-label={'Manager for ' + row.fullName}
                  value={row.reportingManagerId || ''}
                  disabled={!row.userId || data.busy}
                  onChange={(e) =>
                    data.updateAccess(row, { roleId, reportingManagerId: e.target.value || null })
                  }
                >
                  <option value="">—</option>
                  {data.users
                    .filter((person) => person.employeeId && person.employeeId !== row.employeeId)
                    .map((person) => (
                      <option value={person.employeeId} key={person.id}>
                        {person.fullName}
                      </option>
                    ))}
                </select>
              </td>
              <td>{row.officeName || row.officeId || '—'}</td>
              <td>
                <button
                  className={'v4sw' + (row.active ? ' on' : '')}
                  type="button"
                  role="switch"
                  aria-checked={!!row.active}
                  aria-label={row.fullName + ' can sign in'}
                  disabled={!row.userId || self || data.busy}
                  onClick={() => data.updateAccess(row, { roleId, active: !row.active })}
                />
              </td>
            </tr>
          )
        })}
      </tbody>
    </table>
    </>
  )

  const history = data.history.length ? (
    data.history.slice(0, 12).map((event) => {
      const { actorName, detail } = historyDescription(event, data, user)
      return (
        <div className="hi" key={event.id}>
          <span className="bi" style={{ background: 'var(--primary-soft)', color: 'var(--primary)' }} aria-hidden="true">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 20h4L19 9l-4-4L4 16z" />
            </svg>
          </span>
          <div>
            <b>{actorName}</b>{' · '}{detail}
            <small>{historyTime(event.createdAt)}</small>
          </div>
        </div>
      )
    })
  ) : (
    <div className="note">No changes recorded yet.</div>
  )

  return {
    rolePanel,
    dirty: Object.keys(draft).length > 0,
    matrix: permissionMatrix,
    users: usersTable,
    history,
    save,
    newRole,
    discard: () => Draft({}),
    error: data.error,
    notice: data.notice,
  }
}

export function PermissionsMatrix({
  roles,
  modules,
  permissions,
  draft = {},
  busy = false,
  canEdit = true,
  loading = false,
  onChange = () => {},
}) {
  return (
    <table className="at v4mx">
      <tbody>
        <tr>
          <th>Module</th>
          {roles.map((role) => (
            <th key={role.id}>{role.name}</th>
          ))}
        </tr>
        {loading ? (
          <tr>
            <td colSpan={roles.length + 1}>Loading roles…</td>
          </tr>
        ) : (
          modules.map((code) => (
            <tr key={code}>
              <td>
                <b>{names[code] || code}</b>
              </td>
              {roles.map((role) => {
                const admin = (role.code || role.name) === 'Admin',
                  current = (draft[role.id] || permissions[role.id] || []).find((p) => p.moduleCode === code),
                  selected = admin ? 'Full access' : permissionLevel(current)
                if (admin && ['settings', 'activity'].includes(code))
                  return (
                    <td key={role.id}>
                      <span className="v4lock">
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <rect x="4" y="10" width="16" height="11" rx="2" />
                          <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                        </svg>
                        Full access
                      </span>
                    </td>
                  )
                return (
                  <td key={role.id}>
                    <select
                      className={'sel v4lv lv' + Math.max(0, levels.indexOf(selected))}
                      aria-label={(names[code] || code) + ' — ' + role.name}
                      aria-readonly={admin || undefined}
                      value={selected}
                      disabled={busy || !canEdit}
                      onChange={(e) => {
                        if (!admin) onChange(role, code, e.target.value)
                      }}
                    >
                      {!levels.includes(selected) && <option>{selected}</option>}
                      {levels.map((level) => (
                        <option key={level}>{level}</option>
                      ))}
                    </select>
                  </td>
                )
              })}
            </tr>
          ))
        )}
      </tbody>
    </table>
  )
}
