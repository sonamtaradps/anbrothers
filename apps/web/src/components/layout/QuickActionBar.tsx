import Link from "next/link"
import { Phone, MessageCircle } from "lucide-react"
import { cn } from "@workspace/ui/lib/utils"

export default function QuickActionBar() {
  return (
    <div className="fixed inset-x-0 z-40 pointer-events-none">
      {/* Desktop (>= 768px) - Clean fixed corner buttons */}
      <div className="hidden md:block">
        <div className="fixed bottom-6 inset-x-0 z-50 px-8 pointer-events-none flex items-center justify-between">
          {/* WhatsApp - bottom-left corner, pointer-events-auto */}
          <div className="pointer-events-auto">
            <Link
              href="https://wa.me/919725013450?text=Hello%20A.N.%20Brothers%2C%20we%20would%20like%20to%20discuss%20an%20industrial%20painting%20%2F%20sandblasting%20requirement."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 whitespace-nowrap text-xs font-semibold rounded-lg bg-amber-600 px-3 py-2.5 text-white shadow-sm transition-all hover:bg-amber-700 hover:shadow-md"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </Link>
          </div>

          {/* Call Now - bottom-right corner, pointer-events-auto */}
          <div className="pointer-events-auto">
            <Link
              href="tel:+919725013450"
              className="whitespace-nowrap text-xs font-semibold rounded-lg bg-slate-100 px-3 py-2.5 text-slate-900 ring-1 ring-slate-200 transition-all hover:bg-slate-200 hover:text-teal-600"
            >
              <Phone className="h-4 w-4" />
              Call Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}