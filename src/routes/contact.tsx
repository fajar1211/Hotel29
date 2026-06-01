import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Breadcrumb } from "@/components/site-layout";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Kontak — Red Earth Homestay" },
      { name: "description", content: "Hubungi Red Earth Homestay Singkawang. WhatsApp, form booking, dan lokasi di tepi hutan tanah merah." },
      { property: "og:title", content: "Kontak — Red Earth Homestay" },
      { property: "og:description", content: "Form booking, WhatsApp, dan lokasi homestay rustic di Singkawang." },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <PageShell>
      <Breadcrumb items={[{ label: "Beranda", to: "/" }, { label: "Kontak" }]} />
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-10">
        <p className="text-xs tracking-[0.3em] uppercase text-terracotta">Kontak</p>
        <h1 className="font-serif-display text-4xl sm:text-5xl mt-2">Mampir, atau pesan kamar.</h1>

        <div className="mt-10 grid lg:grid-cols-[1.1fr_1fr] gap-10">
          {/* Form */}
          <form
            onSubmit={(e) => { e.preventDefault(); setSent(true); }}
            className="hand-border bg-card p-6 sm:p-8 space-y-5"
          >
            <h2 className="font-serif-display text-2xl">Form Booking</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <label className="block">
                <span className="text-sm text-foreground/80">Nama</span>
                <input required className="mt-1 w-full rounded-md bg-background border border-input px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
              </label>
              <label className="block">
                <span className="text-sm text-foreground/80">No. WhatsApp</span>
                <input required className="mt-1 w-full rounded-md bg-background border border-input px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
              </label>
              <label className="block">
                <span className="text-sm text-foreground/80">Check-in</span>
                <input type="date" required className="mt-1 w-full rounded-md bg-background border border-input px-3 py-2 text-sm" />
              </label>
              <label className="block">
                <span className="text-sm text-foreground/80">Check-out</span>
                <input type="date" required className="mt-1 w-full rounded-md bg-background border border-input px-3 py-2 text-sm" />
              </label>
            </div>
            <label className="block">
              <span className="text-sm text-foreground/80">Pesan / permintaan khusus</span>
              <textarea rows={4} className="mt-1 w-full rounded-md bg-background border border-input px-3 py-2 text-sm" placeholder="Saya datang berdua, suka kopi pagi…" />
            </label>
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-full bg-terracotta text-primary-foreground px-6 py-2.5 text-sm font-medium hover:bg-terracotta-deep transition-colors"
            >
              Kirim Permintaan
            </button>
            {sent && (
              <p className="text-sm text-leaf">Terima kasih — kami akan balas via WhatsApp dalam 1×24 jam.</p>
            )}
          </form>

          {/* Info + WA */}
          <div className="space-y-6">
            <div className="hand-border bg-card p-6">
              <h2 className="font-serif-display text-2xl">Hubungi langsung</h2>
              <a
                href="https://wa.me/6281234567890"
                className="mt-4 inline-flex items-center gap-3 rounded-full bg-sage/30 px-5 py-3 text-foreground hover:bg-sage/50 transition-colors"
              >
                <span className="relative flex h-3 w-3">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-terracotta animate-warm-pulse" />
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-terracotta" />
                </span>
                <span className="font-medium">+62 812-3456-7890</span>
              </a>
              <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                <li><span className="text-foreground/80">Alamat:</span> Jl. Bukit Tanah Merah No. 12, Singkawang, Kalimantan Barat 79100</li>
                <li><span className="text-foreground/80">Email:</span> halo@redearth.id</li>
                <li><span className="text-foreground/80">Check-in:</span> 14.00 · Check-out: 12.00</li>
              </ul>
            </div>

            <div className="hand-border overflow-hidden bg-card">
              <iframe
                title="Lokasi Red Earth Homestay"
                src="https://www.google.com/maps?q=Singkawang,Kalimantan+Barat&output=embed"
                className="w-full h-72 border-0"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}