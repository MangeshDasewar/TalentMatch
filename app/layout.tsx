import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Toaster } from "@/components/ui/sonner"
import { ThemeProvider } from "@/components/theme-provider"

import './globals.css'

const _geist = Geist({
  subsets: ["latin"]
})

const _geistMono = Geist_Mono({
  subsets: ["latin"]
})

export const metadata: Metadata = {
  title: 'TalentMatch AI',
  description: 'AI-powered resume screening and talent matching platform',
  generator: 'v0.app',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {

  return (

    <html
      lang="en"
      
      suppressHydrationWarning
    >

      <body
        suppressHydrationWarning
        className="bg-background text-foreground font-sans antialiased"
      >

        <ThemeProvider
          attribute="class"
          defaultTheme="light"
        >

          {children}

          <Toaster />

          <Analytics />

        </ThemeProvider>

      </body>

    </html>

  )
}