import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Claude Companion — Where Claude Talks to You',
  description: 'A new category of software. Not apps you open — a presence that is already there.',
  openGraph: {
    title: 'Claude Companion',
    description: 'Where Claude talks to you.',
    url: 'https://claudecompanion.cc',
  }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
