import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Hachi By M&M | Ramen · Momos · Maggi',
  description: 'Gwalior\'s coziest Asian street-food experience. Ramen, Momos & Maggi under fairy lights. Located in Sector 3, Vinay Nagar.',
  keywords: 'Hachi, Ramen, Momos, Maggi, Gwalior, Asian food, street food',
  authors: [{ name: 'Hachi By M&M' }],
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#080D08',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  userScalable: true,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-[#080D08]">
        {children}
      </body>
    </html>
  )
}
