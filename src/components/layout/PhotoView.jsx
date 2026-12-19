import { useEffect, useState } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { X } from 'lucide-react'
import { site } from '@/data'
import { asset } from '@/lib/asset.js'
import { FOUR_COLOR_RING } from '@/lib/fourColors.js'

// Big version of my photo, opened from the logo or the hero photo.
// Click anywhere or press Escape to close.
function PhotoView() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const show = () => setOpen(true)
    window.addEventListener('open-photo-view', show)
    return () => window.removeEventListener('open-photo-view', show)
  }, [])

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-background/85 backdrop-blur-md duration-300 data-[state=closed]:animate-out data-[state=closed]:fade-out data-[state=open]:animate-in data-[state=open]:fade-in" />
        <Dialog.Content
          aria-describedby={undefined}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[60] flex items-center justify-center p-6 outline-none duration-300 data-[state=closed]:animate-out data-[state=closed]:fade-out data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in data-[state=open]:zoom-in-95"
        >
          <Dialog.Title className="sr-only">Photo of {site.name}</Dialog.Title>

          {/* colored circle behind, page-colored gap in front = thin ring */}
          <div className="relative rounded-full p-[1.5px]">
            <span
              aria-hidden="true"
              className="absolute inset-0 animate-[spin_12s_linear_infinite] rounded-full opacity-60 motion-reduce:animate-none"
              style={{ background: FOUR_COLOR_RING }}
            />
            <span className="relative block rounded-full bg-background p-2">
              <img
                src={asset(site.photo.src)}
                width="800"
                height="800"
                alt={site.photo.alt}
                className="size-[min(50vh,80vw)] rounded-full object-cover"
              />
            </span>
          </div>

          <Dialog.Close className="eyebrow absolute right-6 top-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-4 text-foreground">
            Close <X className="size-4" aria-hidden="true" />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

export default PhotoView
