import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Breadcrumb } from "@/components/site-layout";

export const Route = createFileRoute("/activities")({
  head: () => ({
    meta: [
      { title: "Aktivitas — Red Earth Homestay" },
      { name: "description", content: "Hiking, bird watching, fotografi alam, dan camping di sekitar Red Earth Homestay Singkawang." },
      { property: "og:title", content: "Aktivitas — Red Earth Homestay" },
      { property: "og:description", content: "Aktivitas alam: hiking, bird watching, fotografi, camping." },
    ],
    links: [{ rel: "canonical", href: "/activities" }],
  }),
  component: ActivitiesPage,
});

const ACTIVITIES = [
  {
    title: "Hiking",
    desc: "Trek 2-5 km menyusuri tanah merah, jembatan kayu, dan pohon-pohon tua.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 42 L 18 22 L 26 32 L 36 14 L 42 42 Z" />
        <circle cx="32" cy="10" r="3" />
      </svg>
    ),
  },
  {
    title: "Bird Watching",
    desc: "Pagi-pagi sekali, dengan teh hangat dan teropong, hitung kicau yang lewat.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 30 C 16 18, 28 18, 36 26 L 42 22 L 38 32 C 36 38, 28 42, 20 40 C 14 38, 10 34, 8 30 Z" />
        <circle cx="30" cy="26" r="1.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: "Fotografi Alam",
    desc: "Cahaya golden hour menabrak tembok terakota — momen yang sayang dilewatkan.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="6" y="14" width="36" height="26" rx="3" />
        <path d="M16 14 L 20 8 L 28 8 L 32 14" />
        <circle cx="24" cy="27" r="7" />
      </svg>
    ),
  },
  {
    title: "Camping",
    desc: "Tenda di kebun belakang, api unggun, dan jagung bakar saat malam turun.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 40 L 24 8 L 42 40 Z" />
        <path d="M24 8 L 24 40" />
        <path d="M18 40 L 24 32 L 30 40" />
      </svg>
    ),
  },
];

function ActivitiesPage() {
  return (
    <PageShell>
      <Breadcrumb items={[{ label: "Beranda", to: "/" }, { label: "Aktivitas" }]} />
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-10">
        <p className="text-xs tracking-[0.3em] uppercase text-terracotta">Aktivitas</p>
        <h1 className="font-serif-display text-4xl sm:text-5xl mt-2">
          Sehari penuh di <span className="hand-underline">alam terbuka</span>.
        </h1>
        <p className="mt-3 text-muted-foreground max-w-2xl">
          Arahkan kursor ke setiap aktivitas untuk membaca cerita lebih lengkap.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ACTIVITIES.map((a, i) => (
            <article
              key={a.title}
              className="group hand-border bg-card p-6 flex flex-col items-center text-center relative overflow-hidden"
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <div
                className="h-16 w-16 text-terracotta animate-leaf-bounce"
                style={{ animationDelay: `${i * 0.2}s` }}
              >
                {a.icon}
              </div>
              <h2 className="font-serif-display text-xl mt-4">{a.title}</h2>
              <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-out w-full">
                <p className="text-sm text-muted-foreground overflow-hidden">
                  <span className="block pt-3">{a.desc}</span>
                </p>
              </div>
              <span className="mt-3 text-xs text-terracotta opacity-70 group-hover:opacity-0 transition-opacity">
                hover untuk detail
              </span>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}