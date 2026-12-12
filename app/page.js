import ContactProvider from "@/components/ContactProvider";
import Intro from "@/components/Intro";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Gallery from "@/components/Gallery";
import Services from "@/components/Services";
import Process from "@/components/Process";
import About from "@/components/About";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <ContactProvider>
      <Intro />
      <Header />
      <main id="top">
        <Hero />
        <Gallery />
        <Services />
        <Process />
        <About />
        <FAQ />
        <Contact />
      </main>
    </ContactProvider>
  );
}
