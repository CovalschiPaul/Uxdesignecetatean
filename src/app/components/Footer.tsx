import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">e</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-white text-lg leading-none">
                  eCetățean
                </span>
                <span className="text-xs text-gray-400">România</span>
              </div>
            </div>
            <p className="text-sm text-gray-400 mb-4">
              Platforma digitală pentru accesul cetățenilor la serviciile publice din România.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-9 h-9 rounded-lg bg-gray-800 hover:bg-blue-600 flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-lg bg-gray-800 hover:bg-blue-600 flex items-center justify-center transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-lg bg-gray-800 hover:bg-blue-600 flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-lg bg-gray-800 hover:bg-blue-600 flex items-center justify-center transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Services Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Servicii</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Carte de Identitate
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Pașaport
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Permis Auto
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Taxe și Impozite
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Certificate
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Sesizări
                </a>
              </li>
            </ul>
          </div>

          {/* Information Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Informații</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Despre Platformă
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Cum Funcționează
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Întrebări Frecvente
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Ghid Utilizator
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Termeni și Condiții
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Confidențialitate GDPR
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-white mb-4">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-blue-500 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-white">Suport Cetățeni</div>
                  <a href="tel:+40800123456" className="hover:text-white transition-colors">
                    0800 123 456
                  </a>
                  <div className="text-xs text-gray-500 mt-1">Luni - Vineri, 08:00 - 20:00</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-blue-500 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-white">Email</div>
                  <a
                    href="mailto:contact@ecetatean.ro"
                    className="hover:text-white transition-colors"
                  >
                    contact@ecetatean.ro
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-blue-500 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-white">Adresă</div>
                  <div>Piața Victoriei nr. 1</div>
                  <div>București, România</div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-500">
              © 2026 eCetățean România. Toate drepturile rezervate.
            </p>
            <div className="flex flex-wrap gap-6 text-sm">
              <a href="#" className="hover:text-white transition-colors">
                Accesibilitate
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Declarație de Confidențialitate
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Cookies
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Hartă Site
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
