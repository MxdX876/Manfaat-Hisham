import { ScrollReveal } from './ScrollReveal'

interface SectionHeadingProps {
  title: string
  subtitle?: string
  className?: string
  large?: boolean
}

export function SectionHeading({
  title,
  subtitle,
  className = '',
  large = false,
}: SectionHeadingProps) {
  return (
    <ScrollReveal className={`mb-12 lg:mb-16 ${className}`}>
      <h2
        className={`font-heading font-bold tracking-tight text-text-primary ${
          large ? 'text-3xl sm:text-4xl lg:text-5xl' : 'text-2xl sm:text-3xl lg:text-4xl'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 max-w-2xl text-base text-text-secondary sm:text-lg">
          {subtitle}
        </p>
      )}
    </ScrollReveal>
  )
}
