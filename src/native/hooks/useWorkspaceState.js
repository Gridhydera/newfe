import { useCallback, useEffect, useReducer } from 'react'
export const initialWorkspace = {
  forms: {},
  deleted: {},
  records: {},
  folded: {},
  sort: {},
  selected: {},
  audit: [],
}
export function workspaceReducer(state, action) {
  switch (action.type) {
    case 'restore':
      return { ...initialWorkspace, ...action.value }
    case 'field':
      return {
        ...state,
        forms: {
          ...state.forms,
          [action.screen]: { ...state.forms[action.screen], [action.key]: action.value },
        },
      }
    case 'reset':
      return { ...state, forms: { ...state.forms, [action.screen]: {} } }
    case 'fold':
      return { ...state, folded: { ...state.folded, [action.key]: !state.folded[action.key] } }
    case 'sort':
      return {
        ...state,
        sort: {
          ...state.sort,
          [action.key]: { column: action.column, order: state.sort[action.key]?.order === 1 ? -1 : 1 },
        },
      }
    case 'remove':
      return { ...state, deleted: { ...state.deleted, [action.key]: true } }
    case 'recover':
      return { ...state, deleted: { ...state.deleted, [action.key]: false } }
    case 'record':
      return {
        ...state,
        records: {
          ...state.records,
          [action.module]: [
            ...(state.records[action.module] || []).filter((row) => row.id !== action.record.id),
            action.record,
          ],
        },
        audit: [
          { module: action.module, action: 'save', at: new Date().toISOString(), id: action.record.id },
          ...state.audit,
        ].slice(0, 500),
      }
    default:
      return state
  }
}
export function useWorkspaceState(user) {
  const [state, dispatch] = useReducer(workspaceReducer, initialWorkspace)
  const storageKey = 'grid.react.workspace.' + (user?.id || 'guest')
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(storageKey)
      if (raw) dispatch({ type: 'restore', value: JSON.parse(raw) })
    } catch {}
  }, [storageKey])
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        sessionStorage.setItem(storageKey, JSON.stringify(state))
      } catch {}
    }, 250)
    return () => clearTimeout(timer)
  }, [state, storageKey])
  const field = useCallback((screen, key, value) => dispatch({ type: 'field', screen, key, value }), [])
  return { state, dispatch, field }
}
