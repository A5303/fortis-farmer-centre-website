import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, TrendingUp, Lock, Calendar } from "lucide-react";

const benefits = [
  {
    icon: Lock,
    title: "Price Lock",
    description: "Shield against market volatility with locked-in pricing",
  },
  {
    icon: Calendar,
    title: "Priority Supply",
    description: "First access to harvests during peak demand seasons",
  },
  {
    icon: TrendingUp,
    title: "Volume Discounts",
    description: "Significant savings on committed bulk volumes",
  },
  {
    icon: Shield,
    title: "Supply Security",
    description: "Guaranteed quantities even during shortages",
  },
];

export default function ProgramCTA() {
  return (
    <section className="py-24 hero-gradient relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cream/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/20 border border-gold/30 mb-6">
              <Shield className="w-4 h-4 text-gold" />
              <span className="text-gold text-sm font-medium">Long-Term Partnership</span>
            </div>

            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-cream leading-tight mb-6">
              Secure Your Supply for{" "}
              <span className="text-gradient-gold">36 Months</span>
            </h2>

            <p className="text-cream/80 text-lg leading-relaxed mb-8">
              Join Kenya's most forward-thinking buyers with our exclusive 36-Month Bulk Produce Program. 
              Lock in competitive rates, guarantee your volumes, and eliminate supply chain uncertainty.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/program">
                <Button variant="hero" size="xl">
                  Learn More
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Right - Benefits Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-cream/10 backdrop-blur-sm rounded-2xl p-6 border border-cream/10 hover:bg-cream/15 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-gold/20 flex items-center justify-center mb-4">
                  <benefit.icon className="w-6 h-6 text-gold" />
                </div>
                <h4 className="font-serif text-lg font-semibold text-cream mb-2">
                  {benefit.title}
                </h4>
                <p className="text-cream/70 text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
