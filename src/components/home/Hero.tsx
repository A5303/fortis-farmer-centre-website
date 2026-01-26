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
          {/* Badge - with darker background for contrast */}
          <div 
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-forest-dark/70 backdrop-blur-sm border border-gold/40 mb-8 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
            }`}
            style={{ transitionDelay: '100ms' }}
          >
            <Shield className="w-4 h-4 text-gold animate-pulse" />
            <span className="text-gold text-sm font-medium">
              Welcome To A World Class Food Supply Experience Made In Kenya.
            </span>
          </div>

          {/* Headline */}
          <h1 
            className={`font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-8 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '300ms' }}
          >
            Farm to Table,{" "}
            <span className="text-gradient-gold">
              Organized, Fair
            </span>{" "}
            & Disciplined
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
                    We integrate global best farming practices across thousands of farmers in 36-month farming contract 
                    partnerships, ensuring quality consistency and supply reliability.
                  </p>
                </div>
                
                <div 
                  className={`transition-all duration-700 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}
                  style={{ transitionDelay: '600ms' }}
                >
                  <p className="text-sm md:text-base leading-relaxed bg-black/20 backdrop-blur-sm rounded-lg p-4">
                    Our zero-deviation and end-to-end approach guarantees natural and safe food without shortcuts by so doing, elevate food 
                    safety to zero post harvest-chemical residues.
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
                    partnered farmers will cultivate it for you so that you can enjoy 36 months of uninterrupted supply sufficiency and 
                    consistent quality.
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
                    equipment, etc., who provide direct supplies for 36 months, guaranteeing supply sufficiency and quality consistency.
                  </p>
                </div>
                
                <div 
                  className={`transition-all duration-700 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}
                  style={{ transitionDelay: '1000ms' }}
                >
                  <p className="text-sm md:text-base leading-relaxed bg-black/20 backdrop-blur-sm rounded-lg p-4">
                    Farming at Fortis Farmers Centre begins with the customer in mind. We also work closely with low-cost financial 
                    solution providers to deliver 36-month supply sufficiency without hiccups.
                  </p>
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