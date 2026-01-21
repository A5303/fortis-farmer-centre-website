import { MapPin } from "lucide-react";

const regions = [
  {
    name: "Kirinyaga",
    products: ["French Beans", "Tomatoes", "Peppers"],
    farms: 45,
    position: { top: "35%", left: "55%" },
  },
  {
    name: "Murang'a",
    products: ["Avocados", "Bananas", "Macadamia"],
    farms: 62,
    position: { top: "45%", left: "48%" },
  },
];

export default function RegionsMap() {
  return (
    <section className="py-24 bg-secondary">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-gold font-semibold text-sm uppercase tracking-wider">Our Network</span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mt-4 mb-6">
            Farm Regions of Kenya
          </h2>
          <p className="text-muted-foreground text-lg">
            Our produce comes from Kenya's most fertile agricultural regions, 
            each selected for optimal growing conditions and reliable farmers.
          </p>
        </div>

        {/* Map & Regions */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Map Visualization */}
          <div className="relative aspect-square max-w-lg mx-auto w-full">
            {/* Kenya Outline - Simplified representation */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-primary/5 rounded-3xl">
              <svg viewBox="0 0 100 100" className="w-full h-full opacity-30">
                <path
                  d="M45 15 L65 20 L75 30 L80 50 L75 70 L60 85 L40 80 L30 65 L25 45 L35 25 Z"
                  fill="currentColor"
                  className="text-primary"
                />
              </svg>
            </div>

            {/* Region Markers */}
            {regions.map((region, index) => (
              <div
                key={index}
                className="absolute group cursor-pointer"
                style={{ top: region.position.top, left: region.position.left }}
              >
                <div className="relative">
                  <div className="w-4 h-4 bg-gold rounded-full animate-pulse" />
                  <div className="absolute -inset-2 bg-gold/20 rounded-full animate-ping" />
                  
                  {/* Tooltip */}
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                    <div className="bg-card shadow-elevated rounded-lg p-3 min-w-[160px]">
                      <h4 className="font-serif font-semibold text-foreground text-sm">{region.name}</h4>
                      <p className="text-xs text-muted-foreground">{region.farms} partner farms</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Regions List */}
          <div className="space-y-4">
            {regions.map((region, index) => (
              <div
                key={index}
                className="bg-card rounded-xl p-5 shadow-card hover:shadow-elevated transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-gold/20 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-gold" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-serif text-lg font-semibold text-foreground">
                        {region.name} County
                      </h4>
                      <span className="text-sm text-muted-foreground">
                        {region.farms} farms
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {region.products.map((product, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-xs"
                        >
                          {product}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
