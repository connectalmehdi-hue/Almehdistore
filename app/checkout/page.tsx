import type { Metadata } from 'next'
import CheckoutClient from './CheckoutClient'

export const metadata: Metadata = {
  title: 'Checkout — Cash on Delivery',
  description: 'Complete your order at AL MEHDI STORE. Cash on Delivery available all over Pakistan. Fast & secure checkout.',
  robots: { index: false, follow: false },
}

export default function CheckoutPage() {
  return <CheckoutClient />
}
