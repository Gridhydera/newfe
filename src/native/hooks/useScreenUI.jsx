import { Children, useMemo, useState } from 'react'
import seed from '../demo-data.json'
import { useNative, routeFor } from '../NativeContext'
import { canAccessModule, canUseAction, moduleForRoute, moduleForScreen } from '../../lib/roleAccess'
const baseModule = (screen) =>
  screen.startsWith('leads-')
    ? 'leads'
    : screen.startsWith('tasks') || screen === 'task-filters'
      ? 'tasks'
      : screen.startsWith('people')
        ? 'people'
        : screen.startsWith('settings') || screen === 'reporting-timings'
          ? 'settings'
          : screen.startsWith('announcements')
            ? 'announcements'
            : screen.startsWith('leave')
              ? 'leave'
              : screen.startsWith('report-')
                ? 'reports'
                : screen
                    .replace(/-(form|detail|page|new)$/, '')
                    .replace(/^lead$/, 'leads')
                    .replace(/^vendor$/, 'vendors')
const initialFilters = { search: '', role: 'All', scope: '', priority: '', segment: 'ind', facets: {} }
export function useScreenUI(screen, metadata, support = {}) {
  const ctx = useNative(),
    { state, dispatch, field, navigate, View, Toast, Dialog, router, user } = ctx
  const [filters, Filters] = useState(initialFilters),
    [menu, Menu] = useState(null),
    [active, Active] = useState({})
  const entries = metadata?.entries || {},
    fields = metadata?.fields || [],
    module = baseModule(screen),
    values = state.forms[screen] || {}
  const recordId =
    router.query.leadId || router.query.vendorId || router.query.personId || router.query.taskId
  const selected =
    (state.records[module] || []).find((r) => r.id === recordId) ||
    (module === 'leads' ? seed.leads : module === 'tasks' ? seed.tasks : [])?.find((r) => r.id === recordId)
  const initials = (user?.fullName || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((x) => x[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
  function value(key, fallback) {
    return (
      values[key] ??
      (router.asPath?.includes('/new') &&
      !fields.find((f) => f.key === key)?.options &&
      typeof fallback === 'string'
        ? ''
        : fallback)
    )
  }
  function change(key, next, event) {
    field(screen, key, next)
    const e = entries[key],
      f = fields.find((x) => x.key === key)
    if (
      e?.type === 'search' ||
      /search|filter|^tq$|^ppq$|^ldq$|^saQ$/i.test(e?.id || '') ||
      /search/i.test(f?.label || '')
    )
      Filters((old) => ({ ...old, search: String(next) }))
    if (
      f?.options &&
      [
        'leads',
        'leads-retail',
        'leads-teaas',
        'people',
        'people-cards',
        'vendors',
        'items',
        'system-activity',
        'inventory',
      ].includes(screen)
    ) {
      const text = f.options.find((o) => o.value === next)?.label || ''
      Filters((old) => ({
        ...old,
        facets: { ...old.facets, [key]: !next || /^all|^any|^both/i.test(text) ? '' : text },
      }))
    }
    if (e?.data?.sw) Active((old) => ({ ...old, [key]: next }))
  }
  function allValues() {
    return Object.fromEntries(
      fields.filter((f) => f.type !== 'file').map((f) => [f.label || f.id || f.key, value(f.key, f.initial)]),
    )
  }
  function save(title) {
    if (!canUseAction(user, moduleForScreen(screen), 'write')) {
      Toast('Your role does not allow changes here.')
      return false
    }
    const inputs = allValues(),
      required = fields.filter((f) => f.label.includes('*') && f.type !== 'checkbox' && f.type !== 'radio')
    const missing = required.find((f) => !String(value(f.key, f.initial) || '').trim())
    if (missing) {
      Toast('Please complete ' + missing.label.replace('*', '').trim())
      return false
    }
    const name =
      Object.entries(inputs).find(([key]) => /company|title|full name|e\.g\.|person.*name/i.test(key))?.[1] ||
      Object.values(inputs).find((v) => typeof v === 'string' && v.trim()) ||
      title
    const record = {
      id:
        router.query.leadId ||
        router.query.vendorId ||
        router.query.personId ||
        router.query.taskId ||
        'react-' + Date.now(),
      name: String(name),
      values: inputs,
      createdAt: new Date().toISOString(),
      status: /draft/i.test(title) ? 'Draft' : 'Active',
    }
    dispatch({ type: 'record', module, record })
    Toast(title + ' saved.')
    View(null)
    if (
      ['lead-form', 'vendor-form', 'tasks-new', 'people-new', 'announcements-new', 'leave-new'].includes(
        screen,
      )
    )
      navigate(
        {
          leads: '/lead',
          vendors: '/vendor',
          tasks: '/task',
          people: '/people',
          announcements: '/announcements',
          leave: '/leave',
        }[module] || '/',
      )
    return true
  }
  function download() {
    const rows = Object.values(entries)
      .filter((e) => e.tag === 'tr' && e.text)
      .map((e) => [e.text])
    const csv =
      '\ufeff' +
      [['Grid · ' + module], ...rows]
        .map((row) => row.map((v) => '"' + String(v).replace(/"/g, '""') + '"').join(','))
        .join('\r\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    Dialog({ kind: 'download', title: 'Download ' + module, url, filename: 'Grid-' + module + '.csv' })
  }
  function openGeneric(title, kind = 'form', extra = {}) {
    Dialog({ kind, title, ...extra })
  }
  function activate(key, event) {
    const e = entries[key]
    if (!e) return
    const d = e.data || {},
      text = e.text || '',
      id = e.id || ''
    if (event) {
      event.preventDefault()
      event.stopPropagation()
    }
    if (e.className === 'brand-logo') {
      navigate('/')
      return
    }
    const requiredAction = /export|download/i.test(`${text} ${id}`)
      ? 'export'
      : /delete|remove|purge/i.test(`${text} ${id}`)
        ? 'delete'
        : /approve|reject/i.test(`${text} ${id}`)
          ? 'approve'
          : /save|send|create|add|edit|update|submit|invite|assign|publish|restore/i.test(`${text} ${id}`)
            ? 'write'
            : null
    if (requiredAction && !canUseAction(user, moduleForScreen(screen), requiredAction)) {
      Toast('Your role does not allow this action.')
      return
    }
    const route = d.v4 || d.v4tab || d.v101go || d.pfopen || d.go
    if (route) {
      if (!canAccessModule(user, moduleForRoute(route), 'read')) {
        Toast('Your role does not allow access to that page.')
        return
      }
      navigate(route)
      return
    }
    if (module === 'reports' && /^\d{2}/.test(text)) {
      View('report-' + Number(text.slice(0, 2)))
      return
    }
    if (d.st) {
      navigate('reporting-timings:' + d.st)
      return
    }
    if (d.back || d.lv || /cancel|back to|discard/i.test(text) || /cancel$/.test(id)) {
      dispatch({ type: 'reset', screen })
      View(null)
      Dialog(null)
      if (screen === 'settings-roles' && support.discard) support.discard()
      else if (/-new$|-detail$/.test(screen))
        navigate(
          { tasks: '/task', people: '/people', announcements: '/announcements', leave: '/leave' }[module] ||
            '/',
        )
      return
    }
    if (id === 'v4save' && support.save) {
      if (!canUseAction(user, moduleForScreen(screen), 'write')) {
        Toast('Your role does not allow changes here.')
        return
      }
      support.save()
      return
    }
    if (id === 'v8radd') {
      support.newRole?.()
      return
    }
    if (d.v && ['board', 'list', 'cal', 'tl'].includes(d.v)) {
      View(d.v === 'board' ? 'task-filters' : 'tasks-' + d.v)
      return
    }
    if (d.ppview) {
      View(d.ppview === 'cards' ? 'people-cards' : 'people')
      return
    }
    if (d.v101tab) {
      View(d.v101tab === 'stock' ? 'inventory' : 'inventory-' + d.v101tab)
      return
    }
    if (d.view && ['live', 'checkins', 'report', 'perf'].includes(d.view)) {
      View(d.view === 'live' ? 'field-activity' : 'field-activity-' + d.view)
      return
    }
    if (d.tab && module === 'proposal') {
      View(d.tab === 'new' ? 'proposal' : 'proposal-' + d.tab)
      return
    }
    if (d.pprole || d.srf) {
      Filters((v) => ({ ...v, role: d.pprole || d.srf }))
      Active((v) => ({ ...v, [key]: true }))
      return
    }
    if (d.pri) {
      Filters((v) => ({ ...v, priority: d.pri }))
      return
    }
    if (d.seg) {
      Filters((v) => ({ ...v, segment: d.seg }))
      View(d.seg === 'ind' ? 'leads' : 'leads-' + d.seg)
      return
    }
    if (d.cf || d.act === 'filt') {
      Filters((v) => ({ ...v, scope: d.cf || d.f }))
      return
    }
    if (d.ord || e.tag === 'th') {
      dispatch({ type: 'sort', key: module, column: text })
      return
    }
    if (d.t && /^TSK-/.test(d.t)) {
      navigate('/task/' + encodeURIComponent(d.t))
      return
    }
    if (d.pp || d.person || d.pname) {
      navigate('/people/' + encodeURIComponent(d.pp || d.person || d.pname))
      return
    }
    if (d.v6task || d.task || d.tid) {
      navigate('/task/' + encodeURIComponent(d.v6task || d.task || d.tid))
      return
    }
    if ((d.lid || d.id) && e.tag === 'tr') {
      navigate('/lead/' + encodeURIComponent(d.lid || d.id))
      return
    }
    if (e.tag === 'tr' && module === 'leads') {
      navigate('/lead/' + encodeURIComponent(e.record || key))
      return
    }
    if (e.tag === 'tr' && module === 'vendors') {
      navigate('/vendor/' + encodeURIComponent(e.record || key))
      return
    }
    if (/new lead|add lead|new retail|new teaa/i.test(text) || (d.a === 'new' && module === 'leads')) {
      navigate('/lead/new')
      return
    }
    if (/add vendor|new vendor/i.test(text)) {
      navigate('/vendor/new')
      return
    }
    if (id === 'tnew' || /new task/i.test(text)) {
      View('tasks-new')
      return
    }
    if (id === 'ppadd' || /add member/i.test(text)) {
      View('people-new')
      return
    }
    if (id === 'annnew' || /new announcement/i.test(text)) {
      View('announcements-new')
      return
    }
    if (/apply leave|request leave/i.test(text)) {
      View('leave-new')
      return
    }
    if (id === 'ttrash' || (/trash/.test(text.toLowerCase()) && module === 'tasks')) {
      View('tasks-trash')
      return
    }
    if (id === 'genZip' || (/\.zip|word|pdf|excel/i.test(text) && !/csv/i.test(text))) {
      Dialog({
        kind: 'unported',
        title: 'Document export',
        message: 'This advanced document export has not been migrated yet. No file has been generated.',
      })
      return
    }
    if (/^(download|export)/i.test(text) || d.act === 'csv') {
      download()
      return
    }
    if (/print/i.test(text)) {
      Dialog({ kind: 'print', title: 'Print this view' })
      return
    }
    if (
      /save|create task|send for approval|send now|publish/i.test(text) ||
      ['ntsave', 'nesave', 'nlsend', 'adsend', 'addraft'].includes(id)
    ) {
      save(text.replace(/\s+/g, ' ').trim() || 'Record')
      return
    }
    if (/complete|mark.*done/i.test(text) || d.v6 === 'done') {
      Toast('Task marked complete')
      dispatch({
        type: 'record',
        module: 'tasks',
        record: { id: router.query.taskId || key, name: text, status: 'Done', values: { Status: 'Done' } },
      })
      return
    }
    if (/delete|remove|reject|cancel request/i.test(text) || d.del || d.rm || d.rmeq) {
      const confirmTitle =
        d.offdel !== undefined || /office/i.test(text)
          ? 'Remove office?'
          : text.length > 60
            ? 'Confirm action'
            : text || 'Remove record'
      openGeneric(confirmTitle, 'confirm', {
        ...(d.offdel !== undefined || /office/i.test(text) ? { message: text } : {}),
        onConfirm: () => {
          dispatch({ type: 'remove', key: e.record || key })
          Toast('Record removed')
        },
      })
      return
    }
    if (/restore/i.test(text)) {
      dispatch({ type: 'recover', key: e.record || key })
      Toast('Record restored')
      return
    }
    if (/edit/i.test(text)) {
      if (module === 'leads') {
        navigate('/lead/' + (router.query.leadId || 'example') + '/edit')
        return
      }
      if (module === 'vendors') {
        navigate('/vendor/' + (router.query.vendorId || 'example') + '/edit')
        return
      }
      openGeneric('Edit ' + (d.ted || module))
      return
    }
    if (e.tag === 'a' && e.href) {
      if (/^https?:|^mailto:|^tel:/.test(e.href)) {
        Dialog({ kind: 'external', title: 'Open link', url: e.href })
        return
      }
      const target = e.href.replace(/^#/, '')
      if (target) {
        navigate(target)
        return
      }
    }
    if (/add note|log contact|send$|reply/i.test(text) || d.act === 'send') {
      openGeneric(/contact/i.test(text) ? 'Log contact' : 'Add comment', 'note')
      return
    }
    if (d.v101new) {
      openGeneric(
        { issue: 'Request material', grn: 'Receive goods', xfer: 'Transfer stock', adj: 'Adjust stock' }[
          d.v101new
        ] || 'Inventory movement',
        'inventory',
      )
      return
    }
    if (/new custom role/i.test(text)) {
      support.newRole?.()
      return
    }
    if (/new|add|attach|invite|remind|check.in|check.out|approve|assign|schedule/i.test(text)) {
      openGeneric(text.replace(/^[+＋]\s*/, ''))
      return
    }
    if (d.pptab && ['att', 'org', 'leave'].includes(d.pptab)) {
      View('people-' + d.pptab)
      return
    }
    if (d.pptab === 'dir') {
      View('people')
      return
    }
    if (d.pptab || d.ppgo || d.pft) {
      Active((v) => ({ ...v, [module + 'Tab']: d.pptab || d.ppgo || d.pft }))
      Toast(text + ' selected')
      return
    }
    if (d.sw) {
      Active((v) => ({ ...v, [key]: !v[key] }))
      return
    }
    if (d.open || d.id || d.kpi || d.filter) {
      Active((v) => ({ ...v, [key]: !v[key] }))
      if (d.filter) Filters((v) => ({ ...v, scope: d.filter }))
      else if (d.id) openGeneric(text.slice(0, 90) || 'Details', 'details', { entry: e })
      return
    }
    if (e.tag === 'button' && !text) {
      openGeneric('Record actions', 'menu', { entry: e })
      return
    }
    Active((v) => ({ ...v, [key]: !v[key] }))
  }
  function visible(key) {
    if (state.deleted[key]) return false
    const e = entries[key]
    if (!e || !e.text) return true
    if (filters.search && !e.text.toLowerCase().includes(filters.search.toLowerCase())) return false
    if (filters.role !== 'All' && module === 'people' && !e.text.includes(filters.role)) return false
    if (filters.priority && !e.text.includes(filters.priority) && module === 'tasks') return false
    if (
      Object.values(filters.facets).some(
        (value) => value && !e.text.toLowerCase().includes(value.toLowerCase()),
      )
    )
      return false
    return true
  }
  function rows(key, fragment) {
    let children = Children.toArray(fragment.props.children)
    const sorting = state.sort[module]
    if (sorting) {
      const normalize = (text) =>
        String(text)
          .replace(/[▾▴↕↑↓]/g, '')
          .trim()
          .toLowerCase()
      const table = metadata?.tables.find((t) => t.bodyKey === key)
      const column = table?.headers.findIndex((h) => normalize(h) === normalize(sorting.column)) ?? -1
      const text = (node) =>
        node == null || typeof node === 'boolean'
          ? ''
          : typeof node === 'string' || typeof node === 'number'
            ? String(node)
            : Array.isArray(node)
              ? node.map(text).join(' ')
              : text(node.props?.children)
      if (column >= 0)
        children = children.slice().sort((a, b) => {
          const x = text(Children.toArray(a.props?.children)[column]),
            y = text(Children.toArray(b.props?.children)[column])
          const nx = Number(x.replace(/[₹,%\s]/g, '')),
            ny = Number(y.replace(/[₹,%\s]/g, ''))
          return (
            (Number.isFinite(nx) && Number.isFinite(ny)
              ? nx - ny
              : x.localeCompare(y, 'en', { numeric: true, sensitivity: 'base' })) * sorting.order
          )
        })
    }
    const table = metadata?.tables?.[0],
      added = state.records[module] || []
    if (!added.length || !table || table.bodyKey !== key) return children
    return [
      ...children,
      ...added.map((record) => (
        <tr className="native-custom-row" key={record.id}>
          <td>
            <button
              onClick={() =>
                navigate(
                  '/' +
                    ({ leads: 'lead', vendors: 'vendor', tasks: 'task', people: 'people' }[module] ||
                      module) +
                    '/' +
                    record.id,
                )
              }
            >
              {record.name}
            </button>
          </td>
          {Array.from({ length: Math.max(0, (table.columns || 4) - 1) }, (_, index) => (
            <td key={index}>
              {index === 0 ? record.status : Object.values(record.values || {})[index] || '—'}
            </td>
          ))}
        </tr>
      )),
    ]
  }
  function boardColumn(key, title, fragment) {
    const added = state.records.tasks || []
    if (!title.startsWith('To-Do')) return fragment
    return (
      <>
        {fragment}
        {added.map((r) => (
          <div className="tc" key={r.id} role="button" tabIndex={0} onClick={() => navigate('/task/' + r.id)}>
            <div className="tt">{r.name}</div>
            <div className="mod">Modified: {new Date(r.createdAt).toLocaleDateString('en-GB')}</div>
            <div className="mt">
              <span className="pr Medium">{r.values.Priority || 'Medium'}</span>
            </div>
            <div className="ft">{r.status}</div>
          </div>
        ))}
      </>
    )
  }
  return {
    boardColumn,
    heading: (key, text) => selected?.name || selected?.n || selected?.t || text,
    value,
    change,
    activate,
    visible,
    rows,
    disabled: (key, original) => {
      const entry = entries[key]
      const text = `${entry?.text || ''} ${entry?.id || ''}`
      const action = /export|download/i.test(text)
        ? 'export'
        : /delete|remove|purge/i.test(text)
          ? 'delete'
          : /approve|reject/i.test(text)
            ? 'approve'
            : /save|send|create|add|edit|update|submit|invite|assign|publish|restore/i.test(text)
              ? 'write'
              : null
      if (action && !canUseAction(user, moduleForScreen(screen), action)) return true
      if (['v4save', 'v4disc'].includes(entry?.id) && support.save) return !support.dirty
      if (original && Object.keys(values).length && /save|send|create/i.test(entry?.text || '')) return false
      return original
    },
    checked: (key, defaultValue) => values[key] ?? !!defaultValue,
    submit: (key, event) => {
      event.preventDefault()
      save('Record')
    },
    file: async (key, files) => {
      if (!files?.[0]) return
      field(screen, key, files[0].name)
      Toast('Selected ' + files[0].name)
    },
    fold: (key, event) => {
      if (event.target.closest('a,button,input,select,textarea')) return
      dispatch({ type: 'fold', key })
    },
    className: (key, name) => {
      const entry = entries[key]
      const data = entry?.data || {}
      const route = data.v4 || data.v4tab || data.v101go || data.pfopen || data.go
      const hidden = entry?.tag === 'a' && route && !canAccessModule(user, moduleForRoute(route), 'read')
      return (
        name +
        (state.folded[key] ? ' native-folded' : '') +
        (active[key] ? ' native-selected' : '') +
        (hidden ? ' native-access-hidden' : '')
      )
    },
    text: (key, text) => (text === 'All changes saved' && support.dirty ? 'Unsaved changes' : text),
    identity: (kind) =>
      kind === 'name'
        ? user?.fullName || ''
        : kind === 'role'
          ? user?.roleCode || ''
          : kind === 'meta'
            ? (user?.roleCode || '') + ' · Clear Energy'
            : initials,
    account: () => ctx.Account((v) => !v),
    newRolePanel: () => support.rolePanel || null,
    permissionsMatrix: () => support.matrix || null,
    usersTable: () => support.users || null,
    permissionHistory: () => support.history || <div className="note">No changes recorded yet.</div>,
  }
}
