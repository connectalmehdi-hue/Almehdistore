import { Metadata } from 'next'

export const metadata: Metadata = { title: 'Privacy Policy' }

export default function PrivacyPolicyPage() {
  return (
    <div>
      <h1 className="text-3xl font-black text-[#1a2744] mb-2">Privacy Policy</h1>
      <div className="w-10 h-0.5 bg-[#2563eb] rounded mb-8" />
      <p className="text-sm text-gray-400 mb-6">Last updated: June 2025</p>

      <p>At Al Mehdi, your privacy is important to us. This Privacy Policy explains how we collect, use, and protect your personal information.</p>

      <h2>Information We Collect</h2>
      <p>When you place an order, we collect:</p>
      <ul>
        <li>Full name and contact number</li>
        <li>Delivery address and city</li>
        <li>Email address (optional)</li>
        <li>Order details and preferences</li>
      </ul>

      <h2>How We Use Your Information</h2>
      <ul>
        <li>To process and deliver your orders</li>
        <li>To send order confirmations and tracking updates via WhatsApp/SMS</li>
        <li>To respond to customer service inquiries</li>
        <li>To improve our products and services</li>
        <li>To send promotional offers (only if you opt in)</li>
      </ul>

      <h2>Information Sharing</h2>
      <p>We do not sell, rent, or share your personal information with third parties except our delivery partners who require your address to complete delivery.</p>

      <h2>Data Security</h2>
      <p>We take reasonable measures to protect your personal information. Our website uses industry-standard encryption (SSL) to secure data transmission.</p>

      <h2>Cookies</h2>
      <p>We use cookies to enhance your browsing experience, remember cart items, and analyse website traffic. You can disable cookies in your browser settings.</p>

      <h2>Your Rights</h2>
      <p>You have the right to request access to, correction of, or deletion of your personal data. Contact us at <strong>Connect.almehdi@gmail.com</strong> for any privacy-related requests.</p>

      <h2>Contact</h2>
      <p>For privacy concerns, email us at <strong>Connect.almehdi@gmail.com</strong> or WhatsApp <strong>+92 370 2231695</strong>.</p>
    </div>
  )
}
