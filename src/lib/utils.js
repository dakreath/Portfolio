import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

// merge class names, later Tailwind classes win (shadcn helper)
export function cn(...inputs) {
  return twMerge(clsx(inputs))
}
