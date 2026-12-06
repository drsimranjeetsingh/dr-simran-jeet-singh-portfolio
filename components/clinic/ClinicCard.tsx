import {
    addressLines,
    clinic,
    directionsUrl,
    displayName,
    hoursRows,
} from "@/lib/clinic";
import { contactPhones } from "@/lib/phones";
import { Icon, type IconName } from "./icons";

const isDev = process.env.NODE_ENV !== "production";

/** Development-only reminder for a clinic.json field that is still empty. Hidden in production. */
function MissingField({ field }: { field: string }) {
    if (!isDev) return null;
    return (
        <span className="inline-flex items-center rounded-md border border-dashed border-amber-300/60 bg-amber-300/10 px-2 py-0.5 text-xs font-medium text-amber-200">
            Add {field} in content/clinic.json
        </span>
    );
}

function DetailRow({
    icon,
    label,
    children,
}: {
    icon: IconName;
    label: string;
    children: React.ReactNode;
}) {
    return (
        <div className="flex gap-4 py-3.5 last:pb-0">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/5 text-sky-200/90 ring-1 ring-white/10">
                <Icon name={icon} className="h-[18px] w-[18px]" />
            </div>
            <div className="min-w-0 flex-1">
                <div className="mb-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                    {label}
                </div>
                <div className="break-words text-[15px] font-medium leading-relaxed text-slate-100">
                    {children}
                </div>
            </div>
        </div>
    );
}

/** Dark card with the clinic's address, hours, phone numbers and visit buttons. */
export default function ClinicCard({
    titleAs: Title = "h3",
    className = "",
}: {
    /** Heading level for the clinic name, to fit the page outline. */
    titleAs?: "h2" | "h3";
    className?: string;
}) {
    const lines = addressLines();
    const hours = hoursRows();

    return (
        <div
            className={`relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 p-7 shadow-[0_24px_60px_-28px_rgba(15,23,42,0.6)] sm:p-8 ${className}`}
        >
            <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-sky-400/10 blur-3xl" />
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-indigo-400/10 blur-3xl" />

            <div className="relative">
                <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-sky-200/80">
                    <span className="h-px w-8 bg-sky-200/50" />
                    Clinic Details
                </div>

                <Title className="mt-3 text-2xl font-semibold tracking-tight text-white">
                    {displayName}
                </Title>
                {!clinic.name && (
                    <div className="mt-2">
                        <MissingField field="the clinic name" />
                    </div>
                )}
                <p className="mt-1.5 text-base text-slate-300">{clinic.tagline}</p>

                <address className="mt-6 divide-y divide-white/10 border-t border-white/10 pt-1 not-italic">
                    <DetailRow icon="pin" label="Address">
                        {lines.map((line) => (
                            <div key={line}>{line}</div>
                        ))}
                        {!clinic.address.street && (
                            <div className="mt-1.5">
                                <MissingField field="the street address" />
                            </div>
                        )}
                    </DetailRow>

                    <DetailRow icon="clock" label="Opening Hours">
                        {hours.length > 0 ? (
                            <dl className="space-y-2">
                                {hours.map((row) => (
                                    <div key={row.label} className="flex flex-wrap justify-between gap-x-4">
                                        <dt className="text-slate-300">{row.label}</dt>
                                        <dd className="text-right">
                                            {row.times.map((time) => (
                                                <div key={time} className="whitespace-nowrap">{time}</div>
                                            ))}
                                        </dd>
                                    </div>
                                ))}
                            </dl>
                        ) : isDev ? (
                            <MissingField field="opening hours" />
                        ) : (
                            "Call ahead to book your visit"
                        )}
                        {clinic.hoursNote && (
                            <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-emerald-400/10 px-3 py-1 text-[13px] font-semibold text-emerald-200 ring-1 ring-inset ring-emerald-400/25">
                                <span className="relative flex h-2 w-2 shrink-0">
                                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:hidden" />
                                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                                </span>
                                {clinic.hoursNote}
                            </div>
                        )}
                    </DetailRow>

                    <DetailRow icon="phone" label="Contact">
                        {contactPhones.map((phone) => (
                            <div key={phone.number}>
                                <a href={`tel:${phone.number}`} className="transition-colors hover:text-white">
                                    {phone.display}
                                </a>
                            </div>
                        ))}
                    </DetailRow>
                </address>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    <a
                        href={directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-sm transition-colors hover:bg-slate-100"
                    >
                        <Icon name="pin" className="h-4 w-4" />
                        Get Directions
                    </a>
                    <a
                        href={`tel:${clinic.phone}`}
                        className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white ring-1 ring-inset ring-white/25 transition-colors hover:bg-white/10"
                    >
                        <Icon name="phone" className="h-4 w-4" />
                        Call to Book
                    </a>
                </div>
            </div>
        </div>
    );
}
