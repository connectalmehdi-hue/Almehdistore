import { Metadata } from 'next'

export const metadata: Metadata = { title: 'Shipping Policy' }

export default function ShippingPolicyPage() {
  return (
    <div>
      <h1 className="text-3xl font-black text-[#1a2744] mb-2">Shipping Policy</h1>
      <div className="w-10 h-0.5 bg-[#2563eb] rounded mb-8" />

      <h2>Delivery Timeframe</h2>
      <p>Al Mehdi delivers across Pakistan within <strong>2–4 working days</strong> from the date of order confirmation. Delivery to remote areas may take an additional 1–2 days.</p>

      <h2>Shipping Charges</h2>
      <p>A flat delivery fee of <strong>Rs. 200</strong> applies to all orders. Orders above <strong>Rs. 3,000</strong> qualify for <strong>FREE delivery</strong> across Pakistan.</p>

      <h2>Coverage Areas</h2>
      <p>We deliver to all major cities including Karachi, Islamabad, Rawalpindi, Faisalabad, Multan, Peshawar, Quetta, Sialkot, Gujranwala, Hyderabad, and hundreds of other cities and towns across Pakistan.</p>

      <h2>Order Tracking</h2>
      <p>Once your order is shipped, you will receive a WhatsApp message or SMS with your tracking number. You can use this to track your order in real time.</p>

      <h2>Order Processing</h2>
      <p>Orders are processed Monday through Saturday, 10 AM – 10 PM. Orders placed after 10 PM or on Sundays/public holidays will be processed the next working day.</p>

      <h2>Failed Deliveries</h2>
      <p>If delivery fails due to an incorrect address or unavailability of the recipient, our courier will attempt redelivery up to 2 times. After 2 failed attempts, the order will be returned to us. A re-delivery charge may apply.</p>

      <h2>Contact Us</h2>
      <p>For shipping inquiries, WhatsApp us at <strong>+92 370 2231695</strong> or email <strong>Connect.almehdi@gmail.com</strong>.</p>
    </div>
  )
}
