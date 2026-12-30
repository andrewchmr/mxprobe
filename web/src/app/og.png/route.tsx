import { ImageResponse } from 'next/og';

// The card of each page, at /og.png: the address that the first site had, so old links keep a card.
export const dynamic = 'force-static';

const size = { width: 1200, height: 630 };

export function GET() {
  return new ImageResponse(
    <div
      style={{
        width: 1200,
        height: 630,
        background: '#0a0a0a',
        color: '#fff',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 72,
        fontFamily: 'sans-serif',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 48,
            height: 48,
            borderRadius: 10,
            background: '#1c1c1c',
          }}
        >
          <div style={{ width: 20, height: 20, borderRadius: 10, background: '#22c55e' }} />
        </div>
        <div style={{ fontSize: 34, fontWeight: 600, letterSpacing: -1 }}>MX Probe</div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            fontSize: 84,
            fontWeight: 700,
            letterSpacing: -3,
            lineHeight: 1.05,
          }}
        >
          <span>Email checks for agents.</span>
          <span style={{ color: '#737373' }}>Send, hold or kill.</span>
        </div>
        <div style={{ fontSize: 30, color: '#a3a3a3', maxWidth: 1000, lineHeight: 1.35 }}>
          One call says if an address can receive mail, and why. 100 checks are free, then $9 per
          10,000. REST, MCP server, command line tool and Node client.
        </div>
      </div>
      <div
        style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 26, color: '#a3a3a3' }}
      >
        <div style={{ width: 14, height: 14, borderRadius: 7, background: '#10b981' }} />
        <span>The probe never sends a message.</span>
        <span style={{ marginLeft: 'auto', color: '#fff' }}>api.mxprobe.dev</span>
      </div>
    </div>,
    size,
  );
}
