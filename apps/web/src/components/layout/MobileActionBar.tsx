import Link from "next/link"
import { Phone, MessageCircle } from "lucide-react"
import { cn } from "@workspace/ui/lib/utils"

export default function MobileActionBar() {
  return (
    <div
      className={cn(
        "fixed bottom-5 left-5 right-5 z-40 md:hidden",
        "border-t border-slate-200 bg-white/95 backdrop-blur-md",
        "transition-all duration-300"
      )}
    >
      <div className="container mx-auto px-3 py-2">
        <div className="grid grid-cols-2 gap-2 px-3 py-2.5">
          {/* WhatsApp */}
          <Link
            href="https://wa.me/919725013450?text=Hello%20A.N.%20Brothers%2C%20we%20would%20like%20to%20discuss%20an%20industrial%20painting%2F%20sandblasting%20requirement."
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="whitespace-nowrap text-xs font-semibold rounded-lg bg-amber-600 px-4 py-2.5 text-white shadow-sm transition-all hover:bg-amber-700 hover:shadow-md">
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </button>
          </Link>

          {/* Call Now */}
          <Link
            href="tel:+919725013450"
          >
            <button className="whitespace-nowrap text-xs font-semibold rounded-lg bg-slate-100 px-4 py-2.5 text-slate-900 ring-1 ring-slate-200 transition-all hover:bg-slate-200 hover:text-teal-600">
              <Phone className="h-4 w-4" />
              Call Now
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}