import { toJsonLdString } from "@/lib/structured-data";

/** Structured data for search engines. Render it inside a page. */
export default function JsonLd({ data }: { data: unknown }) {
    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: toJsonLdString(data) }}
        />
    );
}
