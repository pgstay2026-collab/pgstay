import { useState, useEffect, useCallback } from 'react'
import { STAYS as DEFAULT_STAYS, type Stay } from '../data/stays'

export type PropertyStatus = 'Published' | 'Pending Review' | 'Draft' | 'Archived'

export interface AdminActivity {
  id: string
  type: 'created' | 'updated' | 'status_changed' | 'archived' | 'deleted' | 'verification' | 'report'
  stayId?: string
  stayName?: string
  timestamp: string
  detail: string
}

export type VerificationDecisionType = 'Approved' | 'Needs Corrections' | 'Rejected'

export interface VerificationRecord {
  id: string
  stayId: string
  stayName: string
  decision: VerificationDecisionType
  notes: string
  reviewer: string
  timestamp: string
}

export type ReportCategory =
  | 'Inaccurate property information'
  | 'Incorrect pricing or facilities'
  | 'Unavailable accommodation'
  | 'Misleading photographs'
  | 'Other concerns'

export type ReportStatus = 'New' | 'Under Review' | 'Resolved' | 'Dismissed'

export interface PlatformReport {
  id: string
  stayId?: string
  stayName?: string
  category: ReportCategory
  reporterName: string
  reporterContact?: string
  date: string
  status: ReportStatus
  description: string
  adminNotes?: string
  actionTaken?: string
  resolvedAt?: string
  isSampleData: boolean
}

const STAYS_KEY = 'yahin_shared_stays_v2'
const ACTIVITIES_KEY = 'yahin_admin_activities_v1'
const VERIFICATIONS_KEY = 'yahin_verification_history_v1'
const REPORTS_KEY = 'yahin_platform_reports_v1'

const STAYS_EVENT = 'yahin_shared_stays_updated'
const REPORTS_EVENT = 'yahin_platform_reports_updated'

// Initialize default statuses for seed data
const SEED_STAYS: Stay[] = DEFAULT_STAYS.map((stay) => {
  let status: PropertyStatus = 'Published'
  let verified = true
  let verificationStatus: 'Pending' | 'Approved' | 'Needs Corrections' | 'Rejected' = 'Approved'
  let verificationNotes = 'Verified during physical campus audit by MRU student affairs committee.'
  let lastReviewedAt = '1 week ago'

  if (stay.id === 'meera-niwas-pg') {
    status = 'Pending Review'
    verified = false
    verificationStatus = 'Pending'
    verificationNotes = 'Submitted for MRU Gate 3 verification. Requires confirmation of pure veg dining schedule and gate curfew logs.'
    lastReviewedAt = 'Pending Review'
  } else if (stay.id === 'kiln-house-coliving') {
    status = 'Draft'
    verified = false
    verificationStatus = 'Needs Corrections'
    verificationNotes = 'Pricing discrepancy between single room and loft studio tiers. Need manager emergency night contact number.'
    lastReviewedAt = 'Yesterday'
  } else if (stay.id === 'surajkund-residency') {
    status = 'Published'
    verified = true
    verificationStatus = 'Approved'
    verificationNotes = 'On-site audit completed by student affairs liaison. Fire exits, biometric entry, and CCTV verified.'
    lastReviewedAt = '3 days ago'
  }

  return {
    ...stay,
    status,
    verified,
    verificationStatus,
    verificationNotes,
    lastReviewedAt,
  }
})

const INITIAL_ACTIVITIES: AdminActivity[] = [
  {
    id: 'act-1',
    type: 'status_changed',
    stayId: 'meera-niwas-pg',
    stayName: 'Meera Niwas PG',
    timestamp: '2 hours ago',
    detail: 'Submitted by host for university distance verification.',
  },
  {
    id: 'act-2',
    type: 'updated',
    stayId: 'vidyut-coliving',
    stayName: 'Vidyut Co-Living',
    timestamp: '5 hours ago',
    detail: 'Updated dining schedule and high-speed Wi-Fi speeds.',
  },
  {
    id: 'act-3',
    type: 'created',
    stayId: 'kiln-house-coliving',
    stayName: 'Kiln House Co-Living',
    timestamp: 'Yesterday',
    detail: 'New listing drafted with 2 room options.',
  },
]

