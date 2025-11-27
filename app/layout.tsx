import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import PortfolioProvider from '@/contexts/PortfolioContext'

const geistSans = Geist({ subsets: ['latin'] })
const geistMono = Geist_Mono({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Professional Portfolio - Front-End Developer & Cyber Security Expert',
  description: 'Specialized in Angular development and cyber security solutions. Explore projects, skills, and services.',
  keywords: 'Angular, Front-End Developer, Cyber Security, Portfolio, Web Development',
  openGraph: {
    title: 'Professional Portfolio - Front-End Developer & Cyber Security Expert',
    description: 'Specialized in Angular development and cyber security solutions.',
    type: 'website',
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="theme-color" content="#1f2937" />
        <link rel="manifest" href="/manifest.json" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className={`${geistSans.className} bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 transition-colors duration-300`}>
        <PortfolioProvider>
          {children}
        </PortfolioProvider>
      </body>
    </html>
  )
}
