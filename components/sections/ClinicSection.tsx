import Container from "@/components/Container";
import Section from "@/components/Section";
import ClinicVisit from "@/components/clinic/ClinicVisit";
import { Icon } from "@/components/clinic/icons";
import { clinic, displayName, locality } from "@/lib/clinic";
import { CLINIC_PATH } from "@/lib/site";

export default function ClinicSection() {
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
                    <p className="mx-auto max-w-2xl text-balance text-lg text-neutral-600">
                        Get painless treatment with advanced technology at{" "}
                        {clinic.name || "our clinic"} in {locality}. Complete dental care for
                        your entire family.
                    </p>
                </div>

                <ClinicVisit />

                <div className="mt-8 text-center">
                    {/* Plain <a>: a full page load keeps smooth scrolling in step with the new page. */}
                    <a
                        href={CLINIC_PATH}
                        className="group inline-flex items-center gap-2 text-[15px] font-semibold text-blue-600 transition-colors hover:text-blue-700"
                    >
                        Explore {displayName}: treatments, timings &amp; FAQs
                        <Icon name="arrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={2} />
                    </a>
                </div>
            </Container>
        </Section>
    );
}
