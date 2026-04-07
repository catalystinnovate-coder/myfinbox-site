import type { Metadata } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'FinBox — The financial inbox for modern SA businesses',
  description: 'Capture invoices, receipts and slips. Log business travel. Connect your accounting software. Built for SARS, not HMRC.',
  metadataBase: new URL('https://myfinbox.co'),
  openGraph: {
    title: 'FinBox — The financial inbox for modern SA businesses',
    description: 'Capture invoices, receipts and slips. Log business travel. Connect your accounting software.',
    url: 'https://myfinbox.co',
    siteName: 'FinBox',
    locale: 'en_ZA',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={jakarta.className}>
      <body>{children}</body>
    </html>
  )
}
