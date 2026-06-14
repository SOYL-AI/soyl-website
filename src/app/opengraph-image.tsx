import { ImageResponse } from 'next/og'

// Branded social-share card used across the site (Open Graph + Twitter).
export const alt = 'SOYL AI — Butler AI, the AI concierge for hotels'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#030709',
          padding: '72px 80px',
          fontFamily: 'sans-serif',
        }}
      >
        {/* top row — wordmark + ring accent */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 999,
              border: '4px solid #AFD0CC',
              display: 'flex',
            }}
          />
          <div style={{ color: '#F8FCFD', fontSize: 34, fontWeight: 700, letterSpacing: 1 }}>SOYL AI</div>
        </div>

        {/* headline */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ color: '#AFD0CC', fontSize: 26, letterSpacing: 6, textTransform: 'uppercase' }}>
            Story Of Your Life
          </div>
          <div style={{ color: '#F8FCFD', fontSize: 76, fontWeight: 800, lineHeight: 1.05, marginTop: 18 }}>
            Butler AI — the AI concierge for hotels.
          </div>
        </div>

        {/* footer line */}
        <div style={{ color: '#9aa3a0', fontSize: 26 }}>
          Butler AI · PMS Lite · SOYL Hub · AI Desk
        </div>

        {/* mint accent bar */}
        <div style={{ position: 'absolute', left: 0, bottom: 0, width: '100%', height: 10, backgroundColor: '#AFD0CC' }} />
      </div>
    ),
    { ...size },
  )
}
