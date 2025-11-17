import React from 'react'
import Button from './Button.jsx'

export default function Modal({ open, title, children, onClose, actions }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-lg rounded-xl bg-white/95 dark:bg-gray-800/95 shadow-xl ring-1 ring-black/5">
        <div className="flex items-center justify-between border-b border-gray-200/80 dark:border-gray-700/80 px-4 py-3">
          <h3 className="text-lg font-semibold">{title}</h3>
          <Button variant="ghost" onClick={onClose} aria-label="Close">✕</Button>
        </div>
        <div className="p-4">{children}</div>
        {actions && <div className="flex gap-3 justify-end px-4 py-3 border-t border-gray-200/80 dark:border-gray-700/80">{actions}</div>}
      </div>
    </div>
  )
}


