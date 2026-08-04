'use client'

import { useEffect, type ReactNode } from 'react'
import { IconWaxSeal } from '@/components/ui/Icons'
import { sound } from '@/lib/sound'
import { haptic } from '@/lib/haptics'

export default function LetterModal({
  title,
  onClose,
  children,
}: {
  title: string
  onClose: () => void
  children: ReactNode
}) {
  useEffect(() => {
    sound.playPaperUnfold()
    haptic('letterOpen')

    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', close)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', close)
    }
  }, [onClose])

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="modal-panel animate-in fade-in zoom-in-95 duration-200"
      >
        <div className="mb-3 flex items-center justify-between px-1">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#c69b59]">
            <IconWaxSeal size={18} className="animate-pulse text-[#c69b59]" />
            <span>{title}</span>
          </div>
          <button
            type="button"
            onClick={() => {
              sound.playClick()
              onClose()
            }}
            aria-label="চিঠি বন্ধ করুন"
            className="button-secondary !min-h-10 !rounded-full !px-4 text-xs font-bold"
          >
            বন্ধ করুন ✕
          </button>
        </div>
        {children}
      </section>
    </div>
  )
}
