import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'AL MEHDI STORE — Premium Products • Trusted Quality'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://almehdistore.com'

  return new ImageResponse(
    (
      <div
        style={{
          background: 'white',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'Arial Black, Arial, sans-serif',
          position: 'relative',
        }}
      >
        {/* Top accent bar */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 12, background: '#1a2744' }} />
        {/* Bottom accent bar */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 12, background: '#1a2744' }} />

        {/* Left: Logo */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 480, height: 630, flexShrink: 0 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${siteUrl}/logo.png`}
            alt="AL MEHDI STORE"
            width={360}
            height={360}
            style={{ objectFit: 'contain' }}
          />
        </div>

        {/* Divider */}
        <div style={{ width: 2, height: 480, background: '#1a2744', opacity: 0.15, flexShrink: 0 }} />

        {/* Right: Brand info */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 60px', flex: 1 }}>
          <div style={{ fontSize: 62, fontWeight: 900, color: '#1a2744', lineHeight: 1.1, marginBottom: 16 }}>
            AL MEHDI STORE
          </div>
          <div style={{ fontSize: 26, color: '#b49a50', fontWeight: 600, marginBottom: 28, letterSpacing: 1 }}>
            Premium Products • Trusted Quality
          </div>
          <div style={{ width: 80, height: 3, background: '#1a2744', marginBottom: 28, opacity: 0.2 }} />
          <div style={{ fontSize: 22, color: '#2563eb', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
            🚚 Cash on Delivery — All Over Pakistan
          </div>
          <div style={{ fontSize: 18, color: '#6b7280', display: 'flex', alignItems: 'center', gap: 8 }}>
            📍 Karachi, Pakistan
          </div>
        </div>
      </div>
    ),
    { ...size }
  )
}
