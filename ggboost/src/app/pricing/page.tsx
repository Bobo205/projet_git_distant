import Link from "next/link";

const plans = [
  {
    name: "Free",
    price: "0€",
    period: "/mois",
    features: ["Analyse 2 parties/semaine", "Tableau de bord basique"],
    cta: "Choisir ce plan",
    accent: "border-white/15",
  },
  {
    name: "Pro",
    price: "9,99€",
    period: "/mois",
    features: [
      "Analyses illimitées",
      "IA personnalisée",
      "Conseils détaillés",
    ],
    cta: "Choisir ce plan",
    accent: "ring-2 ring-[rgba(0,240,255,0.4)]",
  },
  {
    name: "Elite",
    price: "19,99€",
    period: "/mois",
    features: [
      "Coaching vocal IA",
      "Génération auto de clips",
      "Export TikTok auto",
    ],
    cta: "Choisir ce plan",
    accent: "ring-2 ring-[rgba(255,0,122,0.4)]",
  },
];

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <header className="text-center">
        <h1 className="display-font text-4xl font-semibold">Tarifs</h1>
        <p className="mt-3 text-white/70">
          Choisis le plan qui matche ton grind.
        </p>
      </header>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {plans.map((p) => (
          <div key={p.name} className={`glass rounded-3xl p-6 ${p.accent}`}>
            <div className="flex items-baseline justify-between">
              <h3 className="text-lg font-semibold text-white">{p.name}</h3>
            </div>
            <div className="mt-4 flex items-end gap-2">
              <span className="text-4xl font-semibold text-white">
                {p.price}
              </span>
              <span className="text-sm text-white/60">{p.period}</span>
            </div>
            <ul className="mt-6 space-y-2 text-sm text-white/80">
              {p.features.map((f) => (
                <li key={f}>• {f}</li>
              ))}
            </ul>
            <Link href="/signup" className="btn-neon mt-6 block text-center">
              {p.cta}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
