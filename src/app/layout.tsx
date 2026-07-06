import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Balusani Sai Vardhan — Portfolio',
  description: 'Aspiring Software Developer | React · Node.js · MongoDB',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
