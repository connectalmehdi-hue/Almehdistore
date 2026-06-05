'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const faqs = [
  { q: 'Do you offer Cash On Delivery?', a: 'Yes! We offer Cash on Delivery across all major cities in Pakistan. You only pay when your order arrives at your doorstep.' },
  { q: 'How long does delivery take?', a: 'Standard delivery takes 2-4 working days for most cities in Pakistan. Express delivery may be available in selected areas.' },
  { q: 'What is your return policy?', a: 'We offer a 7-day return policy. If you\'re not satisfied with your purchase, you can return it within 7 days for a full refund or exchange.' },
  { q: 'Are your products genuine?', a: 'Absolutely! All products sold by AL MEHDI STORE are 100% genuine and quality-checked before shipping. We take product authenticity very seriously.' },
  { q: 'Can I track my order?', a: 'Yes! Once your order is shipped, you\'ll receive a tracking number via WhatsApp or SMS to monitor your delivery in real-time.' },
  { q: 'Do you ship to all cities in Pakistan?', a: 'We deliver to all major cities including Karachi, Islamabad, Rawalpindi, Faisalabad, Multan, Peshawar, and many more.' },
]

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  return (
    <section className="py-16" id="faq">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <div className="w-10 h-0.5 bg-[#2563eb] rounded mx-auto mt-3" />
        </div>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white border border-gray-100 rounded-2xl overflow-hidden hover:border-gray-200 transition-colors">
              <button className="w-full flex items-center justify-between p-5 text-left"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}>
                <span className="font-semibold text-gray-900 text-sm pr-4">{faq.q}</span>
                <motion.div animate={{ rotate: openIndex === i ? 180 : 0 }} transition={{ duration: 0.2 }} className="shrink-0">
                  <ChevronDown size={18} className="text-gray-400" />
                </motion.div>
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} transition={{ duration: 0.25 }} style={{ overflow: 'hidden' }}>
                    <p className="px-5 pb-5 text-gray-500 text-sm leading-relaxed border-t border-gray-50 pt-3">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