const INITIAL_VERIFICATION_RECORDS: VerificationRecord[] = [
  {
    id: 'ver-1',
    stayId: 'surajkund-residency',
    stayName: 'Surajkund Girls Residency',
    decision: 'Approved',
    notes: 'Physical premises audit passed. Fire safety equipment, biometric entry logs, and warden background checked.',
    reviewer: 'Campus Safety Liaison (K. Srinivas)',
    timestamp: '3 days ago',
  },
  {
    id: 'ver-2',
    stayId: 'the-study-nest',
    stayName: 'The Study Nest',
    decision: 'Approved',
    notes: 'Verified 500 Mbps fiber speed test and ensuite room standards. Shuttle route to MRU Gate 1 confirmed.',
    reviewer: 'Audit Lead (A. Verma)',
    timestamp: '5 days ago',
  },
  {
    id: 'ver-3',
    stayId: 'kiln-house-coliving',
    stayName: 'Kiln House Co-Living',
    decision: 'Needs Corrections',
    notes: 'Requested owner update single studio loft pricing and provide warden emergency cell contact.',
    reviewer: 'Audit Lead (A. Verma)',
    timestamp: 'Yesterday',
  },
]

const INITIAL_REPORTS: PlatformReport[] = [
  {
    id: 'rep-101',
    stayId: 'aravalli-heights-pg',
    stayName: 'Aravalli Heights PG',
    category: 'Incorrect pricing or facilities',
    reporterName: 'Aditya K. (MRU CSE 2nd Yr)',
    reporterContact: 'aditya.k@mru.edu.in',
    date: 'Yesterday, 3:45 PM',
    status: 'New',
    description: 'The listing states 3 meals are included on all 7 days, but the warden announced that Sunday dinner is self-arranged.',
    isSampleData: true,
  },
  {
    id: 'rep-102',
    stayId: 'vidyut-coliving',
    stayName: 'Vidyut Co-Living',
    category: 'Misleading photographs',
    reporterName: 'Sneha R. (MRU Design 3rd Yr)',
    reporterContact: 'sneha.r@mru.edu.in',
    date: '2 days ago',
    status: 'Under Review',
    description: 'The gym photo displayed in the gallery is from an affiliated commercial gym in Sector 43, not inside the co-living building itself.',
    adminNotes: 'Contacted property manager Devika Nair. Awaiting authentic on-site equipment photos to replace gallery asset.',
    isSampleData: true,
  },
  {
    id: 'rep-103',
    stayId: 'the-study-nest',
    stayName: 'The Study Nest',
    category: 'Unavailable accommodation',
    reporterName: 'Rohan M. (B.Tech 1st Yr)',
    reporterContact: 'rohan.m@gmail.com',
    date: '4 days ago',
    status: 'Resolved',
    description: 'Single studio room was showing as available on YAHIN, but warden said all single occupancy rooms were booked out for the monsoon semester.',
    adminNotes: 'Contacted host Kunal Singhal. Updated single room tier availability to false in Property Management.',
    actionTaken: 'Room tier availability updated',
    resolvedAt: '3 days ago',
    isSampleData: true,
  },
  {
    id: 'rep-104',
    category: 'Other concerns',
    reporterName: 'Priya S.',
    reporterContact: 'priya.s@mru.edu.in',
    date: '5 days ago',
    status: 'Dismissed',
    description: 'Can YAHIN add shared e-rickshaw routes and contact numbers for Gate 3 on the Explore view?',
    adminNotes: 'Not a listing complaint. Forwarded feature request to campus transit guide roadmap.',
    actionTaken: 'Dismissed as non-listing transit inquiry',
    resolvedAt: '5 days ago',
    isSampleData: true,
  },
]

// ————— LocalStorage Accessors —————

export function getStoredStays(): Stay[] {
  try {
    const raw = localStorage.getItem(STAYS_KEY)
    if (!raw) {
      localStorage.setItem(STAYS_KEY, JSON.stringify(SEED_STAYS))
      return SEED_STAYS
    }
    const parsed: Stay[] = JSON.parse(raw)
    if (!Array.isArray(parsed) || parsed.length === 0) return SEED_STAYS

    // Ensure backwards compatibility with verification fields
    return parsed.map((stay) => {
      const verificationStatus =
        stay.verificationStatus ||
        (stay.verified ? 'Approved' : stay.status === 'Pending Review' ? 'Pending' : 'Needs Corrections')
      return {
        ...stay,
        verificationStatus,
        verificationNotes: stay.verificationNotes || (stay.verified ? 'Verified campus accommodation.' : 'Requires verification review.'),
      }
    })
  } catch {
    return SEED_STAYS
  }
}

