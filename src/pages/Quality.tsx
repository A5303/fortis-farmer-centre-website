import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Award, Shield, CheckCircle2, FileCheck, Leaf, FlaskConical } from "lucide-react";

const certifications = [
  {
    name: "GlobalG.A.P",
    description: "International standard for Good Agricultural Practices, ensuring safe and sustainable production.",
    icon: Award,
  },
  {
    name: "KEPHIS",
    description: "Kenya Plant Health Inspectorate Service certification for phytosanitary compliance.",
    icon: Shield,
  },
  {
    name: "Rainforest Alliance",
    description: "Certification for environmental sustainability and social responsibility in farming.",
    icon: Leaf,
  },
  {
    name: "KS EAS 38",
    description: "East African Standard for fresh fruits and vegetables quality and safety.",
    icon: FileCheck,
  },
];

const qualityProcesses = [
  "Pre-harvest field inspections",
  "Post-harvest quality grading",
  "Cold chain temperature monitoring",
  "Pesticide residue testing",
  "Microbiological safety testing",
  "Traceability documentation",
  "Packaging integrity checks",
  "Final dispatch inspection",
];

export default function Quality() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-24">
        {/* Hero Section */}
        <section className="py-16 bg-primary">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/20 border border-gold/30 mb-6">
                <Award className="w-4 h-4 text-gold" />
                <span className="text-gold text-sm font-medium">Quality Assured</span>
              </div>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-primary-foreground mt-4 mb-6">
                Quality & Certifications
              </h1>
              <p className="text-primary-foreground/80 text-lg leading-relaxed">
                We maintain the highest standards of quality at every stage. Our certifications 
                and processes ensure you receive produce that meets international standards.
              </p>
            </div>
          </div>
        </section>


        {/* Quality Processes */}
        <section className="py-16 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="font-serif text-3xl font-bold text-foreground mb-6">
                  Our Quality Control Process
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                  From field to delivery, every batch undergoes rigorous quality checks. 
                  Our multi-stage inspection process ensures only the best produce reaches your facility.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {qualityProcesses.map((process, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-gold shrink-0" />
                      <span className="text-foreground text-sm">{process}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-card rounded-2xl p-8 shadow-elevated">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-gold/20 flex items-center justify-center">
                    <FlaskConical className="w-6 h-6 text-gold" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-foreground">
                      Lab Testing
                    </h3>
                    <p className="text-muted-foreground text-sm">Accredited laboratory analysis</p>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  All produce undergoes testing at KEPHIS-accredited laboratories for:
                </p>
                <ul className="space-y-2">
                  {["Pesticide residue levels (MRL compliance)", "Microbiological safety", "Heavy metal contamination", "Moisture content (where applicable)"].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-foreground">
                      <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
              Need Quality Documentation?
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
              We provide comprehensive quality documentation including certificates of analysis, 
              phytosanitary certificates, and traceability reports with every shipment.
            </p>
            <Link to="/contact">
              <Button variant="gold" size="lg">
                Contact Quality Team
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
