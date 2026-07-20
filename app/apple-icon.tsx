import { ImageResponse } from 'next/og'

export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

export default function AppleIcon() {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(145deg,#0f172a,#312e81)', color: '#fff' }}>
      <div style={{ width: 126, height: 96, display: 'flex', position: 'relative', overflow: 'hidden', borderRadius: 18, border: '3px solid rgba(255,255,255,.75)', background: '#fffaf0' }}>
        <div style={{ position: 'absolute', width: 88, height: 88, top: -51, left: 16, display: 'flex', transform: 'rotate(45deg)', borderRight: '3px solid #7c3aed', borderBottom: '3px solid #7c3aed', background: '#fffaf0' }} />
        <div style={{ position: 'absolute', width: 78, height: 78, bottom: -55, left: 21, display: 'flex', transform: 'rotate(45deg)', borderLeft: '2px solid rgba(124,58,237,.45)', borderTop: '2px solid rgba(124,58,237,.45)' }} />
      </div>
    </div>,
    size,
  )
}
