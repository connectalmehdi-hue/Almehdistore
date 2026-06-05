'use client'

import { ANNOUNCEMENT_TEXT } from '@/lib/demo-data'

export default function AnnouncementBar() {
  return (
    <div className="bg-[#1a2744] text-white text-center py-2.5 px-4 text-xs sm:text-sm font-medium tracking-wide">
      <p>{ANNOUNCEMENT_TEXT}</p>
    </div>
  )
}
