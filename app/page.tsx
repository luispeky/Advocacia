import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import Hero from "@/components/sections/Hero";
import Sobre from "@/components/sections/Sobre";
import Areas from "@/components/sections/Areas";
import Diferenciais from "@/components/sections/Diferenciais";
import Contato from "@/components/sections/Contato";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Sobre />
      <Areas />
      <Diferenciais />
      <Contato />
      <Footer />
    </main>
  );
}