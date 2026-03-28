import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { SiteHeader } from '../components/site-header'
import { SiteFooter } from '../components/site-footer'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans'
})

export const metadata: Metadata = {
  title: 'ProofPost — Publish. Prove. Verify.',
  description:
    "Publish anything and get a cryptographic proof of existence on Storacha/IPFS. If content is ever modified, verification fails immediately.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000'),
  openGraph: {
    title: 'ProofPost — Publish. Prove. Verify.',
    description:
      'Content integrity powered by Storacha & IPFS content addressing. Prove your words haven\'t changed.',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ProofPost',
    description:
      'Publish anything and get a cryptographic proof of existence. If content changes, verification fails.'
  },
  icons: { icon: '/favicon.svg' }
}

type RootLayoutProps = {
  children: React.ReactNode
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  )
}
