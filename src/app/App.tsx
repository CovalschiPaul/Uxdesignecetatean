import { Hero } from "./components/Hero";
import { QuickServices } from "./components/QuickServices";
import { Features } from "./components/Features";
import { CitizenDashboard } from "./components/CitizenDashboard";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-blue-50 border-b border-blue-100 px-4 py-2 text-center text-xs text-blue-900">
        Concept UX • Date demonstrative • Nu este un portal oficial al instituțiilor publice
      </div>
      <Header />
      <main>
        <Hero />
        <QuickServices />
        <Features />
        <CitizenDashboard />
      </main>
      <Footer />
    </div>
  );
}
