import { EDUCATION } from '../data/content'
import { ScrollReveal } from './ui/ScrollReveal'

export function Education() {
  return (
    <section id="education" className="editorial-band">
      <div className="px-4 pb-20 sm:px-6 lg:px-8 lg:pb-28">
        <div className="editorial-grid border-t border-white/15 py-8">
          <ScrollReveal className="lg:col-span-4">
            <p className="text-xs font-medium text-text-inverse">Education</p>
          </ScrollReveal>

          <ScrollReveal className="mt-10 lg:col-span-6 lg:col-start-7 lg:mt-0">
            <h2 className="text-xl font-medium tracking-[-0.03em] text-text-inverse sm:text-2xl">
              {EDUCATION.institution}
            </h2>
            <p className="mt-2 text-sm text-text-on-dark">{EDUCATION.degree}</p>
            <p className="mt-1 text-xs text-text-on-dark">{EDUCATION.graduation}</p>

            <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-1 border-t border-white/15 pt-4">
              {EDUCATION.modules.map((module) => (
                <span key={module} className="text-xs text-text-on-dark">
                  {module}
                </span>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
