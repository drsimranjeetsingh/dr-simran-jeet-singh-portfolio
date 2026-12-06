import ClinicCard from "./ClinicCard";
import ClinicMap from "./ClinicMap";

/** Map and clinic details side by side; on mobile the details come first. */
export default function ClinicVisit({ titleAs }: { titleAs?: "h2" | "h3" }) {
    return (
        <div className="grid items-stretch gap-6 lg:grid-cols-5 lg:gap-8">
            <ClinicMap className="order-2 min-h-[320px] sm:min-h-[380px] lg:order-1 lg:col-span-3" />
            <ClinicCard titleAs={titleAs} className="order-1 lg:order-2 lg:col-span-2" />
        </div>
    );
}
