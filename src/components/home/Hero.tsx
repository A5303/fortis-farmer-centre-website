import { useState, useEffect } from "react";
import { Shield, ArrowRight, CheckCircle2, Truck } from "lucide-react";
import { Link } from "react-router-dom";

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Clean Background */}
      <div className="absolute inset-0 z-0">
        {/* Solid background with subtle gradient */}
        <div className="absolute inset-0 bg-forest-dark">
          <div className="absolute inset-0 bg-gradient-to-br from-forest-dark via-forest-dark/95 to-forest-dark/90" />
        </div>
        
        {/* Very subtle overlay animation */}
        <div 
          className={`absolute inset-0 bg-gradient-to-r from-forest-dark/95 via-forest-dark/80 to-forest-dark/40 transition-opacity duration-2000 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          {/* Badge - Simple fade in */}
          <div 
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/20 mb-8 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
            }`}
            style={{ transitionDelay: '100ms' }}
          >
            <Shield className="w-4 h-4 text-gold" />
            <span className="text-gold text-sm font-medium">
              Welcome To A World Class Food Supply Experience Made In Kenya.
            </span>
          </div>

          {/* Headline - Clean fade up */}
          <h1 
            className={`font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-cream leading-tight mb-6 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '300ms' }}
          >
            Farm to Table,{" "}
            <span className="relative inline-block">
              <span className="relative z-10 bg-gradient-to-r from-gold to-gold/80 bg-clip-text text-transparent">
                Organized, Fair
              </span>
            </span>{" "}
            & Disciplined
          </h1>

          {/* Subheadline - Simple fade */}
          <p 
            className={`text-cream/80 text-lg md:text-xl leading-relaxed mb-8 max-w-2xl transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '500ms' }}
          >
            Fortis Farmer Centre operates an enclosed food supply circuit connecting farms, collection centers, 
            central stores, and end users. Every product is traceable from farm to table with strict quality control.
          </p>

          {/* CTA Buttons - Clean hover effects */}
          <div 
            className={`flex flex-col sm:flex-row gap-4 mb-12 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '700ms' }}
          >
            <Link 
              to="/quote" 
              className="group inline-flex items-center justify-center px-8 py-4 rounded-full bg-gradient-to-r from-gold to-gold/80 text-forest-dark font-bold text-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
            >
              Partner With Us
              <ArrowRight className="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            
            <Link 
              to="/program" 
              className="group inline-flex items-center justify-center px-8 py-4 rounded-full border-2 border-gold text-gold font-bold text-lg transition-all duration-300 hover:scale-[1.02] hover:bg-gold/5"
            >
              Explore Our System
            </Link>
          </div>

          {/* Trust Indicators - Fade in sequence */}
          <div 
            className={`flex flex-wrap gap-6 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '900ms' }}
          >
            {[
              { icon: CheckCircle2, text: "100% Traceable" },
              { icon: Truck, text: "Seamless Circuit" },
              { icon: Shield, text: "Ethical Partnerships" },
            ].map((item, index) => (
              <div 
                key={index} 
                className={`flex items-center gap-2 text-cream/80 transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
                style={{ transitionDelay: `${1000 + (index * 100)}ms` }}
              >
                <item.icon className="w-5 h-5 text-gold" />
                <span className="text-sm font-medium">
                  {item.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Simple Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <div className="relative">
          <div className="w-10 h-14 rounded-full border border-cream/20 flex items-start justify-center p-2">
            <div className="w-1.5 h-4 rounded-full bg-gold animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
}