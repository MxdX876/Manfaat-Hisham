import { EXPERIENCE } from '../data/content'
import { ExperienceCard } from './ui/ExperienceCard'
import { ScrollParallax } from './ui/ScrollParallax'
import { ScrollReveal } from './ui/ScrollReveal'

export function Experience() {
  return (
    <section id="experience" className="border-b border-black/20 px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <ScrollParallax>
        <ScrollReveal className="editorial-grid border-t border-black/20 pt-3">
          <p className="text-[calc(1.875rem+2pt)] font-bold uppercase leading-[1.1] tracking-[-0.04em] text-text-primary lg:col-span-2 lg:mt-[1lh] lg:text-[calc(3rem+2pt)]">
            Experience
          </p>
          <h2 className="mt-8 text-3xl font-bold tracking-[-0.04em] text-text-primary lg:col-span-6 lg:col-start-7 lg:mt-0 lg:text-5xl">
            Roles across AI systems, events and technology.
          </h2>
        </ScrollReveal>
      </ScrollParallax>

      <div className="mt-20 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {EXPERIENCE.map((item, index) => (
          <ScrollReveal
            key={item.organization}
            delay={index * 0.08}
            className="h-full"
          >
            <ExperienceCard item={item} />
          </ScrollReveal>
        ))}
      </div>
    </section>
  )
}
