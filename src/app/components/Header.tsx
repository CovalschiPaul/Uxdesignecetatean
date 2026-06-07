import { Menu, X, User, Bell } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">e</span>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-gray-900 text-lg leading-none">
                eCetățean
              </span>
              <span className="text-xs text-gray-600">România</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a
              href="#servicii"
              className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors"
            >
              Servicii
            </a>
            <a
              href="#despre"
              className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors"
            >
              Despre
            </a>
            <a
              href="#asistenta"
              className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors"
            >
              Asistență
            </a>
            <a
              href="#contact"
              className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors"
            >
              Contact
            </a>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              <span className="sr-only">Notificări</span>
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </Button>
            <Button variant="outline" className="gap-2">
              <User className="h-4 w-4" />
              Contul Meu
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-gray-700"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col gap-4">
              <a
                href="#servicii"
                className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors"
              >
                Servicii
              </a>
              <a
                href="#despre"
                className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors"
              >
                Despre
              </a>
              <a
                href="#asistenta"
                className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors"
              >
                Asistență
              </a>
              <a
                href="#contact"
                className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors"
              >
                Contact
              </a>
              <div className="pt-4 border-t border-gray-200 flex flex-col gap-2">
                <Button variant="outline" className="gap-2 justify-center">
                  <Bell className="h-4 w-4" />
                  Notificări
                </Button>
                <Button variant="outline" className="gap-2 justify-center">
                  <User className="h-4 w-4" />
                  Contul Meu
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
