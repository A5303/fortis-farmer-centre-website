import { useState, useEffect } from "react";
import { Shield, ArrowRight, CheckCircle2, Truck, Leaf, Wheat, Apple, Sprout } from "lucide-react";
import { Link } from "react-router-dom";
import heroFarmImage from '../../assets/hero-farm.jpg';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  // Floating icons data
  const floatingIcons = [
    { Icon: Leaf, size: "w-4 h-4", delay: 0 },
    { Icon: Wheat, size: "w-5 h-5", delay: 2 },
    { Icon: Apple, size: "w-6 h-6", delay: 4 },
    { Icon: Sprout, size: "w-4 h-4", delay: 1 },
    { Icon: Leaf, size: "w-5 h-5", delay: 3 },
    { Icon: Wheat, size: "w-3 h-3", delay: 5 },
    { Icon: Apple, size: "w-4 h-4", delay: 6 },
    { Icon: Sprout, size: "w-5 h-5", delay: 7 },
  ];

  // Trust indicators
  const trustIndicators = [
    { icon: CheckCircle2, text: "100% Traceable", delay: 1100 },
    { icon: Truck, text: "Seamless Circuit", delay: 1200 },
    { icon: Shield, text: "Ethical Partnerships", delay: 1300 },
  ];

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Farm Image Background - LIGHTER OVERLAY */}
      <div className="absolute inset-0 z-0">
        {/* Farm background image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: `url(${heroFarmImage})`,
            // Optional: Add brightness if image is dark
            filter: 'brightness(1.05) contrast(1.1)'
          }}
        />
        
        {/* LIGHTER Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-br from-forest-dark/70 via-forest-dark/60 to-forest-dark/50" />
        
        {/* Very subtle animated gradient overlay */}
        <div 
          className={`absolute inset-0 bg-gradient-to-r from-forest-dark/40 via-forest-dark/30 to-forest-dark/20 transition-opacity duration-2000 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
        />
        
        {/* Floating Vector Icons */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {floatingIcons.map((item, i) => (
            <div 
              key={i}
              className={`absolute opacity-25 ${item.size}`}
              style={{
                top: `${15 + Math.random() * 70}%`,
                left: `${5 + Math.random() * 90}%`,
                animation: `float ${15 + Math.random() * 10}s ease-in-out infinite`,
                animationDelay: `${item.delay}s`,
              }}
            >
              <item.Icon className="text-gold" strokeWidth={1.5} />
            </div>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl">
          {/* Badge - NOW WITH "Farm to Table..." in regular weight */}
          <div 
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-forest-dark/70 backdrop-blur-sm border border-gold/40 mb-8 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
            }`}
            style={{ transitionDelay: '100ms' }}
          >
            <Shield className="w-4 h-4 text-gold animate-pulse" />
            <span className="text-gold text-sm font-medium">
              Farm to Table, Organized, Fair & Disciplined
            </span>
          </div>

          {/* Headline - NOW WITH "Welcome To A World Class..." as main headline */}
          <h1 
            className={`font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-8 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '300ms' }}
          >
            <span className="text-gradient-gold">
              Welcome To A World Class Food Supply Experience Made In Kenya.
            </span>
          </h1>

          {/* Subheadline - TWO COLUMN LAYOUT */}
          <div className="text-white/95 mb-10 max-w-full">
            <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
              {/* Left Column */}
              <div className="space-y-4">
                <div 
                  className={`transition-all duration-700 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}
                  style={{ transitionDelay: '500ms' }}
                >
                  <p className="text-sm md:text-base leading-relaxed bg-black/20 backdrop-blur-sm rounded-lg p-4">
                    Fortis delivers world-class food through meticulously planned systems driven by passion for excellence. 
                    We integrate the best climate smart farming practices across thousands of farmers in 36-month farming contracts, ensuring quality consistency and supply reliability.
                  </p>
                </div>
                
                <div 
                  className={`transition-all duration-700 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}
                  style={{ transitionDelay: '600ms' }}
                >
                  <p className="text-sm md:text-base leading-relaxed bg-black/20 backdrop-blur-sm rounded-lg p-4">
                    Our end-to-end approach guarantees natural and safe food without fears of post harvest-chemical residues in an enviromentally protected farming ecosystem.
                  </p>
                </div>
                
                <div 
                  className={`transition-all duration-700 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}
                  style={{ transitionDelay: '700ms' }}
                >
                  <p className="text-sm md:text-base leading-relaxed bg-black/20 backdrop-blur-sm rounded-lg p-4">
                    Your search for reliable safe food ends here, with a brand committed to surpassing quality expectations locally, regionally, and globally.
                  </p>
                </div>
              </div>
              
              {/* Right Column */}
              <div className="space-y-4">
                <div 
                  className={`transition-all duration-700 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}
                  style={{ transitionDelay: '800ms' }}
                >
                  <p className="text-sm md:text-base leading-relaxed bg-black/20 backdrop-blur-sm rounded-lg p-4">
                    Name the crop, fruit, herb, or livestock that can grow in the middle ecological zone (Kirinyaga & Murang'a) and 25,000+ 
                    farmers will cultivate it for you so that you can enjoy 36 months of uninterrupted supply.The appointed suppliers participate in a joint production planning for every produce.
                  </p>
                </div>
                
                <div 
                  className={`transition-all duration-700 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}
                  style={{ transitionDelay: '900ms' }}
                >
                  <p className="text-sm md:text-base leading-relaxed bg-black/20 backdrop-blur-sm rounded-lg p-4">
                    Fortis Farmers Centre partners with credible & trustworthy suppliers of inputs, seedlings, fertilizers, day-old chicks, 
                    equipment, etc., who provide direct supplies for 36 months.
                  </p>
                </div>
                
                <div 
                  className={`transition-all duration-700 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}
                  style={{ transitionDelay: '1000ms' }}
                >
                  <div className="bg-black/20 backdrop-blur-sm rounded-lg p-3">
                    {/* Summary / Preview */}
                    <p className="text-sm text-white/90 mb-2">
                      Fortis ensures farmers have <strong>known buyers & pre‑agreed prices</strong> for predictable income, with <strong>cash‑on‑delivery</strong> payments and quality monitoring.
                    </p>
                    
                    {/* Expandable Full Content */}
                    <details className="group">
                      <summary className="cursor-pointer text-gold text-xs font-medium flex items-center justify-between">
                        <span>Read full details</span>
                        <span className="transform transition-transform duration-300 group-open:rotate-180">▼</span>
                      </summary>
                      
                      <div className="mt-3 pt-3 border-t border-gold/20 space-y-3">
                        <div>
                          <p className="text-sm text-white font-medium mb-1">The Fortis Farming Model:</p>
                          <ul className="text-xs text-white/85 space-y-1.5 pl-4">
                            <li className="flex items-start">
                              <span className="text-gold mr-2">•</span>
                              <span><strong>Guaranteed Market:</strong> Known buyers + pre‑agreed prices = predictable farmer income</span>
                            </li>
                            <li className="flex items-start">
                              <span className="text-gold mr-2">•</span>
                              <span><strong>Immediate Payment:</strong> Cash on delivery with group‑based quality monitoring</span>
                            </li>
                            <li className="flex items-start">
                              <span className="text-gold mr-2">•</span>
                              <span><strong>Quality Assurance:</strong> Rigorous compliance to customer specifications</span>
                            </li>
                          </ul>
                        </div>
                        
                        <div>
                          <p className="text-sm text-white font-medium mb-1">Enhanced Value Chain:</p>
                          <p className="text-xs text-white/85">
                            This structured approach improves agricultural credit ratings, enabling partnerships with financial providers to support farmers and all value chain actors.
                          </p>
                        </div>
                        
                        <div>
                          <p className="text-sm text-white font-medium mb-1">Complete System:</p>
                          <p className="text-xs text-white/85">
                            Fortis offers an all‑inclusive, end‑to‑end configuration—a truly world‑class food supply experience made in Kenya.
                          </p>
                        </div>
                        
                        <div className="pt-2">
                          <p className="text-gold text-sm font-medium italic">
                            Level up & plug in to this amazing experience.
                          </p>
                          <p className="text-gold font-bold text-sm mt-1">
                            Your food supply is sorted.
                          </p>
                        </div>
                      </div>
                    </details>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div 
            className={`flex flex-col sm:flex-row gap-4 mb-12 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '1100ms' }}
          >
            <Link 
              to="/quote" 
              className="group inline-flex items-center justify-center px-8 py-4 rounded-full bg-gradient-to-r from-gold to-gold/80 text-forest-dark font-bold text-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-gold/30 relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center">
                Partner With Us
                <ArrowRight className="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1 group-hover:scale-110" />
              </span>
            </Link>
            
            <Link 
              to="/program" 
              className="group inline-flex items-center justify-center px-8 py-4 rounded-full bg-forest-dark/70 backdrop-blur-sm border-2 border-gold/40 text-white font-bold text-lg transition-all duration-300 hover:scale-[1.02] hover:bg-forest-dark/90 hover:border-gold hover:text-gold hover:shadow-lg hover:shadow-gold/20"
            >
              Explore Our System
              <ArrowRight className="w-5 h-5 ml-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap gap-6">
            {trustIndicators.map((item, index) => (
              <div 
                key={index} 
                className={`flex items-center gap-2 text-white transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
                style={{ transitionDelay: `${item.delay + 1000}ms` }}
              >
                <div className="relative">
                  <item.icon className="w-5 h-5 text-gold" />
                </div>
                <span className="text-sm font-medium">
                  {item.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}