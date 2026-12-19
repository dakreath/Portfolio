// My four colors. Neighbours never share one, like coloring a map with 4 colors (MATH 240).
// Full class names on purpose, Tailwind can't see built-up ones.
export const FOUR_COLORS = ['text-foreground', 'text-primary', 'text-secondary', 'text-tertiary']

// color for item #n, cycling through the four
export const fourColor = (position) => FOUR_COLORS[position % FOUR_COLORS.length]

// the ring around my photo. Ends where it starts, so there's no seam.
export const FOUR_COLOR_RING = `conic-gradient(
  rgb(var(--pink)), rgb(var(--headline)), rgb(var(--orange)), rgb(var(--red)), rgb(var(--pink)))`
