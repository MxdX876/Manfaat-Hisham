import { useState } from 'react'
import type { IndustryProject } from '../../data/content'
import { InfoModal } from './InfoModal'
import { RotatingLogo } from './RotatingLogo'
import { WorkCard, type WorkCardSize } from './WorkCard'

interface ProjectShowcaseProps {
  project: IndustryProject
  size?: WorkCardSize
  className?: string
  inverse?: boolean
}

export function ProjectShowcase({
  project,
  size = 'landscape',
  className = '',
  inverse = false,
}: ProjectShowcaseProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <WorkCard
        title={project.title}
        meta={project.tags.slice(0, 4).join(', ')}
        note={project.note}
        size={size}
        className={className}
        inverse={inverse}
        onInfoClick={() => setIsOpen(true)}
      >
        {project.rotatingLogo && project.logo ? (
          <RotatingLogo
            src={project.logo}
            alt={`${project.title} logo`}
            className="h-full min-h-full bg-black"
            isolate={project.logoIsolation}
          />
        ) : project.image ? (
          <img
            src={project.image}
            alt={`${project.title}: ${project.subtitle}`}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            loading="lazy"
          />
        ) : (
          <div
            className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${project.accent}`}
            role="img"
            aria-label={`${project.title} preview`}
          >
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-black/30 sm:text-sm">
              Image coming soon
            </span>
          </div>
        )}
      </WorkCard>

      <InfoModal
        open={isOpen}
        onClose={() => setIsOpen(false)}
        title={project.title}
        subtitle={project.subtitle}
        role={project.role}
        websiteUrl={project.websiteUrl ?? project.caseStudyUrl}
      >
        <p className="border-y border-black/20 py-5 text-base leading-relaxed text-text-secondary">
          {project.description}
        </p>

        <div className="mt-6">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-text-muted">
            Key work
          </p>
          <ul className="space-y-3">
            {project.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex gap-3 text-base leading-snug text-text-primary"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-text-primary" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-7 border-t border-black/8 pt-6">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-text-muted">
            Skills
          </p>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="border-b border-black/20 py-1 text-sm text-text-secondary"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </InfoModal>
    </>
  )
}
