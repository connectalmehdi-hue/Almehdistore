# AL MEHDI STORE

**Premium Products • Trusted Quality**

A modern COD (Cash on Delivery) ecommerce store built with Next.js 15, Supabase, and Tailwind CSS. Designed for Meta Ads traffic (Facebook & Instagram), optimized for mobile, and ready to deploy on Vercel.

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# → Fill in your Supabase keys and site URL

# Run in development
npm run dev

# Build for production
npm run build
```

---

## 🔑 Environment Variables

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon/public key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key (server-only) |
| `NEXT_PUBLIC_SITE_URL` | Your production domain (e.g. `https://almehdistore.com`) |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp number in international format: `923702231695` |
| `RESEND_API_KEY` | Optional — for order email notifications |

---

## 📦 Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Database:** Supabase (PostgreSQL)
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **State:** Zustand
- **Icons:** Lucide React

---

## 🛒 Features

- COD (Cash on Delivery) checkout
- WhatsApp order confirmation
- Admin panel (product/order/category management)
- Mobile-optimized for Meta Ads traffic
- SEO-ready with structured data
- Demo mode (works without Supabase for development)

---

## 🌐 Business Info

- **Brand:** AL MEHDI STORE
- **Email:** Connect.almehdi@gmail.com
- **WhatsApp:** +92 370 2231695
- **Location:** Karachi, Pakistan
- **Support:** Monday–Saturday, 10 AM–10 PM
- **Facebook:** https://www.facebook.com/profile.php?id=61590876890391
- **Instagram:** https://www.instagram.com/almehdistore

---

## 📁 Project Structure

```
almehdi/
├── app/                    # Next.js App Router pages
│   ├── admin/              # Admin panel (protected)
│   ├── checkout/           # COD checkout flow
│   ├── products/           # Product pages
│   ├── policies/           # Legal pages
│   └── order-success/      # Post-order page
├── components/
│   ├── layout/             # Navbar, Footer, AnnouncementBar
│   ├── cart/               # Cart drawer
│   ├── home/               # Homepage sections
│   ├── product/            # Product cards
│   └── ui/                 # Shared UI (WhatsApp button, etc.)
├── lib/
│   ├── supabase/           # Supabase client/server
│   └── demo-data.ts        # Fallback demo products
├── hooks/                  # useCart (Zustand)
├── services/               # Data fetching layer
└── utils/                  # Formatters, helpers
```

---

## 🚀 Deploy on Vercel

1. Push to GitHub
2. Import repo in Vercel
3. Set all environment variables in Vercel dashboard
4. Deploy!

The project is fully Vercel-compatible. No special configuration needed.
