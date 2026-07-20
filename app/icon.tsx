import { ImageResponse } from 'next/og'

export const size = { width: 512, height: 512 }
export const contentType = 'image/png'

export default function Icon() {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(145deg,#0f172a,#312e81)', color: '#fff' }}>
      <div style={{ width: 350, height: 260, display: 'flex', position: 'relative', overflow: 'hidden', borderRadius: 44, border: '7px solid rgba(255,255,255,.75)', background: 'linear-gradient(145deg,#fffaf0,#f4e8ca)', boxShadow: '0 28px 70px rgba(0,0,0,.35)' }}>
        <div style={{ position: 'absolute', width: 245, height: 245, top: -140, left: 46, display: 'flex', transform: 'rotate(45deg)', borderRight: '7px solid #7c3aed', borderBottom: '7px solid #7c3aed', background: '#fffaf0' }} />
        <div style={{ position: 'absolute', width: 220, height: 220, bottom: -155, left: 58, display: 'flex', transform: 'rotate(45deg)', borderLeft: '5px solid rgba(124,58,237,.45)', borderTop: '5px solid rgba(124,58,237,.45)' }} />
      </div>
    </div>,
    size,
  )
}
