import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  Handshake, 
  TrendingUp, 
  Store, 
  Truck, 
  Award,
  Building2,
  Landmark,
  Package,
  BadgeCheck,
  Globe,
  Target,
  GraduationCap,
  ClipboardCheck
} from "lucide-react";

const Ecosystem = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-16 lg:py-24 bg-gradient-to-b from-secondary to-background">
          <div className="container mx-auto px-4 lg:px-8 text-center">
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 animate-fade-up" style={{ animationDelay: "0.1s" }}>
              Our Agricultural <span className="text-primary">Ecosystem</span>
            </h1>
            
          </div>
        </section>

        {/* For Farmers Section */}
        <section id="farmers" className="py-16 lg:py-24 bg-background scroll-mt-24">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="animate-fade-up">
                <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-6">
                  For Farmers
                </span>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
                  Structured Partnerships for <span className="text-primary">Sustainable Growth</span>
                </h2>
                
                {/* Farm Management Services */}
                <div className="mb-10">
                  <div className="flex items-start gap-3 mb-4">
                    <ClipboardCheck className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-foreground text-lg mb-2">Farm Management Services</h3>
                      <p className="text-muted-foreground mb-4">
                        Maximize your land's potential. Share your farming challenges with Fortis and receive:
                      </p>
                      <ul className="space-y-2 text-muted-foreground">
                        <li className="flex items-start gap-2">
                          <Target className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                          <span><strong>Your Farming Scorecard</strong> – current performance analysis</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <TrendingUp className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                          <span><strong>Maximum Production Potential</strong> – per-acre productivity targets</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <Handshake className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                          <span><strong>36-Month Partnership</strong> – structured farm development program</span>
                        </li>
                      </ul>
                      <p className="text-foreground font-medium mt-4">
                        Stop leaving money in the field. Let your farm work for you.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Farming Personnel Training */}
                <div className="mb-10">
                  <div className="flex items-start gap-3 mb-4">
                    <GraduationCap className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-foreground text-lg mb-2">Farming Personnel Training</h3>
                      <p className="text-muted-foreground mb-4">
                        Eliminate preventable losses. Fortis provides on-site training in clear, practical language:
                      </p>
                      <div className="grid grid-cols-2 gap-3 mb-4">
                        <div className="bg-primary/5 rounded-lg p-3">
                          <div className="text-sm font-medium text-foreground mb-1">Heat & Illness Detection</div>
                          <div className="text-xs text-muted-foreground">Sick animals, crop diseases</div>
                        </div>
                        <div className="bg-primary/5 rounded-lg p-3">
                          <div className="text-sm font-medium text-foreground mb-1">Optimal Practices</div>
                          <div className="text-xs text-muted-foreground">Flowering, fruiting, feeding</div>
                        </div>
                        <div className="bg-primary/5 rounded-lg p-3">
                          <div className="text-sm font-medium text-foreground mb-1">Hands-On Training</div>
                          <div className="text-xs text-muted-foreground">Practical demonstrations</div>
                        </div>
                        <div className="bg-primary/5 rounded-lg p-3">
                          <div className="text-sm font-medium text-foreground mb-1">Clear Communication</div>
                          <div className="text-xs text-muted-foreground">Language your team understands</div>
                        </div>
                      </div>
                      <p className="text-foreground font-medium">
                        Transform inconsistency into reliable, skilled farm management.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Call to Action */}
                <div className="mt-8">
                  <p className="text-muted-foreground mb-6">
                    Fortis is ready to help you maximize your farm's potential with structured partnerships 
                    and professional support systems designed for sustainable growth.
                  </p>
                  <Link to="/contact">
                    <Button variant="gold">
                      Start Your Farm Partnership
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-3xl p-8 lg:p-12 animate-fade-up" style={{ animationDelay: "0.2s" }}>
                <div className="text-center">
                  <div className="text-6xl font-serif font-bold text-primary mb-2">25,000+</div>
                  <div className="text-xl text-foreground font-medium mb-6">Partner Farms</div>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="bg-card rounded-xl p-4 shadow-sm">
                      <div className="text-2xl font-bold text-foreground">36</div>
                      <div className="text-sm text-muted-foreground">Month Contracts</div>
                    </div>
                    <div className="bg-card rounded-xl p-4 shadow-sm">
                      <div className="text-2xl font-bold text-foreground">100%</div>
                      <div className="text-sm text-muted-foreground">Fair Trade Pricing</div>
                    </div>
                    <div className="bg-card rounded-xl p-4 shadow-sm">
                      <div className="text-2xl font-bold text-foreground">24/7</div>
                      <div className="text-sm text-muted-foreground">Support Access</div>
                    </div>
                    <div className="bg-card rounded-xl p-4 shadow-sm">
                      <div className="text-2xl font-bold text-foreground">2,500+</div>
                      <div className="text-sm text-muted-foreground">Trained Teams</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* For Consumers Section */}
        <section id="consumers" className="py-16 lg:py-24 bg-secondary scroll-mt-24">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1 bg-gradient-to-br from-accent/5 to-primary/5 rounded-3xl p-8 lg:p-12 animate-fade-up">
                <div className="text-center">
                  <div className="text-6xl font-serif font-bold text-accent mb-2">10,000+</div>
                  <div className="text-xl text-foreground font-medium mb-6">FarmFresh Stores</div>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="bg-card rounded-xl p-4 shadow-sm">
                      <Store className="w-8 h-8 text-accent mx-auto mb-2" />
                      <div className="text-sm text-muted-foreground">Retail Outlets</div>
                    </div>
                    <div className="bg-card rounded-xl p-4 shadow-sm">
                      <Globe className="w-8 h-8 text-accent mx-auto mb-2" />
                      <div className="text-sm text-muted-foreground">Export Channels</div>
                    </div>
                    <div className="bg-card rounded-xl p-4 shadow-sm">
                      <Truck className="w-8 h-8 text-accent mx-auto mb-2" />
                      <div className="text-sm text-muted-foreground">Bulk Distribution</div>
                    </div>
                    <div className="bg-card rounded-xl p-4 shadow-sm">
                      <Award className="w-8 h-8 text-accent mx-auto mb-2" />
                      <div className="text-sm text-muted-foreground">Quality Certified</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="order-1 lg:order-2 animate-fade-up" style={{ animationDelay: "0.2s" }}>
                <span className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-medium mb-6">
                  For Consumers
                </span>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
                  Traceable, <span className="text-accent">Quality-Controlled</span> Food
                </h2>
                <p className="text-muted-foreground mb-8 text-lg">
                  We deliver traceable, quality-controlled food through 10,000+ FarmFresh Stores, 
                  export channels, and bulk distribution, ensuring every product carries verified 
                  farm-to-table transparency.
                </p>
                <div className="space-y-4 mb-8">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <Store className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">FarmFresh Store Network</h3>
                      <p className="text-muted-foreground text-sm">Nationwide retail presence with consistent quality standards</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <Truck className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Export & Bulk Distribution</h3>
                      <p className="text-muted-foreground text-sm">International markets and large-scale supply capabilities</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <Award className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Farm-to-Table Transparency</h3>
                      <p className="text-muted-foreground text-sm">Complete traceability from farm origin to final delivery</p>
                    </div>
                  </div>
                </div>
                <Link to="/traceability">
                  <Button variant="forest">
                    Explore Traceability
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* For Service Providers Section */}
        <section id="service-providers" className="py-16 lg:py-24 bg-background scroll-mt-24">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center mb-12 animate-fade-up">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
                Collaborative Frameworks for <span className="text-primary">Synergistic Growth</span>
              </h2>
              <p className="text-muted-foreground max-w-3xl mx-auto text-lg">
                We establish collaborative frameworks that support infrastructure, financing, compliance, 
                and market access, creating a synergistic network where all stakeholders thrive together.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-card border border-border rounded-2xl p-6 hover:shadow-lg transition-shadow animate-fade-up" style={{ animationDelay: "0.1s" }}>
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <Landmark className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground text-lg mb-2">Financial Institutions</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Banks enable farmer growth through agricultural loans, equipment financing, and working capital solutions.
                </p>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                    Agricultural Loans
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                    Equipment Financing
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                    Working Capital
                  </li>
                </ul>
              </div>

              <div className="bg-card border border-border rounded-2xl p-6 hover:shadow-lg transition-shadow animate-fade-up" style={{ animationDelay: "0.2s" }}>
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                  <Package className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-semibold text-foreground text-lg mb-2">Input Suppliers</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Quality input suppliers ensure farmers have access to premium seeds, fertilizers, and equipment.
                </p>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                    Certified Seeds
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                    Quality Fertilizers
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                    Modern Equipment
                  </li>
                </ul>
              </div>

              <div className="bg-card border border-border rounded-2xl p-6 hover:shadow-lg transition-shadow animate-fade-up" style={{ animationDelay: "0.3s" }}>
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <BadgeCheck className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground text-lg mb-2">Certification Bodies</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Certifiers validate standards ensuring all produce meets international quality and safety requirements.
                </p>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                    Organic Certification
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                    Fair Trade Labels
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                    Food Safety Audits
                  </li>
                </ul>
              </div>

              <div className="bg-card border border-border rounded-2xl p-6 hover:shadow-lg transition-shadow animate-fade-up" style={{ animationDelay: "0.4s" }}>
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                  <Building2 className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-semibold text-foreground text-lg mb-2">Government Agencies</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Government partners facilitate regulatory compliance and market expansion opportunities.
                </p>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                    Regulatory Support
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                    Export Facilitation
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                    Grant Programs
                  </li>
                </ul>
              </div>
            </div>

            <div className="text-center mt-12 animate-fade-up" style={{ animationDelay: "0.5s" }}>
              <Link to="/contact">
                <Button variant="gold" size="lg">
                  Partner With Us
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Ecosystem;