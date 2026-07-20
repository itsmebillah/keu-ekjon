import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: 'কেউ একজন — মনের কথা লিখুন',
    short_name: 'কেউ একজন',
    description: 'আপনার মনের না বলা কথা লিখুন একটি সুন্দর গোপন চিঠিতে।',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait-primary',
    background_color: '#020617',
    theme_color: '#020617',
    lang: 'bn',
    categories: ['social', 'lifestyle'],
    shortcuts: [
      { name: 'চিঠি লিখুন', short_name: 'লিখুন', url: '/compose' },
      { name: 'আমার চিঠি', short_name: 'আমার চিঠি', url: '/dashboard' },
      { name: 'চিঠির দেয়াল', short_name: 'দেয়াল', url: '/wall' },
    ],
    icons: [
      { src: '/icon', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icon', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  }
}
