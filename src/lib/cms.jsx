import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { testimonials as localQuotes } from '../data/site'
import { fetchCms, mergeWorks, mapProject } from './cms-data'

// Data (Sanity query, mapping, merge) lives in cms-data.js so the server can use it without React.
export * from './cms-data'

const CmsCtx = createContext(null)

/*
  initial: the raw result baked into the page at build time (window.__CMS__), so the first render
  matches the prerendered HTML. The browser still refetches once, quietly, to pick up edits
  made in Sanity since the last build.
*/
export function CmsProvider({ children, initial }) {
  const seed = initial ?? (typeof window !== 'undefined' ? window.__CMS__ : undefined)
  const [state, setState] = useState(() => (seed ? { status: 'ready', raw: seed } : { status: 'loading', raw: [] }))
  useEffect(() => {
    let alive = true
    fetchCms()
      .then((raw) => alive && setState((s) => (JSON.stringify(s.raw) === JSON.stringify(raw) && s.status === 'ready' ? s : { status: 'ready', raw })))
      .catch(() => alive && setState((s) => (s.status === 'ready' ? s : { status: 'error', raw: [] })))
    return () => {
      alive = false
    }
  }, [])

  const value = useMemo(() => {
    const cms = state.raw.map(mapProject)
    const works = mergeWorks(state.raw)
    const cases = Object.fromEntries(cms.filter((p) => p.case).map((p) => [p.work.slug, p.case]))
    // Real client quotes from the CMS first, then the placeholders.
    const withQuote = cms.filter((p) => p.case?.quote && !p.case.concept)
    const real = withQuote.map((p) => ({ quote: p.case.quote.text, name: p.case.quote.author, role: p.case.quote.role }))
    const covered = withQuote.map((p) => p.work.name)
    const pending = localQuotes.filter((q) => !covered.some((n) => q.role.en.includes(n)))
    const quotes = [...real, ...pending].slice(0, Math.max(2, real.length))
    return { status: state.status, works, cases, quotes }
  }, [state])

  return <CmsCtx.Provider value={value}>{children}</CmsCtx.Provider>
}

export const useCms = () => useContext(CmsCtx)
