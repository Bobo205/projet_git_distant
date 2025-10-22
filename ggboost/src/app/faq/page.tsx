'use client';
import { useState } from 'react';

const items = [
  { q: "Comment fonctionne l'analyse IA ?", a: "Nous traitons tes replays (vidéo/API) pour extraire des métriques clés: temps de réaction, précision, positionnement, erreurs fréquentes." },
  { q: 'Quels jeux sont supportés ?', a: "Valorant, CS2, LoL et Fortnite en priorité. D'autres arrivent." },
  { q: 'Puis-je annuler à tout moment ?', a: "Oui, l'abonnement est sans engagement." },
];

export default function FAQPage() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <header className="text-center">
        <h1 className="display-font text-4xl font-semibold">FAQ</h1>
        <p className="mt-3 text-white/70">Besoin d'aide ? On a les réponses.</p>
      </header>
      <div className="mt-8 divide-y divide-white/10 rounded-2xl border border-white/10">
        {items.map((it, i) => {
          const isOpen = open === i;
          return (
            <div key={it.q}>
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between px-4 py-4 text-left hover:bg-white/5"
              >
                <span className="font-medium text-white">{it.q}</span>
                <span className="text-white/60">{isOpen ? '-' : '+'}</span>
              </button>
              {isOpen && (
                <div className="px-4 pb-4 text-white/70">{it.a}</div>
              )}
            </div>
          );
        })}
      </div>

      <form className="mt-12 glass space-y-4 rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-white">Contact</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <input placeholder="Nom" className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none placeholder:text-white/40 focus:border-[rgba(0,240,255,0.5)]" />
          <input type="email" placeholder="Email" className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none placeholder:text-white/40 focus:border-[rgba(0,240,255,0.5)]" />
        </div>
        <textarea placeholder="Message" rows={5} className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none placeholder:text-white/40 focus:border-[rgba(0,240,255,0.5)]" />
        <button className="btn-neon" type="button">Envoyer</button>
      </form>
    </div>
  );
}
