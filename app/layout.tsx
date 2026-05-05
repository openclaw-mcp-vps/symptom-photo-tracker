import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Symptom Photo Tracker – Track Visual Health Symptoms',
  description: 'Document skin conditions, injuries, and visual symptoms with timestamped photos and a beautiful timeline. HIPAA-conscious design for individuals with chronic conditions.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c7d42cd7-1e30-4773-a9ac-085c716ae362"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
