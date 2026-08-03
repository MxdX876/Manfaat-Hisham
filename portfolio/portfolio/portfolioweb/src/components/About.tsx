import { ABOUT } from '../data/content'
import { ScrollReveal } from './ui/ScrollReveal'

export function About() {
  return (
    <section id="about" className="editorial-band border-b border-white/15">
      <div className="editorial-grid px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <ScrollReveal className="lg:col-span-2">
          <p className="text-xs text-text-on-dark">About / Practice</p>
        </ScrollReveal>

        <div className="mt-8 space-y-6 lg:col-span-6 lg:col-start-7 lg:mt-0">
          {ABOUT.paragraphs.map((paragraph, index) => (
            <ScrollReveal key={index} delay={0.06 + index * 0.06}>
              <p className="max-w-2xl text-sm leading-relaxed text-text-on-dark sm:text-base lg:text-lg">
                {paragraph}
              </p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
