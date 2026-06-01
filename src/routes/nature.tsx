import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Breadcrumb } from "@/components/site-layout";

export const Route = createFileRoute("/nature")({
  head: () => ({
    meta: [
      { title: "Alam Sekitar — Red Earth Homestay" },
      { name: "description", content: "Hutan, sungai, dan bukit di sekitar Red Earth Homestay Singkawang. Spot alam terbaik untuk pecinta ketenangan." },
      { property: "og:title", content: "Alam Sekitar — Red Earth Homestay" },
      { property: "og:description", content: "Jelajah hutan, sungai, dan bukit di sekitar homestay." },
    ],
    links: [{ rel: "canonical", href: "/nature" }],
  }),
  component: NaturePage,
});

const SPOTS = [
  { name: "Hutan Tanah Merah", dist: "5 menit jalan kaki", desc: "Trek tanah merah lembap dengan pakis raksasa dan kicau pagi." },
  { name: "Sungai Jernih", dist: "12 menit", desc: "Air dingin, batu besar, dan kolam alami untuk berendam." },
  { name: "Bukit Senja", dist: "30 menit", desc: "Pemandangan lembah saat matahari turun keemasan." },
  { name: "Kebun Rempah", dist: "Di kompleks", desc: "Serai, kunyit, kemangi — petik untuk dapur kami." },
];

function GrowingPlant() {
  return (
    <svg viewBox="0 0 240 320" className="w-full max-w-sm" aria-hidden>
      {/* pot */}
      <path d="M70 280 L170 280 L160 318 L80 318 Z" fill="oklch(0.45 0.13 40)" />
      <ellipse cx="120" cy="280" rx="50" ry="6" fill="oklch(0.35 0.1 35)" />
      {/* stem */}
      <path d="M120 280 Q 122 220 118 160 Q 114 100 122 30" stroke="oklch(0.45 0.13 40)" strokeWidth="3" fill="none" />
      {/* leaves grow */}
      {[
        { x: 95, y: 250, r: -25, d: 0 },
        { x: 150, y: 220, r: 30, d: 0.3 },
        { x: 92, y: 185, r: -35, d: 0.6 },
        { x: 152, y: 150, r: 30, d: 0.9 },
        { x: 96, y: 115, r: -28, d: 1.2 },
        { x: 150, y: 80, r: 32, d: 1.5 },
        { x: 122, y: 38, r: 0, d: 1.8 },
      ].map((l, i) => (
        <g
          key={i}
          style={{
            transformOrigin: `${l.x}px ${l.y}px`,
            animation: `grow 0.9s cubic-bezier(.2,.7,.3,1) ${l.d}s both`,
          }}
        >
          <ellipse
            cx={l.x}
            cy={l.y}
            rx="22"
            ry="11"
            fill={i % 2 === 0 ? "oklch(0.55 0.12 150)" : "oklch(0.62 0.13 145)"}
            transform={`rotate(${l.r} ${l.x} ${l.y})`}
          />
        </g>
      ))}
    </svg>
  );
}

function LeafBullet() {
  return (
    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-secondary/30 text-leaf shrink-0">
      <svg viewBox="0 0 24 24" className="h-4 w-4 animate-leaf-bounce" fill="currentColor">
        <path d="M3 21 C 7 13, 13 7, 21 3 C 21 11, 17 19, 9 21 C 7 21, 5 21, 3 21Z" />
      </svg>
    </span>
  );
}

function NaturePage() {
  return (
    <PageShell>
      <Breadcrumb items={[{ label: "Beranda", to: "/" }, { label: "Alam" }]} />
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-10 grid lg:grid-cols-2 gap-12 items-center">
        <div className="flex justify-center">
          <GrowingPlant />
        </div>
        <div>
          <p className="text-xs tracking-[0.3em] uppercase text-terracotta">Alam Sekitar</p>
          <h1 className="font-serif-display text-4xl sm:text-5xl mt-2">
            Hutan, sungai, dan <span className="hand-underline">bukit senja</span>.
          </h1>
          <p className="mt-4 text-muted-foreground max-w-xl">
            Begitu keluar dari pintu kayu, kompleks kami langsung menyatu
            dengan hutan kecil. Berikut tempat yang sering didatangi tamu.
          </p>
          <ul className="mt-8 space-y-5">
            {SPOTS.map((s, i) => (
              <li
                key={s.name}
                className="flex items-start gap-4"
                style={{ animation: `grow 0.7s cubic-bezier(.2,.7,.3,1) ${i * 0.15}s both`, transformOrigin: "left center" }}
              >
                <LeafBullet />
                <div>
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <h3 className="font-serif-display text-lg">{s.name}</h3>
                    <span className="text-xs text-terracotta">{s.dist}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-0.5">{s.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </PageShell>
  );
}