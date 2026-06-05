import type { Metadata } from 'next'
import CartClient from './CartClient'

export const metadata: Metadata = {
  title: 'Your Cart',
  description: 'Review your cart items and proceed to checkout. Cash on Delivery — All Over Pakistan.',
  robots: { index: false, follow: false },
}

export default function CartPage() {
  return <CartClient />
}
