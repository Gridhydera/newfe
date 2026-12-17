import { useEffect, useMemo, useState } from 'react'
import { apiRequest } from '../../lib/api'
import { useNative } from '../NativeContext'

const unwrap = (response) => response?.data ?? response
const asList = (value) => Array.isArray(value) ? value : Array.isArray(value?.items) ? value.items : []

export function useProposalManagement(screen) {
  const { state } = useNative()
  const [lookups, setLookups] = useState({ fuels: [], units: [], templates: [] })
  const [calculation, setCalculation] = useState(null)
  const [error, setError] = useState('')
  const values = state.forms.proposal || {}
  const selectedCode = String(values['proposal-selected-fuel-code'] || '').toUpperCase()
  const selectedFuel = lookups.fuels.find((row) => String(row.code || '').toUpperCase() === selectedCode) || null
  const fingerprint = useMemo(() => JSON.stringify({
    companyName: values['proposal-110'],
    fuelCode: values['proposal-selected-fuel-code'],
    daily: values['proposal-445'],
    monthly: values['proposal-450'],
    hours: values['proposal-440'],
    price: values['proposal-499'],
    epc: values['proposal-485'],
  }), [values])

  useEffect(() => {
    if (screen !== 'proposal') return
    let current = true
    Promise.all([
      apiRequest('/masters/fuels?page=1&pageSize=200'),
      apiRequest('/masters/units?page=1&pageSize=200'),
      apiRequest('/proposal-templates?page=1&pageSize=200&active=true'),
    ]).then(([fuelResponse, unitResponse, templateResponse]) => {
      if (!current) return
      setLookups({
        fuels: asList(unwrap(fuelResponse)),
        units: asList(unwrap(unitResponse)),
        templates: asList(unwrap(templateResponse)),
      })
      setError('')
    }).catch((cause) => {
      if (current) setError(cause?.payload?.error?.message || cause?.message || 'Could not load proposal calculation inputs.')
    })
    return () => { current = false }
  }, [screen])

  useEffect(() => {
    if (screen !== 'proposal') return
    const fuel = selectedFuel
    const litreUnit = lookups.units.find((row) => String(row.code || '').toUpperCase() === 'L')
    const template = lookups.templates.find((row) => row.active !== false) || lookups.templates[0]
    const daily = String(values['proposal-445'] || '').trim()
    const monthly = String(values['proposal-450'] || '').trim()
    const companyName = String(values['proposal-110'] || '').trim()
    if (!fuel || !litreUnit || !companyName || (!daily && !monthly)) {
      setCalculation(null)
      setError('')
      return
    }
    if (!template) {
      setCalculation(null)
      setError('No active proposal template is configured for calculation.')
      return
    }
    if ([daily, monthly].filter(Boolean).some((value) => !Number.isFinite(Number(value)) || Number(value) <= 0)) {
      setCalculation(null)
      setError('Enter positive daily or monthly consumption to calculate the proposal.')
      return
    }
    let current = true
    const timer = setTimeout(() => {
      const body = {
        templateId: template.id,
        companyName,
        fuelId: fuel.id,
        consumptionUnitId: litreUnit.id,
        model: values['proposal-485'] ? 'epc' : 'teaas',
      }
      if (daily) body.dailyConsumption = daily
      if (monthly) body.monthlyConsumption = monthly
      if (values['proposal-440']) body.operatingHoursPerDay = String(values['proposal-440'])
      if (values['proposal-499'] !== undefined && values['proposal-499'] !== '') body.customerFuelPrice = String(values['proposal-499'])
      setError('')
      apiRequest('/proposals/calculation-preview', { method: 'POST', body })
        .then((response) => { if (current) setCalculation(unwrap(response)) })
        .catch((cause) => {
          if (!current) return
          setCalculation(null)
          setError(cause?.payload?.error?.message || cause?.message || 'Proposal calculation is unavailable.')
        })
    }, 300)
    return () => { current = false; clearTimeout(timer) }
  }, [screen, fingerprint, lookups])

  return { calculation, error, selectedFuel, model: values['proposal-485'] ? 'epc' : 'teaas' }
}
