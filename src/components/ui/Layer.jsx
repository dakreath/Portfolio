import { useStackedLayer } from '@/hooks/useStackedLayer.js'
import { cn } from '@/lib/utils'

// Each section is a solid sheet that sticks while the next one slides over it.
// id goes on a separate marker, since jumping to a stuck sheet lands in the wrong spot.
// dark = the black Contact sheet, first = the hero (no rounded top).
function Layer({ id, dark = false, first = false, className, children }) {
  const { ref, top } = useStackedLayer()

  return (
    <>
      {id && <div id={id} aria-hidden="true" />}
      <div
        ref={ref}
        style={{ top }}
        className={cn(
          'layer sticky',
          dark ? 'bg-stroke text-foreground' : 'bg-background', // solid, so nothing shows through
          !first && 'layer-edge rounded-t-[2.5rem] md:rounded-t-[3.5rem]',
          className
        )}
      >
        {children}
        {/* darkens as it gets covered */}
        <div className="layer-shade" aria-hidden="true" />
      </div>
    </>
  )
}

export default Layer
