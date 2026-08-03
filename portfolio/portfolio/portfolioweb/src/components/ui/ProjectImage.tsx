interface ProjectImageProps {
  src?: string
  alt: string
  accent: string
  label?: string
  className?: string
}

export function ProjectImage({
  src,
  alt,
  accent,
  label,
  className = '',
}: ProjectImageProps) {
  if (src) {
    return (
      <div className={`project-image-frame ${className}`}>
        <img
          src={src}
          alt={alt}
          className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          loading="lazy"
        />
      </div>
    )
  }

  return (
    <div className={`project-image-frame ${className}`}>
      <div
        className={`relative aspect-[16/10] w-full bg-gradient-to-br ${accent} transition-transform duration-700 ease-out group-hover:scale-[1.02]`}
        role="img"
        aria-label={alt}
      >
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
          <div className="h-16 w-16 rounded-2xl border border-black/10 bg-white/40 backdrop-blur-sm sm:h-20 sm:w-20" />
          <span className="text-xs font-medium uppercase tracking-widest text-black/40 sm:text-sm">
            {label ?? 'Image coming soon'}
          </span>
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.5),transparent_50%)]" />
      </div>
    </div>
  )
}
