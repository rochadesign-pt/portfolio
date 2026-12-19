// Where a visit came from, for the contact form and the funnel behind it.
// Read once, when the site first loads: the first page, the referrer from another site, and the UTM tags.
// Kept only in memory on the page (no cookie, no localStorage), so it needs no consent banner and is
// gone when the tab closes. It only leaves the browser if the visitor sends the form.

const UTM = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content']
let first = null

export function captureAttribution() {
  if (first || typeof window === 'undefined') return
  const url = new URL(window.location.href)
  let referrer = ''
  try {
    const r = document.referrer && new URL(document.referrer)
    if (r && r.host !== url.host) referrer = r.origin + r.pathname
  } catch {}
  first = { src_landing: url.pathname, src_referrer: referrer }
  for (const k of UTM) {
    const v = url.searchParams.get(k)
    if (v) first[k] = v.slice(0, 100)
  }
}

export function attributionFields() {
  captureAttribution()
  return first || {}
}
