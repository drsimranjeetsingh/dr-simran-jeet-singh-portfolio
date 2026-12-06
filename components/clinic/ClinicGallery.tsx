import Image from "next/image";
import { clinic } from "@/lib/clinic";

/**
 * Clinic photos: the first one large, the rest beside it on wide screens.
 * Every tile is cropped to the same shape; set `position` in clinic.json to choose the visible part.
 */
export default function ClinicGallery() {
    const photos = clinic.photos;
    if (photos.length === 0) return null;

    return (
        <div className="grid gap-4 sm:grid-cols-2 lg:h-[540px] lg:grid-cols-3 lg:grid-rows-2 lg:gap-5">
            {photos.map((photo, index) => {
                const featured = index === 0;
                return (
                    <figure
                        key={photo.src}
                        className={`group relative aspect-[4/3] overflow-hidden rounded-3xl bg-slate-100 shadow-[0_24px_60px_-28px_rgba(15,23,42,0.35)] lg:aspect-auto ${
                            featured ? "sm:col-span-2 lg:row-span-2" : ""
                        }`}
                    >
                        <Image
                            src={photo.src}
                            alt={photo.alt}
                            fill
                            sizes={
                                featured
                                    ? "(min-width: 1152px) 730px, (min-width: 1024px) 64vw, 100vw"
                                    : "(min-width: 1152px) 355px, (min-width: 1024px) 31vw, (min-width: 640px) 50vw, 100vw"
                            }
                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                            style={photo.position ? { objectPosition: photo.position } : undefined}
                        />
                        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-900/45 to-transparent" />
                        <figcaption className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-slate-800 shadow-sm backdrop-blur">
                            {photo.caption}
                        </figcaption>
                    </figure>
                );
            })}
        </div>
    );
}
