import { displayName, locality, mapEmbedUrl, mapsPageUrl } from "@/lib/clinic";
import { Icon } from "./icons";

/** Embedded Google map of the clinic with an "Open in Maps" link. Size it with className. */
export default function ClinicMap({ className = "" }: { className?: string }) {
    return (
        <div
            className={`flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_24px_60px_-28px_rgba(15,23,42,0.28)] ${className}`}
        >
            <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-3.5">
                <div className="flex min-w-0 items-center gap-2 text-slate-700">
                    <Icon name="pin" className="h-4 w-4 shrink-0 text-slate-400" />
                    <span className="truncate text-sm font-medium">{locality}</span>
                </div>
                <a
                    href={mapsPageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900"
                >
                    Open in Maps
                    <Icon name="external" className="h-3.5 w-3.5" />
                </a>
            </div>
            <div className="relative flex-1 bg-slate-100">
                <iframe
                    title={`Map showing ${displayName} in ${locality}`}
                    src={mapEmbedUrl}
                    className="absolute inset-0 h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                />
            </div>
        </div>
    );
}
