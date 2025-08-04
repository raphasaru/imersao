import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL('https://personal-authority.vercel.app'),
  title: 'Personal Authority - Imersão para Tatuadores',
  description: '2 dias intensivos para tatuadores que querem construir uma marca pessoal forte e atrair clientes qualificados pelas redes sociais',
  keywords: 'tatuagem, marca pessoal, marketing digital, tatuadores, autoridade digital, redes sociais',
  authors: [{ name: 'Personal Authority' }],
  openGraph: {
    title: 'Personal Authority - Transforme Sua Arte em Autoridade Digital',
    description: 'Imersão presencial para tatuadores que querem construir uma marca pessoal forte e atrair clientes qualificados',
    type: 'website',
    locale: 'pt_BR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Personal Authority - Imersão para Tatuadores',
    description: '2 dias intensivos para construir uma marca pessoal forte',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}