import type { ReactNode } from 'react'
import { ScrollMedia } from './ScrollMedia'

export type WorkCardSize = 'hero' | 'landscape' | 'portrait' | 'square'

const aspectClasses: Record<WorkCardSize, string> = {
  hero: 'aspect-[16/10] sm:aspect-[2/1]',
  landscape: 'aspect-[16/10]',
  portrait: 'aspect-[3/4]',
  square: 'aspect-square',
}

interface WorkCardProps {
  href?: string
  title: string
  meta: string
  note?: string
  size?: WorkCardSize
  className?: string
  onInfoClick?: () => void
  inverse?: boolean
  children: ReactNode
}

export function WorkCard({
  href = '#',
  title,
  meta,
  note,
  size = 'landscape',
  className = '',
  onInfoClick,
  inverse = false,
  children,
}: WorkCardProps) {
  const content = (
    <>
      <div
        className={`work-card-visual relative w-full shrink-0 overflow-hidden bg-card ${aspectClasses[size]}`}
      >
        <ScrollMedia>{children}</ScrollMedia>
      </div>

      <div
        className={`border-t py-3.5 ${
          inverse ? 'border-white/20' : 'border-black/20'
        }`}
      >
        <div className="grid grid-cols-2 gap-x-4 gap-y-1">
          <h3 className={`text-sm font-medium sm:text-base ${inverse ? 'text-text-inverse' : 'text-text-primary'}`}>
            {title}
          </h3>
          <p className={`text-right text-sm leading-snug sm:text-base ${inverse ? 'text-text-on-dark' : 'text-text-secondary'}`}>
            {meta}
          </p>
          {note && (
            <p className={`col-span-2 text-sm ${inverse ? 'text-text-on-dark' : 'text-text-muted'}`}>
              {note}
            </p>
          )}
          {onInfoClick && (
            <p className={`col-span-2 mt-1 text-sm transition-colors ${
              inverse
                ? 'text-text-on-dark group-hover:text-text-inverse'
                : 'text-text-muted group-hover:text-text-primary'
            }`}>
              View details ↗
            </p>
          )}
        </div>
      </div>
    </>
  )

  if (onInfoClick) {
    return (
      <article className={`group h-full ${className}`}>
        <button
          type="button"
          onClick={onInfoClick}
          className="flex h-full w-full cursor-pointer flex-col overflow-hidden text-left focus-ring"
          aria-label={`More info about ${title}`}
        >
          {content}
        </button>
      </article>
    )
  }

  return (
    <article className={`group h-full ${className}`}>
      <a href={href} className="flex h-full flex-col overflow-hidden focus-ring" aria-label={`View ${title}`}>
        {content}
      </a>
    </article>
  )
}
