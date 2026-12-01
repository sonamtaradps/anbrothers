import Link from "next/link"
import { Phone, MessageCircle } from "lucide-react"
import { cn } from "@workspace/ui/lib/utils"

export default function MobileActionBar() {
  return (
    <div
      className={cn(
        "fixed bottom-4 left-4 right-4 z-40 md:hidden",
        "bg-white/95 backdrop-blur-md",
        "transition-all duration-300",
        "safe-area-inset-bottom"
      )}
    >
      <div className="container mx-auto px-3 py-2">
        <div className="grid grid-cols-2 gap-2 px-2 py-2">
          {/* WhatsApp - full width button, no clipping */}
          <Link
            href="https://wa.me/919725013450?text=Hello%20A.N.%20Brothers%2C%20we%20would%20like%20to%20discuss%20an%20industrial%20painting%2F%20sandblasting%20requirement."
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="w-full whitespace-nowrap text-xs font-semibold rounded-xl bg-amber-600 px-4 py-3 text-white shadow-sm transition-all hover:bg-amber-700 hover:shadow-md flex items-center justify-center gap-2">
              <MessageCircle className="h-4 w-4 flex-shrink-0" />
              <span>WhatsApp</span>
            </button>
          </Link>

          {/* Call Now - full width button, no clipping */}
          <Link
            href="tel:+919725013450"
          >
            <button className="w-full whitespace-nowrap text-xs font-semibold rounded-xl bg-slate-100 px-4 py-3 text-slate-900 ring-1 ring-slate-200 transition-all hover:bg-slate-200 hover:text-teal-600 flex items-center justify-center gap-2">
              <Phone className="h-4 w-4 flex-shrink-0" />
              <span>Call Now</span>
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}