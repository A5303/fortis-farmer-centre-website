import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin, Scan, FileText, CheckCircle2 } from "lucide-react";

const traceabilitySteps = [
  {
    icon: MapPin,
    title: "Farm Origin",
    description: "Every batch is tagged with the exact farm location, GPS coordinates, and farmer details.",
  },
  {
    icon: FileText,
    title: "Harvest Records",
    description: "Complete harvest date, time, conditions, and quality inspection notes are documented.",
  },
  {
    icon: Scan,
    title: "Processing Log",
    description: "All sorting, grading, washing, and packaging activities are recorded with timestamps.",
  },
  {
    icon: CheckCircle2,
    title: "Quality Certification",
    description: "Lab test results, certification status, and compliance documents are attached.",
  },
];

const regions = [
  {
    name: "Kirinyaga County",
    farms: 10000,
    products: ["French Beans", "Tomatoes", "Peppers", "Courgettes"],
    certifications: ["GlobalG.A.P", "Organic"],
  },
  {
    name: "Murang'a County",
    farms: 15000,
    products: ["Avocados", "Bananas", "Macadamia", "Mangoes"],
    certifications: ["GlobalG.A.P", "Rainforest Alliance"],
  },
];

export default function Traceability() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-24">
        {/* Hero Section */}
        <section className="py-16 bg-primary">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/20 border border-gold/30 mb-6">
                <Scan className="w-4 h-4 text-gold" />
                <span className="text-gold text-sm font-medium">Enclosed Circuit Traceability</span>
              </div>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-primary-foreground mt-4 mb-6">
                Farm to Table Transparency
              </h1>
              <p className="text-primary-foreground/80 text-lg leading-relaxed">
                Our supply circuit ensures every product is traceable from the exact farm 
                through collection centers and central stores to your table. Complete visibility at every step.
              </p>
            </div>
          </div>
        </section>

        {/* Traceability Steps */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
                Complete Supply Chain Visibility
              </h2>
              <p className="text-muted-foreground text-lg">
                Our traceability system captures every step of the journey from farm to your facility.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {traceabilitySteps.map((step, index) => (
                <div key={index} className="relative">
                  <div className="bg-card rounded-2xl p-6 shadow-card h-full">
                    <div className="w-12 h-12 rounded-xl bg-gold/20 flex items-center justify-center mb-4">
                      <step.icon className="w-6 h-6 text-gold" />
                    </div>
                    <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm">
                      {index + 1}
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-foreground mb-2">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                  {index < traceabilitySteps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-gold" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Farm Regions */}
        <section className="py-16 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
                Our Partner Farm Regions
              </h2>
              <p className="text-muted-foreground text-lg">
                We work with 25000+ certified farms in Kenya's most productive agricultural regions.
              </p>
            </div>

            {/* Changed to flex for centering */}
            <div className="flex flex-wrap justify-center gap-6 max-w-2xl mx-auto">
              {regions.map((region, index) => (
                <div key={index} className="bg-card rounded-2xl p-6 shadow-card hover:shadow-elevated transition-all duration-300 w-full md:w-[calc(50%-12px)] min-w-[300px]">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-gold/20 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-foreground">
                        {region.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {region.farms} partner farms
                      </p>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Products</p>
                    <div className="flex flex-wrap gap-2">
                      {region.products.map((product, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 rounded-full bg-secondary text-secondary-foreground text-xs"
                        >
                          {product}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Certifications</p>
                    <div className="flex flex-wrap gap-2">
                      {region.certifications.map((cert, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium"
                        >
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
              Want to Visit Our Farms?
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
              We welcome buyers to visit our partner farms and see our operations firsthand. 
              Schedule a farm tour as part of your partnership evaluation.
            </p>
            <Link to="/contact">
              <Button variant="gold" size="lg">
                Schedule a Farm Visit
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}