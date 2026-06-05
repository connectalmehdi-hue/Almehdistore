'use client'

import { useEffect } from 'react'

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => { console.error(error) }, [error])
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <div className="text-5xl mb-4">⚠️</div>
      <h2 className="text-2xl font-bold text-[#1a2744] mb-3">Something went wrong</h2>
      <p className="text-gray-400 mb-8">{error.message || 'An unexpected error occurred.'}</p>
      <button onClick={reset} className="btn-primary">Try Again</button>
    </div>
  )
}
