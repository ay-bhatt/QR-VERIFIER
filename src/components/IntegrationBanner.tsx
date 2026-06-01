import { Alert } from '@/components/ui/alert'
import { isFirebaseConfigured } from '@/firebase'
import { isEmailJsConfigured } from '@/lib/emailService'

export function IntegrationBanner() {
  const firebaseOk = isFirebaseConfigured()
  const emailOk = isEmailJsConfigured()

  if (firebaseOk && emailOk) return null

  const parts: string[] = []
  if (!firebaseOk) {
    parts.push('Firestore not configured — checkbox state saved locally.')
  }
  if (!emailOk) {
    parts.push('EmailJS not configured — see Settings to enable email sending.')
  }

  return (
    <Alert variant="muted" className="mb-4 text-xs leading-relaxed">
      {parts.join(' ')}
    </Alert>
  )
}
