/*
  The four disciplines the studio sells. Raw tags (local data or Sanity) map onto them so cards
  and the /work filter speak the same short vocabulary. Unknown tags are ignored.
*/
export const DISCIPLINES = [
  { key: 'brand', label: { en: 'Brand', pt: 'Marca' }, match: /^(brand|branding|identity)$/i },
  { key: 'product', label: { en: 'Product', pt: 'Produto' }, match: /^(product|ux\/ui|fintech)$/i },
  { key: 'web', label: { en: 'Web', pt: 'Web' }, match: /^(web|e-commerce|ecommerce)$/i },
  { key: 'automation', label: { en: 'Automation', pt: 'Automação' }, match: /^(automation|ai|ai agents|n8n)$/i },
]

export const disciplinesOf = (work) => DISCIPLINES.filter((d) => (work.tags || []).some((tag) => d.match.test(tag)))

export const isConcept = (work) => work.concept === true || (work.tags || []).includes('Concept')
