import { Metadata } from 'next'

export const metadata: Metadata = { title: 'Terms & Conditions' }

export default function TermsPage() {
  return (
    <div>
      <h1 className="text-3xl font-black text-[#1a2744] mb-2">Terms &amp; Conditions</h1>
      <div className="w-10 h-0.5 bg-[#2563eb] rounded mb-8" />
      <p className="text-sm text-gray-400 mb-6">Last updated: June 2025</p>

      <p>By accessing and using the Al Mehdi website and placing orders, you agree to be bound by these Terms &amp; Conditions.</p>

      <h2>1. General</h2>
      <p>Al Mehdi is an ecommerce platform based in Pakistan selling premium gadgets and lifestyle products. We reserve the right to update these terms at any time without prior notice.</p>

      <h2>2. Ordering</h2>
      <ul>
        <li>By placing an order, you confirm that the information provided is accurate and complete.</li>
        <li>All orders are subject to availability and confirmation.</li>
        <li>We reserve the right to cancel or refuse any order at our discretion.</li>
        <li>Prices are listed in Pakistani Rupees (PKR) and are subject to change.</li>
      </ul>

      <h2>3. Payment</h2>
      <p>We currently offer Cash on Delivery (COD) as the sole payment method. Payment is due upon delivery of goods. Refusal to pay upon delivery may result in restrictions on future orders.</p>

      <h2>4. Delivery</h2>
      <p>Delivery timeframes are estimates and not guarantees. Al Mehdi is not liable for delays caused by courier partners, natural disasters, or other circumstances beyond our control.</p>

      <h2>5. Product Descriptions</h2>
      <p>We strive to provide accurate product descriptions and images. However, colours and appearances may vary slightly due to screen settings. We are not liable for minor discrepancies.</p>

      <h2>6. Intellectual Property</h2>
      <p>All content on the Al Mehdi website, including logos, images, and text, is the property of Al Mehdi and may not be reproduced without written permission.</p>

      <h2>7. Limitation of Liability</h2>
      <p>Al Mehdi is not liable for any indirect, incidental, or consequential damages arising from the use of our products or website beyond the value of the product purchased.</p>

      <h2>8. Governing Law</h2>
      <p>These terms are governed by the laws of Pakistan. Any disputes shall be resolved under Pakistani jurisdiction.</p>

      <h2>9. Contact</h2>
      <p>For questions about these terms, contact <strong>Connect.almehdi@gmail.com</strong>.</p>
    </div>
  )
}
