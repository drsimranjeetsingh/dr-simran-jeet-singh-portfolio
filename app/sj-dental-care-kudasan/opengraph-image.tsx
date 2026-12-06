import doctor from "@/content/doctor.json";
import { clinic, displayName, hoursText, locality } from "@/lib/clinic";
import { renderOgCard } from "@/lib/og-card";

export const alt = `${displayName}, dentist in ${locality}. ${hoursText}.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/jpeg"; // see lib/og-card.tsx

export default function Image() {
    return renderOgCard({
        kicker: `Dental Clinic in ${clinic.address.city}`,
        title: displayName,
        subtitle: `Dentist in ${locality}`,
        points: [hoursText, "On-call emergency care", `Call ${clinic.phoneDisplay}`],
        footer: `Led by ${doctor.name}  ·  ${clinic.tagline}`,
    });
}
