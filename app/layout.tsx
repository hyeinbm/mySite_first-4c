import { Analytics } from '@vercel/analytics/next'
import { Noto_Sans_KR, Noto_Serif_KR } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const notoSans = Noto_Sans_KR({ weight: ['400', '500', '600', '700', '800', '900'], preload: false, variable: '--font-noto-sans' })
const notoSerif = Noto_Serif_KR({ weight: ['400', '500', '600', '700'], preload: false, variable: '--font-noto-serif' })

export const metadata: Metadata = {
  title: '오혜인 | Game Planner & Developer',
  description: '섬세한 스토리와 참신한 시스템으로 즐거움을 만드는 게임 기획자 및 개발자 오혜인의 포트폴리오입니다.',
  generator: 'v0.app',
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#FAF8F5',
  userScalable: true,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" className="bg-background">
      <body className={`${notoSans.variable} ${notoSerif.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
