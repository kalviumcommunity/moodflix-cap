const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID
const interactionEvents = new Set([
  'recommendations_loaded',
  'watchlist_item_added',
  'watchlist_item_removed',
  'movie_rating_saved',
  'watch_status_changed',
])
let lastPagePath

function isAnalyticsEnabled() {
  return Boolean(measurementId) && navigator.doNotTrack !== '1'
}

export function initializeAnalytics() {
  if (!isAnalyticsEnabled() || window.gtag) {
    return
  }

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`
  document.head.appendChild(script)

  window.dataLayer = window.dataLayer || []
  window.gtag = function () {
    window.dataLayer.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('config', measurementId, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  })
}

export function trackPageView(pathname) {
  if (!isAnalyticsEnabled() || typeof window.gtag !== 'function' || pathname === lastPagePath) {
    return
  }

  lastPagePath = pathname
  window.gtag('event', 'page_view', {
    page_location: `${window.location.origin}${pathname}`,
    page_title: document.title,
  })
}

export function trackInteraction(eventName) {
  if (
    !isAnalyticsEnabled() ||
    typeof window.gtag !== 'function' ||
    !interactionEvents.has(eventName)
  ) {
    return
  }

  window.gtag('event', eventName)
}
