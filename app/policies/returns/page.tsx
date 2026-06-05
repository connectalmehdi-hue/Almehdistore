import { Metadata } from 'next'

export const metadata: Metadata = { title: 'Return Policy' }

export default function ReturnPolicyPage() {
  return (
    <div>
      <h1 className="text-3xl font-black text-[#1a2744] mb-2">Return Policy</h1>
      <div className="w-10 h-0.5 bg-[#2563eb] rounded mb-8" />

      <p className="text-lg text-gray-600">We want you to be 100% satisfied with every purchase from Al Mehdi. If you&apos;re not happy, we&apos;ll make it right.</p>

      <h2>7-Day Return Window</h2>
      <p>You may return any product within <strong>7 days</strong> of receiving your order, provided it meets the conditions below.</p>

      <h2>Conditions for Return</h2>
      <ul>
        <li>The product must be unused and in its original condition</li>
        <li>All original packaging, accessories, and tags must be intact</li>
        <li>Proof of purchase (order number) is required</li>
        <li>The product must not be damaged due to misuse or negligence</li>
      </ul>

      <h2>Non-Returnable Items</h2>
      <ul>
        <li>Items that have been used, damaged, or altered</li>
        <li>Products with broken seals (for hygiene reasons)</li>
        <li>Sale or clearance items (unless defective)</li>
      </ul>

      <h2>Defective or Wrong Products</h2>
      <p>If you received a defective or incorrect item, please contact us within <strong>48 hours</strong> of delivery. We will arrange a free pickup and send a replacement or full refund at no cost to you.</p>

      <h2>Refund Process</h2>
      <p>Once your return is received and inspected, we will process your refund or exchange within <strong>3–5 working days</strong>. Refunds are issued via EasyPaisa, JazzCash, or bank transfer.</p>

      <h2>How to Initiate a Return</h2>
      <p>WhatsApp us at <strong>+92 370 2231695</strong> with your order number and reason for return. Our team will guide you through the process.</p>
    </div>
  )
}
