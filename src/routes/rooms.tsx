import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, Breadcrumb } from "@/components/site-layout";
import room1 from "@/assets/room-1.jpg";
import room2 from "@/assets/room-2.jpg";
import room3 from "@/assets/room-3.jpg";

export const Route = createFileRoute("/rooms")({
  head: () => ({
    meta: [
      { title: "Kamar — Red Earth Homestay" },
      { name: "description", content: "Pilihan kamar earthy tone dengan dinding terakota, linen krem, dan tanaman menjalar di Red Earth Homestay Singkawang." },
      { property: "og:title", content: "Kamar — Red Earth Homestay" },
      { property: "og:description", content: "Kamar rustic dengan dinding terakota dan linen lembut." },
    ],
    links: [{ rel: "canonical", href: "/rooms" }],
  }),
  component: RoomsPage,
});

const ROOMS = [
  {
    name: "Kamar Terakota",
    price: "Rp 480.000",
    img: room1,
    facilities: ["Queen bed", "Kamar mandi privat", "Teras kebun", "Sarapan"],
    desc: "Dinding terakota hangat, balok kayu ulin, dan jendela menghadap kebun.",
  },
  {
    name: "Kamar Macrame",
    price: "Rp 620.000",
    img: room2,
    facilities: ["King bed", "Rattan lounge", "AC", "Sarapan + teh sore"],
    desc: "Hiasan macrame, lantai kayu, dan cahaya pagi yang masuk pelan-pelan.",
  },
  {
    name: "Bungalow Kebun",
    price: "Rp 880.000",
    img: room3,
    facilities: ["2 kamar", "Ruang baca", "View hutan", "Sarapan keluarga"],
    desc: "Bungalow terpisah dengan ruang baca dan jendela panorama ke pepohonan.",
  },
];

function RoomsPage() {
  return (
    <PageShell>
      <Breadcrumb items={[{ label: "Beranda", to: "/" }, { label: "Kamar" }]} />
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-10">
        <p className="text-xs tracking-[0.3em] uppercase text-terracotta">Inap</p>
        <h1 className="font-serif-display text-4xl sm:text-5xl mt-2">Kamar & Bungalow</h1>
        <p className="mt-3 text-muted-foreground max-w-2xl">
          Arahkan kursor ke setiap kartu — kabut pagi akan menghilang dan
          memperlihatkan detail ruangan.
        </p>

        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {ROOMS.map((r) => (
            <article key={r.name} className="hand-border bg-card overflow-hidden flex flex-col">
              <div className="fog-card aspect-[4/3] relative">
                <img src={r.img} alt={r.name} width={1280} height={960} loading="lazy" className="w-full h-full object-cover" />
                <div className="fog flex items-end p-4">
                  <p className="text-xs tracking-widest uppercase text-foreground/70">Hover untuk melihat</p>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-baseline justify-between gap-3">
                  <h2 className="font-serif-display text-xl">{r.name}</h2>
                  <p className="text-terracotta font-medium text-sm whitespace-nowrap">{r.price}<span className="text-muted-foreground font-normal">/malam</span></p>
                </div>
                <p className="text-sm text-muted-foreground mt-2">{r.desc}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {r.facilities.map((f) => (
                    <li key={f} className="text-xs px-2.5 py-1 rounded-full bg-muted text-foreground/70 border border-border/60">
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className="mt-5 inline-flex justify-center rounded-full bg-terracotta text-primary-foreground px-5 py-2.5 text-sm font-medium hover:bg-terracotta-deep transition-colors"
                >
                  Pesan
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}