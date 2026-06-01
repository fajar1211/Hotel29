import { Link, useRouterState } from "@tanstack/react-router";
import type { ReactNode } from "react";

const NAV = [
  { to: "/", label: "Beranda" },
  { to: "/rooms", label: "Kamar" },
  { to: "/nature", label: "Alam" },
  { to: "/gallery", label: "Galeri" },
  { to: "/activities", label: "Aktivitas" },
  { to: "/contact", label: "Kontak" },
] as const;

function LeafIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      <path d="M4 28 C 10 18, 18 10, 28 4 C 28 14, 22 24, 12 28 C 10 28, 6 28, 4 28 Z" fill="currentColor" fillOpacity="0.18" />
      <path d="M6 26 C 12 20, 20 12, 26 8" />
    </svg>
  );
}

export function Header() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <header className="sticky top-0 z-40 bg-linen/85 backdrop-blur-md border-b border-border/60">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-2.5 group">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-terracotta text-primary-foreground shadow-sm">
            <LeafIcon className="h-5 w-5 animate-sway" />
          </span>
          <span className="font-serif-display text-lg sm:text-xl text-foreground leading-tight">
            Red Earth <span className="text-terracotta">Homestay</span>
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-1">
          {NAV.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`px-3 py-2 text-sm rounded-md transition-colors ${
                  active
                    ? "text-terracotta hand-underline"
                    : "text-foreground/80 hover:text-terracotta"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <Link
          to="/contact"
          className="hidden sm:inline-flex items-center rounded-full bg-terracotta text-primary-foreground px-4 py-2 text-sm font-medium hover:bg-terracotta-deep transition-colors shadow-sm"
        >
          Pesan Sekarang
        </Link>
      </div>
      {/* mobile nav */}
      <nav className="md:hidden flex overflow-x-auto gap-1 px-4 pb-2 -mt-1">
        {NAV.map((item) => {
          const active = pathname === item.to;
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`shrink-0 px-3 py-1.5 text-xs rounded-full border ${
                active
                  ? "bg-terracotta text-primary-foreground border-terracotta"
                  : "border-border text-foreground/80"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}

export function Breadcrumb({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="max-w-7xl mx-auto px-5 sm:px-8 pt-6 text-sm text-muted-foreground">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((it, i) => (
          <li key={i} className="flex items-center gap-1.5">
            {it.to ? (
              <Link to={it.to} className="hover:text-terracotta">{it.label}</Link>
            ) : (
              <span className="text-foreground/80">{it.label}</span>
            )}
            {i < items.length - 1 && <span className="text-border">›</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="mt-24 bg-linen border-t border-border/60">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12">
        {/* hand-drawn divider */}
        <svg viewBox="0 0 800 24" className="w-full h-6 mb-8 text-terracotta" preserveAspectRatio="none">
          <path
            d="M2 12 Q 60 2, 120 12 T 240 12 T 360 12 T 480 12 T 600 12 T 720 12 T 798 12"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="animate-draw"
          />
        </svg>
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <LeafIcon className="h-6 w-6 text-terracotta animate-sway" />
              <h3 className="font-serif-display text-xl">Red Earth Homestay</h3>
            </div>
            <p className="text-sm text-muted-foreground max-w-md">
              Beristirahat di pelukan tanah merah Singkawang. Dinding terakota,
              tanaman menjalar, dan suara alam yang tidak pernah berhenti.
            </p>
          </div>
          <div>
            <h4 className="font-serif-display text-base mb-3 text-foreground">Jelajah</h4>
            <ul className="space-y-1.5 text-sm">
              {NAV.map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className="text-muted-foreground hover:text-terracotta">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-serif-display text-base mb-3 text-foreground">Kontak</h4>
            <ul className="space-y-1.5 text-sm text-muted-foreground">
              <li>Jl. Bukit Tanah Merah No. 12</li>
              <li>Singkawang, Kalimantan Barat</li>
              <li>WhatsApp: +62 812-3456-7890</li>
              <li>halo@redearth.id</li>
            </ul>
          </div>
        </div>
        <p className="text-xs text-muted-foreground mt-10 pt-6 border-t border-border/60">
          © {new Date().getFullYear()} Red Earth Homestay · Dibuat dengan tanah, daun & cahaya pagi.
        </p>
      </div>
    </footer>
  );
}

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-linen">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}