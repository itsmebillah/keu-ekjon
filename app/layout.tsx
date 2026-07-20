import './globals.css'
import type { Metadata, Viewport } from 'next'
import { Toaster } from 'react-hot-toast'
import PwaManager from '@/components/pwa/PwaManager'

export const metadata: Metadata = {
  title: 'কেউ একজন',
  description: 'কেউ একজন আপনাকে কিছু বলতে চায়।',
  applicationName: 'কেউ একজন',
  manifest: '/manifest.webmanifest',
  appleWebApp: {
    capable: true,
    title: 'কেউ একজন',
    statusBarStyle: 'black-translucent',
  },
  formatDetection: { telephone: false },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#020617',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="bn">
      <body
        suppressHydrationWarning
        className="min-h-screen"
      >
        <Toaster position="top-center" toastOptions={{ duration: 4000 }} />
        <PwaManager />
        {children}
      </body>
    </html>
  )
}
