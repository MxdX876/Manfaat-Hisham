import { ENGINEERING_PROJECTS } from '../data/content'
import { EngineeringProjectColumn } from './ui/EngineeringProjectColumn'
import { ScrollParallax } from './ui/ScrollParallax'
import { ScrollReveal } from './ui/ScrollReveal'

export function EngineeringProjects() {
  return (
    <section
      id="engineering-projects"
      className="border-b border-black/20 px-4 py-24 sm:px-6 lg:px-8 lg:py-32"
    >
      <ScrollParallax>
        <ScrollReveal>
          <h2 className="max-w-4xl text-4xl font-bold tracking-[-0.04em] text-text-primary sm:text-5xl lg:text-6xl">
            University Projects
          </h2>
        </ScrollReveal>
      </ScrollParallax>

      <div className="mt-16 grid grid-cols-1 gap-12 sm:mt-20 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-16">
        {ENGINEERING_PROJECTS.map((project, index) => (
          <ScrollReveal key={project.title} delay={index * 0.08}>
            <EngineeringProjectColumn project={project} />
          </ScrollReveal>
        ))}
      </div>
    </section>
  )
}
