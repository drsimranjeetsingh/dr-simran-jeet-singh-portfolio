// schema.org data for Google. The doctor (Person) and the clinic (Dentist) are separate
// entities linked by @id, so each can rank and show its own details.
import doctor from "@/content/doctor.json";
import services from "@/content/services.json";
import { clinic, displayName, hasGeo } from "@/lib/clinic";
import { CLINIC_PATH, SITE_NAME, SITE_URL } from "@/lib/site";
import { profileUrls } from "@/lib/social";

type Node = Record<string, unknown>;

const WEBSITE_ID = `${SITE_URL}/#website`;
const DOCTOR_ID = `${SITE_URL}/#doctor`;
const CLINIC_ID = `${SITE_URL}/#clinic`;

const PROFILE_IMAGE = `${SITE_URL}/images/profile/profile.webp`;

function withoutEmpty<T extends Node>(obj: T): Partial<T> {
    return Object.fromEntries(
        Object.entries(obj).filter(([, v]) => v !== "" && v != null)
    ) as Partial<T>;
}

export function websiteNode(): Node {
    return {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: SITE_NAME,
        inLanguage: "en-IN",
        publisher: { "@id": DOCTOR_ID },
    };
}

export function doctorNode(): Node {
    return withoutEmpty({
        "@type": "Person",
        "@id": DOCTOR_ID,
        name: doctor.name,
        jobTitle: doctor.title,
        description: doctor.bio,
        image: PROFILE_IMAGE,
        url: SITE_URL,
        telephone: doctor.phone,
        email: doctor.email,
        sameAs: profileUrls("doctor"),
        knowsAbout: ["Smile design", "Cosmetic dentistry", "Veneers", "Teeth whitening"],
        worksFor: { "@id": CLINIC_ID },
    });
}

/** The clinic as a local business, for Google's map and local results. Empty fields are left out. */
export function clinicNode(): Node {
    const a = clinic.address;
    const data: Node = {
        "@type": "Dentist",
        "@id": CLINIC_ID,
        name: displayName,
        slogan: clinic.tagline || undefined,
        description: clinic.description,
        url: `${SITE_URL}${CLINIC_PATH}`,
        image: clinic.photos.length
            ? clinic.photos.map((photo) => `${SITE_URL}${photo.src}`)
            : PROFILE_IMAGE,
        logo: clinic.logo ? `${SITE_URL}${clinic.logo}` : undefined,
        telephone: clinic.phone,
        sameAs: profileUrls("clinic"),
        medicalSpecialty: "https://schema.org/Dentistry",
        address: withoutEmpty({
            "@type": "PostalAddress",
            streetAddress: [a.street, a.area].filter(Boolean).join(", "),
            addressLocality: a.city,
            addressRegion: a.state,
            postalCode: a.postalCode,
            addressCountry: a.country,
        }),
        areaServed: clinic.areasServed.map((name) => ({ "@type": "City", name })),
        employee: { "@id": DOCTOR_ID },
        hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Dental Treatments",
            itemListElement: services.map((s) => ({
                "@type": "Offer",
                itemOffered: { "@type": "Service", name: s.title, description: s.seoDescription },
            })),
        },
    };

    if (hasGeo) {
        data.geo = {
            "@type": "GeoCoordinates",
            latitude: clinic.geo.latitude,
            longitude: clinic.geo.longitude,
        };
    }
    if (clinic.mapsUrl) data.hasMap = clinic.mapsUrl;
    if (clinic.hours.length) {
        data.openingHoursSpecification = clinic.hours.map((h) => ({
            "@type": "OpeningHoursSpecification",
            dayOfWeek: h.days,
            opens: h.opens,
            closes: h.closes,
        }));
    }
    return withoutEmpty(data);
}

/** Breadcrumb trail; each item's path is relative to the site root. */
export function breadcrumbNode(items: { name: string; path: string }[]): Node {
    return {
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: item.name,
            item: `${SITE_URL}${item.path === "/" ? "" : item.path}`,
        })),
    };
}

export function faqNode(faqs: { question: string; answer: string }[]): Node {
    return {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
    };
}

/** Wraps nodes in one schema.org graph. */
export function jsonLdGraph(...nodes: Node[]): Node {
    return { "@context": "https://schema.org", "@graph": nodes };
}

/** JSON for a <script type="application/ld+json">, with "<" escaped so content can't close the tag. */
export function toJsonLdString(data: unknown): string {
    return JSON.stringify(data).replace(/</g, "\\u003c");
}
