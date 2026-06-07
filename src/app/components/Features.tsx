import { Calendar, FileCheck, CreditCard, Search } from "lucide-react";

const features = [
  {
    id: 1,
    title: "Programări Online",
    description:
      "Programează-te pentru orice serviciu public fără cozi și așteptare. Alege data și ora care ți se potrivesc.",
    icon: Calendar,
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    id: 2,
    title: "Documente Digitale",
    description:
      "Accesează și descarcă toate documentele tale oficial într-un singur loc, disponibile oricând ai nevoie.",
    icon: FileCheck,
    gradient: "from-violet-500 to-purple-500",
  },
  {
    id: 3,
    title: "Plăți Online",
    description:
      "Plătește taxe, impozite și alte servicii guvernamentale rapid și securizat, cu cardul sau transfer bancar.",
    icon: CreditCard,
    gradient: "from-pink-500 to-rose-500",
  },
  {
    id: 4,
    title: "Urmărirea Cererilor",
    description:
      "Monitorizează în timp real statusul cererilor tale și primește notificări automate la fiecare etapă.",
    icon: Search,
    gradient: "from-amber-500 to-orange-500",
  },
];

export function Features() {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            De ce eCetățean?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Platformă modernă care simplifică accesul la serviciile publice
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.id}
                className="group relative"
                style={{
                  animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
                }}
              >
                <div className="flex gap-6">
                  {/* Icon Container */}
                  <div className="flex-shrink-0">
                    <div
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Stats Section */}
        <div className="mt-16 pt-16 border-t border-gray-200">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-blue-600 mb-2">
                2.5M+
              </div>
              <div className="text-sm sm:text-base text-gray-600">
                Utilizatori Activi
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-blue-600 mb-2">
                150+
              </div>
              <div className="text-sm sm:text-base text-gray-600">
                Servicii Disponibile
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-blue-600 mb-2">
                98%
              </div>
              <div className="text-sm sm:text-base text-gray-600">
                Satisfacție Utilizatori
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-blue-600 mb-2">
                24/7
              </div>
              <div className="text-sm sm:text-base text-gray-600">
                Suport Disponibil
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}
