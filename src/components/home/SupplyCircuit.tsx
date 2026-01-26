import { useState, useEffect } from "react";
import { Wheat, Users, Warehouse, Store, Globe, BadgeCheck, Shield, BookOpen, Zap, Package, Truck, Home } from "lucide-react";

const circuitNodes = [
  { 
    id: "farms", 
    label: "Contracted Farms", 
    metric: "25,000",
    icon: Wheat, 
    angle: 270 
  },
  { 
    id: "cigs", 
    label: "Multi-Produce Collection Centers", 
    metric: "250",
    icon: Users, 
    angle: 324 
  },
  { 
    id: "central", 
    label: "Fortis Central Store",
    sublabel: "World-Class Quality & Value Addition",
    icon: Warehouse, 
    angle: 18 
  },
  { 
    id: "distribution", 
    label: "Distribution Channels", 
    sublabel: "Ready To Market", 
    metric: "",
    icon: Package, 
    angle: 72,
    channels: [
      { label: "Fortis FarmFresh Shop", icon: Store, type: "local" },
      { label: "Exporters", icon: Globe, type: "global" },
      { label: "Bulk Buyers", icon: Truck, type: "bulk" }
    ]
  },
  { 
    id: "consumers", 
    label: "Consumers", 
    sublabel: "Local & Global Markets", 
    icon: Home, 
    angle: 126 
  },
];

const certifiedSuppliers = [
  { 
    id: "cs1", 
    label: "Agricultural Experts", 
    role: "In-house agricultural expertise to walk the journey with farmers for 36 months", 
    icon: BookOpen, 
    angle: 297 
  },
  { 
    id: "cs2", 
    label: "CIG's", 
    role: "Verify produce at collection centers", 
    icon: Shield, 
    angle: 351 
  },
  { 
    id: "cs3", 
    label: "Logistics", 
    role: "Ensure efficient transport & storage", 
    icon: Zap, 
    angle: 45 
  },
  { 
    id: "cs4", 
    label: "Certification Bodies", 
    role: "Handle GlobalG.A.P & export compliance", 
    icon: BadgeCheck, 
    angle: 99 
  },
  {
    id: "cs5", 
    label: "Production", 
    role: "Flow of production plans, farming intelligence, excellence & money", 
    icon: Warehouse, 
    angle: 185 
  },
];

