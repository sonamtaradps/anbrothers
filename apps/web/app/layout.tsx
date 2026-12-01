import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google"
import "@workspace/ui/globals.css"
import { cn } from "@workspace/ui/lib/utils"
import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import MobileActionBar from "@/components/layout/MobileActionBar"
import QuickActionBar from "@/components/layout/QuickActionBar"

const fontDisplay = Inter({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  preload: true,
})
const fontSans = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-sans' })
const fontMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' })

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontDisplay.variable,
        fontSans.variable,
        fontMono.variable,
        "font-sans"
      )}
    >
      <body className="min-h-screen bg-background text-foreground overflow-x-clip">
        <div className="relative flex min-h-screen flex-col w-full">
          <Navbar />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
          <MobileActionBar />
          <QuickActionBar />
        </div>
      </body>
    </html>
  )
}