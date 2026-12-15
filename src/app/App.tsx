import { useState } from "react";
import { Hero } from "./components/Hero";
import { QuickServices } from "./components/QuickServices";
import { Features } from "./components/Features";
import { CitizenDashboard } from "./components/CitizenDashboard";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";

export default function App() {
  const [serviceQuery, setServiceQuery] = useState("");
  return (
    <div className="min-h-screen bg-white">
      <div className="border-b border-blue-100 bg-blue-50 px-4 py-2 text-center text-xs text-blue-900">
        Concept UX • Date demonstrative • Nu este un portal oficial al instituțiilor publice
      </div>
      <Header />
      <main>
        <Hero searchQuery={serviceQuery} onSearch={setServiceQuery} />
        <QuickServices searchQuery={serviceQuery} onClearSearch={() => setServiceQuery("")} />
        <Features />
        <CitizenDashboard />
      </main>
      <Footer />
    </div>
  );
}
