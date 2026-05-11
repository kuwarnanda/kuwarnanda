import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space-grotesk' })

export const metadata: Metadata = {
  title: 'Kuwar Nanda | Mechanical Engineering Portfolio',
  description:
    'Second-year Mechanical Engineering student at Western University with hands-on experience in SolidWorks CAD, FEA simulation, UAV fabrication, and prototype testing.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`dark ${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-inter bg-dark-bg text-text-light overflow-x-hidden leading-relaxed">
        {children}
      </body>
    </html>
  )
}
