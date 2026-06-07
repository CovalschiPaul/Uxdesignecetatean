import {
  CreditCard,
  FileText,
  Car,
  Wallet,
  ScrollText,
  MessageSquareWarning,
} from "lucide-react";
import { Card } from "./ui/card";

const services = [
  {
    id: 1,
    title: "Carte de Identitate",
    description: "Solicită sau reînnoiește cartea de identitate online",
    icon: CreditCard,
    color: "from-blue-500 to-blue-600",
  },
  {
    id: 2,
    title: "Pașaport",
    description: "Programează-te pentru obținerea pașaportului",
    icon: FileText,
    color: "from-indigo-500 to-indigo-600",
  },
  {
    id: 3,
    title: "Permis Auto",
    description: "Cereri pentru permis de conducere și înmatriculări",
    icon: Car,
    color: "from-violet-500 to-violet-600",
  },
  {
    id: 4,
    title: "Taxe și Impozite",
    description: "Plătește taxele locale și impozitele online",
    icon: Wallet,
    color: "from-purple-500 to-purple-600",
  },
  {
    id: 5,
    title: "Certificate",
    description: "Solicită certificate de naștere, căsătorie, deces",
    icon: ScrollText,
    color: "from-fuchsia-500 to-fuchsia-600",
  },
  {
    id: 6,
    title: "Sesizări",
    description: "Raportează probleme locale și urmărește progresul",
    icon: MessageSquareWarning,
    color: "from-pink-500 to-pink-600",
  },
];

export function QuickServices() {
  return (
    <section className="py-16 sm:py-20 bg-gray-50" id="servicii">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Servicii Rapide
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Acces rapid la cele mai folosite servicii publice
          </p>
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Card
                key={service.id}
                className="group relative overflow-hidden bg-white hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-200 hover:border-blue-200 rounded-2xl"
              >
                <div className="p-6">
                  {/* Icon */}
                  <div
                    className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className="h-7 w-7 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Hover Arrow */}
                  <div className="mt-4 flex items-center text-blue-600 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                    Accesează serviciul
                    <svg
                      className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                </div>

                {/* Gradient Border Effect on Hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/0 to-blue-600/0 group-hover:from-blue-600/5 group-hover:to-purple-600/5 transition-all duration-300 rounded-2xl pointer-events-none"></div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
