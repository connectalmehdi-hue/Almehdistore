'use client'

import { useState } from 'react'
import { MapPin, Phone, Mail, MessageCircle, Clock, Facebook, Instagram } from 'lucide-react'
import { getWhatsAppLink, DEFAULT_WHATSAPP_MESSAGE } from '@/utils'
import toast from 'react-hot-toast'

const WA_SUPPORT = getWhatsAppLink('Assalamualaikum, I need help with my AL MEHDI STORE order.')

export default function ContactClient() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1000))
    toast.success("Message sent! We'll get back to you soon.", { icon: '✉️' })
    setForm({ name: '', email: '', phone: '', message: '' })
    setLoading(false)
  }

  const inputClass =
    'w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#2563eb] focus:ring-2 focus:ring-[#2563eb]/10 transition-all'

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-black text-[#1a2744] mb-3">Get In Touch</h1>
        <p className="text-gray-400 max-w-md mx-auto">
          Have a question? We&apos;re here to help. Reach out via WhatsApp for the fastest response.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Info */}
        <div className="space-y-8">
          <div>
            <h2 className="font-bold text-[#1a2744] text-xl mb-6">Contact Information</h2>
            <div className="space-y-5">
              {[
                {
                  icon: <MapPin size={20} />,
                  label: 'Address',
                  value: 'Karachi, Pakistan',
                },
                {
                  icon: <Phone size={20} />,
                  label: 'Phone',
                  value: '+92 370 2231695',
                  href: 'tel:+923702231695',
                },
                {
                  icon: <Mail size={20} />,
                  label: 'Email',
                  value: 'Connect.almehdi@gmail.com',
                  href: 'mailto:Connect.almehdi@gmail.com',
                },
                {
                  icon: <Clock size={20} />,
                  label: 'Support Hours',
                  value: 'Monday – Saturday: 10 AM – 10 PM',
                },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="w-11 h-11 bg-[#e8f0fe] rounded-xl flex items-center justify-center text-[#2563eb] shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-gray-700 hover:text-[#2563eb] transition-colors font-medium"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-gray-700 font-medium">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Social Links */}
          <div className="flex gap-3">
            <a
              href="https://www.facebook.com/profile.php?id=61590876890391"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2.5 rounded-full font-medium text-sm hover:bg-blue-100 transition-colors"
            >
              <Facebook size={16} /> Facebook
            </a>
            <a
              href="https://www.instagram.com/almehdistore?igsh=ZWh1NWFjYjhldmo5"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex items-center gap-2 bg-pink-50 text-pink-600 px-4 py-2.5 rounded-full font-medium text-sm hover:bg-pink-100 transition-colors"
            >
              <Instagram size={16} /> Instagram
            </a>
          </div>

          {/* WhatsApp CTA */}
          <div className="bg-green-50 border border-green-100 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                <MessageCircle size={20} className="text-white" />
              </div>
              <div>
                <p className="font-bold text-gray-900">WhatsApp Support</p>
                <p className="text-sm text-gray-500">Fastest response — usually within minutes</p>
              </div>
            </div>
            <p className="text-sm text-gray-500 mb-4">
              Chat with us directly on WhatsApp for order tracking, product inquiries, and support.
              Available Monday–Saturday, 10 AM–10 PM.
            </p>
            <a
              href={WA_SUPPORT}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 text-white px-5 py-2.5 rounded-full font-semibold text-sm inline-flex items-center gap-2 hover:bg-green-600 transition-colors"
            >
              <MessageCircle size={16} /> Chat Now on WhatsApp
            </a>
          </div>
        </div>

        {/* Form */}
        <div className="bg-white border border-gray-100 rounded-2xl p-8">
          <h2 className="font-bold text-[#1a2744] text-xl mb-6">Send a Message</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Your Name</label>
                <input
                  value={form.name}
                  onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                  placeholder="Ahmed Ali"
                  required
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Phone</label>
                <input
                  value={form.phone}
                  onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                  placeholder="0370 2231695"
                  className={inputClass}
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                placeholder="ahmed@email.com"
                required
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Message</label>
              <textarea
                value={form.message}
                onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                rows={5}
                required
                placeholder="How can we help you?"
                className={`${inputClass} resize-none`}
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#1a2744] text-white py-3.5 rounded-xl font-semibold hover:bg-[#2563eb] transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Sending...
                </>
              ) : (
                'Send Message'
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
