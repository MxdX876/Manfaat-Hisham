import { useEffect, type ReactNode } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'

interface InfoModalProps {
  open: boolean
  onClose: () => void
  title: string
  subtitle?: string
  role?: string
  websiteUrl?: string
  children: ReactNode
}

function isValidWebsiteUrl(url?: string) {
  return Boolean(url && url !== '#')
}

export function InfoModal({
  open,
  onClose,
  title,
  subtitle,
  role,
  websiteUrl,
  children,
}: InfoModalProps) {
  const hasWebsite = isValidWebsiteUrl(websiteUrl)
  const isDocument = websiteUrl?.toLowerCase().endsWith('.pdf')
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    if (!open) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-8">
          <motion.button
            type="button"
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            aria-label="Close dialog"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="info-modal-title"
            className="relative z-10 flex min-h-[60vh] max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden border border-black/20 bg-background shadow-2xl"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between border-b border-white/20 bg-card px-5 py-3 text-text-inverse sm:px-8">
              <p className="text-xs">Project details</p>
              <button
                type="button"
                onClick={onClose}
                className="p-1 text-text-on-dark transition-colors hover:text-text-inverse focus-ring"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="overflow-y-auto px-6 pb-8 pt-7 sm:px-10 sm:pb-10 sm:pt-9">
              <div className="mb-8 flex items-start justify-between gap-5">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <h2
                      id="info-modal-title"
                      className="font-heading text-3xl font-medium leading-none tracking-[-0.05em] text-text-primary sm:text-5xl"
                    >
                      {title}
                    </h2>

                    {hasWebsite && (
                      <a
                        href={websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 border-b border-black py-1 text-xs font-medium text-text-primary transition-opacity hover:opacity-50 focus-ring sm:text-sm"
                        aria-label={
                          isDocument
                            ? `Open ${title} documentation`
                            : `Visit ${title} website`
                        }
                      >
                        {isDocument ? 'View documentation' : 'Visit site'}
                        <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      </a>
                    )}
                  </div>

                  {subtitle && (
                    <p className="mt-2 text-base text-text-secondary">{subtitle}</p>
                  )}
                  {role && (
                    <p className="mt-5 inline-block border border-black/20 px-3 py-1.5 text-xs font-medium text-text-primary">
                      {role}
                    </p>
                  )}
                </div>
              </div>

              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
