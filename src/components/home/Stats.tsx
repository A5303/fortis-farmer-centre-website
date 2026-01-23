import { useEffect, useState, useRef } from "react";

const stats = [
  { value: 2, label: "Counties Covered", suffix: "+" },
  { value: 25000, label: "Partner Farms", suffix: "+" },
  { value: 100, label: "Traceable Products", suffix: "%" },
];

export default function Stats() {
  const [counts, setCounts] = useState([0, 0, 0]);
  const [hasAnimated, setHasAnimated] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          
          // Animate each number
          stats.forEach((stat, index) => {
            const duration = 2000; // 2 seconds
            const steps = 60;
            const increment = stat.value / steps;
            let current = 0;
            
            const timer = setInterval(() => {
              current += increment;
              if (current >= stat.value) {
                current = stat.value;
                clearInterval(timer);
              }
              
              setCounts(prev => {
                const newCounts = [...prev];
                newCounts[index] = Math.floor(current);
                return newCounts;
              });
            }, duration / steps);
          });
        }
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <section ref={sectionRef} className="py-20 bg-primary relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-r from-gold/10 via-transparent to-gold/10" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex justify-center items-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 lg:gap-24 max-w-4xl">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                {/* Animated Number with Counter */}
                <div className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-gold mb-3 relative">
                  {/* Glow Effect */}
                  <div className="absolute inset-0 text-gold blur-xl opacity-30 animate-pulse">
                    {stat.value}{stat.suffix}
                  </div>
                  
                  {/* Counting Number */}
                  <span className="relative block transform transition-all duration-500">
                    {counts[index].toLocaleString()}{stat.suffix}
                  </span>
                </div>

                {/* Label */}
                <div className="text-primary-foreground/90 text-base md:text-lg font-medium tracking-wide uppercase">
                  {stat.label}
                </div>
                
                {/* Animated Underline */}
                <div className="mt-4 h-1 w-24 mx-auto overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-transparent via-gold to-transparent animate-shimmer" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Overall Stats Description */}
        <div className="mt-16 text-center">
          <div className="text-primary-foreground/70 text-sm md:text-base max-w-2xl mx-auto">
            Driving agricultural excellence through strategic partnerships and innovative supply chain solutions.
          </div>
        </div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div 
            key={i}
            className="absolute w-2 h-2 bg-gold rounded-full animate-float"
            style={{
              left: `${15 + (i * 15)}%`,
              top: `${30 + (i * 10)}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${15 + i * 2}s`,
              opacity: 0.1 + (i * 0.05),
            }}
          />
        ))}
      </div>
    </section>
  );
}