export default function SupplyCircuit() {
  const [activeNode, setActiveNode] = useState<string | null>(null);
  const [activeSupplier, setActiveSupplier] = useState<string | null>(null);
  const [expandedDistribution, setExpandedDistribution] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <section id="supply-circuit" className="py-12 md:py-24 bg-background overflow-hidden scroll-mt-20">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">Precision Model</span>
          <h2 className="font-serif text-2xl md:text-4xl font-bold text-foreground mt-4 mb-4 md:mb-6">
            The Fortis Food Supply System
          </h2>
          <p className="text-muted-foreground text-sm md:text-lg">
            A controlled system from contracted farms to global markets, with multi-channel distribution 
            guided by certified quality experts.
          </p>
        </div>

        {isMobile ? (
          // MOBILE VERSION - Simplified Vertical Flow
          <div className="space-y-8">
            {/* Central Fortis for Mobile */}
            <div className="flex justify-center mb-8">
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-primary to-primary/80 flex flex-col items-center justify-center text-center p-3 shadow-elevated border-4 border-background">
                <span className="font-serif text-xl md:text-2xl font-bold text-primary-foreground">FORTIS</span>
                <span className="text-primary-foreground/80 text-xs mt-1">Food Supply System</span>
              </div>
            </div>

            {/* Vertical Flow Steps */}
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-4 md:left-8 top-0 bottom-0 w-0.5 bg-primary/30"></div>
              
              {/* Flow Steps */}
              <div className="space-y-8 pl-12 md:pl-20">
                {circuitNodes.map((node) => (
                  <div key={node.id} className="relative">
                    {/* Connecting line from left */}
                    <div className="absolute -left-8 top-1/2 w-8 h-0.5 bg-primary/30"></div>
                    
                    {/* Node */}
                    <div 
                      className="flex items-center gap-4"
                      onClick={() => node.id === "distribution" && setExpandedDistribution(!expandedDistribution)}
                    >
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 
                        ${activeNode === node.id ? 'bg-primary border-primary-foreground' : 'bg-primary/10 border-primary/50'}`}>
                        <node.icon className="w-5 h-5" />
                      </div>
                      
                      <div className="flex-1">
                        <h3 className="font-semibold text-sm md:text-base">{node.label}</h3>
                        {node.sublabel && (
                          <p className="text-xs text-muted-foreground mt-1">{node.sublabel}</p>
                        )}
                        {node.metric && (
                          <div className="inline-block bg-accent text-accent-foreground text-xs font-bold px-2 py-0.5 rounded-full mt-1">
                            {node.metric}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Distribution Channels for Mobile */}
                    {node.id === "distribution" && expandedDistribution && (
                      <div className="mt-4 ml-4 space-y-3">
                        <h4 className="font-semibold text-accent text-sm mb-2">Distribution Channels:</h4>
                        {node.channels?.map((channel, idx) => (
                          <div key={idx} className="bg-card border rounded-lg p-3">
                            <div className="flex items-center gap-3">
                              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                channel.type === "local" ? "bg-green-100" :
                                channel.type === "global" ? "bg-blue-100" :
                                "bg-amber-100"
                              }`}>
                                <channel.icon className={`w-4 h-4 ${
                                  channel.type === "local" ? "text-green-600" :
                                  channel.type === "global" ? "text-blue-600" :
                                  "text-amber-600"
                                }`} />
                              </div>
                              <div>
                                <p className="font-semibold text-sm">{channel.label}</p>
                                <p className="text-xs text-muted-foreground">
                                  → {channel.type === "local" ? "Local consumers" : 
                                     channel.type === "global" ? "Global markets" : 
                                     "Business clients"}
                                </p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Certified Suppliers for Mobile */}
            <div className="mt-12">
              <div className="flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full border border-accent/30 mb-6">
                <BadgeCheck className="w-4 h-4 text-accent" />
                <span className="text-accent text-sm font-medium">Certified Appointed suppliers</span>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {certifiedSuppliers.map((supplier) => (
                  <div 
                    key={supplier.id}
                    className="bg-card border rounded-lg p-4"
                    onTouchStart={() => setActiveSupplier(supplier.id)}
                    onTouchEnd={() => setActiveSupplier(null)}
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                        <supplier.icon className="w-5 h-5 text-accent" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm mb-1">{supplier.label}</h4>
                        <p className="text-xs text-muted-foreground">{supplier.role}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          // DESKTOP VERSION - Original Circular Diagram
          <div className="relative max-w-5xl mx-auto">
            {/* Central Fortis Control */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
              <div className="w-36 h-36 md:w-44 md:h-44 rounded-full bg-gradient-to-br from-primary to-primary/80 flex flex-col items-center justify-center text-center p-4 shadow-elevated border-4 border-background">
                <span className="font-serif text-2xl md:text-3xl font-bold text-primary-foreground">FORTIS</span>
                <span className="text-primary-foreground/80 text-sm mt-1">Food Supply System</span>
                <div className="w-12 h-1 bg-accent/30 rounded-full mt-2"></div>
                <span className="text-primary-foreground/60 text-xs mt-2 px-4">Organized • Fair • Disciplined</span>
              </div>
            </div>

            {/* Main Circuit Ring */}
            <div className="relative aspect-square max-w-[700px] mx-auto">
              {/* Fortis Circuit Boundary */}
              <svg viewBox="0 0 400 400" className="w-full h-full absolute inset-0">
                {/* Outer circuit ring */}
                <circle
                  cx="200"
                  cy="200"
                  r="160"
                  fill="none"
                  stroke="hsl(var(--primary))"
                  strokeWidth="3"
                  className="animate-pulse"
                />
                
                {/* Product flow arrows */}
                <circle
                  cx="200"
                  cy="200"
                  r="160"
                  fill="none"
                  stroke="hsl(var(--accent))"
                  strokeWidth="3"
                  strokeDasharray="15 20"
                  strokeLinecap="round"
                  className="animate-[spin_15s_linear_infinite]"
                  style={{ transformOrigin: "center" }}
                />

                {/* Direction arrows */}
                {[270, 324, 18, 72, 126].map((angle, i) => {
                  const rad = (angle * Math.PI) / 180;
                  const x = 200 + 160 * Math.cos(rad);
                  const y = 200 + 160 * Math.sin(rad);
                  return (
                    <g key={i} transform={`translate(${x}, ${y}) rotate(${angle + 90})`}>
                      <path
                        d="M -6 -4 L 0 4 L 6 -4"
                        fill="none"
                        stroke="hsl(var(--accent))"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </g>
                  );
                })}
              </svg>

              {/* Circuit Nodes */}
              {circuitNodes.map((node) => {
                const rad = (node.angle * Math.PI) / 180;
                const radius = 40;
                const x = 50 + radius * Math.cos(rad);
                const y = 50 + radius * Math.sin(rad);

                return (
                  <div
                    key={node.id}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 z-20"
                    style={{ left: `${x}%`, top: `${y}%` }}
                    onMouseEnter={() => setActiveNode(node.id)}
                    onMouseLeave={() => setActiveNode(null)}
                    onClick={() => node.id === "distribution" && setExpandedDistribution(!expandedDistribution)}
                  >
                    <div className={`group cursor-pointer ${node.id === "distribution" ? "relative" : ""}`}>
                      {/* Node Circle */}
                      <div
                        className={`
                          w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center
                          transition-all duration-300 shadow-lg border-2
                          ${activeNode === node.id 
                            ? "bg-primary text-primary-foreground border-primary-foreground scale-110 shadow-[0_8px_25px_-5px_hsl(var(--primary)/0.6)]" 
                            : "bg-primary/10 text-primary border-primary/50 hover:border-primary"
                          }
                        `}
                      >
                        <node.icon className="w-6 h-6 md:w-8 md:h-8" />
                      </div>

                      {/* Metric Badge */}
                      {node.metric && (
                        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 z-30">
                          <div className="bg-accent text-accent-foreground text-xs font-bold px-2 py-0.5 rounded-full whitespace-nowrap shadow-sm">
                            {node.metric}
                          </div>
                        </div>
                      )}

                      {/* Label */}
                      <div className="absolute left-1/2 -translate-x-1/2 top-full mt-3 text-center w-48">
                        <p className="font-bold text-primary text-sm leading-tight">
                          {node.label}
                        </p>
                        {node.sublabel && (
                          <p className="text-muted-foreground text-xs mt-1">
                            {node.sublabel}
                          </p>
                        )}
                      </div>

                      {/* Distribution Channels Expansion */}
                      {node.id === "distribution" && expandedDistribution && (
                        <div className="absolute left-1/2 -translate-x-1/2 top-24 w-64 z-30">
                          <div className="bg-background border-2 border-accent rounded-xl p-4 shadow-xl">
                            <h4 className="font-bold text-accent text-sm mb-3">Distribution Channels:</h4>
                            <div className="space-y-3">
                              {node.channels?.map((channel, idx) => (
                                <div 
                                  key={idx}
                                  className={`flex items-center gap-3 p-3 rounded-lg ${
                                    channel.type === "local" ? "bg-green-50 border border-green-200" :
                                    channel.type === "global" ? "bg-blue-50 border border-blue-200" :
                                    "bg-amber-50 border border-amber-200"
                                  }`}
                                >
                                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                    channel.type === "local" ? "bg-green-100" :
                                    channel.type === "global" ? "bg-blue-100" :
                                    "bg-amber-100"
                                  }`}>
                                    <channel.icon className={`w-4 h-4 ${
                                      channel.type === "local" ? "text-green-600" :
                                      channel.type === "global" ? "text-blue-600" :
                                      "text-amber-600"
                                    }`} />
                                  </div>
                                  <div>
                                    <p className="font-semibold text-sm">{channel.label}</p>
                                    <p className="text-xs text-muted-foreground">
                                      → {channel.type === "local" ? "Local consumers" : 
                                         channel.type === "global" ? "Global markets" : 
                                         "Business clients"}
                                    </p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              {/* Certified Suppliers */}
              {certifiedSuppliers.map((supplier) => {
                const rad = (supplier.angle * Math.PI) / 180;
                const radius = 55;
                const x = 50 + radius * Math.cos(rad);
                const y = 50 + radius * Math.sin(rad);

                return (
                  <div
                    key={supplier.id}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 z-10"
                    style={{ left: `${x}%`, top: `${y}%` }}
                    onMouseEnter={() => setActiveSupplier(supplier.id)}
                    onMouseLeave={() => setActiveSupplier(null)}
                  >
                    <div className="group cursor-pointer">
                      {/* Supplier Badge */}
                      <div
                        className={`
                          w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center
                          transition-all duration-300 border-2
                          ${activeSupplier === supplier.id 
                            ? "bg-accent text-accent-foreground border-accent scale-125 shadow-lg" 
                            : "bg-background text-accent border-accent/40 hover:border-accent"
                          }
                        `}
                      >
                        <supplier.icon className="w-4 h-4 md:w-5 md:h-5" />
                      </div>

                      {/* Supplier Tooltip */}
                      {activeSupplier === supplier.id && (
                        <div className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-56 bg-background border border-accent/30 rounded-lg p-3 shadow-lg z-30">
                          <p className="font-semibold text-accent text-sm">{supplier.label}</p>
                          <p className="text-muted-foreground text-xs mt-1">{supplier.role}</p>
                          <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-accent rotate-45"></div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              {/* "Certified Suppliers" Label */}
              <div className="absolute -top-8 left-1/2 -translate-x-1/2">
                <div className="flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full border border-accent/30">
                  <BadgeCheck className="w-4 h-4 text-accent" />
                  <span className="text-accent text-sm font-medium">Certified Appointed suppliers</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Key Points - Responsive */}
        <div className="mt-12 md:mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {/* Multi-Produce Collection Centres */}
          <div className="bg-card rounded-xl p-6 border-l-4 border-green-500">
            <h3 className="font-semibold text-green-700 mb-4 text-base">250 Multi-Produce Collection Centres</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-green-500 mt-1.5 flex-shrink-0"></div>
                <span className="text-sm text-muted-foreground">Multiple-produce collection centers</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-green-500 mt-1.5 flex-shrink-0"></div>
                <span className="text-sm text-muted-foreground">Quality sorting & grading</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-green-500 mt-1.5 flex-shrink-0"></div>
                <span className="text-sm text-muted-foreground">Initial processing & aggregation</span>
              </li>
            </ul>
          </div>

          {/* Distribution Channels */}
          <div className="bg-card rounded-xl p-6 border-l-4 border-blue-500">
            <h3 className="font-semibold text-blue-700 mb-4 text-base">Distribution Channels</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-green-50 flex items-center justify-center flex-shrink-0">
                  <Store className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <div className="max-h-48 overflow-y-auto p-4 border border-gray-200 rounded-lg bg-gray-50 text-sm">
                  <h4 className="font-semibold text-gray-900 mb-3">Fortis Farmfresh Centres (FFCs)</h4>
                  <div className="text-gray-700 space-y-3 pr-2">
                    <p>
                      To organize the local food supply system, Fortis Farmfresh Centres (FFCs) are being established. 
                      FFCs serve as a strategy to recruit youth into the Fortis food supply network.
                    </p>
                    <p>
                      Youth from cities and towns are onboarded through training and supported in setting up FFCs. 
                      Fortis provides branding, while operators secure and manage the retail space. 
                      A typical FFC generates approximately <strong>Kshs 5,000 in daily sales</strong>.
                    </p>
                    <p>
                      Fortis coordinates direct shipments of assorted fresh produce to each FFC, 
                      eliminating the need for operators to source stock from open-air markets.
                    </p>
                    <p>
                      This model ensures <strong>high quality, reliable supply, and a diverse selection</strong> 
                      of crops and fruits for local consumers.
                    </p>
                    <p>
                      Each FFC is strategically located within clusters of four‑storey apartments and 
                      middle‑income estates, placing fresh food at the heart of the community.
                    </p>
                    <p>
                      Fortis aims to engage <strong>10,000 youth</strong> in addressing the nourishment 
                      and nutritional needs of productive urban communities.
                    </p>
                  </div>
                </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0">
                  <Globe className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-medium">Exporters</p>
                  <p className="text-xs text-muted-foreground mt-0.5">→ Global Markets</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-amber-50 flex items-center justify-center flex-shrink-0">
                  <Truck className="w-4 h-4 text-amber-600" />
                </div>
                <div>
                  <p className="text-sm font-medium">Bulk Buyers</p>
                  <p className="text-xs text-muted-foreground mt-0.5">→ Business Clients</p>
                </div>
              </div>
            </div>
          </div>

          {/* Market Reach */}
          <div className="bg-card rounded-xl p-6 border-l-4 border-purple-500">
            <h3 className="font-semibold text-purple-700 mb-4 text-base">Market Reach</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-purple-500 mt-1.5 flex-shrink-0"></div>
                <div>
                  <span className="text-sm font-medium">Local: </span>
                  <span className="text-sm text-muted-foreground">Direct consumer access</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-purple-500 mt-1.5 flex-shrink-0"></div>
                <div>
                  <span className="text-sm font-medium">Global: </span>
                  <span className="text-sm text-muted-foreground">International export markets</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-purple-500 mt-1.5 flex-shrink-0"></div>
                <div>
                  <span className="text-sm font-medium">B2B: </span>
                  <span className="text-sm text-muted-foreground">Wholesale & institutional buyers</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}