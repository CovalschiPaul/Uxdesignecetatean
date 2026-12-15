import { useEffect, useState } from "react";
import { CreditCard, FileText, Car, Wallet, ScrollText, MessageSquareWarning, X } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";

const services = [
  { id: 1, title: "Carte de Identitate", description: "Solicită sau reînnoiește cartea de identitate online", keywords: "buletin identitate carte identitate", nextSteps: "O pagină oficială ar trebui să prezinte instituția responsabilă, lista actualizată de documente și modalitatea oficială de programare.", icon: CreditCard, color: "from-blue-500 to-blue-600" },
  { id: 2, title: "Pașaport", description: "Programează-te pentru obținerea pașaportului", keywords: "passport pașaport pasaport programare", nextSteps: "O pagină oficială ar trebui să explice tipurile de pașaport, documentele necesare, tarifele curente și canalul oficial de programare.", icon: FileText, color: "from-indigo-500 to-indigo-600" },
  { id: 3, title: "Permis Auto", description: "Cereri pentru permis de conducere și înmatriculări", keywords: "permis auto conducere înmatriculare masina", nextSteps: "O pagină oficială ar trebui să distingă serviciile pentru permis, înmatriculare și preschimbare, cu pași și instituții responsabile.", icon: Car, color: "from-violet-500 to-violet-600" },
  { id: 4, title: "Taxe și Impozite", description: "Plătește taxele locale și impozitele online", keywords: "taxe impozite plata plată impozit ghiseul", nextSteps: "O pagină oficială ar trebui să indice autoritatea locală, tipurile de obligații, metodele oficiale de plată și confirmarea tranzacției.", icon: Wallet, color: "from-purple-500 to-purple-600" },
  { id: 5, title: "Certificate", description: "Solicită certificate de naștere, căsătorie, deces", keywords: "certificat certificate naștere nastere căsătorie deces", nextSteps: "O pagină oficială ar trebui să precizeze tipul certificatului, cine îl poate solicita, documentele și instituția competentă.", icon: ScrollText, color: "from-fuchsia-500 to-fuchsia-600" },
  { id: 6, title: "Sesizări", description: "Raportează probleme locale și urmărește progresul", keywords: "sesizare sesizări reclamatie reclamații problemă locală", nextSteps: "O pagină oficială ar trebui să explice ce probleme pot fi raportate, ce date sunt necesare și cum poate fi urmărit numărul de înregistrare.", icon: MessageSquareWarning, color: "from-pink-500 to-pink-600" },
];

type QuickServicesProps = { searchQuery: string; onClearSearch: () => void };

export function QuickServices({ searchQuery, onClearSearch }: QuickServicesProps) {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const normalizeSearch = (value: string) =>
    value.normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").toLocaleLowerCase("ro-RO");
  const queryTokens = normalizeSearch(searchQuery).trim().split(/\\s+/).filter(Boolean);
  const filteredServices = services.filter((service) => {
    const searchable = normalizeSearch([service.title, service.description, service.keywords].join(" "));
    return queryTokens.every((token) => searchable.includes(token));
  });
  const normalizedQuery = queryTokens.join(" ");
  const selectedService = filteredServices.find((service) => service.id === selectedId);
  useEffect(() => { setSelectedId(null); }, [searchQuery]);

  return (
    <section className="bg-gray-50 py-16 sm:py-20" id="servicii">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-gray-900 sm:text-4xl">Servicii Rapide</h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-600">Acces rapid la cele mai folosite servicii publice</p>
        </div>
        <p className="mb-5 text-center text-sm text-gray-600" role="status" aria-live="polite">
          {normalizedQuery
            ? filteredServices.length + (filteredServices.length === 1 ? " serviciu găsit" : " servicii găsite") + " pentru „" + searchQuery + "”"
            : filteredServices.length + " servicii disponibile în această demonstrație"}
        </p>
        {filteredServices.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((service) => {
              const Icon = service.icon;
              const selected = selectedId === service.id;
              return (
                <Card key={service.id} className="overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all hover:border-blue-200 hover:shadow-xl">
                  <button type="button" className="group w-full p-6 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700 focus-visible:outline-offset-2"
                    aria-expanded={selected} onClick={() => setSelectedId(selected ? null : service.id)}>
                    <span className={"mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br " + service.color + " transition-transform group-hover:scale-110"}>
                      <Icon className="h-7 w-7 text-white" aria-hidden="true" />
                    </span>
                    <span className="mb-2 block text-xl font-bold text-gray-900 group-hover:text-blue-600">{service.title}</span>
                    <span className="block leading-relaxed text-gray-600">{service.description}</span>
                    <span className="mt-4 flex items-center font-medium text-blue-600">{selected ? "Ascunde detaliile" : "Vezi ce informații sunt necesare"}</span>
                  </button>
                </Card>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-8 text-center">
            <p className="mb-4 text-gray-700">Nu am găsit un serviciu în această demonstrație.</p>
            <Button variant="outline" onClick={onClearSearch}>Arată toate serviciile</Button>
          </div>
        )}
        {selectedService && (
          <div className="mt-8 rounded-2xl border border-blue-200 bg-white p-6 shadow-sm" role="region" aria-live="polite" aria-label={"Detalii pentru " + selectedService.title}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="mb-2 text-xl font-semibold text-gray-900">{selectedService.title}</h3>
                <p className="text-gray-700">{selectedService.nextSteps}</p>
              </div>
              <button type="button" aria-label="Închide detaliile" onClick={() => setSelectedId(null)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700">
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-4 rounded-lg bg-blue-50 p-3 text-sm text-blue-900">
              Concept demonstrativ. Nu trimite cereri, nu procesează plăți și nu înlocuiește informațiile publicate de instituțiile competente.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
