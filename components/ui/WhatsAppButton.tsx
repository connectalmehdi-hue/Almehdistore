'use client'

import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { getWhatsAppLink, DEFAULT_WHATSAPP_MESSAGE } from '@/utils'

export default function WhatsAppButton() {
  return (
    <motion.a
      href={getWhatsAppLink(DEFAULT_WHATSAPP_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 2, type: 'spring' }}
      className="fixed bottom-6 right-6 z-40 bg-green-500 text-white p-3.5 rounded-full shadow-lg hover:bg-green-600 hover:shadow-xl hover:scale-110 transition-all duration-200"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={24} fill="currentColor" />
    </motion.a>
  )
}
