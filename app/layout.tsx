import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Archivo, JetBrains_Mono } from 'next/font/google'
import { Footer } from '@/components/site/footer'
import { Header } from '@/components/site/header'
import './globals.css'

const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-archivo',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://arctechinfo.com'),
  title: {
    default: 'Custom Software for Real Business Impact | Arctech Info',
    template: '%s | Arctech Info',
  },
  description:
    'Arctech Info builds and improves business software with experienced teams, practical AI, and support from the first idea to everyday use.',
  openGraph: {
    siteName: 'Arctech Info',
    type: 'website',
    locale: 'en_IN',
  },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#ffffff',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${jetbrainsMono.variable} bg-muted`}
      suppressHydrationWarning={true}
    >
      <body className="font-sans antialiased" suppressHydrationWarning={true}>
        <div suppressHydrationWarning={true}>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-accent focus:px-4 focus:py-3 focus:font-semibold focus:text-accent-foreground"
            suppressHydrationWarning={true}
          >
            Skip to main content
          </a>
          <div className="mx-auto flex min-h-dvh w-full max-w-[92rem] flex-col border-x bg-background" suppressHydrationWarning={true}>
            <Header />
            <main id="main-content" className="flex-1" suppressHydrationWarning={true}>
              {children}
            </main>
            <Footer />
          </div>
          {process.env.NODE_ENV === 'production' && <Analytics />}
        </div>
      </body>
    </html>
  )
}
