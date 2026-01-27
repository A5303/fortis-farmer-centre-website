import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
//import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
//import { useState } from "react";
import { Shield, Lock, Calendar, TrendingUp, AlertTriangle, TrendingDown, Trash2, HelpCircle, DollarSign } from "lucide-react";

// Traditional Chain Problems Component Data
const chainSteps = [
  { label: "Farmers", color: "bg-amber-500" },
  { label: "Open-Air Markets", color: "bg-orange-500" },
  { label: "Middlemen", color: "bg-red-500" },
  { label: "Retail Produce Market", color: "bg-rose-500" },
  { label: "Consumers", color: "bg-pink-500" },
];

const problems = [
  {
    icon: DollarSign,
    title: "Multiple Middlemen",
    description: "Each intermediary takes a cut, inflating final prices while reducing farmer earnings",
  },
  {
    icon: AlertTriangle,
    title: "Inconsistent Quality",
    description: "No standardized handling means unpredictable produce quality at each stage",
  },
  {
    icon: Trash2,
    title: "Post-Harvest Losses",
    description: "Harvest of premature crops, mechanical damage,Lack of proper storage and transport leads to significant food wastage",
  },
  {
    icon: HelpCircle,
    title: "No Feedback Loop",
    description: "Farmers have no insight into consumer demand, leading to mismatched production",
  },
  {
    icon: TrendingDown,
    title: "Lower Farmer Income",
    description: "Farmers receive a fraction of the final price due to profit-taking intermediaries",
  },
  {
    icon: Shield,
    title: "Safety",
    description: "Traditional markets lack food safety standards, offers consumers untraceable, chemically-treated produce with zero accountability or fair compensation.",
  },
];

