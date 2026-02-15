import type { Metadata } from 'next'
import { Sora, Inter } from 'next/font/google'

import './globals.css'
import { TriageProvider } from '@/components/providers'
import { AuthProvider } from '@/components/auth/auth-provider'
import { ConditionalNav } from '@/components/layout/conditional-nav'
import { VitalsShareProvider } from '@/components/providers/vitals-share-provider'
import { StorageInitializer } from '@/components/storage-initializer'

const sora = Sora({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
  weight: ['500', '600', '700', '800'],
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
})

export const metadata: Metadata = {
  title: 'KaniAI - Smart Patient Triage',
  description: 'AI-powered patient triage system with patient-friendly explanations',
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
    userScalable: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html suppressHydrationWarning lang="en" className={`${sora.variable} ${inter.variable}`}>
      <body suppressHydrationWarning className="font-body antialiased pb-24">
        <AuthProvider>
          <StorageInitializer />
          <VitalsShareProvider>
            <TriageProvider>
              <ConditionalNav>
                {children}
              </ConditionalNav>
            </TriageProvider>
          </VitalsShareProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
