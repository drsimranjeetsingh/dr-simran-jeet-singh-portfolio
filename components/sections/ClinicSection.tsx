import Container from "@/components/Container";
import Section from "@/components/Section";
import {
    addressLines,
    clinic,
    directionsUrl,
    displayName,
    hoursRows,
    locality,
    mapEmbedUrl,
    mapsPageUrl,
} from "@/lib/clinic";
import { contactPhones } from "@/lib/phones";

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

function Icon({ paths, className = "w-5 h-5" }: { paths: string[]; className?: string }) {
    return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            {paths.map((d) => (
                <path key={d} strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d={d} />
            ))}
        </svg>
    );
}

const ICONS = {
    pin: [
        "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z",
        "M15 11a3 3 0 11-6 0 3 3 0 016 0z",
    ],
    clock: ["M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"],
    phone: [
        "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z",
    ],
    external: ["M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"],
};

function DetailRow({
    icon,
    label,
    children,
}: {
    icon: string[];
    label: string;
    children: React.ReactNode;
}) {
    return (
        <div className="flex gap-4 py-3.5 last:pb-0">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/5 text-sky-200/90 ring-1 ring-white/10">
                <Icon paths={icon} className="h-[18px] w-[18px]" />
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

export default function ClinicSection() {
    const lines = addressLines();
    const hours = hoursRows();

    return (
        <Section
            id="clinic"
            className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white"
        >
            <div aria-hidden="true" className="pointer-events-none absolute -right-48 top-24 h-[480px] w-[480px] rounded-full bg-sky-100/40 blur-3xl" />

            <Container className="relative">
                {/* Header */}
                <div className="mb-10 text-center md:mb-12">
                    <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-blue-400">
                        Visit the Clinic
                    </p>
                    <h2 className="mb-6 text-4xl font-bold text-neutral-900 md:text-5xl">
                        Your Dental Clinic in{" "}
                        <span className="text-blue-600">{clinic.address.city}</span>
                    </h2>
                    <p className="mx-auto max-w-2xl text-lg text-neutral-600">
                        Visit {clinic.name || "our clinic"} in {locality} for family and
                        aesthetic dentistry, with Dr. Simran also consulting across Ahmedabad.
                        Call to book your visit, or get directions below.
                    </p>
                </div>

                <div className="grid items-stretch gap-6 lg:grid-cols-5 lg:gap-8">
                    {/* Map (shown after the details on mobile) */}
                    <div className="order-2 flex min-h-[320px] flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_24px_60px_-28px_rgba(15,23,42,0.28)] sm:min-h-[380px] lg:order-1 lg:col-span-3">
                        <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-3.5">
                            <div className="flex min-w-0 items-center gap-2 text-slate-700">
                                <Icon paths={ICONS.pin} className="h-4 w-4 shrink-0 text-slate-400" />
                                <span className="truncate text-sm font-medium">{locality}</span>
                            </div>
                            <a
                                href={mapsPageUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900"
                            >
                                Open in Maps
                                <Icon paths={ICONS.external} className="h-3.5 w-3.5" />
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

                    {/* Clinic details */}
                    <div className="relative order-1 overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 p-7 shadow-[0_24px_60px_-28px_rgba(15,23,42,0.6)] sm:p-8 lg:order-2 lg:col-span-2">
                        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-sky-400/10 blur-3xl" />
                        <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-indigo-400/10 blur-3xl" />

                        <div className="relative">
                            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-sky-200/80">
                                <span className="h-px w-8 bg-sky-200/50" />
                                Clinic Details
                            </div>

                            <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white">
                                {displayName}
                            </h3>
                            {!clinic.name && (
                                <div className="mt-2">
                                    <MissingField field="the clinic name" />
                                </div>
                            )}
                            <p className="mt-1.5 text-base text-slate-300">{clinic.tagline}</p>

                            <address className="mt-6 divide-y divide-white/10 border-t border-white/10 pt-1 not-italic">
                                <DetailRow icon={ICONS.pin} label="Address">
                                    {lines.map((line) => (
                                        <div key={line}>{line}</div>
                                    ))}
                                    {!clinic.address.street && (
                                        <div className="mt-1.5">
                                            <MissingField field="the street address" />
                                        </div>
                                    )}
                                </DetailRow>

                                <DetailRow icon={ICONS.clock} label="Opening Hours">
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
                                        <div className="mt-1.5 flex items-center gap-2 text-[13px] font-normal text-sky-200/90">
                                            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                                            {clinic.hoursNote}
                                        </div>
                                    )}
                                </DetailRow>

                                <DetailRow icon={ICONS.phone} label="Contact">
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
                                    <Icon paths={ICONS.pin} className="h-4 w-4" />
                                    Get Directions
                                </a>
                                <a
                                    href={`tel:${clinic.phone}`}
                                    className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white ring-1 ring-inset ring-white/25 transition-colors hover:bg-white/10"
                                >
                                    <Icon paths={ICONS.phone} className="h-4 w-4" />
                                    Call to Book
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

            </Container>
        </Section>
    );
}
