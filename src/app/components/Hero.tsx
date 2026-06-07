import { Search } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

export function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
        <div className="max-w-3xl mx-auto text-center">
          {/* Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Toate serviciile publice într-un singur loc
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            Accesează servicii guvernamentale online, programează întâlniri, plătește taxe și
            solicită documente oficial, simplu și rapid.
          </p>

          {/* Search Bar */}
          <div className="relative max-w-2xl mx-auto">
            <div className="relative flex items-center bg-white rounded-2xl shadow-2xl overflow-hidden">
              <Search className="absolute left-6 h-6 w-6 text-gray-400 pointer-events-none" />
              <Input
                type="text"
                placeholder="Cu ce te putem ajuta astăzi?"
                className="w-full pl-16 pr-4 py-6 text-lg text-gray-900 border-0 focus-visible:ring-0 focus-visible:ring-offset-0 placeholder:text-gray-400"
              />
              <Button
                size="lg"
                className="m-1.5 bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 rounded-xl"
              >
                Caută
              </Button>
            </div>

            {/* Popular Searches */}
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              <span className="text-sm text-blue-100">Căutări populare:</span>
              <button className="text-sm text-white hover:underline font-medium">
                Programare pașaport
              </button>
              <span className="text-blue-300">•</span>
              <button className="text-sm text-white hover:underline font-medium">
                Plată taxe
              </button>
              <span className="text-blue-300">•</span>
              <button className="text-sm text-white hover:underline font-medium">
                Certificat naștere
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
