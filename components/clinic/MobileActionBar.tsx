import { clinic, directionsUrl } from "@/lib/clinic";
import { Icon } from "./icons";

/**
 * Call and Directions buttons pinned to the bottom of the screen on phones.
 * globals.css adds matching space under the page (.mobile-action-bar) so the footer isn't covered.
 */
export default function MobileActionBar() {
    return (
        <div className="mobile-action-bar fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-[0_-8px_24px_-12px_rgba(15,23,42,0.18)] backdrop-blur md:hidden">
            <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
                <a
                    href={`tel:${clinic.phone}`}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
                >
                    <Icon name="phone" className="h-4 w-4" strokeWidth={2} />
                    Call Now
                </a>
                <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
                >
                    <Icon name="pin" className="h-4 w-4" strokeWidth={2} />
                    Directions
                </a>
            </div>
        </div>
    );
}
