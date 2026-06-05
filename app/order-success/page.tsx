'use client'

import { use } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { CheckCircle, Package, Truck, MessageCircle, ArrowRight } from 'lucide-react'
import { getWhatsAppLink } from '@/utils'

interface PageProps { searchParams: Promise<{ order?: string; name?: string }> }

export default function OrderSuccessPage({ searchParams }: PageProps) {
  const params = use(searchParams)
  const orderNumber = params.order || 'AM-ORDER'
  const customerName = params.name ? decodeURIComponent(params.name) : 'Valued Customer'

  return (
    <div className="max-w-2xl mx-auto px-4 py-16 text-center">
      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', damping: 12 }}
        className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
        <CheckCircle size={48} className="text-green-500" />
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <h1 className="text-3xl font-black text-[#1a2744] mb-2">Order Placed!</h1>
        <p className="text-gray-500 text-lg mb-6">Thank you, {customerName}! Your order has been received.</p>

        <div className="bg-gray-50 rounded-2xl p-6 mb-8 text-left">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-gray-500 font-medium">Order Number</span>
            <span className="font-black text-[#1a2744] text-lg">{orderNumber}</span>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {[
              { icon: <Package size={20} />, label: 'Order Confirmed', active: true },
              { icon: <Truck size={20} />, label: 'Shipped', active: false },
              { icon: <CheckCircle size={20} />, label: 'Delivered', active: false },
            ].map((step, i) => (
              <div key={i} className="flex flex-col items-center gap-2 text-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${step.active ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-400'}`}>
                  {step.icon}
                </div>
                <p className="text-xs font-medium text-gray-600">{step.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#e8f0fe] rounded-2xl p-5 mb-8 text-left">
          <h3 className="font-semibold text-[#1a2744] mb-2">What happens next?</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex items-start gap-2"><span className="text-[#2563eb] font-bold">1.</span> Our team will confirm your order shortly</li>
            <li className="flex items-start gap-2"><span className="text-[#2563eb] font-bold">2.</span> You&apos;ll receive a WhatsApp confirmation</li>
            <li className="flex items-start gap-2"><span className="text-[#2563eb] font-bold">3.</span> Your order will be delivered in 2-4 working days</li>
            <li className="flex items-start gap-2"><span className="text-[#2563eb] font-bold">4.</span> Pay cash when you receive your order</li>
          </ul>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a href={getWhatsAppLink(`Assalamualaikum! I just placed order ${orderNumber}. Please confirm my order.`)} target="_blank" rel="noopener noreferrer"
            className="bg-green-500 text-white px-6 py-3 rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-green-600 transition-colors">
            <MessageCircle size={18} />
            Track on WhatsApp
          </a>
          <Link href="/products" className="btn-primary inline-flex items-center gap-2">
            Continue Shopping <ArrowRight size={16} />
          </Link>
        </div>
      </motion.div>
    </div>
  )
}
