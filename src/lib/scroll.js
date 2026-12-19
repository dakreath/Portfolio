// smooth scroll to an id, e.g. scrollToId('projects')
export function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}
