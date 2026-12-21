import { useEffect, useRef, useState } from 'react'
import { apiRequest } from '../../lib/api'
import peopleDelete from '../lib/peopleDelete.cjs'

const { DELETE_CONFIRMATION_WORD, deleteTargetId, formatDependencyItems, isProtectedAdmin } = peopleDelete

export default function DeletePersonDialog({ person, onClose, onDeleted }) {
  const [check, setCheck] = useState(null)
  const [loading, setLoading] = useState(false)
  const [confirmText, setConfirmText] = useState('')
  const [forceChecked, setForceChecked] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const submittingRef = useRef(false)
  const targetId = deleteTargetId(person)

  useEffect(() => {
    if (!person || !targetId) return undefined
    let active = true
    setCheck(null)
    setConfirmText('')
    setForceChecked(false)
    setError('')
    setLoading(true)
    apiRequest(`/employees/${encodeURIComponent(targetId)}/delete-check`, { forceCache: true })
      .then((res) => {
        if (active) setCheck(res?.data || null)
      })
      .catch((cause) => {
        if (active) {
          setError(cause?.payload?.error?.message || cause?.message || 'Could not check deletion eligibility.')
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [person, targetId])

  useEffect(() => {
    if (!person) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape' && !submittingRef.current) onClose?.()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [person, onClose])

  if (!person) return null

  const displayName = check?.fullName || person.fullName || person.name || 'Unnamed member'
  const displayEmail = check?.email || person.workEmail || person.email || 'No email'
  const dependencyItems = formatDependencyItems(check?.dependencies)
  const protectedRow = isProtectedAdmin(person) || Boolean(check?.isProtectedAdmin)
  const allowForce = Boolean(check && !check.canDelete && check.canForceDelete && !protectedRow)
  const canConfirm = Boolean(
    !loading &&
      !submitting &&
      !protectedRow &&
      (check?.canDelete || (allowForce && forceChecked)) &&
      confirmText === DELETE_CONFIRMATION_WORD,
  )

  async function handleConfirm(event) {
    event.preventDefault()
    if (!canConfirm || submittingRef.current) return
    submittingRef.current = true
    setSubmitting(true)
    setError('')
    try {
      const response = await apiRequest(`/employees/${encodeURIComponent(targetId)}/permanent`, {
        method: 'DELETE',
        body: {
          confirm: DELETE_CONFIRMATION_WORD,
          ...(allowForce && forceChecked ? { force: true } : {}),
          expectedUserId: check.userId,
          expectedEmployeeId: check.employeeId,
        },
      })
      onDeleted?.(response?.data || { fullName: displayName, email: displayEmail })
    } catch (cause) {
      const payload = cause?.payload?.error || cause?.payload
      if (payload?.dependencies) {
        setCheck((prev) => ({
          ...(prev || {}),
          canDelete: false,
          blockers: Array.isArray(payload.blockers) ? payload.blockers : [cause.message],
          dependencies: payload.dependencies,
        }))
      }
      setError(payload?.message || cause?.message || 'Permanent deletion failed.')
    } finally {
      submittingRef.current = false
      setSubmitting(false)
    }
  }

  return (
    <div
      className="native-modal-shade"
      onClick={(event) => {
        if (event.target === event.currentTarget && !submitting) onClose?.()
      }}
    >
      <section className="native-modal" role="dialog" aria-modal="true" aria-label={`Delete ${displayName}`}>
        <header>
          <h2>Permanently delete person</h2>
          <button type="button" aria-label="Close" onClick={() => onClose?.()} disabled={submitting}>
            ×
          </button>
        </header>
        <form onSubmit={handleConfirm} autoComplete="off">
          <div className="native-danger-box" role="alert">
            <strong>{displayName}</strong>
            <div>{displayEmail}</div>
            <p>This action is permanent and cannot be undone.</p>
          </div>

          {error && (
            <p className="native-error" role="alert">
              {error}
            </p>
          )}

          {loading ? (
            <p role="status">Checking dependencies, permissions, and backup status…</p>
          ) : check && !check.canDelete ? (
            <div>
              <p className="native-error" role="alert">
                <strong>{allowForce ? 'Linked records found.' : 'Permanent deletion is blocked.'}</strong>{' '}
                {(check.blockers || []).length
                  ? check.blockers.join(' ')
                  : check.reason || 'Dependencies prevent safe removal.'}
              </p>
              {dependencyItems.length > 0 && (
                <div className="native-dep-section">
                  <strong>Linked records:</strong>
                  <ul className="native-dep-list">
                    {dependencyItems.map((item) => (
                      <li key={item.key}>
                        <span>{item.label}</span>
                        <b>{item.count}</b>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {allowForce && (
                <div style={{ marginTop: 14 }}>
                  <label style={{ display: 'flex', gap: 8, alignItems: 'flex-start', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={forceChecked}
                      onChange={(event) => setForceChecked(event.target.checked)}
                      disabled={submitting}
                      style={{ marginTop: 2 }}
                    />
                    <span>
                      Force delete this person: remove their personal records (schedule, notifications, reminders, attendance, leave, tracking), clear their direct-report links, and keep shared business &amp; audit history intact.
                    </span>
                  </label>
                  {forceChecked && (
                    <label htmlFor="delete-person-confirm-input" style={{ marginTop: 12 }}>
                      Type <strong>{DELETE_CONFIRMATION_WORD}</strong> to confirm permanent deletion
                      <input
                        id="delete-person-confirm-input"
                        type="text"
                        value={confirmText}
                        onChange={(event) => setConfirmText(event.target.value)}
                        placeholder={DELETE_CONFIRMATION_WORD}
                        autoFocus
                        disabled={submitting}
                      />
                    </label>
                  )}
                </div>
              )}
            </div>
          ) : check?.canDelete ? (
            <div>
              <p className="note">
                Record type:{' '}
                <b>
                  {check.recordType === 'linked-pair'
                    ? 'Linked User + Employee account'
                    : check.recordType === 'user-only'
                      ? 'Account-only User'
                      : 'Employee-only record'}
                </b>
                {check.sessionsToRevoke > 0 && (
                  <>
                    {' '}
                    · {check.sessionsToRevoke} active session{check.sessionsToRevoke === 1 ? '' : 's'} will be revoked immediately.
                  </>
                )}
                {check.resetTokensToRevoke > 0 && (
                  <> · {check.resetTokensToRevoke} reset token{check.resetTokensToRevoke === 1 ? '' : 's'} will be revoked.</>
                )}
                {check.appTicketsToRevoke > 0 && (
                  <> · {check.appTicketsToRevoke} sign-in ticket{check.appTicketsToRevoke === 1 ? '' : 's'} will be revoked.</>
                )}
              </p>
              <label htmlFor="delete-person-confirm-input">
                Type <strong>{DELETE_CONFIRMATION_WORD}</strong> to confirm permanent deletion
                <input
                  id="delete-person-confirm-input"
                  type="text"
                  value={confirmText}
                  onChange={(event) => setConfirmText(event.target.value)}
                  placeholder={DELETE_CONFIRMATION_WORD}
                  autoFocus
                  disabled={submitting}
                />
              </label>
            </div>
          ) : null}

          <footer>
            <button type="button" onClick={() => onClose?.()} disabled={submitting}>
              Cancel
            </button>
            <button type="submit" className="native-btn-danger" disabled={!canConfirm}>
              {submitting ? 'Deleting…' : 'Delete permanently'}
            </button>
          </footer>
        </form>
      </section>
    </div>
  )
}
