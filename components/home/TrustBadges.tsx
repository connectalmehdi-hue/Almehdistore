import { Truck, Zap, MessageCircle, Shield, RefreshCw, Clock } from 'lucide-react'

const features = [
  { icon: <Truck size={28} />, title: 'Cash On Delivery', desc: 'Pay when you receive' },
  { icon: <Zap size={28} />, title: 'Fast Delivery', desc: '2–4 working days Pakistan' },
  { icon: <MessageCircle size={28} />, title: 'WhatsApp Support', desc: 'Mon–Sat, 10 AM–10 PM' },
  { icon: <Shield size={28} />, title: 'Genuine Products', desc: '100% quality checked' },
  { icon: <RefreshCw size={28} />, title: '7-Day Returns', desc: 'Hassle-free returns' },
  { icon: <Clock size={28} />, title: 'All Over Pakistan', desc: 'We deliver everywhere 🚚' },
]

export default function TrustBadges() {
  return (
    <section className="py-12 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {features.map((f) => (
            <div
              key={f.title}
              className="flex flex-col sm:flex-row items-center sm:items-start gap-3 p-4 rounded-2xl hover:bg-[#f8f9fa] transition-colors text-center sm:text-left"
            >
              <div className="text-[#2563eb] shrink-0">{f.icon}</div>
              <div>
                <p className="font-semibold text-gray-900 text-sm">{f.title}</p>
                <p className="text-gray-400 text-xs mt-0.5">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
