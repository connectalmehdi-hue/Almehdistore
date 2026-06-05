'use client'

import Image from 'next/image'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, Edit, Trash2, Eye, EyeOff, Upload } from 'lucide-react'
import toast from 'react-hot-toast'
import { ANNOUNCEMENT_TEXT } from '@/lib/demo-data'

const DEMO_BANNERS = [
  {
    id: 'ban-1',
    title: 'Hero Banner — Air Cooler',
    subtitle: 'Premium Gadgets For Better Living',
    cta_text: 'Shop Now',
    image_url:
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=1200&auto=format&fit=crop',
    is_active: true,
    sort_order: 1,
  },
  {
    id: 'ban-2',
    title: 'Summer Sale Banner',
    subtitle: 'Up to 70% Off',
    cta_text: 'View Deals',
    image_url:
      'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?q=80&w=1200&auto=format&fit=crop',
    is_active: false,
    sort_order: 2,
  },
]

export default function AdminBannersPage() {
  const [banners, setBanners] = useState(DEMO_BANNERS)
  const [announcementText, setAnnouncementText] =
    useState(ANNOUNCEMENT_TEXT)
  const [editingAnnouncement, setEditingAnnouncement] = useState(false)

  const toggleBanner = (id: string) => {
    setBanners((prev) =>
      prev.map((b) =>
        b.id === id ? { ...b, is_active: !b.is_active } : b
      )
    )

    toast.success('Banner status updated')
  }

  const deleteBanner = (id: string) => {
    if (!confirm('Delete this banner?')) return

    setBanners((prev) => prev.filter((b) => b.id !== id))

    toast.success('Banner deleted')
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-[#1a2744]">
            Banners & Announcements
          </h1>

          <p className="text-gray-400 text-sm mt-1">
            Manage hero banners and site-wide announcements
          </p>
        </div>

        <button className="bg-[#1a2744] text-white px-4 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 hover:bg-[#2563eb] transition-colors">
          <Plus size={16} />
          Add Banner
        </button>
      </div>

      {/* Announcement Bar */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-gray-900">
            Announcement Bar
          </h2>

          <button
            onClick={() =>
              setEditingAnnouncement(!editingAnnouncement)
            }
            className="text-sm text-[#2563eb] font-medium hover:underline flex items-center gap-1"
          >
            <Edit size={14} />
            {editingAnnouncement ? 'Cancel' : 'Edit'}
          </button>
        </div>

        <div className="bg-[#1a2744] text-white rounded-xl px-4 py-2.5 text-sm text-center mb-4">
          {announcementText}
        </div>

        {editingAnnouncement && (
          <div className="space-y-3">
            <textarea
              value={announcementText}
              onChange={(e) =>
                setAnnouncementText(e.target.value)
              }
              rows={2}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#2563eb] resize-none"
            />

            <div className="flex gap-2">
              <button
                onClick={() => {
                  toast.success('Announcement updated!')
                  setEditingAnnouncement(false)
                }}
                className="bg-[#1a2744] text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-[#2563eb] transition-colors"
              >
                Save Changes
              </button>

              <button
                onClick={() =>
                  setEditingAnnouncement(false)
                }
                className="border border-gray-200 px-4 py-2 rounded-lg text-sm hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Banners */}
      <div className="space-y-4">
        {banners.map((banner, i) => (
          <motion.div
            key={banner.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-md transition-shadow"
          >
            <div className="flex gap-4 p-4 items-center">
              <div className="relative w-32 h-20 rounded-xl overflow-hidden bg-gray-100 shrink-0">
                <Image
                  src={banner.image_url}
                  alt={banner.title}
                  fill
                  className="object-cover"
                  sizes="400px"
                />
              </div>

              <div className="flex-1 min-w-0">
                <p className="font-bold text-gray-900 truncate">
                  {banner.title}
                </p>

                {banner.subtitle && (
                  <p className="text-sm text-gray-500 truncate">
                    {banner.subtitle}
                  </p>
                )}

                {banner.cta_text && (
                  <span className="text-xs bg-[#e8f0fe] text-[#2563eb] px-2 py-0.5 rounded-full mt-1 inline-block">
                    {banner.cta_text}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => toggleBanner(banner.id)}
                  className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full transition-colors ${
                    banner.is_active
                      ? 'bg-green-100 text-green-700'
                      : 'bg-gray-100 text-gray-500'
                  }`}
                >
                  {banner.is_active ? (
                    <>
                      <Eye size={12} />
                      Active
                    </>
                  ) : (
                    <>
                      <EyeOff size={12} />
                      Hidden
                    </>
                  )}
                </button>

                <button
                  onClick={() => deleteBanner(banner.id)}
                  className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Upload placeholder */}
      <div className="border-2 border-dashed border-gray-200 rounded-2xl p-8 text-center hover:border-[#2563eb] transition-colors cursor-pointer">
        <Upload
          size={28}
          className="mx-auto text-gray-300 mb-3"
        />

        <p className="text-sm font-medium text-gray-600 mb-1">
          Upload New Banner
        </p>

        <p className="text-xs text-gray-400">
          Recommended: 1400 × 600px, PNG or JPG
        </p>

        <p className="text-xs text-amber-500 mt-2">
          Connect Supabase Storage to enable banner uploads.
        </p>
      </div>
    </div>
  )
}
