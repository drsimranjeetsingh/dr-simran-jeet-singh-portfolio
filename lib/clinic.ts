import clinicData from "@/content/clinic.json";
import doctor from "@/content/doctor.json";

export type OpeningHours = {
    /** Shown on the page, e.g. "Mon – Sat". Repeat a label for split shifts. */
    label: string;
    /** Full English day names for Google, e.g. ["Monday", "Tuesday"]. */
    days: string[];
    /** 24-hour time, e.g. "10:00" and "20:30". */
    opens: string;
    closes: string;
};

export type Clinic = {
    /** Leave empty to show the doctor's name instead. */
    name: string;
    tagline: string;
    /** Used for search engines (structured data), not shown on the page. */
    description: string;
    address: {
        street: string;
        area: string;
        city: string;
        state: string;
        postalCode: string;
        /** Two-letter country code, e.g. "IN". */
        country: string;
    };
    /** International format without spaces, used for tel: links. */
    phone: string;
    phoneDisplay: string;
    /** The clinic's Google listing / Maps share link. Used for "Open in Maps". */
    mapsUrl: string;
    geo: { latitude: number | null; longitude: number | null };
    hours: OpeningHours[];
    /** Short line shown under the hours, e.g. emergency availability. Leave empty to hide. */
    hoursNote: string;
    /** Square logo (path under public/), used by Google. Leave empty if none. */
    logo: string;
    /** Clinic photos (paths under public/), shown on the clinic page. The first is the largest. */
    photos: {
        src: string;
        width: number;
        height: number;
        /** Short label shown on the photo. */
        caption: string;
        /** Describes the photo for screen readers and Google Images. */
        alt: string;
        /** Which part stays visible when the photo is cropped, as CSS object-position, e.g. "50% 62%". */
        position?: string;
    }[];
    /** Cities or localities patients come from. */
    areasServed: string[];
};

// Typed so a missing or misspelled field in clinic.json fails the build.
export const clinic: Clinic = clinicData;

export const displayName = clinic.name || doctor.name;

export const cityState = [clinic.address.city, clinic.address.state]
    .filter(Boolean)
    .join(", ");

/** Neighbourhood and city, e.g. "Kudasan, Gandhinagar". */
export const locality = [clinic.address.area, clinic.address.city]
    .filter(Boolean)
    .join(", ");

/** Address split into display lines, skipping empty fields. */
export function addressLines(): string[] {
    const { street, area, postalCode } = clinic.address;
    const lastLine = postalCode ? `${cityState} ${postalCode}` : cityState;
    return [street, area, lastLine].filter(Boolean);
}

/** Full address on one line, e.g. "Shop 104, Harigold Apartment, Kudasan, Gandhinagar, Gujarat 382419". */
export const addressOneLine = addressLines().join(", ");

const { latitude, longitude } = clinic.geo;
export const hasGeo = typeof latitude === "number" && typeof longitude === "number";

// Coordinates pin the exact spot; otherwise let Google search for the address.
const mapTarget = hasGeo
    ? `${latitude},${longitude}`
    : [
          clinic.name,
          clinic.address.street,
          clinic.address.area,
          cityState,
          clinic.address.postalCode,
      ]
          .filter(Boolean)
          .join(", ");

const isPrecise = hasGeo || Boolean(clinic.address.street);

export const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
    mapTarget
)}&z=${isPrecise ? 16 : 12}&output=embed`;

/** Turn-by-turn directions to the clinic. */
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    mapTarget
)}`;

/** The clinic's own Google listing when set, otherwise a Maps search for it. */
export const mapsPageUrl =
    clinic.mapsUrl ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapTarget)}`;

/** "17:30" -> "5:30 PM". Returns the input unchanged if it isn't HH:MM. */
export function formatTime(hhmm: string): string {
    const match = /^(\d{1,2}):(\d{2})$/.exec(hhmm.trim());
    if (!match) return hhmm;
    const hours = Number(match[1]);
    const suffix = hours >= 12 ? "PM" : "AM";
    return `${hours % 12 || 12}:${match[2]} ${suffix}`;
}

/** Opening hours grouped by label, so split shifts share one row. */
export function hoursRows(): { label: string; times: string[] }[] {
    const rows = new Map<string, string[]>();
    for (const h of clinic.hours) {
        const range = `${formatTime(h.opens)} – ${formatTime(h.closes)}`;
        rows.set(h.label, [...(rows.get(h.label) ?? []), range]);
    }
    return [...rows].map(([label, times]) => ({ label, times }));
}

/** Opening hours as one short line, e.g. "Every day, 9:00 AM – 8:00 PM". */
export const hoursText = hoursRows()
    .map((row) => `${row.label}, ${row.times.join(" & ")}`)
    .join("; ");
