export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row justify-between gap-6">
          <div className="max-w-xl">
            <div className="font-bold text-white text-lg mb-2">eCetățean România</div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Concept de interfață pentru explorarea accesului la servicii publice.
              Nu este un portal oficial și nu este conectat la instituții publice.
            </p>
          </div>
          <div className="text-sm text-gray-400 md:text-right">
            <div>Prototip UX/UI • Date demonstrative</div>
            <div className="mt-1">© 2026 — Proiect conceptual</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
