import type { Metadata } from 'next'
import GoogleFonts from '@/components/layout/GoogleFonts'
import BottomNav from '@/components/layout/BottomNav'
import AudioPlayer from '@/components/layout/AudioPlayer'
import './globals.css'

export const metadata: Metadata = {
  title: 'نور الهدى - قصص الأنبياء',
  description: 'منصة إسلامية شاملة تحتوي على قصص الأنبياء، الخرائط التفاعلية، التسلسل الزمني، والمزيد',
  openGraph: {
    title: 'نور الهدى - قصص الأنبياء',
    description: 'منصة إسلامية شاملة تحتوي على قصص الأنبياء، الخرائط التفاعلية، التسلسل الزمني، والمزيد',
    type: 'website',
    locale: 'ar_AR',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <GoogleFonts />
      </head>
      <body className="min-h-screen bg-background text-on-surface antialiased">
        <div className="max-w-lg mx-auto relative min-h-screen pb-16">
          {children}
          <AudioPlayer />
        </div>
        <BottomNav />
      </body>
    </html>
  )
}
