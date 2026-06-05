import type { Metadata } from 'next'
import ContactClient from './ContactClient'

export const metadata: Metadata = {
  title: 'Contact Us — WhatsApp & Support',
  description:
    'Contact AL MEHDI STORE via WhatsApp, email, or our contact form. Support available Monday–Saturday, 10 AM–10 PM. Fast response guaranteed.',
}

export default function ContactPage() {
  return <ContactClient />
}
