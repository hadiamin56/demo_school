// Resolves files in /public so the site also works when served from a sub-path (e.g. GitHub Pages).
export const asset = (p) => import.meta.env.BASE_URL + p.replace(/^\//, '')
