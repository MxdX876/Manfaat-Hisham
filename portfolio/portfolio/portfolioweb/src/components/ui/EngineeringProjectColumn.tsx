import { useState } from 'react'
import type { EngineeringProject } from '../../data/content'
import { InfoModal } from './InfoModal'

interface EngineeringProjectColumnProps {
  project: EngineeringProject
}

export function EngineeringProjectColumn({ project }: EngineeringProjectColumnProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="group w-full cursor-pointer text-left focus-ring"
        aria-label={`More info about ${project.title}`}
      >
        <h3 className="text-lg font-bold leading-snug text-text-primary sm:text-xl">
          {project.title}
        </h3>
        <p className="mt-4 text-sm leading-relaxed text-text-secondary sm:text-base">
          {project.description}
        </p>
        <p className="mt-3 text-sm text-text-muted transition-colors group-hover:text-text-primary">
          View details ↗
        </p>
      </button>

      <InfoModal
        open={isOpen}
        onClose={() => setIsOpen(false)}
        title={project.title}
        subtitle={project.subtitle}
        role={project.role}
        websiteUrl={project.websiteUrl}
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
