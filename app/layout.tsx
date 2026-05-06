import './globals.css'
import { Toaster } from 'react-hot-toast'

export const metadata = {
  title: 'কেউ একজন',
  description: 'কেউ একজন আপনাকে কিছু বলতে চায়।',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body
        suppressHydrationWarning
        className="min-h-screen"
      >
        <Toaster position="top-center" />

{children}
      </body>
    </html>
  )
}