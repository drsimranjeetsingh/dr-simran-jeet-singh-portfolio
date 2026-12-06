import type { Metadata } from "next";
import Image from "next/image";
import Container from "@/components/Container";
import Section from "@/components/Section";
import JsonLd from "@/components/JsonLd";
import ClinicGallery from "@/components/clinic/ClinicGallery";
import ClinicVisit from "@/components/clinic/ClinicVisit";
import MobileActionBar from "@/components/clinic/MobileActionBar";
import { Icon, type IconName } from "@/components/clinic/icons";
import CasesSection from "@/components/sections/CasesSection";
import ContactSection from "@/components/sections/ContactSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import doctor from "@/content/doctor.json";
import services from "@/content/services.json";
import faqs from "@/content/clinic-faqs.json";
import { clinic, displayName, hoursText, locality } from "@/lib/clinic";
import { CLINIC_PATH, baseOpenGraph } from "@/lib/site";
import {
    breadcrumbNode,
    clinicNode,
    doctorNode,
    faqNode,
    jsonLdGraph,
    websiteNode,
} from "@/lib/structured-data";

const TITLE = `${displayName} | Dentist in ${locality}`;
const DESCRIPTION =
    "SJ Dental Care, Kudasan, Gandhinagar: painless dental treatment with advanced technology by Dr. Simran Jeet Singh. Open daily 9 AM–8 PM, 24/7 emergency care.";

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: CLINIC_PATH },
    openGraph: { ...baseOpenGraph, url: CLINIC_PATH, title: TITLE, description: DESCRIPTION },
};

const breadcrumbLabel = `${displayName}, ${clinic.address.area}`;

const quickFacts: { icon: IconName; label: string }[] = [
    { icon: "calendar", label: hoursText },
    { icon: "bolt", label: "24/7 emergency care" },
    { icon: "pin", label: locality },
];

const reasons: { icon: IconName; title: string; text: string }[] = [
    {
        icon: "sparkles",
        title: "Painless Treatment",
        text: "Gentle technique and advanced technology keep every procedure as comfortable as possible.",
    },
    {
        icon: "calendar",
        title: "Open Every Day",
        text: "9 AM to 8 PM, Monday to Sunday, so you can visit at a time that suits you, weekends included.",
    },
    {
        icon: "bolt",
        title: "24/7 Emergency Care",
        text: "Severe toothache or a broken tooth? Call the clinic any time, day or night, and emergency care is there for you.",
    },
    {
        icon: "family",
        title: "Care for Every Age",
        text: "From a child's first dental visit to senior dental care, gentle treatment for the whole family.",
    },
];

function SectionHeader({
    kicker,
    children,
    intro,
}: {
    kicker: string;
    children: React.ReactNode;
    intro?: string;
}) {
    return (
        <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-blue-400">{kicker}</p>
            <h2 className="text-balance text-3xl font-bold text-neutral-900 md:text-4xl">{children}</h2>
            {intro && <p className="mt-5 text-balance text-lg text-neutral-600">{intro}</p>}
        </div>
    );
}

