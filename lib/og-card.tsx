// Branded link-preview image (WhatsApp, Facebook, LinkedIn, X) shared by the
// opengraph-image files. Rendered once at build time.
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";

const ogSize = { width: 1200, height: 630 };

// Served as JPEG: the PNG from ImageResponse is ~350 KB because of the photo, and WhatsApp is
// widely reported to skip preview images over ~300 KB. The JPEG is a fraction of that.
const ogContentType = "image/jpeg";

const PHOTO = { width: 330, height: 440, right: 72 };
const TEXT_WIDTH = 1200 - PHOTO.width - PHOTO.right - 24;
const BACKGROUND = "#0f172a";

type OgCardProps = {
    kicker: string;
    title: string;
    subtitle: string;
    points: string[];
    footer: string;
};

export async function renderOgCard({ kicker, title, subtitle, points, footer }: OgCardProps) {
    const root = process.cwd();
    const [regular, bold, photo] = await Promise.all([
        readFile(join(root, "assets/fonts/Geist-Regular.woff")),
        readFile(join(root, "assets/fonts/Geist-Bold.woff")),
        readFile(join(root, "public/images/profile/profile-og.jpg")),
    ]);
    const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;

    const png = new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    position: "relative",
                    fontFamily: "Geist",
                    background: `linear-gradient(135deg, ${BACKGROUND} 0%, #13203a 60%, #1e293b 100%)`,
                }}
            >
                <div
                    style={{
                        position: "absolute",
                        top: -180,
                        left: -140,
                        width: 560,
                        height: 560,
                        borderRadius: 9999,
                        display: "flex",
                        background: "radial-gradient(circle, rgba(56,189,248,0.16) 0%, rgba(56,189,248,0) 70%)",
                    }}
                />

                <div
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        width: TEXT_WIDTH,
                        height: "100%",
                        padding: "64px 48px 56px 72px",
                    }}
                >
                    <div style={{ display: "flex", flexDirection: "column" }}>
                        <div
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: 16,
                                fontSize: 19,
                                letterSpacing: 3.5,
                                textTransform: "uppercase",
                                color: "#bae6fd",
                            }}
                        >
                            <div style={{ display: "flex", width: 40, height: 2, background: "rgba(186,230,253,0.6)" }} />
                            {kicker}
                        </div>
                        <div
                            style={{
                                display: "flex",
                                marginTop: 28,
                                // Long names (e.g. the doctor's) shrink to stay on one line.
                                fontSize: title.length > 16 ? 58 : 66,
                                fontWeight: 700,
                                lineHeight: 1.05,
                                letterSpacing: -1.5,
                                color: "#ffffff",
                            }}
                        >
                            {title}
                        </div>
                        <div style={{ display: "flex", marginTop: 16, fontSize: 32, color: "#7dd3fc" }}>{subtitle}</div>
                        <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 40 }}>
                            {points.map((point) => (
                                <div
                                    key={point}
                                    style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 25, color: "#e2e8f0" }}
                                >
                                    <div style={{ display: "flex", width: 10, height: 10, borderRadius: 9999, background: "#34d399" }} />
                                    {point}
                                </div>
                            ))}
                        </div>
                    </div>
                    <div style={{ display: "flex", fontSize: 21, color: "#94a3b8" }}>{footer}</div>
                </div>

                {/* Soft glow behind the photo card */}
                <div
                    style={{
                        display: "flex",
                        position: "absolute",
                        top: (630 - PHOTO.height) / 2 - 70,
                        right: PHOTO.right - 70,
                        width: PHOTO.width + 140,
                        height: PHOTO.height + 140,
                        borderRadius: 9999,
                        background: "radial-gradient(circle, rgba(129,140,248,0.22) 0%, rgba(129,140,248,0) 68%)",
                    }}
                />
                <div
                    style={{
                        display: "flex",
                        position: "absolute",
                        top: (630 - PHOTO.height) / 2,
                        right: PHOTO.right,
                        width: PHOTO.width,
                        height: PHOTO.height,
                        borderRadius: 28,
                        overflow: "hidden",
                        border: "6px solid rgba(255,255,255,0.10)",
                        boxShadow: "0 30px 60px rgba(2,6,23,0.55)",
                    }}
                >
                    {/* eslint-disable-next-line @next/next/no-img-element -- rendered to PNG, not shown in the page */}
                    <img src={photoSrc} alt="" width={PHOTO.width - 12} height={PHOTO.height - 12} style={{ objectFit: "cover" }} />
                </div>
            </div>
        ),
        {
            ...ogSize,
            fonts: [
                { name: "Geist", data: regular, weight: 400, style: "normal" },
                { name: "Geist", data: bold, weight: 700, style: "normal" },
            ],
        }
    );

    const jpeg = await sharp(Buffer.from(await png.arrayBuffer()))
        .jpeg({ quality: 88, mozjpeg: true })
        .toBuffer();
    return new Response(new Uint8Array(jpeg), { headers: { "Content-Type": ogContentType } });
}
