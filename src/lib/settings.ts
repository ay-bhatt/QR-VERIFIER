export type AppSettings = {
  eventName: string
  qrPrefix: string
  emailSubject: string
  emailMessage: string
}

const STORAGE_KEY = 'jatra_app_settings'

export const DEFAULT_SETTINGS: AppSettings = {
  eventName: 'Jatra 2026',
  qrPrefix: 'JATRA-VOL',
  emailSubject: 'Your Jatra Volunteer Pass',
  emailMessage: `Hello {{name}},

You are confirmed as a volunteer for {{event}}. Your volunteer ID is {{id}}. Please present the attached QR code at the entry gate.

See you there!`,
}

export function loadSettings(): AppSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      const legacy = localStorage.getItem('yatra_app_settings')
      if (legacy) {
        const parsed = JSON.parse(legacy) as Partial<AppSettings>
        const migrated = { ...DEFAULT_SETTINGS, ...parsed }
        if (migrated.eventName?.includes('Yatra')) {
          migrated.eventName = migrated.eventName.replace(/Yatra/gi, 'Jatra')
        }
        if (migrated.qrPrefix?.includes('YATRA')) {
          migrated.qrPrefix = migrated.qrPrefix.replace(/YATRA/gi, 'JATRA')
        }
        saveSettings(migrated)
        return migrated
      }
      return { ...DEFAULT_SETTINGS }
    }
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) }
  } catch {
    return { ...DEFAULT_SETTINGS }
  }
}

export function saveSettings(settings: AppSettings): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
}

export function applyTemplate(
  template: string,
  vars: Record<string, string>,
): string {
  return template.replace(/\{\{(\w+)\}\}/g, (_, key: string) => vars[key] ?? '')
}
