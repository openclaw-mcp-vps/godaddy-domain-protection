import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'DomainShield — Protect Domain Searches from Registrar Sniping',
  description: 'Browser extension that masks domain searches and warns about registrar sniping patterns. Protect your domain ideas from being stolen.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="7b3f0dae-14cc-4464-946e-5f712250e582"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
