import { useState, useEffect, useCallback } from 'react'
import { collection, getDocs } from 'firebase/firestore'
import { db } from '../firebase'

/**
 * useMatches – fetches student profiles from Firestore and filters them.
 *
 * @param {Object} filters - { course_code, section, time_slot, branch, year, intent, preferred_mode }
 * @returns {{ matches: Array, loading: boolean, error: string|null, refetch: () => Promise<void> }}
 */
const STUDENTS_COLLECTION = 'students'

const isAcademicEmail = (email) => {
  if (!email) return false
  const domain = email.split('@')[1] || ''
  const suffixes = [
    'edu',
    'ac.in',
    'ac.uk',
    'ac.za',
    'ac.au',
    'edu.au',
    'ac.nz',
    'ac.jp',
    'edu.sg',
    'iitb.ac.in',
    'iitd.ac.in',
    'iitm.ac.in',
    'iitk.ac.in',
    'iitr.ac.in',
    'iitg.ac.in',
    'iith.ac.in',
    'iitp.ac.in',
    'iitj.ac.in',
    'iitbhu.ac.in',
    'isical.ac.in',
    'iiit.ac.in',
  ]
  return suffixes.some((s) => domain === s || domain.endsWith(`.${s}`))
}

export { isAcademicEmail }

export default function useMatches(initialFilters = {}) {
  const [matches, setMatches] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchMatches = useCallback(async (filters = {}) => {
    setLoading(true)
    setError(null)
    try {
      const snapshot = await getDocs(collection(db, STUDENTS_COLLECTION))
      const data = snapshot.docs.map((studentDoc) => ({
        ...studentDoc.data(),
        id: studentDoc.id,
      }))

      const filtered = data.filter((s) => {
        if (filters.course_code && s.course_code !== filters.course_code) return false
        if (filters.section && s.section !== filters.section) return false
        if (filters.time_slot && !s.available_times?.includes(filters.time_slot)) return false
        if (filters.branch && s.branch !== filters.branch) return false
        if (filters.year && String(s.year) !== String(filters.year)) return false
        if (filters.intent && s.intent !== filters.intent) return false
        if (filters.preferred_mode && s.preferred_mode !== filters.preferred_mode) return false
        return true
      })

      setMatches(filtered)
    } catch (err) {
      setError(err.message || 'Unable to load matches. Please try again.')
      setMatches([])
    } finally {
      setLoading(false)
    }
  }, [])

  // Re-fetch whenever filters change.
  useEffect(() => {
    fetchMatches(initialFilters)
  }, [initialFilters.course_code, initialFilters.section, initialFilters.time_slot,
      initialFilters.branch, initialFilters.year, initialFilters.intent,
      initialFilters.preferred_mode, fetchMatches])

  return { matches, loading, error, refetch: fetchMatches }
}
