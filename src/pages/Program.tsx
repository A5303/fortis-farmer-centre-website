import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useState } from "react";
import { ArrowRight, Shield, Lock, Calendar, TrendingUp, CheckCircle2 } from "lucide-react";

const benefits = [
  {
    icon: Lock,
    title: "Price Stability",
    description: "Lock in today's prices for the entire contract duration. Protect against market volatility and inflation.",
  },
  {
    icon: Calendar,
    title: "Guaranteed Supply",
    description: "Reserved capacity ensures your orders are fulfilled even during peak demand or shortage periods.",
  },
  {
    icon: TrendingUp,
    title: "Volume Discounts",
    description: "Significant cost savings on committed volumes. The more you commit, the more you save.",
  },
  {
    icon: Shield,
    title: "Priority Access",
    description: "First access to premium harvests and new product varieties before spot-market buyers.",
  },
];

const tiers = [
  {
    name: "Bronze",
    duration: "12 Months",
    discount: "5%",
    features: ["Fixed pricing for 12 months", "Dedicated account manager", "Monthly delivery schedules", "Standard quality grades"],
  },
  {
    name: "Silver",
    duration: "24 Months",
    discount: "10%",
    features: ["Fixed pricing for 24 months", "Priority supply guarantee", "Flexible delivery schedules", "Premium quality grades", "Quarterly business reviews"],
    popular: true,
  },
  {
    name: "Gold",
    duration: "36 Months",
    discount: "15%",
    features: ["Fixed pricing for 36 months", "Exclusive supply guarantee", "Custom delivery schedules", "First access to premium grades", "Farm visit program", "Joint marketing opportunities"],
  },
];

export default function Program() {
  const [selectedProduct, setSelectedProduct] = useState("avocados");
  const [monthlyVolume, setMonthlyVolume] = useState(10000);
  const [duration, setDuration] = useState(24);

  const basePrice = selectedProduct === "avocados" ? 180 : selectedProduct === "beans" ? 120 : 80;
  const discount = duration >= 36 ? 0.15 : duration >= 24 ? 0.10 : 0.05;
  const monthlyValue = monthlyVolume * basePrice;
  const totalValue = monthlyValue * duration;
  const savings = totalValue * discount;

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-24">
        {/* Hero Section */}
        <section className="py-16 hero-gradient">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/20 border border-gold/30 mb-6">
                <Shield className="w-4 h-4 text-gold" />
                <span className="text-gold text-sm font-medium">Long-Term Partnership</span>
              </div>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-cream mt-4 mb-6">
                36-Month Bulk Produce Program
              </h1>
              <p className="text-cream/80 text-lg leading-relaxed">
                Secure your supply chain with Kenya's most comprehensive long-term agricultural partnership. 
                Lock in prices, guarantee volumes, and build a relationship that grows your business.
              </p>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
                Why Commit Long-Term?
              </h2>
              <p className="text-muted-foreground text-lg">
                Our program is designed to give you competitive advantages that spot-market buyers simply can't access.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="bg-card rounded-2xl p-6 shadow-card">
                  <div className="w-12 h-12 rounded-xl bg-gold/20 flex items-center justify-center mb-4">
                    <benefit.icon className="w-6 h-6 text-gold" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-foreground mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        

      </main>
      <Footer />
    </div>
  );
}
