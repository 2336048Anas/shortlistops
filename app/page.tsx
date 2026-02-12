import Comparison from "@/components/Comparison";
import Contact from "@/components/Contact";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Modules from "@/components/Modules";
import Pilot from "@/components/Pilot";
import Pricing from "@/components/Pricing";
import Security from "@/components/Security";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Modules />
      <Comparison />
      <Pilot />
      <Pricing />
      <Security />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}
