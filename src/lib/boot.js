/*
  boot.hydrated is false while the prerendered page is being hydrated (and during SSR), and true
  for every page mounted after that. The first view animates in with CSS, which starts with the
  HTML instead of waiting for JS (better LCP); later navigations animate with Framer Motion/GSAP.
*/
export const boot = { hydrated: false }
