
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import Script from 'next/script'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Parallel Projects - Design-Focused Construction | New Zealand',
  description: 'Design-focused, delivery-led construction for architects and ambitious clients. Clarity up-front. Alignment throughout. Delivery without drama.',
  keywords: 'construction, architecture, design, building, New Zealand, precision construction, design integration',
  openGraph: {
    title: 'Parallel Projects - Aligned to Deliver',
    description: 'Design-focused, delivery-led construction for architects and ambitious clients across New Zealand.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
        <Script 
          src="https://readdy.ai/api/public/assistant/widget?projectId=PROJECT_ID_PLACEHOLDER"
          strategy="afterInteractive"
          mode="hybrid"
          voice-show-transcript="true"
          theme="light"
          size="compact"
          accent-color="#14B8A6"
          button-base-color="#444637"
          button-accent-color="#FFFFFF"
        />
      </body>
    </html>
  )
}
