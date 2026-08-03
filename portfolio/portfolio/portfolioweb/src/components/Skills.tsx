import { SKILL_GROUPS } from '../data/content'
import { ScrollReveal } from './ui/ScrollReveal'

export function Skills() {
  return (
    <section id="skills" className="editorial-band border-b border-white/15">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="editorial-grid border-t border-white/15 py-8">
          <ScrollReveal className="lg:col-span-4">
            <h2 className="text-xs font-medium text-text-inverse">Capabilities</h2>
          </ScrollReveal>

          <div className="mt-10 grid gap-10 md:grid-cols-3 lg:col-span-6 lg:col-start-7 lg:mt-0">
        {SKILL_GROUPS.map((group, groupIndex) => (
          <ScrollReveal key={group.title} delay={groupIndex * 0.1}>
            <div className="border-t border-white/15 pt-3 md:border-0 md:pt-0">
              <h3 className="mb-3 text-xs font-medium text-text-inverse">
                {group.title}
              </h3>
              <ul className="space-y-1">
                {group.skills.map((skill) => (
                  <li key={skill} className="text-xs text-text-on-dark">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        ))}
          </div>
        </div>
      </div>
    </section>
  )
}
