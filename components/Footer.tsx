import Container from "@/components/Container";
import { addressOneLine, clinic, displayName } from "@/lib/clinic";
import { CLINIC_PATH } from "@/lib/site";
import { SOCIAL_LINKS, socialLabel, type SocialNetwork } from "@/lib/social";
import SocialIcon from "@/components/SocialIcon";

const SOCIAL_STYLES: Record<SocialNetwork, string> = {
    youtube: "border-red-200 text-red-600 hover:bg-red-600 hover:border-red-600 hover:text-white",
    instagram: "border-pink-200 text-pink-600 hover:bg-pink-600 hover:border-pink-600 hover:text-white",
    facebook: "border-blue-200 text-[#1877F2] hover:bg-[#1877F2] hover:border-[#1877F2] hover:text-white",
    linkedin: "border-sky-200 text-[#0A66C2] hover:bg-[#0A66C2] hover:border-[#0A66C2] hover:text-white",
    google: "border-neutral-200 hover:border-neutral-300",
};

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="relative bg-gradient-to-b from-white to-blue-50 overflow-hidden border-t border-blue-100 py-10">
            {/* Soft background glows */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-100/50 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/3" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-100/50 rounded-full blur-3xl pointer-events-none translate-y-1/3 -translate-x-1/3" />

            <Container className="relative z-10">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-8">
                    {/* Brand Column */}
                    <div>
                        {/* Social Links */}
                        <ul className="flex flex-wrap justify-center md:justify-start gap-3">
                            {SOCIAL_LINKS.map((link) => (
                                <li key={link.network}>
                                    <a
                                        href={link.href}
                                        aria-label={socialLabel(link)}
                                        title={socialLabel(link)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`w-10 h-10 rounded-xl bg-white border flex items-center justify-center transition-all shadow-sm hover:shadow-md ${SOCIAL_STYLES[link.network]}`}
                                    >
                                        <SocialIcon network={link.network} className="w-5 h-5" />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Quick Links Horizontal */}
                    <div>
                        <ul className="flex flex-wrap justify-center md:justify-end gap-x-6 gap-y-3 text-sm font-medium">
                            {[
                                { name: "Home", href: "/#home" },
                                { name: "About", href: "/#about" },
                                { name: "Expertise", href: "/#expertise" },
                                { name: "Cases", href: "/#cases" },
                                { name: "Testimonials", href: "/#testimonials" },
                                { name: "Clinic", href: CLINIC_PATH },
                                { name: "Contact", href: "/#contact" },
                            ].map((link) => (
                                <li key={link.href} className={link.name === "Contact" ? "hidden sm:block" : ""}>
                                    <a href={link.href} className="text-neutral-600 hover:text-blue-600 transition-colors">
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Clinic name, address and phone, matching the Google listing (helps local search) */}
                <address className="not-italic text-center md:text-left text-sm leading-relaxed text-neutral-600">
                    <a href={CLINIC_PATH} className="font-semibold text-neutral-800 hover:text-blue-600 transition-colors">
                        {displayName}
                    </a>
                    <span className="text-neutral-400"> · </span>
                    {addressOneLine}
                    <span className="text-neutral-400"> · </span>
                    <a href={`tel:${clinic.phone}`} className="whitespace-nowrap hover:text-blue-600 transition-colors">
                        {clinic.phoneDisplay}
                    </a>
                </address>

                {/* Bottom Divider & Copyright */}
                <div className="pt-6 mt-6 border-t border-blue-200/60 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-neutral-500 text-sm font-medium">
                        © {currentYear} Dr. Simran Jeet Singh. All rights reserved.
                    </p>
                    <p className="text-neutral-500 text-sm flex items-center gap-1 font-medium">
                        Made with <span className="text-red-500 text-lg">♥</span> for beautiful smiles
                    </p>
                </div>
            </Container>
        </footer>
    );
}
