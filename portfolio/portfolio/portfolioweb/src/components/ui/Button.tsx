import {
  type ButtonHTMLAttributes,
  type AnchorHTMLAttributes,
  type ReactNode,
} from 'react'

type Variant = 'primary' | 'secondary' | 'ghost' | 'pill'

interface BaseProps {
  variant?: Variant
  children: ReactNode
  className?: string
}

type ButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined }

type AnchorProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }

type Props = ButtonProps | AnchorProps

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-text-primary text-text-inverse border border-transparent hover:opacity-90 glow-hover rounded-full',
  secondary:
    'bg-transparent text-text-primary border border-black/15 hover:border-black/30 hover:bg-black/5 glow-hover rounded-full',
  ghost:
    'bg-transparent text-text-secondary border border-transparent hover:text-text-primary hover:bg-black/5 rounded-lg',
  pill: 'bg-accent-warm text-text-primary font-semibold border border-transparent hover:brightness-105 glow-hover rounded-full',
}

export function Button({
  variant = 'primary',
  children,
  className = '',
  ...props
}: Props) {
  const classes = `inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium transition-all duration-300 focus-ring ${variantClasses[variant]} ${className}`

  if ('href' in props && props.href) {
    const { href, ...anchorProps } = props as AnchorProps
    return (
      <a href={href} className={classes} {...anchorProps}>
        {children}
      </a>
    )
  }

  const buttonProps = props as ButtonProps
  return (
    <button type="button" className={classes} {...buttonProps}>
      {children}
    </button>
  )
}
