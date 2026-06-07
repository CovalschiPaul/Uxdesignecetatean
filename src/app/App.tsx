import { Hero } from "./components/Hero";
import { QuickServices } from "./components/QuickServices";
import { Features } from "./components/Features";
import { CitizenDashboard } from "./components/CitizenDashboard";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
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
