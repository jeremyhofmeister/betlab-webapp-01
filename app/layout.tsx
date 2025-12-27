import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Brain Endovascular Therapeutics R&D Lab | UNIGE/HUG',
  description: 'Advancing neuroendovascular innovation through AI, robotics, brain vessel modeling, and simulation research.',
  keywords: ['neuroendovascular', 'AI', 'robotics', 'brain vessels', 'medical research', 'UNIGE', 'HUG'],
  authors: [{ name: 'Brain Endovascular Therapeutics R&D Lab' }],
  openGraph: {
    title: 'Brain Endovascular Therapeutics R&D Lab',
    description: 'Advancing neuroendovascular innovation through AI, robotics, brain vessel modeling, and simulation research.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Brain Endovascular Therapeutics R&D Lab',
    description: 'Advancing neuroendovascular innovation through AI, robotics, brain vessel modeling, and simulation research.',
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/favicon.ico',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  )
}

