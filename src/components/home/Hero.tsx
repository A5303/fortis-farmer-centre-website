// src/components/home/Hero.tsx
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, Truck, CheckCircle2 } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16">
      {/* Background with solid color fallback + optional gradient */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80")',
          backgroundColor: '#0f766e', // Emerald-800 as fallback
        }}
      >
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/90 via-emerald-800/85 to-emerald-700/80" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/20 border border-amber-500/30 mb-8 animate-fade-in">
            <Shield className="w-4 h-4 text-amber-400" />
            <span className="text-amber-400 text-sm font-medium">36-Month Supply Guarantee</span>
          </div>

          {/* Headline */}
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 animate-slide-up">
            Premium Bulk Produce,{" "}
            <span className="text-amber-300">Directly From</span>{" "}
            Kenyan Farms
          </h1>

          {/* Subheadline */}
          <p className="text-white/90 text-lg md:text-xl leading-relaxed mb-8 max-w-2xl animate-slide-up" style={{ animationDelay: '0.1s' }}>
            Secure your supply chain with Kenya's most trusted B2B agricultural partner. 
            Full traceability, certified quality, guaranteed delivery for up to 36 months.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <Link to="/quote">
              <Button 
                size="lg" 
                className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-6 text-lg font-semibold transition-all duration-300 hover:scale-105"
              >
                Request Bulk Quote
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Link to="/program">
              <Button 
                variant="outline" 
                size="lg"
                className="border-2 border-white text-white hover:bg-white/10 px-8 py-6 text-lg font-semibold transition-all duration-300 hover:scale-105"
              >
                Explore 36-Month Program
              </Button>
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap gap-8 animate-fade-in" style={{ animationDelay: '0.3s' }}>
            {[
              { icon: CheckCircle2, text: "GlobalG.A.P Certified" },
              { icon: Truck, text: "2+ Counties Coverage" },
              { icon: Shield, text: "100% Traceable" },
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-white/10 backdrop-blur-sm">
                  <item.icon className="w-6 h-6 text-amber-300" />
                </div>
                <span className="text-white font-medium">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-2">
          <div className="w-1.5 h-2.5 rounded-full bg-amber-400" />
        </div>
      </div>
    </section>
  );
}