export function saveStoredStays(stays: Stay[]): void {
  try {
    localStorage.setItem(STAYS_KEY, JSON.stringify(stays))
    window.dispatchEvent(new CustomEvent(STAYS_EVENT, { detail: stays }))
  } catch {
    // noop
  }
}

export function getStoredActivities(): AdminActivity[] {
  try {
    const raw = localStorage.getItem(ACTIVITIES_KEY)
    if (!raw) {
      localStorage.setItem(ACTIVITIES_KEY, JSON.stringify(INITIAL_ACTIVITIES))
      return INITIAL_ACTIVITIES
    }
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : INITIAL_ACTIVITIES
  } catch {
    return INITIAL_ACTIVITIES
  }
}

export function recordActivity(activity: Omit<AdminActivity, 'id' | 'timestamp'>): void {
  try {
    const current = getStoredActivities()
    const newAct: AdminActivity = {
      ...activity,
      id: `act-${Date.now()}`,
      timestamp: 'Just now',
    }
    const updated = [newAct, ...current].slice(0, 25)
    localStorage.setItem(ACTIVITIES_KEY, JSON.stringify(updated))
  } catch {
    // noop
  }
}

export function getStoredVerificationRecords(): VerificationRecord[] {
  try {
    const raw = localStorage.getItem(VERIFICATIONS_KEY)
    if (!raw) {
      localStorage.setItem(VERIFICATIONS_KEY, JSON.stringify(INITIAL_VERIFICATION_RECORDS))
      return INITIAL_VERIFICATION_RECORDS
    }
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : INITIAL_VERIFICATION_RECORDS
  } catch {
    return INITIAL_VERIFICATION_RECORDS
  }
}

export function saveVerificationRecords(records: VerificationRecord[]): void {
  try {
    localStorage.setItem(VERIFICATIONS_KEY, JSON.stringify(records))
    window.dispatchEvent(new CustomEvent(STAYS_EVENT))
  } catch {
    // noop
  }
}

export function getStoredReports(): PlatformReport[] {
  try {
    const raw = localStorage.getItem(REPORTS_KEY)
    if (!raw) {
      localStorage.setItem(REPORTS_KEY, JSON.stringify(INITIAL_REPORTS))
      return INITIAL_REPORTS
    }
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : INITIAL_REPORTS
  } catch {
    return INITIAL_REPORTS
  }
}

export function saveStoredReports(reports: PlatformReport[]): void {
  try {
    localStorage.setItem(REPORTS_KEY, JSON.stringify(reports))
    window.dispatchEvent(new CustomEvent(REPORTS_EVENT, { detail: reports }))
  } catch {
    // noop
  }
}

// ————— Custom React Hooks —————

export function useStays(): [
  Stay[],
  (stay: Stay) => void,
  (id: string, updates: Partial<Stay>) => void,
  (id: string, status: PropertyStatus) => void,
  (id: string) => void,
  () => void
] {
  const [stays, setStays] = useState<Stay[]>(() => getStoredStays())

  useEffect(() => {
    const handleUpdate = () => {
      setStays(getStoredStays())
    }
    window.addEventListener(STAYS_EVENT, handleUpdate)
    window.addEventListener('storage', handleUpdate)
    return () => {
      window.removeEventListener(STAYS_EVENT, handleUpdate)
      window.removeEventListener('storage', handleUpdate)
    }
  }, [])

  const addStay = useCallback((newStay: Stay) => {
    const current = getStoredStays()
    const updated = [newStay, ...current]
    saveStoredStays(updated)
    setStays(updated)
    recordActivity({
      type: 'created',
      stayId: newStay.id,
      stayName: newStay.name,
      detail: `Created new listing in ${newStay.area}.`,
    })
  }, [])

  const updateStay = useCallback((id: string, partial: Partial<Stay>) => {
    const current = getStoredStays()
    const index = current.findIndex((s) => s.id === id)
    if (index === -1) return
    const updatedStay = { ...current[index], ...partial }
    const next = [...current]
    next[index] = updatedStay
    saveStoredStays(next)
    setStays(next)
    recordActivity({
      type: 'updated',
      stayId: updatedStay.id,
      stayName: updatedStay.name,
      detail: `Updated property details and pricing.`,
    })
  }, [])

  const setStayStatus = useCallback((id: string, status: PropertyStatus) => {
    const current = getStoredStays()
    const index = current.findIndex((s) => s.id === id)
    if (index === -1) return
    const updatedStay = { ...current[index], status }
    const next = [...current]
    next[index] = updatedStay
    saveStoredStays(next)
    setStays(next)
    recordActivity({
      type: 'status_changed',
      stayId: updatedStay.id,
      stayName: updatedStay.name,
      detail: `Status changed to ${status}.`,
    })
  }, [])

  const deleteStay = useCallback((id: string) => {
    const current = getStoredStays()
    const stayToDelete = current.find((s) => s.id === id)
    const next = current.filter((s) => s.id !== id)
    saveStoredStays(next)
    setStays(next)
    if (stayToDelete) {
      recordActivity({
        type: 'deleted',
        stayId: id,
        stayName: stayToDelete.name,
        detail: `Removed listing from directory.`,
      })
    }
  }, [])

  const resetStays = useCallback(() => {
    saveStoredStays(SEED_STAYS)
    setStays(SEED_STAYS)
  }, [])

  return [stays, addStay, updateStay, setStayStatus, deleteStay, resetStays]
}