const benefits = [
  {
    icon: Lock,
    title: "Price Stability",
    description: "Lock in today's prices for the entire contract duration. Protect against market volatility and inflation.",
  },
  {
    icon: Calendar,
    title: "Guaranteed Supply Of Upto 36 Months",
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


export default function Program() {


  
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
                <span className="text-gold text-sm font-medium">Welcome To A World Class Food Supply Experience Made In Kenya.</span>
              </div>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-cream mt-4 mb-6">
                The Fortis Food Supply Experience
              </h1>
              <p className="text-cream/80 text-lg leading-relaxed">
                Join our vertically integrated food supply system connecting farms, multi-produce collection centers, 
               fortis central stores, and consumers. Organized, fair, and disciplined-at every transfer point.
              </p>
            </div>
          </div>
        </section>

        {/* Traditional Chain Problems Section - Added Here */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            {/* Header */}
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-destructive font-semibold text-sm uppercase tracking-wider">The Problem</span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mt-4 mb-6">
                Traditional Supply Chains Are Broken
              </h2>
              <p className="text-muted-foreground text-lg">
                A fragmented, chaotic system that hurts everyone except the middlemen.
              </p>
            </div>

            {/* Chaotic Chain Visualization */}
            <div className="relative max-w-4xl mx-auto mb-16">
              {/* Background chaos lines */}
              <div className="absolute inset-0 overflow-hidden opacity-20">
                <svg className="w-full h-full" viewBox="0 0 800 200">
                  {[...Array(15)].map((_, i) => (
                    <path
                      key={i}
                      d={`M ${50 + i * 50} 100 Q ${100 + i * 40} ${50 + Math.random() * 100} ${200 + i * 45} ${80 + Math.random() * 40} T ${400 + i * 30} ${60 + Math.random() * 80} T ${600 + i * 20} ${90 + Math.random() * 30} T 750 100`}
                      fill="none"
                      stroke="hsl(var(--destructive))"
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                      className="animate-pulse"
                      style={{ animationDelay: `${i * 0.2}s` }}
                    />
                  ))}
                </svg>
              </div>

              {/* Chain steps */}
              <div className="relative flex flex-wrap justify-center items-center gap-2 md:gap-0">
                {chainSteps.map((step, index) => (
                  <div key={step.label} className="flex items-center">
                    <div className="flex flex-col items-center">
                      <div
                        className={`w-20 h-20 md:w-24 md:h-24 rounded-full ${step.color} flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform`}
                      >
                        <span className="text-white text-xs md:text-sm font-semibold text-center px-2">
                          {step.label}
                        </span>
                      </div>
                      {index > 0 && index < chainSteps.length - 1 && (
                        <span className="text-destructive text-xs mt-2 font-medium">+profit</span>
                      )}
                    </div>
                    {index < chainSteps.length - 1 && (
                      <div className="hidden md:flex items-center mx-1">
                        <div className="w-8 h-0.5 bg-destructive/50" />
                        <svg className="w-4 h-4 text-destructive/50" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z" />
                        </svg>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Disconnection indicator */}
              <div className="mt-8 flex justify-center">
              </div>
            </div>

            {/* Problems Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {problems.map((problem, index) => (
                <div
                  key={index}
                  className="bg-card border border-border rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="w-12 h-12 rounded-lg bg-destructive/10 flex items-center justify-center mb-4">
                    <problem.icon className="w-6 h-6 text-destructive" />
                  </div>
                  <h3 className="font-semibold text-foreground text-lg mb-2">{problem.title}</h3>
                  <p className="text-muted-foreground text-sm">{problem.description}</p>
                </div>
              ))}
            </div>

            {/* Transition to solution */}
            <div className="mt-16 text-center">
              <p className="text-muted-foreground text-lg mb-6">There's a better way.</p>
              <Link 
                to="/#supply-circuit" 
                className="inline-flex items-center gap-2 text-primary font-semibold hover:text-primary/80 transition-colors"
              >
                <span>Discover the Fortis Food Supply System</span>
                <svg className="w-5 h-5 animate-bounce" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </Link>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
                The Fortis Solution: Organized, Fair & Disciplined
              </h2>
              <p className="text-muted-foreground text-lg">
                Our food supply system solves all traditional supply chain problems.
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

            {/* Comparison */}
            <div className="mt-16 max-w-4xl mx-auto">
              <div className="bg-card rounded-2xl p-8 shadow-card">
                <h3 className="font-serif text-2xl font-bold text-foreground mb-6 text-center">
                  Traditional vs Fortis Food Supply System
                </h3>
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <div className="mb-4">
                      <h4 className="font-semibold text-destructive text-lg mb-2">Traditional Chain</h4>
                      <ul className="space-y-2">
                        <li className="flex items-start gap-2 text-muted-foreground">
                          <div className="w-2 h-2 rounded-full bg-destructive mt-1.5"></div>
                          <span>Planting a crop without a Known buyer</span>
                        </li>
                        <li className="flex items-start gap-2 text-muted-foreground">
                          <div className="w-2 h-2 rounded-full bg-destructive mt-1.5"></div>
                          <span>Planting a crop without a Known selling price</span>
                        </li>
                        <li className="flex items-start gap-2 text-muted-foreground">
                          <div className="w-2 h-2 rounded-full bg-destructive mt-1.5"></div>
                          <span>Farmers cannot predict their income</span>
                        </li>
                        <li className="flex items-start gap-2 text-muted-foreground">
                          <div className="w-2 h-2 rounded-full bg-destructive mt-1.5"></div>
                          <span>Inadequate technical advise on inputs</span>
                        </li>
                        <li className="flex items-start gap-2 text-muted-foreground">
                          <div className="w-2 h-2 rounded-full bg-destructive mt-1.5"></div>
                          <span>Disorganized post-harvest activities driven by unscrupulous business men</span>
                        </li>
                        <li className="flex items-start gap-2 text-muted-foreground">
                          <div className="w-2 h-2 rounded-full bg-destructive mt-1.5"></div>
                          <span>Open-air markets is the pre-dominant destiny</span>
                        </li>
                        <li className="flex items-start gap-2 text-muted-foreground">
                          <div className="w-2 h-2 rounded-full bg-destructive mt-1.5"></div>
                          <span>Farmers getting paid is sometimes 50/50</span>
                        </li>
                        <li className="flex items-start gap-2 text-muted-foreground">
                          <div className="w-2 h-2 rounded-full bg-destructive mt-1.5"></div>
                          <span>Summing up to a 30% productivity</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div>
                    <div className="mb-4">
                      <h4 className="font-semibold text-primary text-lg mb-2">Fortis Circuit</h4>
                      <ul className="space-y-2">
                        <li className="flex items-start gap-2 text-muted-foreground">
                          <div className="w-2 h-2 rounded-full bg-primary mt-1.5"></div>
                          <span>Planting with a Known buyer</span>
                        </li>
                        <li className="flex items-start gap-2 text-muted-foreground">
                          <div className="w-2 h-2 rounded-full bg-primary mt-1.5"></div>
                          <span>Planting with a known selling price</span>
                        </li>
                        <li className="flex items-start gap-2 text-muted-foreground">
                          <div className="w-2 h-2 rounded-full bg-primary mt-1.5"></div>
                          <span>Farmers can predict their income</span>
                        </li>
                         <li className="flex items-start gap-2 text-muted-foreground">
                          <div className="w-2 h-2 rounded-full bg-primary mt-1.5"></div>
                          <span>Certified appointed suppliers are involved in the joint production plan</span>
                        </li>
                         <li className="flex items-start gap-2 text-muted-foreground">
                          <div className="w-2 h-2 rounded-full bg-primary mt-1.5"></div>
                          <span>Multi-produce collection centres with utmost quality standards</span>
                        </li>
                         <li className="flex items-start gap-2 text-muted-foreground">
                          <div className="w-2 h-2 rounded-full bg-primary mt-1.5"></div>
                          <span>Export markets is the destiny!</span>
                        </li>
                         <li className="flex items-start gap-2 text-muted-foreground">
                          <div className="w-2 h-2 rounded-full bg-primary mt-1.5"></div>
                          <span>Cash-on-delivery payment terms to farmers</span>
                        </li>
                        <li className="flex items-start gap-2 text-muted-foreground">
                          <div className="w-2 h-2 rounded-full bg-primary mt-1.5"></div>
                          <span>Production planning boosting productivity to 75+%</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
