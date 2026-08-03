import { useState } from 'react'
import { Building2 } from 'lucide-react'
import type { ExperienceEntry } from '../../data/content'
import { InfoModal } from './InfoModal'
import { RotatingLogo } from './RotatingLogo'
import { ScrollMedia } from './ScrollMedia'

function PlaceholderVisual({ item }: { item: ExperienceEntry }) {
  const initials = item.organization
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase()

  return (
    <div
      className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${item.accent ?? 'from-muted via-surface to-white'}`}
      role="img"
      aria-label={item.organization}
    >
      {initials ? (
        <span className="font-heading text-4xl font-bold text-black/20 sm:text-5xl">
          {initials}
        </span>
      ) : (
        <Building2 className="h-12 w-12 text-black/20" strokeWidth={1.25} />
      )}
    </div>
  )
}

interface ExperienceCardProps {
  item: ExperienceEntry
}

export function ExperienceCard({ item }: ExperienceCardProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <article className="experience-card group h-full">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="flex h-full w-full cursor-pointer flex-col overflow-hidden text-left focus-ring"
          aria-label={`More info about ${item.organization}`}
        >
          <div className="work-card-visual relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-card">
            <ScrollMedia>
              {item.rotatingLogo && item.logo ? (
                <RotatingLogo
                  src={item.logo}
                  alt={`${item.organization} logo`}
                  className="h-full min-h-full bg-black"
                  isolate={item.logoIsolation}
                />
              ) : (
                <PlaceholderVisual item={item} />
              )}
            </ScrollMedia>
          </div>

          <div className="border-t border-black/20 py-3.5">
            <div className="grid grid-cols-2 gap-x-4 gap-y-1">
              <h3 className="text-sm font-medium text-text-primary sm:text-base">
                {item.organization}
              </h3>
              <p className="text-right text-sm leading-snug text-text-secondary sm:text-base">
                {item.role}
              </p>
              <p className="col-span-2 mt-1 text-sm text-text-muted transition-colors group-hover:text-text-primary">
                View details ↗
              </p>
            </div>
          </div>
        </button>
      </article>

      <InfoModal
        open={isOpen}
        onClose={() => setIsOpen(false)}
        title={item.organization}
        role={item.role}
        websiteUrl={item.websiteUrl}
      >
        <ul className="space-y-3">
          {item.highlights.map((highlight) => (
            <li
              key={highlight}
              className="flex gap-3 text-base leading-snug text-text-primary"
            >
              <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-text-primary" />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </InfoModal>
    </>
  )
}
