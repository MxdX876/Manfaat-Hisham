import { Check, ArrowRight } from 'lucide-react'
import { TagChip } from './TagChip'
import { Button } from './Button'
import { ScrollReveal } from './ScrollReveal'
import type { IndustryProject, EngineeringProject } from '../../data/content'

interface FeaturedProjectCardProps {
  project: IndustryProject
  index: number
}

interface CompactProjectCardProps {
  project: EngineeringProject
  index: number
}

export function FeaturedProjectCard({ project, index }: FeaturedProjectCardProps) {
  return (
    <ScrollReveal delay={index * 0.1}>
      <article className="group overflow-hidden rounded-2xl border border-white/5 bg-card glow-hover">
        <div
          className="aspect-video w-full bg-gradient-to-br from-accent-from/20 via-card to-accent-to/20"
          role="img"
          aria-label={`${project.title} project preview`}
        >
          <div className="flex h-full items-center justify-center">
            <div className="h-24 w-24 rounded-full border border-white/10 bg-white/5 opacity-60" />
          </div>
        </div>

        <div className="space-y-5 p-6 sm:p-8">
          <div>
            <p className="text-sm font-medium text-accent-from">{project.title}</p>
            <h3 className="mt-1 font-heading text-xl font-semibold text-text-primary sm:text-2xl">
              {project.subtitle}
            </h3>
            <p className="mt-2 text-sm text-text-secondary">{project.role}</p>
          </div>

          <p className="text-text-secondary leading-relaxed">{project.description}</p>

          <ul className="space-y-2">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-text-secondary">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent-from"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag, tagIndex) => (
              <TagChip key={tag} label={tag} index={tagIndex} />
            ))}
          </div>

          <Button
            href={project.caseStudyUrl}
            variant="secondary"
            className="w-full sm:w-auto"
            aria-label={`View case study for ${project.title}`}
          >
            View Case Study
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </article>
    </ScrollReveal>
  )
}

export function CompactProjectCard({ project, index }: CompactProjectCardProps) {
  return (
    <ScrollReveal delay={index * 0.08}>
      <article className="flex h-full flex-col rounded-xl border border-white/5 bg-card p-5 glow-hover sm:p-6">
        <h3 className="font-heading text-base font-semibold text-text-primary sm:text-lg">
          {project.title}
        </h3>
        <p className="mt-2 text-xs font-medium text-accent-from sm:text-sm">
          {project.tools}
        </p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-text-secondary">
          {project.description}
        </p>
      </article>
    </ScrollReveal>
  )
}
