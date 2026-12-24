import { useEffect, useRef, useState } from 'react'
import { composeDateTimeValue, formatDateTime, parseDateTimeParts } from '../lib/dateTime'

const HOURS = Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, '0'))
const MINUTES = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, '0'))

/**
 * Combined Date & Time filter input displaying `DD-MM-YYYY hh:mm A` in a single field.
 * Emits `YYYY-MM-DDTHH:mm` via standard onChange({ target: { value } }).
 */
export default function DateTimeFilterInput({
  value = '',
  onChange,
  defaultTime = '00:00',
  placeholder = 'DD-MM-YYYY hh:mm AM',
  className = '',
  id,
  style,
  'aria-label': ariaLabel,
  'data-native-key': nativeKey,
  ...rest
}) {
  const [open, setOpen] = useState(false)
  const wrapRef = useRef(null)
  const parts = parseDateTimeParts(value, defaultTime)

  useEffect(() => {
    if (!open) return undefined
    const handleOutside = (event) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target)) {
        setOpen(false)
      }
    }
    const handleKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', handleOutside)
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('mousedown', handleOutside)
      document.removeEventListener('keydown', handleKey)
    }
  }, [open])

  const emit = (nextVal, event) => {
    if (typeof onChange === 'function') {
      onChange({ target: { value: nextVal }, currentTarget: { value: nextVal }, nativeEvent: event?.nativeEvent })
    }
  }

  const updatePart = (next, event) => {
    const merged = { ...parts, ...next }
    if (!merged.date) {
      emit('', event)
      return
    }
    emit(composeDateTimeValue(merged.date, merged.hour12, merged.minute, merged.meridiem), event)
  }

  const display = value ? formatDateTime(value) : ''

  return (
    <span
      ref={wrapRef}
      className="dt-filter-wrap"
      style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', maxWidth: '100%' }}
    >
      <input
        type="text"
        readOnly
        id={id}
        className={className}
        aria-label={ariaLabel}
        data-native-key={nativeKey}
        value={display}
        placeholder={placeholder}
        onClick={() => setOpen((prev) => !prev)}
        style={{
          cursor: 'pointer',
          minWidth: '172px',
          ...style,
        }}
        {...rest}
      />
      {open && (
        <div
          role="dialog"
          aria-label={ariaLabel || 'Select date and time'}
          style={{
            position: 'absolute',
            top: 'calc(100% + 4px)',
            left: 0,
            zIndex: 1200,
            background: '#ffffff',
            border: '1px solid #d1d5db',
            borderRadius: '10px',
            boxShadow: '0 10px 24px rgba(15, 23, 42, 0.14)',
            padding: '10px',
            minWidth: '250px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            color: '#111827',
            fontSize: '12px',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <span style={{ fontWeight: 600, fontSize: '11px', color: '#4b5563' }}>Date</span>
            <input
              type="date"
              value={parts.date}
              onChange={(e) => updatePart({ date: e.target.value }, e)}
              style={{
                width: '100%',
                height: '32px',
                border: '1px solid #d1d5db',
                borderRadius: '6px',
                padding: '4px 8px',
                fontSize: '12px',
              }}
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <span style={{ fontWeight: 600, fontSize: '11px', color: '#4b5563' }}>Time (hh:mm AM/PM)</span>
            <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
              <select
                aria-label="Hour"
                value={parts.hour12}
                onChange={(e) => updatePart({ hour12: e.target.value }, e)}
                style={{ flex: 1, height: '32px', border: '1px solid #d1d5db', borderRadius: '6px', padding: '2px 6px', fontSize: '12px' }}
              >
                {HOURS.map((h) => (
                  <option key={h} value={h}>{h}</option>
                ))}
              </select>
              <span>:</span>
              <select
                aria-label="Minute"
                value={parts.minute}
                onChange={(e) => updatePart({ minute: e.target.value }, e)}
                style={{ flex: 1, height: '32px', border: '1px solid #d1d5db', borderRadius: '6px', padding: '2px 6px', fontSize: '12px' }}
              >
                {MINUTES.map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
              <select
                aria-label="AM or PM"
                value={parts.meridiem}
                onChange={(e) => updatePart({ meridiem: e.target.value }, e)}
                style={{ width: '64px', height: '32px', border: '1px solid #d1d5db', borderRadius: '6px', padding: '2px 6px', fontSize: '12px' }}
              >
                <option value="AM">AM</option>
                <option value="PM">PM</option>
              </select>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2px' }}>
            <button
              type="button"
              onClick={(e) => { emit('', e); setOpen(false) }}
              style={{ border: '1px solid #d1d5db', background: '#fff', borderRadius: '6px', padding: '4px 10px', fontSize: '11px', cursor: 'pointer' }}
            >
              Clear
            </button>
            <button
              type="button"
              onClick={() => setOpen(false)}
              style={{ border: 'none', background: '#0f4c3a', color: '#fff', borderRadius: '6px', padding: '4px 12px', fontSize: '11px', fontWeight: 600, cursor: 'pointer' }}
            >
              Done
            </button>
          </div>
        </div>
      )}
    </span>
  )
}
