const baseUrl = import.meta.env.BASE_URL

export function siteUrl(path = '/') {
  if (path.startsWith('#')) return path
  return `${baseUrl}${path.replace(/^\/+/, '')}`
}
