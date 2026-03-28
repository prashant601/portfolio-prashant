import type { Metadata } from 'next'
import './globals.css'
import { ThemeProvider } from '@/components/ThemeProvider'

export const metadata: Metadata = {
  title: 'Prashant Singh — Software Development Engineer',
  description:
    'Portfolio of Prashant Singh — SDE at DP World, ex-Juspay. Specializing in backend systems, distributed architecture, and open-source. Helped grow Namma Yatri from 3K to 200K daily rides.',
  keywords: [
    'Prashant Singh',
    'Software Engineer',
    'Backend Engineer',
    'Portfolio',
    'Java',
    'Haskell',
    'Node.js',
    'DP World',
    'Juspay',
    'Namma Yatri',
  ],
  authors: [{ name: 'Prashant Singh', url: 'https://github.com/prashant601' }],
  openGraph: {
    title: 'Prashant Singh — Software Development Engineer',
    description: 'Building scalable backend systems. Ex-Juspay, DP World.',
    type: 'website',
    images: ['https://avatars.githubusercontent.com/u/67901178?v=4'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Prashant Singh — Software Development Engineer',
    images: ['https://avatars.githubusercontent.com/u/67901178?v=4'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
