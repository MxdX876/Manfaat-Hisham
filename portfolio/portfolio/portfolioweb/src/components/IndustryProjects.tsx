import { INDUSTRY_PROJECTS } from '../data/content'
import { ProjectShowcase } from './ui/ProjectShowcase'
import { ScrollParallax } from './ui/ScrollParallax'
import { ScrollReveal } from './ui/ScrollReveal'

export function IndustryProjects() {
  return (
    <section id="industry-projects" className="editorial-band border-b border-white/15 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <ScrollParallax>
        <ScrollReveal className="editorial-grid border-t border-white/20 pt-3">
          <p className="text-[calc(1.875rem+2pt)] font-bold uppercase leading-[1.1] tracking-[-0.04em] text-text-inverse lg:col-span-2 lg:mt-[1lh] lg:text-[calc(3rem+2pt)]">
            Work Projects
          </p>
          <h2 className="mt-8 text-3xl font-bold tracking-[-0.04em] text-text-inverse lg:col-span-6 lg:col-start-7 lg:mt-0 lg:text-5xl">
            Systems, platforms and event work.
          </h2>
        </ScrollReveal>
      </ScrollParallax>

      <div className="mt-20 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {INDUSTRY_PROJECTS.map((project, index) => (
          <ScrollReveal
            key={project.title}
            delay={index * 0.08}
            className="h-full"
          >
            <ProjectShowcase project={project} size="landscape" inverse />
          </ScrollReveal>
        ))}
      </div>
    </section>
  )
}
