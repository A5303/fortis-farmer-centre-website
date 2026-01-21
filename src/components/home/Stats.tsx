const stats = [
  { value: "2+", label: "Counties Covered" },
  { value: "25000+", label: "Partner Farms" },
  { value: "15K", label: "Tonnes Annually" },
  { value: "98%", label: "On-Time Delivery" },
];

export default function Stats() {
  return (
    <section className="py-16 bg-primary">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="font-serif text-4xl md:text-5xl font-bold text-gold mb-2">
                {stat.value}
              </div>
              <div className="text-primary-foreground/80 text-sm md:text-base">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
