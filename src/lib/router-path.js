/*
  Language lives in the URL: English at /, Portuguese under /pt (/pt, /pt/work/ecoxperience…).
  `path` in the router is always the language-free path; localize() adds the prefix back.
*/
export const splitPath = (raw) => {
  const full = raw.length > 1 ? raw.replace(/\/+$/, '') || '/' : raw // "/work/x/" → "/work/x"
  const pt = full === '/pt' || full.startsWith('/pt/')
  return { lang: pt ? 'pt' : 'en', path: pt ? full.slice(3) || '/' : full }
}
export const localize = (path, lang) => (lang === 'pt' ? (path === '/' ? '/pt' : `/pt${path}`) : path)
