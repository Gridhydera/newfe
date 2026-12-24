import { useEffect, useState } from 'react'
import { subscribeApiInvalidation } from './apiCache.js'

export function useMutationEpoch(prefixes) {
  const [epoch, setEpoch] = useState(0)
  const key = prefixes.join('|')
  useEffect(() => subscribeApiInvalidation((changed) => {
    if (changed.some((path) => key.split('|').some((prefix) => path.startsWith(prefix) || prefix.startsWith(path)))) setEpoch((value) => value + 1)
  }), [key])
  return epoch
}
