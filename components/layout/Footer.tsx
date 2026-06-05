import Link from 'next/link'
import Image from 'next/image'
import { Facebook, Instagram, MessageCircle, Mail, MapPin, Phone } from 'lucide-react'
import { getWhatsAppLink, DEFAULT_WHATSAPP_MESSAGE } from '@/utils'
import NewsletterForm from './NewsletterForm'

const WA_LINK = getWhatsAppLink(DEFAULT_WHATSAPP_MESSAGE)

export default function Footer() {
  return (
    <footer className="bg-[#f8f9fa] border-t border-gray-200 mt-20">
      {/* Newsletter */}
      <div className="bg-[#1a2744] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center shrink-0">
                <Mail size={20} className="text-white" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-lg">Join Our Community</h3>
                <p className="text-white/70 text-sm">Get exclusive offers and updates straight to your inbox.</p>
              </div>
            </div>
            <NewsletterForm />
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <Image src="/logo.png" alt="AL MEHDI STORE" width={52} height={52} className="w-13 h-13 object-contain" />
              <span className="text-[#1a2744] font-bold text-xl tracking-tight">AL MEHDI STORE</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-2">
              Premium Products • Trusted Quality
            </p>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Your trusted destination for premium gadgets and lifestyle products. Cash on delivery all over Pakistan 🚚
            </p>
            <div className="flex gap-3">
              {[
                {
                  href: 'https://www.facebook.com/profile.php?id=61590876890391',
                  label: 'Facebook',
                  icon: <Facebook size={16} />,
                },
                {
                  href: 'https://www.instagram.com/almehdistore?igsh=ZWh1NWFjYjhldmo5',
                  label: 'Instagram',
                  icon: <Instagram size={16} />,
                },
                {
                  href: WA_LINK,
                  label: 'WhatsApp',
                  icon: <MessageCircle size={16} />,
                },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-[#1a2744] hover:text-white transition-all duration-200"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { label: 'Home', href: '/' },
                { label: 'Products', href: '/products' },
                { label: 'Categories', href: '/products' },
                { label: 'New Arrivals', href: '/products?filter=new' },
                { label: 'Contact Us', href: '/contact' },
              ].map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="text-gray-500 hover:text-[#2563eb] text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-5">Customer Care</h4>
            <ul className="space-y-3">
              {[
                { label: 'Shipping Policy', href: '/policies/shipping' },
                { label: 'Return Policy', href: '/policies/returns' },
                { label: 'Privacy Policy', href: '/policies/privacy' },
                { label: 'Terms & Conditions', href: '/policies/terms' },
                { label: 'FAQs', href: '/#faq' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-500 hover:text-[#2563eb] text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-5">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-[#2563eb] mt-0.5 shrink-0" />
                <span className="text-gray-500 text-sm">Karachi, Pakistan</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-[#2563eb] shrink-0" />
                <a
                  href="tel:+923702231695"
                  className="text-gray-500 text-sm hover:text-[#2563eb] transition-colors"
                >
                  +92 370 2231695
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-[#2563eb] shrink-0" />
                <a
                  href="mailto:Connect.almehdi@gmail.com"
                  className="text-gray-500 text-sm hover:text-[#2563eb] transition-colors"
                >
                  Connect.almehdi@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MessageCircle size={16} className="text-green-500 mt-0.5 shrink-0" />
                <div>
                  <a
                    href={WA_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-500 text-sm hover:text-green-600 transition-colors block"
                  >
                    WhatsApp: +92 370 2231695
                  </a>
                  <span className="text-gray-400 text-xs">Mon–Sat, 10 AM – 10 PM</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Delivery badge */}
      <div className="border-t border-gray-200 py-4 bg-white">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-gray-400 text-xs">
            © {new Date().getFullYear()} AL MEHDI STORE. All Rights Reserved.
          </p>
          <p className="text-gray-400 text-xs flex items-center gap-1">
            🚚 Cash on Delivery — All Over Pakistan
          </p>
        </div>
      </div>
    </footer>
  )
}
