/**
 * Anonymous usage events, sent to Umami (loaded in index.html; it only reports on the production domain).
 * Never pass anything personal: no event titles, descriptions, calendar names or email addresses.
 */
type Value = string | number | boolean
type Data = Record<string, Value | undefined>

declare global {
  interface Window {
    umami?: { track: (event: string, data?: Record<string, Value>) => void }
  }
}

export function track(event: string, data?: Data) {
  try {
    const clean = data && (Object.fromEntries(Object.entries(data).filter(([, v]) => v !== undefined)) as Record<string, Value>)
    window.umami?.track(event, clean)
  } catch {
    // Analytics must never break the app.
  }
}
