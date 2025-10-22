'use client';
import { useState } from 'react';

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="glass rounded-2xl p-4">
      <div className="text-sm text-white/60">{label}</div>
      <div className="mt-2 text-2xl font-semibold text-white">{value}</div>
    </div>
  );
}

export default function DashboardPage() {
  const [advice] = useState(
    "Ton temps de réaction est en baisse de 12%. Essaie de réduire ta sensibilité de 0.2 pour compenser."
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid gap-6 lg:grid-cols-[260px,1fr]">
        {/* Sidebar */}
        <aside className="glass hidden rounded-2xl p-4 lg:block">
          <nav className="space-y-2 text-sm">
            {['Accueil','Mes Parties','Stats','Coach IA','Highlights','Paramètres'].map(i => (
              <div key={i} className="cursor-pointer rounded-xl px-3 py-2 text-white/80 hover:bg-white/5">{i}</div>
            ))}
          </nav>
        </aside>

        {/* Main */}
        <main className="space-y-6">
          <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard label="Winrate" value="54%" />
            <StatCard label="Temps de réaction" value="220ms" />
            <StatCard label="K/D ratio" value="1.34" />
            <StatCard label="Heures/semaine" value="18h" />
          </section>

          {/* Radar chart placeholder */}
          <section className="grid gap-6 lg:grid-cols-2">
            <div className="glass rounded-2xl p-4">
              <h3 className="text-white">Performance globale</h3>
              <div className="mt-3 aspect-square w-full rounded-xl border border-white/10 bg-black/50">
                <div className="flex h-full items-center justify-center text-white/50">Radar chart</div>
              </div>
            </div>

            <div className="glass rounded-2xl p-4">
              <h3 className="text-white">Conseils IA</h3>
              <p className="mt-2 text-sm text-white/70">{advice}</p>
            </div>
          </section>

          {/* Uploader */}
          <section className="glass rounded-2xl p-4">
            <h3 className="text-white">Uploader un replay</h3>
            <div className="mt-3 flex items-center justify-center rounded-xl border border-dashed border-[rgba(0,240,255,0.4)] bg-black/40 p-10 text-white/60">
              Drag & drop ta vidéo ici (mock)
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
