'use client'

import { useEffect, type ReactNode } from 'react'

export default function LetterModal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  useEffect(() => {
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', close)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', close) }
  }, [onClose])

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <section role="dialog" aria-modal="true" aria-label={title} className="modal-panel">
        <div className="mb-3 flex justify-end"><button type="button" onClick={onClose} aria-label="চিঠি বন্ধ করুন" className="button-secondary !min-h-11 !rounded-full !px-4">বন্ধ করুন</button></div>
        {children}
      </section>
    </div>
  )
}
