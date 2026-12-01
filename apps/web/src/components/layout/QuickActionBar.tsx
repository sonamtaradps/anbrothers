import Link from "next/link"
import { Phone, MessageCircle } from "lucide-react"
import { cn } from "@workspace/ui/lib/utils"

export default function QuickActionBar() {
  return (
    <div className="fixed inset-x-0 z-40 pointer-events-none">
      {/* Desktop (>= 768px) - Clean fixed corner buttons with safe insets and env-safe margins */}
      <div className="hidden md:block">
        {/* WhatsApp - bottom-left corner, pointer-events-auto, safe from viewport edges */}
        <div className="fixed bottom-5 left-5 z-40 pointer-events-auto max-w-[calc(100vw-2.5rem)] min-w-[140px]">
          <Link
            href="https://wa.me/919725013450?text=Hello%20A.N.%20Brothers%2C%20we%20would%20like%20to%20discuss%20an%20industrial%20painting%2F%20sandblasting%20requirement."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 whitespace-nowrap text-xs font-semibold rounded-xl px-4 py-3 text-white bg-amber-600 shadow-lg transition-all hover:bg-amber-700 hover:shadow-xl"
          >
            <MessageCircle className="h-4 w-4 flex-shrink-0" />
            WhatsApp
          </Link>
        </div>

        {/* Call Now - bottom-right corner, pointer-events-auto, safe from viewport edges */}
        <div className="fixed bottom-5 right-5 z-40 pointer-events-auto max-w-[calc(100vw-2.5rem)] min-w-[140px]">
          <Link
            href="tel:+919725013450"
            className="flex items-center gap-2 whitespace-nowrap text-xs font-semibold rounded-xl px-4 py-3 text-slate-900 bg-white shadow-lg ring-1 ring-slate-200 transition-all hover:bg-slate-50 hover:text-teal-600"
          >
            <Phone className="h-4 w-4 flex-shrink-0" />
            Call Now
          </Link>
        </div>
      </div>
    </div>
  )
}