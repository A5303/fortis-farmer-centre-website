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
      {/* Farm Image Background */}
      <div className="absolute inset-0 z-0">
        {/* Farm background image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: 'url(${heroFarmImage})', // or 'url(/hero-farm.jpg)' depending on your folder structure
            backgroundAttachment: 'fixed' // Optional: creates parallax effect
          }}
        />
        
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-br from-forest-dark/90 via-forest-dark/80 to-forest-dark/70" />
        
        {/* Subtle animated gradient overlay */}
        <div 
          className={`absolute inset-0 bg-gradient-to-r from-forest-dark/60 via-forest-dark/50 to-forest-dark/30 transition-opacity duration-2000 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
        />
        
        {/* Floating Vector Icons */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {floatingIcons.map((item, i) => (
            <div 
              key={i}
              className={`absolute opacity-20 animate-float ${item.size}`}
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
        <div className="max-w-3xl">
          {/* Badge */}
          <div 
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-gold/30 mb-8 transition-all duration-700 ${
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
            className={`font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 transition-all duration-1000 ${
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

          {/* Subheadline */}
          <div className="text-white/90 leading-relaxed mb-8 max-w-2xl">
            <p 
              className={`text-lg md:text-xl mb-6 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: '500ms' }}
            >
              Fortis delivers world-class food through meticulously planned systems driven by passion for excellence. 
              We integrate global farming best practices across thousands of small-scale farmers in 36-month contract 
              partnerships, ensuring premium quality and consistent supply.
            </p>
            
            <p 
              className={`text-lg md:text-xl mb-6 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: '600ms' }}
            >
              Our zero-deviation, end-to-end approach guarantees natural, safe food without shortcuts elevating food 
              safety to the highest regional standards. Your search for reliable organic food ends here, with a brand 
              committed to surpassing expectations locally, regionally, and globally.
            </p>
            
            <p 
              className={`text-lg md:text-xl transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: '700ms' }}
            >
              Name the crop, fruit, herb, or livestock thousands of partnered farmers will cultivate it for you 
              through our structured 36-month production arrangements. Complete traceability, ethical partnerships, 
              and seamless supply circuits define the Fortis experience.
            </p>
          </div>

          {/* CTA Buttons */}
          <div 
            className={`flex flex-col sm:flex-row gap-4 mb-12 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '800ms' }}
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
              className="group inline-flex items-center justify-center px-8 py-4 rounded-full bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white font-bold text-lg transition-all duration-300 hover:scale-[1.02] hover:bg-white/20 hover:border-gold hover:text-gold hover:shadow-lg hover:shadow-gold/20"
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
                className={`flex items-center gap-2 text-white/90 transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
                style={{ transitionDelay: `${item.delay}ms` }}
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