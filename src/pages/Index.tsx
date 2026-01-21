import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import ValueProps from "@/components/home/ValueProps";
import ProductsPreview from "@/components/home/ProductsPreview";
import ProgramCTA from "@/components/home/ProgramCTA";
import Stats from "@/components/home/Stats";
//import RegionsMap from "@/components/home/RegionsMap";
import ContactCTA from "@/components/home/ContactCTA";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Stats />
        <ValueProps />
        <ProductsPreview />
        <ProgramCTA />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
