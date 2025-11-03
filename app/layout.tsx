import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Maggie Tu - MS Data Science Student at Vanderbilt University',
  description: 'I am a Master’s in Data Science student at Vanderbilt University with an undergraduate background in Business Analytics and Investment Banking. I am passionate about applying machine learning, predictive analytics, and data visualization to solve complex business and financial problems. Skilled in R, Python, Tableau, and SQL, I bring strong problem-solving and business insight to projects in finance, risk management, and consulting, where I aim to deliver data-driven and strategic solutions.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
