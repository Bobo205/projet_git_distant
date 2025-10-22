import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/30">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h4 className="display-font text-gradient text-lg">GGBoost</h4>
            <p className="mt-2 text-sm text-white/70">
              Made by gamers, for gamers.
            </p>
          </div>
          <div>
            <h5 className="text-sm font-semibold text-white">Produit</h5>
            <ul className="mt-3 space-y-2 text-sm text-white/70">
              <li>
                <Link href="/" className="hover:text-white">Fonctionnalités</Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-white">Prix</Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-white">FAQ</Link>
              </li>
            </ul>
          </div>
          <div>
            <h5 className="text-sm font-semibold text-white">Communauté</h5>
            <ul className="mt-3 space-y-2 text-sm text-white/70">
              <li>
                <a href="#" className="hover:text-white">Discord</a>
              </li>
              <li>
                <a href="#" className="hover:text-white">Twitch</a>
              </li>
              <li>
                <a href="#" className="hover:text-white">YouTube</a>
              </li>
            </ul>
          </div>
          <div>
            <h5 className="text-sm font-semibold text-white">Légal</h5>
            <ul className="mt-3 space-y-2 text-sm text-white/70">
              <li>
                <a href="#" className="hover:text-white">CGU</a>
              </li>
              <li>
                <a href="#" className="hover:text-white">Confidentialité</a>
              </li>
              <li>
                <a href="#" className="hover:text-white">Contact</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-white/10 pt-6 text-xs text-white/50">
          © {new Date().getFullYear()} GGBoost. Tous droits réservés.
        </div>
      </div>
    </footer>
  );
}
