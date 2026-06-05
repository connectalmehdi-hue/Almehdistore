'use client'

import { motion } from 'framer-motion'
import { DEMO_REVIEWS } from '@/lib/demo-data'
import StarRating from '@/components/ui/StarRating'

const avatarColors = ['bg-rose-100 text-rose-600', 'bg-blue-100 text-blue-600', 'bg-green-100 text-green-600']

export default function TestimonialsSection() {
  const reviews = DEMO_REVIEWS.slice(0, 3)
  return (
    <section className="py-16 bg-[#f8f9fa]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="section-title">What Our Customers Say</h2>
          <div className="w-10 h-0.5 bg-[#2563eb] rounded mx-auto mt-3" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <motion.div key={review.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.15 }}
              className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-shadow">
              <StarRating rating={review.rating} size={16} />
              <p className="text-gray-600 text-sm mt-4 mb-6 leading-relaxed">&ldquo;{review.comment}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shrink-0 ${avatarColors[i % 3]}`}>
                  {review.customer_name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{review.customer_name}</p>
                  <p className="text-gray-400 text-xs">Verified Buyer</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
