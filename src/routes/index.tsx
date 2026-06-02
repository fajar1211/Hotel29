import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/site-layout";
import heroWall from "@/assets/hero-wall.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Red Earth Homestay — Homestay Alami dengan Nuansa Rustic di Singkawang" },
      { name: "description", content: "Homestay natural dengan dinding terakota merah, tanaman hijau menjalar, dan suasana hangat pedesaan. Cocok untuk pecinta alam." },
      { property: "og:title", content: "Red Earth Homestay — Singkawang" },
      { property: "og:description", content: "Homestay rustic dengan dinding terakota dan tanaman menjalar di Singkawang." },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Cloud({ delay = 0, top = "10%", scale = 1 }: { delay?: number; top?: string; scale?: number }) {
  return (
    <svg
      viewBox="0 0 120 50"
      className="absolute opacity-70 text-cream animate-drift"
      style={{ top, animationDelay: `-${delay}s`, width: `${140 * scale}px` }}
      fill="currentColor"
      aria-hidden
    >
      <ellipse cx="35" cy="30" rx="22" ry="14" />
      <ellipse cx="60" cy="22" rx="26" ry="18" />
      <ellipse cx="88" cy="30" rx="22" ry="14" />
    </svg>
  );
}

function VineLeaf({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 90" className={className} aria-hidden>
      <path d="M30 0 C 30 30, 30 60, 30 90" stroke="oklch(0.45 0.13 40)" strokeWidth="2" fill="none" />
      <g className="origin-top animate-sway">
        <ellipse cx="22" cy="18" rx="8" ry="5" fill="oklch(0.55 0.12 150)" transform="rotate(-30 22 18)" />
      </g>
      <g style={{ animation: "sway 6s ease-in-out -1s infinite", transformOrigin: "top" }}>
        <ellipse cx="40" cy="34" rx="9" ry="6" fill="oklch(0.6 0.13 145)" transform="rotate(35 40 34)" />
      </g>
      <g style={{ animation: "sway 6s ease-in-out -2s infinite", transformOrigin: "top" }}>
        <ellipse cx="20" cy="52" rx="8" ry="5" fill="oklch(0.5 0.11 150)" transform="rotate(-40 20 52)" />
      </g>
      <g style={{ animation: "sway 6s ease-in-out -3s infinite", transformOrigin: "top" }}>
        <ellipse cx="42" cy="72" rx="10" ry="6" fill="oklch(0.58 0.13 148)" transform="rotate(30 42 72)" />
      </g>
    </svg>
  );
}

function Index() {
  return (
    <PageShell>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroWall} alt="Dinding bata merah dengan tanaman menjalar" width={1920} height={1080} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-foreground/30 via-foreground/20 to-linen" />
        </div>
        {/* Drifting clouds */}
        <Cloud top="12%" delay={0} scale={0.9} />
        <Cloud top="22%" delay={25} scale={1.2} />
        <Cloud top="8%" delay={50} scale={0.7} />

        {/* Swaying vines */}
        <div className="absolute top-0 left-6 hidden md:block opacity-90">
          <VineLeaf className="h-64 w-16" />
        </div>
        <div className="absolute top-0 right-10 hidden md:block opacity-90">
          <VineLeaf className="h-72 w-16" />
        </div>

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-20 sm:pt-28 pb-32 sm:pb-44">
          <span className="inline-block text-xs tracking-[0.3em] uppercase text-white/90 bg-terracotta-deep/70 px-3 py-1 rounded-full">
            Singkawang · Kalimantan Barat
          </span>
          <h1 className="mt-5 font-serif-display text-4xl sm:text-6xl lg:text-7xl text-white max-w-3xl leading-[1.05]">
            Tidur di pelukan
            <span className="block italic text-white/90">tanah merah</span>
          </h1>
          <p className="mt-5 max-w-xl text-cream/90 text-base sm:text-lg">
            Homestay rustic dengan dinding terakota, tanaman menjalar, dan
            udara hutan yang membuat napas terasa kembali utuh.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/rooms"
              className="inline-flex items-center gap-2 rounded-full bg-terracotta text-primary-foreground px-6 py-3 text-sm font-medium hover:bg-terracotta-deep transition-colors shadow-lg"
            >
              Lihat Kamar →
            </Link>
            <Link
              to="/nature"
              className="inline-flex items-center gap-2 rounded-full bg-cream/95 text-foreground px-6 py-3 text-sm font-medium hover:bg-cream transition-colors"
            >
              Jelajah Alam
            </Link>
          </div>
        </div>
      </section>

      {/* Welcome */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20 grid md:grid-cols-[1fr_2fr] gap-10 items-center">
        <div className="flex justify-center">
          <svg viewBox="0 0 200 240" className="w-48 h-60" aria-hidden>
            <path d="M100 230 L100 80" stroke="oklch(0.45 0.13 40)" strokeWidth="3" fill="none" />
            {[0, 1, 2, 3, 4].map((i) => (
              <g
                key={i}
                style={{
                  transformOrigin: `100px ${200 - i * 36}px`,
                  animation: `grow 0.9s cubic-bezier(.2,.7,.3,1) ${i * 0.25}s both`,
                }}
              >
                <ellipse
                  cx={i % 2 === 0 ? 70 : 130}
                  cy={200 - i * 36}
                  rx="28"
                  ry="14"
                  fill={i % 2 === 0 ? "oklch(0.55 0.12 150)" : "oklch(0.62 0.13 145)"}
                  transform={`rotate(${i % 2 === 0 ? -25 : 25} ${i % 2 === 0 ? 70 : 130} ${200 - i * 36})`}
                />
              </g>
            ))}
          </svg>
        </div>
        <div>
          <p className="text-xs tracking-[0.3em] uppercase text-terracotta mb-3">Selamat Datang</p>
          <h2 className="font-serif-display text-3xl sm:text-4xl text-foreground">
            Rumah kecil dari <span className="hand-underline">tanah & daun</span>.
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Red Earth Homestay dibangun perlahan dari bata merah lokal dan kayu
            ulin tua. Setiap dinding masih menyimpan jejak tangan yang
            membuatnya — hangat, tidak sempurna, dan justru karena itu terasa
            hidup. Kami percaya istirahat terbaik datang ketika kota terasa
            jauh dan hutan terasa dekat.
          </p>
          <ul className="mt-6 grid sm:grid-cols-3 gap-4 text-sm">
            {[
              { t: "8 Kamar", d: "Terakota & linen" },
              { t: "2 ha Kebun", d: "Sayur & rempah" },
              { t: "5 menit", d: "Ke sungai jernih" },
            ].map((f) => (
              <li key={f.t} className="hand-border bg-card p-4">
                <p className="font-serif-display text-xl text-terracotta">{f.t}</p>
                <p className="text-muted-foreground">{f.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </PageShell>
  );
}
