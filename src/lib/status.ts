import {
  fetchStatusFromFirestore,
  isFirebaseConfigured,
  saveStatusToFirestore,
  subscribeStatusFromFirestore,
} from '@/firebase'

export const STATUS_FIELDS = [
  { key: 'breakfast', label: 'Breakfast' },
  { key: 'lunch', label: 'Lunch' },
  { key: 'dinner', label: 'Dinner' },
  { key: 'kitReceived', label: 'Kit Received' },
  { key: 'certificateReceived', label: 'Certificate Received' },
  { key: 'entryVerified', label: 'Entry Verified' },
] as const

export const ATTENDANCE_KEY = 'attendanceDays' as const
export const ATTENDANCE_OPTIONS = [0, 1, 2, 3, 4, 5] as const

export type StatusKey = (typeof STATUS_FIELDS)[number]['key'] | typeof ATTENDANCE_KEY
export type VolunteerStatus = {
  attendanceDays: number
} & Record<(typeof STATUS_FIELDS)[number]['key'], boolean>

export const EMPTY_STATUS: VolunteerStatus = {
  attendanceDays: 0,
  breakfast: false,
  lunch: false,
  dinner: false,
  kitReceived: false,
  certificateReceived: false,
  entryVerified: false,
}

const LOCAL_PREFIX = 'jatra_status_'

function localKey(id: string) {
  return `${LOCAL_PREFIX}${id}`
}

function normalizeStatus(raw: Record<string, any> | null): VolunteerStatus {
  if (!raw) return { ...EMPTY_STATUS }

  const attendanceDays =
    typeof raw.attendanceDays === 'number'
      ? raw.attendanceDays
      : raw.attendance === true
      ? 1
      : 0

  return {
    attendanceDays,
    breakfast: Boolean(raw.breakfast),
    lunch: Boolean(raw.lunch),
    dinner: Boolean(raw.dinner),
    kitReceived: Boolean(raw.kitReceived),
    certificateReceived: Boolean(raw.certificateReceived),
    entryVerified: Boolean(raw.entryVerified),
  }
}

export function loadLocalStatus(volunteerId: string): VolunteerStatus {
  try {
    const raw = localStorage.getItem(localKey(volunteerId))
    if (!raw) return { ...EMPTY_STATUS }
    const parsed = JSON.parse(raw)
    return normalizeStatus(parsed)
  } catch {
    return { ...EMPTY_STATUS }
  }
}

export function saveLocalStatus(
  volunteerId: string,
  status: VolunteerStatus,
): void {
  localStorage.setItem(localKey(volunteerId), JSON.stringify(status))
}

export async function loadVolunteerStatus(
  volunteerId: string,
): Promise<VolunteerStatus> {
  if (isFirebaseConfigured()) {
    const remote = await fetchStatusFromFirestore(volunteerId)
    if (remote) {
      const normalized = normalizeStatus(remote as Record<string, any>)
      saveLocalStatus(volunteerId, normalized)
      return normalized
    }
  }
  return loadLocalStatus(volunteerId)
}

export async function updateVolunteerStatus(
  volunteerId: string,
  status: VolunteerStatus,
): Promise<void> {
  saveLocalStatus(volunteerId, status)
  if (isFirebaseConfigured()) {
    await saveStatusToFirestore(volunteerId, status)
  }
}

export function subscribeVolunteerStatus(
  volunteerId: string,
  onUpdate: (status: VolunteerStatus) => void,
): (() => void) | null {
  const unsubFirestore = subscribeStatusFromFirestore(
    volunteerId,
    (remote) => {
      const merged = normalizeStatus(remote as Record<string, any>)
      saveLocalStatus(volunteerId, merged)
      onUpdate(merged)
    },
  )

  if (unsubFirestore) return unsubFirestore

  onUpdate(loadLocalStatus(volunteerId))
  return null
}

export function getFoodSummary(status: VolunteerStatus): string {
  const parts: string[] = []
  if (status.breakfast) parts.push('Breakfast ✓')
  if (status.lunch) parts.push('Lunch ✓')
  if (status.dinner) parts.push('Dinner ✓')
  return parts.length ? parts.join(' · ') : 'No meals marked'
}

export function getAttendanceSummary(status: VolunteerStatus): string {
  const days = Number(status.attendanceDays || 0)
  return days > 0 ? `${days}/5 days marked` : 'No attendance marked'
}

export { isFirebaseConfigured }
