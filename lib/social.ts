import doctor from "@/content/doctor.json";
import { displayName, mapsPageUrl } from "@/lib/clinic";

export type SocialNetwork = "youtube" | "instagram" | "facebook" | "linkedin" | "google";

export type SocialLink = {
    network: SocialNetwork;
    /** Network name, e.g. "LinkedIn". */
    name: string;
    href: string;
    /** Whose profile it is: the doctor's own, or the clinic's. */
    owner: "doctor" | "clinic";
};

/** Profiles shown under "Follow My Journey" and in the footer, in display order. */
export const SOCIAL_LINKS: SocialLink[] = [
    { network: "youtube", name: "YouTube", href: "https://www.youtube.com/@drsimranjeetsingh", owner: "doctor" },
    { network: "instagram", name: "Instagram", href: "https://www.instagram.com/dr.sj_singh/", owner: "doctor" },
    { network: "facebook", name: "Facebook", href: "https://www.facebook.com/SJDentalCareGandhinagar/", owner: "clinic" },
    { network: "linkedin", name: "LinkedIn", href: "https://www.linkedin.com/in/dr-simran-jeet-singh-689066230", owner: "doctor" },
    // The clinic's Google Business Profile (set as mapsUrl in clinic.json).
    { network: "google", name: "Google", href: mapsPageUrl, owner: "clinic" },
];

/** Accessible name for a profile link, e.g. "SJ Dental Care on Facebook". */
export function socialLabel(link: SocialLink): string {
    return `${link.owner === "doctor" ? doctor.name : displayName} on ${link.name}`;
}

/**
 * Profile URLs for structured data (schema.org sameAs). The Google listing is left out:
 * the clinic links to it through hasMap instead.
 */
export function profileUrls(owner: SocialLink["owner"]): string[] {
    return SOCIAL_LINKS.filter((link) => link.owner === owner && link.network !== "google").map(
        (link) => link.href
    );
}
