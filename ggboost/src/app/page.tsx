import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="relative">
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h1 className="display-font text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Ton coach <span className="text-gradient">IA</span> pour devenir un
              <br /> gamer de légende.
            </h1>
            <p className="mt-6 max-w-xl text-base text-white/70 sm:text-lg">
              Analyse ton gameplay, booste tes skills et génère des clips
              automatiquement. Tout est simple, fun et orienté performance.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/dashboard" className="btn-neon">
                Analyser ma partie
              </Link>
              <Link href="#demo" className="btn-outline">
                Voir une démo
              </Link>
            </div>
          </div>
          <div className="relative h-[360px] w-full">
            <div className="glass absolute inset-0 rounded-3xl p-4">
              <div className="relative flex h-full items-center justify-center rounded-2xl border border-white/10 bg-black/50">
                <Image
                  src="/window.svg"
                  alt="Mock analysis HUD"
                  width={800}
                  height={600}
                  className="opacity-90"
                  priority
                />
                <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-white/10" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Analyse IA de ton gameplay",
              desc: "Replays analysés automatiquement: temps de réaction, précision, positionnement.",
              icon: "/globe.svg",
            },
            {
              title: "Rapports et conseils",
              desc: "Recommandations personnalisées selon ton profil et tes matchs récents.",
              icon: "/file.svg",
            },
            {
              title: "Clips stylés",
              desc: "Highlights auto prêts pour TikTok, Insta ou YouTube.",
              icon: "/vercel.svg",
            },
          ].map((f) => (
            <div key={f.title} className="glass rounded-3xl p-6">
              <div className="flex items-center gap-3">
                <Image src={f.icon} alt="" width={28} height={28} />
                <h3 className="text-lg font-semibold text-white">{f.title}</h3>
              </div>
              <p className="mt-3 text-sm text-white/70">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Demo video placeholder */}
      <section id="demo" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="glass rounded-3xl p-3">
          <div className="aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-black/60">
            <div className="flex h-full items-center justify-center text-white/50">
              Démo vidéo — à intégrer
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[
            {
              quote:
                "GGBoost m’a permis de monter Immortal en 2 semaines.",
              author: "@Nexus",
            },
            {
              quote:
                "Je comprends enfin mes erreurs sans passer 10h sur mes replays.",
              author: "@Lynx",
            },
            {
              quote: "Les clips auto sont parfaits pour TikTok.",
              author: "@Kai",
            },
          ].map((t) => (
            <figure key={t.author} className="glass rounded-3xl p-6">
              <blockquote className="text-white">“{t.quote}”</blockquote>
              <figcaption className="mt-4 text-sm text-white/70">
                {t.author}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}
