import { ImageResponse } from 'next/og';

export const dynamic = 'force-static';

// iOS wants an opaque icon: the green light on near-black, the drawing of icon.svg.
export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: 180,
        height: 180,
        background: '#111111',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div style={{ width: 68, height: 68, borderRadius: 34, background: '#22c55e' }} />
    </div>,
    size,
  );
}