export default function ClinicPage() {
    return (
        <main>
            <JsonLd
                data={jsonLdGraph(
                    websiteNode(),
                    clinicNode(),
                    doctorNode(),
                    breadcrumbNode([
                        { name: "Home", path: "/" },
                        { name: breadcrumbLabel, path: CLINIC_PATH },
                    ]),
                    faqNode(faqs)
                )}
            />

            {/* Hero, map and clinic details */}
            <Section className="relative overflow-hidden bg-gradient-to-b from-white via-blue-50/70 to-white !pt-8 md:!pt-10">
                <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-10 h-[420px] w-[420px] rounded-full bg-sky-100/50 blur-3xl" />
                <div aria-hidden="true" className="pointer-events-none absolute -right-48 top-[28rem] h-[480px] w-[480px] rounded-full bg-indigo-100/40 blur-3xl" />

                <Container className="relative">
                    <nav aria-label="Breadcrumb" className="mb-10 text-sm text-neutral-500">
                        <ol className="flex flex-wrap items-center gap-2">
                            <li>
                                <a href="/" className="transition-colors hover:text-blue-600">Home</a>
                            </li>
                            <li aria-hidden="true" className="text-neutral-300">/</li>
                            <li aria-current="page" className="font-medium text-neutral-700">{breadcrumbLabel}</li>
                        </ol>
                    </nav>

                    <div className="mx-auto max-w-3xl text-center">
                        <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-blue-400">
                            Dental Clinic in {clinic.address.city}
                        </p>
                        <h1 className="text-balance text-4xl font-bold tracking-tight text-neutral-900 md:text-6xl">
                            {displayName}
                            <span className="mt-2 block text-3xl text-blue-600 md:mt-3 md:text-5xl">
                                Dentist in {locality}
                            </span>
                        </h1>
                        <p className="mx-auto mt-6 max-w-2xl text-balance text-lg text-neutral-600">
                            Get painless treatment with advanced technology at {displayName}, led
                            by {doctor.name}. Complete dental care for your entire family, from root
                            canals and implants to smile design and whitening.
                        </p>

                        <ul className="mt-7 flex flex-wrap justify-center gap-2.5">
                            {quickFacts.map((fact) => (
                                <li
                                    key={fact.label}
                                    className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm"
                                >
                                    <Icon name={fact.icon} className="h-4 w-4 text-blue-600" />
                                    {fact.label}
                                </li>
                            ))}
                        </ul>

                        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
                            <a
                                href={`tel:${clinic.phone}`}
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-4 font-semibold text-white shadow-lg transition-all hover:bg-blue-700 hover:shadow-xl"
                            >
                                <Icon name="phone" className="h-5 w-5" strokeWidth={1.8} />
                                Call {clinic.phoneDisplay}
                            </a>
                            <a
                                href="#contact"
                                className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-blue-600 px-7 py-4 font-semibold text-blue-700 transition-colors hover:bg-blue-50"
                            >
                                <Icon name="chat" className="h-5 w-5" strokeWidth={1.8} />
                                Book a Consultation
                            </a>
                        </div>
                    </div>

                    <div className="mt-14">
                        <ClinicVisit titleAs="h2" />
                    </div>
                </Container>
            </Section>

            {/* Clinic photos */}
            {clinic.photos.length > 0 && (
                <Section className="bg-gradient-to-b from-white via-slate-50 to-white">
                    <Container>
                        <SectionHeader
                            kicker="Inside the Clinic"
                            intro="A clean, comfortable clinic with modern dental equipment, designed to put you at ease from the moment you walk in."
                        >
                            Take a Look <span className="text-blue-600">Inside</span>
                        </SectionHeader>
                        <ClinicGallery />
                    </Container>
                </Section>
            )}

            {/* Why patients choose the clinic */}
            <Section className="bg-white">
                <Container>
                    <SectionHeader kicker="Why Patients Choose Us">
                        Gentle, Modern Dental Care in{" "}
                        <span className="text-blue-600">{clinic.address.area}</span>
                    </SectionHeader>

                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {reasons.map((reason) => (
                            <div
                                key={reason.title}
                                className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_2px_10px_-2px_rgba(30,58,138,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_28px_-8px_rgba(30,58,138,0.15)]"
                            >
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 ring-1 ring-blue-100">
                                    <Icon name={reason.icon} className="h-5 w-5" strokeWidth={1.8} />
                                </div>
                                <h3 className="mt-5 text-lg font-semibold text-neutral-900">{reason.title}</h3>
                                <p className="mt-2 text-[15px] leading-relaxed text-neutral-600">
                                    {reason.text}
                                </p>
                            </div>
                        ))}
                    </div>
                </Container>
            </Section>

            {/* Treatments */}
            <Section id="treatments" className="bg-gradient-to-b from-white via-blue-50 to-white">
                <Container>
                    <SectionHeader
                        kicker="Treatments"
                        intro="From painless root canals to complete smile makeovers, every treatment is planned around your comfort and long-term oral health."
                    >
                        Dental Treatments at <span className="text-blue-600">{displayName}</span>
                    </SectionHeader>

                    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {services.map((service) => (
                            <li
                                key={service.slug}
                                className="flex gap-4 rounded-2xl border border-white bg-white/80 p-5 shadow-[0_2px_10px_-2px_rgba(30,58,138,0.08)] backdrop-blur-md transition-colors hover:bg-white sm:p-6"
                            >
                                <span aria-hidden="true" className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-blue-400" />
                                <div>
                                    <h3 className="text-base font-semibold text-neutral-900">{service.title}</h3>
                                    <p className="mt-1.5 text-[15px] leading-relaxed text-neutral-600">
                                        {service.description}
                                    </p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </Container>
            </Section>

            {/* Before and after results */}
            <CasesSection
                title={
                    <>
                        Successful <span className="text-blue-600">Treatments</span>
                    </>
                }
                intro={`Before and after results from real patients of ${doctor.name}. Drag the slider to compare.`}
            />

            <TestimonialsSection
                title={
                    <>
                        What Our <span className="text-blue-600">Patients Say</span>
                    </>
                }
                intro={`Experiences shared by patients who trusted ${doctor.name} with their smiles.`}
            />

            {/* The dentist */}
            <Section className="bg-white">
                <Container>
                    <div className="grid items-center gap-10 md:grid-cols-5 lg:gap-16">
                        <div className="md:col-span-2">
                            <div className="relative mx-auto max-w-sm">
                                <div aria-hidden="true" className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-300 via-sky-200 to-indigo-200 opacity-30 blur-2xl" />
                                <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                                    <Image
                                        src="/images/profile/profile.webp"
                                        alt={`${doctor.name}, dentist at ${displayName}, ${locality}`}
                                        width={600}
                                        height={850}
                                        sizes="(min-width: 768px) 384px, 90vw"
                                        className="h-auto w-full"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="md:col-span-3">
                            <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-blue-400">
                                Meet Your Dentist
                            </p>
                            <h2 className="text-3xl font-bold text-neutral-900 md:text-4xl">{doctor.name}</h2>
                            <p className="mt-2 text-lg font-semibold text-blue-600">{doctor.title}</p>
                            <p className="mt-6 text-lg leading-relaxed text-neutral-600">{doctor.about}</p>
                            <p className="mt-4 text-lg leading-relaxed text-neutral-600">{doctor.philosophy}</p>

                            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
                                <a href="/#about" className="group inline-flex items-center gap-2 font-semibold text-blue-600 transition-colors hover:text-blue-700">
                                    More about {doctor.name}
                                    <Icon name="arrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={2} />
                                </a>
                                <a href="#cases" className="group inline-flex items-center gap-2 font-semibold text-blue-600 transition-colors hover:text-blue-700">
                                    View smile cases
                                    <Icon name="arrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={2} />
                                </a>
                            </div>
                        </div>
                    </div>
                </Container>
            </Section>

            {/* FAQs: the same questions and answers are in the structured data above */}
            <Section id="faq" className="bg-gradient-to-b from-white via-slate-50 to-white">
                <Container>
                    <SectionHeader kicker="FAQs">
                        Frequently Asked <span className="text-blue-600">Questions</span>
                    </SectionHeader>

                    <div className="mx-auto max-w-3xl space-y-3">
                        {faqs.map((faq, index) => (
                            <details
                                key={faq.question}
                                open={index === 0}
                                className="group rounded-2xl border border-slate-200/80 bg-white px-5 shadow-sm transition-shadow open:shadow-md sm:px-6"
                            >
                                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 [&::-webkit-details-marker]:hidden">
                                    <h3 className="text-base font-semibold text-neutral-900 md:text-[17px]">{faq.question}</h3>
                                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600 transition-transform duration-300 group-open:rotate-45">
                                        <Icon name="plus" className="h-4 w-4" strokeWidth={2} />
                                    </span>
                                </summary>
                                <p className="-mt-1 pb-5 text-[15px] leading-relaxed text-neutral-600 md:text-base">{faq.answer}</p>
                            </details>
                        ))}
                    </div>
                </Container>
            </Section>

            <ContactSection />

            <MobileActionBar />
        </main>
    );
}