export function useAdminActivities(): AdminActivity[] {
  const [activities, setActivities] = useState<AdminActivity[]>(() => getStoredActivities())

  useEffect(() => {
    const handleUpdate = () => {
      setActivities(getStoredActivities())
    }
    window.addEventListener(STAYS_EVENT, handleUpdate)
    window.addEventListener('storage', handleUpdate)
    return () => {
      window.removeEventListener(STAYS_EVENT, handleUpdate)
      window.removeEventListener('storage', handleUpdate)
    }
  }, [])

  return activities
}

export function useVerificationData() {
  const [stays, setStays] = useState<Stay[]>(() => getStoredStays())
  const [records, setRecords] = useState<VerificationRecord[]>(() => getStoredVerificationRecords())

  useEffect(() => {
    const handleUpdate = () => {
      setStays(getStoredStays())
      setRecords(getStoredVerificationRecords())
    }
    window.addEventListener(STAYS_EVENT, handleUpdate)
    window.addEventListener('storage', handleUpdate)
    return () => {
      window.removeEventListener(STAYS_EVENT, handleUpdate)
      window.removeEventListener('storage', handleUpdate)
    }
  }, [])

  const approveProperty = useCallback((stayId: string, notes: string, reviewer = 'YAHIN Verification Desk') => {
    const current = getStoredStays()
    const target = current.find((s) => s.id === stayId)
    if (!target) return

    const updatedStay: Stay = {
      ...target,
      verified: true,
      status: 'Published',
      verificationStatus: 'Approved',
      verificationNotes: notes || 'Verified for campus proximity and safety checklist.',
      lastReviewedAt: 'Just now',
    }
    const nextStays = current.map((s) => (s.id === stayId ? updatedStay : s))
    saveStoredStays(nextStays)
    setStays(nextStays)

    const newRecord: VerificationRecord = {
      id: `ver-${Date.now()}`,
      stayId,
      stayName: target.name,
      decision: 'Approved',
      notes: notes || 'Approved following evidence review.',
      reviewer,
      timestamp: 'Just now',
    }
    const nextRecords = [newRecord, ...getStoredVerificationRecords()]
    saveVerificationRecords(nextRecords)
    setRecords(nextRecords)

    recordActivity({
      type: 'verification',
      stayId,
      stayName: target.name,
      detail: `Approved and verified listing for student discovery.`,
    })
  }, [])

  const requestCorrections = useCallback((stayId: string, notes: string, reviewer = 'YAHIN Verification Desk') => {
    const current = getStoredStays()
    const target = current.find((s) => s.id === stayId)
    if (!target) return

    const updatedStay: Stay = {
      ...target,
      verified: false,
      status: 'Pending Review',
      verificationStatus: 'Needs Corrections',
      verificationNotes: notes || 'Clarifications requested from property warden.',
      lastReviewedAt: 'Just now',
    }
    const nextStays = current.map((s) => (s.id === stayId ? updatedStay : s))
    saveStoredStays(nextStays)
    setStays(nextStays)

    const newRecord: VerificationRecord = {
      id: `ver-${Date.now()}`,
      stayId,
      stayName: target.name,
      decision: 'Needs Corrections',
      notes: notes || 'Corrections requested.',
      reviewer,
      timestamp: 'Just now',
    }
    const nextRecords = [newRecord, ...getStoredVerificationRecords()]
    saveVerificationRecords(nextRecords)
    setRecords(nextRecords)

    recordActivity({
      type: 'verification',
      stayId,
      stayName: target.name,
      detail: `Corrections requested: ${notes.slice(0, 60)}...`,
    })
  }, [])

  const rejectProperty = useCallback((stayId: string, notes: string, reviewer = 'YAHIN Verification Desk') => {
    const current = getStoredStays()
    const target = current.find((s) => s.id === stayId)
    if (!target) return

    const updatedStay: Stay = {
      ...target,
      verified: false,
      status: 'Archived',
      verificationStatus: 'Rejected',
      verificationNotes: notes || 'Rejected during administrative audit.',
      lastReviewedAt: 'Just now',
    }
    const nextStays = current.map((s) => (s.id === stayId ? updatedStay : s))
    saveStoredStays(nextStays)
    setStays(nextStays)

    const newRecord: VerificationRecord = {
      id: `ver-${Date.now()}`,
      stayId,
      stayName: target.name,
      decision: 'Rejected',
      notes: notes || 'Listing rejected.',
      reviewer,
      timestamp: 'Just now',
    }
    const nextRecords = [newRecord, ...getStoredVerificationRecords()]
    saveVerificationRecords(nextRecords)
    setRecords(nextRecords)

    recordActivity({
      type: 'verification',
      stayId,
      stayName: target.name,
      detail: `Rejected listing and archived from public search.`,
    })
  }, [])

  return {
    stays,
    records,
    approveProperty,
    requestCorrections,
    rejectProperty,
  }
}

