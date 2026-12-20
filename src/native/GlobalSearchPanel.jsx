import { useEffect, useRef, useState } from 'react'
import { apiRequest } from '../lib/api'
import { useNative } from './NativeContext'
import { canAccessModule, moduleForRoute } from '../lib/roleAccess'

const KIND_LABELS = {
  leads: 'Lead',
  tasks: 'Task',
  employees: 'Person',
  vendors: 'Vendor',
  items: 'Item',
  proposals: 'Proposal',
  announcements: 'Announcement',
  offices: 'Office',
  roles: 'Role',
  'leave-requests': 'Leave',
  visits: 'Field visit',
  reminders: 'Reminder',
  comments: 'Comment',
}

function labelForKind(kind) {
  if (!kind) return 'Record'
  if (KIND_LABELS[kind]) return KIND_LABELS[kind]
  if (kind.startsWith('master:')) return `Master · ${kind.slice(7)}`
  return kind
}

function titleForRow(row) {
  return (
    row.title ||
    row.fullName ||
    row.companyName ||
    row.name ||
    row.subject ||
    row.code ||
    row.workEmail ||
    row.id
  )
}

function subtitleForRow(row) {
  const parts = [row.code, row.city, row.workEmail, row.status, row.stageName, row.designation].filter(
    (v) => v && v !== titleForRow(row),
  )
  return parts.slice(0, 3).join(' · ')
}

export function routeForSearchRow(row) {
  const kind = row?.kind
  if (!kind) return ''
  if (kind === 'leads') return `/lead/${encodeURIComponent(row.id)}`
  if (kind === 'tasks') return `/task/${encodeURIComponent(row.id)}`
  if (kind === 'employees') return `/people/${encodeURIComponent(row.id)}`
  if (kind === 'vendors') return `/vendor/${encodeURIComponent(row.id)}`
  if (kind === 'items') return '/item'
  if (kind === 'proposals') return '/proposal'
  if (kind === 'announcements') return '/announcements'
  if (kind === 'offices') return '/admin/offices'
  if (kind === 'roles') return '/admin/users-permissions'
  if (kind === 'leave-requests') return '/leave'
  if (kind === 'visits') return '/activity/field'
  if (kind === 'reminders' || kind === 'comments') return '/reminders'
  if (kind.startsWith('master:')) return '/masters'
  return ''
}

const PAGES = [
  ['Today','/today','today'],['Dashboard','/dashboard','dashboard'],['Tasks','/task','task-filters'],['Leads','/lead','leads'],['People','/people','people'],['Priority parameters','/admin/priority-parameters','priority'],['Masters','/masters','masters'],['Users & Permissions','/admin/users-permissions','reporting-timings:roles'],['Offices','/admin/offices','reporting-timings:offices'],['Settings','/admin/settings','reporting-timings:general'],
]
export default function GlobalSearchPanel({ onNavigate, onClose }) {
  const { user } = useNative()
  const [query, setQuery] = useState(''), [results, setResults] = useState([]), [loading, setLoading] = useState(false), [error, setError] = useState(''), [total, Total] = useState(null), [selected, Selected] = useState(0)
  const seqRef = useRef(0), inputRef = useRef(null), listRef = useRef(null)
  const pages = PAGES.filter(([, , route]) => canAccessModule(user, moduleForRoute(route), 'read'))
  const items = query.trim() ? results.map((row) => ({ title:titleForRow(row), subtitle:subtitleForRow(row), group:labelForKind(row.kind), target:routeForSearchRow(row), id:`${row.kind}-${row.id}` })).filter((row) => row.target) : pages.map(([title,target]) => ({ title,target,subtitle:'Open page',group:'Pages',id:target }))
  const open = (item) => { if (item?.target) { onClose?.(); onNavigate?.(item.target) } }
  useEffect(() => { inputRef.current?.focus() }, [])
  useEffect(() => { listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({block:'nearest'}) }, [selected])
  useEffect(() => {
    const seq = ++seqRef.current, trimmed = query.trim()
    Selected(0); setError('')
    if (!trimmed) { setResults([]); Total(null); setLoading(false); return }
    setLoading(true)
    const timer = setTimeout(() => apiRequest(`/search?q=${encodeURIComponent(trimmed)}&page=1&pageSize=25`).then((response) => {
      if (seq !== seqRef.current) return
      setResults(Array.isArray(response?.data) ? response.data : [])
      Total(Number.isFinite(Number(response?.meta?.total)) ? Number(response.meta.total) : null)
    }).catch((cause) => { if (seq === seqRef.current) { setError(cause?.message || 'Search unavailable.'); setResults([]) } }).finally(() => { if (seq === seqRef.current) setLoading(false) }), 200)
    return () => { clearTimeout(timer); if (seqRef.current === seq) seqRef.current += 1 }
  }, [query])
  return <div className="native-modal-body crm-command-palette" onKeyDown={(event) => {
    if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); onClose?.() }
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); Selected((value) => items.length ? (value + (event.key === 'ArrowDown' ? 1 : items.length-1)) % items.length : 0) }
    if (event.key === 'Enter' && event.target === inputRef.current) { event.preventDefault(); open(items[selected]) }
  }}>
    <input ref={inputRef} type="search" role="combobox" aria-expanded="true" aria-controls="crm-search-results" aria-activedescendant={items[selected] ? `crm-search-${selected}` : undefined} aria-label="Global CRM search" placeholder="Search CRM records or choose a page…" value={query} autoComplete="off" onChange={(event) => setQuery(event.target.value)} />
    {error && <p role="alert">{error}</p>}
    <div className="note" role="status">{loading ? 'Searching…' : query.trim() ? total == null ? `${items.length} results displayed` : `${total} authorized results` : 'Jump to a page'}</div>
    <div id="crm-search-results" role="listbox" ref={listRef} className="crm-command-results">{items.map((item,index) => <div key={item.id}>{(index === 0 || item.group !== items[index-1].group) && <small className="crm-command-category">{item.group}</small>}<button id={`crm-search-${index}`} type="button" role="option" aria-selected={selected === index} onMouseEnter={() => Selected(index)} onClick={() => open(item)}><span><b>{item.title}</b><small>{item.subtitle}</small></span><span>{item.group}</span></button></div>)}{!loading && !items.length && <p className="muted">No authorized results.</p>}</div>
    <small className="note">↑ ↓ Navigate · Enter Open · Esc Close</small>
  </div>
}
