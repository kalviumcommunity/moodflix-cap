const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID
let lastPagePath

export function initializeAnalytics() {
  if (!measurementId || window.gtag) {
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
  window.gtag('config', measurementId, { send_page_view: false })
}

export function trackPageView(pathname) {
  if (!measurementId || typeof window.gtag !== 'function' || pathname === lastPagePath) {
    return
  }

  lastPagePath = pathname
  window.gtag('event', 'page_view', {
    page_location: `${window.location.origin}${pathname}`,
    page_title: document.title,
  })
}