export function useReportsData() {
  const [reports, setReports] = useState<PlatformReport[]>(() => getStoredReports())

  useEffect(() => {
    const handleUpdate = () => {
      setReports(getStoredReports())
    }
    window.addEventListener(REPORTS_EVENT, handleUpdate)
    window.addEventListener('storage', handleUpdate)
    return () => {
      window.removeEventListener(REPORTS_EVENT, handleUpdate)
      window.removeEventListener('storage', handleUpdate)
    }
  }, [])

  const updateReportStatus = useCallback((reportId: string, status: ReportStatus, adminNotes?: string) => {
    const current = getStoredReports()
    const target = current.find((r) => r.id === reportId)
    if (!target) return

    const updated: PlatformReport = {
      ...target,
      status,
      adminNotes: adminNotes !== undefined ? adminNotes : target.adminNotes,
    }
    const next = current.map((r) => (r.id === reportId ? updated : r))
    saveStoredReports(next)
    setReports(next)

    recordActivity({
      type: 'report',
      stayId: target.stayId,
      stayName: target.stayName,
      detail: `Report #${target.id} updated to status "${status}".`,
    })
  }, [])

  const resolveReport = useCallback((reportId: string, resolutionNotes: string, actionTaken?: string) => {
    const current = getStoredReports()
    const target = current.find((r) => r.id === reportId)
    if (!target) return

    const updated: PlatformReport = {
      ...target,
      status: 'Resolved',
      adminNotes: resolutionNotes,
      actionTaken: actionTaken || 'Resolution logged by admin',
      resolvedAt: 'Just now',
    }
    const next = current.map((r) => (r.id === reportId ? updated : r))
    saveStoredReports(next)
    setReports(next)

    recordActivity({
      type: 'report',
      stayId: target.stayId,
      stayName: target.stayName,
      detail: `Resolved report #${target.id}: ${actionTaken || resolutionNotes.slice(0, 50)}`,
    })
  }, [])

  const dismissReport = useCallback((reportId: string, reason: string) => {
    const current = getStoredReports()
    const target = current.find((r) => r.id === reportId)
    if (!target) return

    const updated: PlatformReport = {
      ...target,
      status: 'Dismissed',
      adminNotes: reason || 'Dismissed as non-actionable.',
      resolvedAt: 'Just now',
    }
    const next = current.map((r) => (r.id === reportId ? updated : r))
    saveStoredReports(next)
    setReports(next)

    recordActivity({
      type: 'report',
      stayId: target.stayId,
      stayName: target.stayName,
      detail: `Dismissed report #${target.id}: ${reason.slice(0, 50)}`,
    })
  }, [])

  const resetReports = useCallback(() => {
    saveStoredReports(INITIAL_REPORTS)
    setReports(INITIAL_REPORTS)
  }, [])

  return {
    reports,
    updateReportStatus,
    resolveReport,
    dismissReport,
    resetReports,
  }
}
