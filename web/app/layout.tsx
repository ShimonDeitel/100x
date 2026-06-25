import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '100x — Build iOS apps in seconds',
  description: 'AI-powered iOS app builder. Describe your app. 100x builds it, ships it, and markets it.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-black">{children}</body>
    </html>
  )
}
