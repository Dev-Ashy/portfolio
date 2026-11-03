import { ImageResponse } from 'next/og'

export const alt = 'Dev-Ashy — software engineer and founder of Dev-Ashy Limited'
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
          padding: '64px 72px',
          backgroundColor: '#0a0a0b',
          backgroundImage:
            'radial-gradient(circle at 78% 8%, rgba(214,255,63,0.16), transparent 55%)',
          color: '#f4f2ec',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            fontSize: 22,
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: '#9b9a93',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 40,
              height: 40,
              borderRadius: 8,
              backgroundColor: '#d6ff3f',
              color: '#0a0a0b',
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: 0,
            }}
          >
            D
          </div>
          Dev-Ashy
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              fontSize: 104,
              lineHeight: 1.02,
              letterSpacing: '-0.04em',
              fontWeight: 500,
            }}
          >
            Software that
          </div>
          <div
            style={{
              fontSize: 104,
              lineHeight: 1.02,
              letterSpacing: '-0.04em',
              fontWeight: 500,
              color: '#d6ff3f',
            }}
          >
            ships.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            borderTop: '1px solid #26262a',
            paddingTop: 28,
            fontSize: 24,
            color: '#9b9a93',
          }}
        >
          <div style={{ display: 'flex' }}>
            Founder, Dev-Ashy Limited · Mobile · Desktop · AI
          </div>
          <div style={{ display: 'flex', color: '#f4f2ec' }}>github.com/Dev-Ashy</div>
        </div>
      </div>
    ),
    size,
  )
}
