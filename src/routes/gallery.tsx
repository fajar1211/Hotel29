import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Breadcrumb } from "@/components/site-layout";
import { useState } from "react";
import room1 from "@/assets/room-1.jpg";
import room2 from "@/assets/room-2.jpg";
import room3 from "@/assets/room-3.jpg";
import forest from "@/assets/nature-forest.jpg";
import river from "@/assets/nature-river.jpg";
import hills from "@/assets/nature-hills.jpg";
import camp from "@/assets/activity-camp.jpg";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Galeri Alam — Red Earth Homestay" },
      { name: "description", content: "Galeri foto kamar, alam, dan aktivitas di Red Earth Homestay Singkawang dengan filter earthy tone." },
      { property: "og:title", content: "Galeri — Red Earth Homestay" },
      { property: "og:description", content: "Slider foto earthy tone dengan bingkai hand-drawn." },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: GalleryPage,
});

type Cat = "all" | "rooms" | "nature" | "activities";
const PHOTOS: { src: string; cat: Exclude<Cat, "all">; alt: string }[] = [
  { src: room1, cat: "rooms", alt: "Kamar terakota dengan tanaman gantung" },
  { src: forest, cat: "nature", alt: "Trek hutan tanah merah" },
  { src: room2, cat: "rooms", alt: "Kamar macrame rustic" },
  { src: river, cat: "nature", alt: "Sungai jernih dengan batu" },
  { src: camp, cat: "activities", alt: "Camping di tepi hutan" },
  { src: hills, cat: "nature", alt: "Bukit senja keemasan" },
  { src: room3, cat: "rooms", alt: "Bungalow ruang baca" },
];

const FILTERS: { id: Cat; label: string }[] = [
  { id: "all", label: "Semua" },
  { id: "rooms", label: "Kamar" },
  { id: "nature", label: "Alam" },
  { id: "activities", label: "Aktivitas" },
];

function HandFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative">
      {children}
      <svg
        viewBox="0 0 400 300"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full pointer-events-none text-terracotta"
      >
        <path
          d="M8 12 Q 100 4 200 8 T 392 14 Q 396 100 390 200 T 388 290 Q 250 296 150 292 T 10 286 Q 6 200 8 100 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          className="animate-draw"
        />
      </svg>
    </div>
  );
}

function GalleryPage() {
  const [filter, setFilter] = useState<Cat>("all");
  const [lightbox, setLightbox] = useState<string | null>(null);
  const visible = PHOTOS.filter((p) => filter === "all" || p.cat === filter);

  return (
    <PageShell>
      <Breadcrumb items={[{ label: "Beranda", to: "/" }, { label: "Galeri" }]} />
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-10">
        <p className="text-xs tracking-[0.3em] uppercase text-terracotta">Galeri</p>
        <h1 className="font-serif-display text-4xl sm:text-5xl mt-2">Earthy tone, dibingkai tangan.</h1>

        <div className="mt-6 flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`px-4 py-2 rounded-full text-sm border transition-colors ${
                filter === f.id
                  ? "bg-terracotta text-primary-foreground border-terracotta"
                  : "bg-card border-border text-foreground/80 hover:border-terracotta"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p, i) => (
            <button
              key={`${p.src}-${i}`}
              onClick={() => setLightbox(p.src)}
              className="text-left group"
              style={{ animation: `grow 0.6s ease ${i * 0.06}s both` }}
            >
              <HandFrame>
                <div className="aspect-[4/3] overflow-hidden m-2">
                  <img
                    src={p.src}
                    alt={p.alt}
                    loading="lazy"
                    width={1280}
                    height={960}
                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                    style={{ filter: "sepia(0.18) saturate(0.95) contrast(1.02)" }}
                  />
                </div>
              </HandFrame>
              <p className="mt-2 text-sm text-muted-foreground px-2">{p.alt}</p>
            </button>
          ))}
        </div>
      </section>

      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-foreground/80 backdrop-blur-sm flex items-center justify-center p-6"
          onClick={() => setLightbox(null)}
          role="dialog"
        >
          <img
            src={lightbox}
            alt="Pratinjau galeri"
            className="max-w-full max-h-[90vh] rounded-lg shadow-2xl"
            style={{ filter: "sepia(0.15)" }}
          />
          <button
            className="absolute top-6 right-6 h-10 w-10 rounded-full bg-cream text-foreground"
            aria-label="Tutup"
          >
            ×
          </button>
        </div>
      )}
    </PageShell>
  );
}