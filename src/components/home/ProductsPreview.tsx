import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import avocadosImage from "@/assets/avocados.jpg";
import beansImage from "@/assets/beans.jpg";
import tomatoesImage from "@/assets/tomatoes.jpg";

const products = [
  {
    name: "Hass Avocados",
    image: avocadosImage,
    description: "Premium export-quality Hass avocados from Murang'a highlands. Rich, creamy texture perfect for processing.",
    moq: "1,000 kg",
    seasons: "Mar-Sep",
    certifications: ["GlobalG.A.P", "KEPHIS"],
  },
  {
    name: "French Beans",
    image: beansImage,
    description: "Fresh, tender French beans and kidney beans from Kirinyaga. Ideal for export and local processing.",
    moq: "1,000 kg",
    seasons: "Year-round",
    certifications: ["GlobalG.A.P", "Organic"],
  },
  {
    name: "Fresh Tomatoes",
    image: tomatoesImage,
    description: "Vine-ripened tomatoes from our partner farms. Consistent supply for food processors and wholesalers.",
    moq: "1,000 kg",
    seasons: "Year-round",
    certifications: ["KEPHIS", "KS EAS"],
  },
];

export default function ProductsPreview() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-16">
          <div className="max-w-2xl">
            <span className="text-gold font-semibold text-sm uppercase tracking-wider">Our Products</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mt-4 mb-4">
              Premium Kenyan Produce
            </h2>
            <p className="text-muted-foreground text-lg">
              Any crop or livestock farming that can grow in the middle ecological zone (Kirinyaga & Murang'a) our farmers are ready to do it with utmost excellence.
            </p>
          </div>
          <Link to="/products">
            <Button variant="outline" size="lg">
              View All Products
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div
              key={index}
              className="group bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-elevated transition-all duration-300"
            >
              {/* Image */}
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                  {product.name}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {product.description}
                </p>

                {/* Details */}
                <div className="flex flex-wrap gap-4 mb-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">MOQ:</span>
                    <span className="font-semibold text-foreground ml-1">{product.moq}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Season:</span>
                    <span className="font-semibold text-foreground ml-1">{product.seasons}</span>
                  </div>
                </div>

                {/* Certifications */}
                <div className="flex flex-wrap gap-2">
                  {product.certifications.map((cert, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium"
                    >
                      {cert}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
