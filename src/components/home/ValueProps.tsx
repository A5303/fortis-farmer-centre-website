import { Shield, MapPin, Award, Clock, Truck, Users } from "lucide-react";

const valueProps = [
  {
    icon: Shield,
    title: "Organized System",
    description: "A structured, vertically integrated loop connecting farms to collection centers to central stores to end users.",
  },
  {
    icon: MapPin,
    title: "Full Traceability",
    description: "Track every product back to the exact farm and harvest date. Complete transparency from field to table.",
  },
  {
    icon: Award,
    title: "Fair Partnerships",
    description: "Equitable relationships with farmers and certified suppliers. Everyone in the circuit benefits fairly.",
  },
  {
    icon: Clock,
    title: "Disciplined Quality",
    description: "Strict quality control at each transfer point. Consistency you can rely on, every single time.",
  },
  {
    icon: Truck,
    title: "Seamless Flow",
    description: "Enclosed circuit ensures supply consistency for bulk buyers and local consumers alike.",
  },
  {
    icon: Users,
    title: "Ethical Model",
    description: "Sustainable partnerships that create value across the entire supply chain ecosystem.",
  },
];

export default function ValueProps() {
  return (
    <section className="py-24 bg-secondary">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-gold font-semibold text-sm uppercase tracking-wider">Our Core Values</span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mt-4 mb-6">
            Organized · Fair · Disciplined
          </h2>
          <p className="text-muted-foreground text-lg">
            Our enclosed supply circuit model ensures every stakeholder—from farmer to consumer—experiences 
            transparency, quality, and fair value.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {valueProps.map((prop, index) => (
            <div
              key={index}
              className="group bg-card rounded-2xl p-8 shadow-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors">
                <prop.icon className="w-7 h-7 text-primary group-hover:text-gold transition-colors" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                {prop.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {prop.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
