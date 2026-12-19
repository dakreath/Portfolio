/* global __BASE__ */

// Links to files in /public. On GitHub Pages everything lives under /Portfolio/.
// Full links (https://...) are returned as they are.
// __BASE__ comes from vite.config.js
export function asset(path) {
  const isFullLink = /^(https?:|data:)/.test(path)
  if (isFullLink) return path

  const withoutLeadingSlash = path.replace(/^\//, '')
  return __BASE__ + withoutLeadingSlash
}
