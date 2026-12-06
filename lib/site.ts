export const SITE_URL = "https://drsimranjeetsingh.com";
export const SITE_NAME = "Dr. Simran Jeet Singh";

/** The clinic's own page, built to rank for local searches like "dentist in Kudasan". */
export const CLINIC_PATH = "/sj-dental-care-kudasan";

export const DEFAULT_TITLE =
    "Dr. Simran Jeet Singh | Aesthetic Dentist in Gandhinagar & Ahmedabad";
export const DEFAULT_DESCRIPTION =
    "Dr. Simran Jeet Singh, aesthetic dentist at SJ Dental Care, Kudasan, Gandhinagar. Smile design, veneers, whitening and family dental care, open every day.";

/** Fields every page's openGraph shares. A page's openGraph replaces the layout's, so pages spread this in. */
export const baseOpenGraph = {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_IN",
} as const;

export const SOCIAL_PROFILES = [
    "https://www.youtube.com/@drsimranjeetsingh",
    "https://www.instagram.com/dr.sj_singh/",
];
