'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Shield, RefreshCw, Zap } from 'lucide-react'

export default function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-[#f0f4ff] via-white to-[#f8f9fa] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center min-h-[520px] py-12 lg:py-0 gap-8">
          {/* Text */}
          <div className="flex-1 z-10">
            <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="text-[#2563eb] font-semibold text-sm mb-3 tracking-wide">
              AL MEHDI STORE — Premium Products • Trusted Quality
            </motion.p>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="text-4xl md:text-5xl lg:text-6xl font-black text-[#1a2744] leading-[1.1] mb-4">
              Premium Gadgets<br />
              <span className="text-[#2563eb]">Delivered Across Pakistan</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
              className="text-gray-500 text-base mb-8 max-w-md leading-relaxed">
              Smart, stylish & useful products that make everyday life better. Cash on Delivery — All Over Pakistan 🚚
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
              className="flex flex-wrap gap-4 mb-10">
              <Link href="/products" className="btn-primary inline-flex items-center gap-2 text-sm">
                Shop Now <ArrowRight size={16} />
              </Link>
              <Link href="/products?filter=new" className="btn-outline inline-flex items-center gap-2 text-sm">
                New Arrivals
              </Link>
            </motion.div>

            {/* Trust badges */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-5">
              {[
                { icon: <Shield size={16} />, text: 'Cash On Delivery' },
                { icon: <RefreshCw size={16} />, text: '7 Days Return' },
                { icon: <Zap size={16} />, text: 'Fast Delivery' },
              ].map(item => (
                <div key={item.text} className="flex items-center gap-2 text-gray-500 text-sm">
                  <span className="text-[#2563eb]">{item.icon}</span>
                  {item.text}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Hero image */}
          <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, duration: 0.6 }}
            className="flex-1 flex items-center justify-center relative">
            <div className="relative w-full max-w-lg aspect-square">
              {/* Background blob */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#e8f0fe] to-[#dbeafe] rounded-[60%_40%_30%_70%/60%_30%_70%_40%] opacity-60" />
              <div className="relative w-full h-full flex items-center justify-center p-8">
                <Image
                  src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=600&fit=crop"
                  alt="Premium Air Cooler"
                  width={480}
                  height={480}
                  className="object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500"
                  priority
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
