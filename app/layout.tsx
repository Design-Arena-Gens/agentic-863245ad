import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '3. Liga Match Predictor',
  description: 'Predict German 3. Liga match results using Machine Learning',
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
