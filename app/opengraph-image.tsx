import doctor from "@/content/doctor.json";
import { clinic, locality } from "@/lib/clinic";
import { renderOgCard } from "@/lib/og-card";

export const alt = `${doctor.name}, ${doctor.title} at ${clinic.name}, ${locality}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/jpeg"; // see lib/og-card.tsx

export default function Image() {
    return renderOgCard({
        kicker: `${clinic.name} · ${locality}`,
        title: doctor.name,
        subtitle: doctor.title,
        points: [
            "Smile design, veneers & teeth whitening",
            "Family dental care, open every day",
            "Serving Gandhinagar & Ahmedabad",
        ],
        footer: "drsimranjeetsingh.com",
    });
}
