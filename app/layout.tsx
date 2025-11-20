import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Beetle Animation - Educational Video',
  description: 'Learn about beetles with this animated educational video',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id">
      <body style={{ margin: 0, padding: 0, fontFamily: 'Arial, sans-serif' }}>
        {children}
      </body>
    </html>
  )
}
