import './globals.css'
import type { Metadata, Viewport } from 'next'
import { Toaster } from 'react-hot-toast'
import PwaManager from '@/components/pwa/PwaManager'
import AppExperience from '@/components/app/AppExperience'

export const metadata: Metadata = {
  title: { default: 'কেউ একজন', template: '%s · কেউ একজন' },
  description: 'মনের না বলা কথা লিখুন একটি সুন্দর গোপন চিঠিতে।',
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
      <body suppressHydrationWarning>
        <Toaster position="top-center" toastOptions={{ duration: 3800, className: 'premium-toast' }} />
        <PwaManager />
        <AppExperience>{children}</AppExperience>
      </body>
    </html>
  )
}
