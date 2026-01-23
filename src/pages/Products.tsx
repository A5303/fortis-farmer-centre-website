import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Package } from "lucide-react";
import avocadosImage from "@/assets/avocados.jpg";
import beansImage from "@/assets/beans.jpg";
import tomatoesImage from "@/assets/tomatoes.jpg";

const products = [
  {
    id: "avocados",
    name: "Hass Avocados",
    image: avocadosImage,
    description: "Premium export-quality Hass avocados sourced from the fertile highlands of Murang'a County. Known for their rich, creamy texture and exceptional oil content, our avocados are perfect for food processing, export, and wholesale distribution.",
    moq: "1,000 kg",
    priceRange: "Contact for bulk pricing",
    seasons: "March - September (Peak)",
    certifications: ["GlobalG.A.P", "KEPHIS", "Rainforest Alliance"],
    grades: ["Grade 1 Export", "Grade 2 Local Premium", "Processing Grade"],
    packaging: ["4kg cartons", "Bulk bins", "Custom packaging available"],
  },
  {
    id: "beans",
    name: "French & Kidney Beans",
    image: beansImage,
    description: "Fresh, tender French beans and premium kidney beans from Kirinyaga County's fertile volcanic soils. Our beans meet European export standards and are ideal for processing, canning, and fresh market supply.",
    moq: "1,000 kg",
    priceRange: "Contact for bulk pricing",
    seasons: "Year-round supply",
    certifications: ["GlobalG.A.P", "Organic Certified", "KEPHIS"],
    grades: ["Extra Fine", "Fine", "Bobby", "Processing Grade"],
    packaging: ["6kg cartons", "Bulk bags", "IQF ready"],
  },
  {
    id: "tomatoes",
    name: "Fresh Tomatoes",
    image: tomatoesImage,
    description: "Vine-ripened tomatoes from our network of greenhouses and open-field farms across Central Kenya. Consistent quality year-round, perfect for paste production, fresh market supply, and food service.",
    moq: "1,000 kg",
    priceRange: "Contact for bulk pricing",
    seasons: "Year-round supply",
    certifications: ["KEPHIS", "KS EAS 38"],
    grades: ["Premium Fresh", "Standard", "Processing Grade"],
    packaging: ["20kg crates", "Bulk bins", "Sorted by size"],
  },
];

export default function Products() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-24">
        {/* Hero Section */}
        <section className="py-16 bg-primary">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <span className="text-gold font-semibold text-sm uppercase tracking-wider">Our Products</span>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-primary-foreground mt-4 mb-6">
                World-class Produce
              </h1>
              <p className="text-primary-foreground/80 text-lg leading-relaxed">
                Every product in our food supply-chain is fully traceable from farm to table. 
                Strict quality control at each transfer point ensures consistent excellence.
              </p>
            </div>
          </div>
        </section>

        {/* Products List */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 space-y-16">
            {products.map((product, index) => (
              <div
                key={product.id}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Image */}
                <div className={`${index % 2 === 1 ? "lg:order-2" : ""}`}>
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-elevated">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Content */}
                <div className={`${index % 2 === 1 ? "lg:order-1" : ""}`}>
                  <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
                    {product.name}
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {product.description}
                  </p>

                  {/* Details Grid */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-secondary rounded-lg p-4">
                      <span className="text-xs text-muted-foreground uppercase tracking-wider">Min. Order</span>
                      <p className="font-semibold text-foreground mt-1">{product.moq}</p>
                    </div>
                    <div className="bg-secondary rounded-lg p-4">
                      <span className="text-xs text-muted-foreground uppercase tracking-wider">Availability</span>
                      <p className="font-semibold text-foreground mt-1">{product.seasons}</p>
                    </div>
                  </div>

                  {/* Certifications */}
                  <div className="mb-6">
                    <span className="text-sm font-medium text-foreground">Certifications:</span>
                    <div className="flex flex-wrap gap-2 mt-2">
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

                  {/* Grades */}
                  <div className="mb-6">
                    <span className="text-sm font-medium text-foreground">Available Grades:</span>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {product.grades.map((grade, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 rounded-full bg-gold/10 text-gold-dark text-xs font-medium"
                        >
                          {grade}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Link to="/quote">
                    <Button variant="gold" size="lg">
                      <Package className="w-4 h-4" />
                      Request Quote for {product.name}
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-secondary">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
              Need a Custom Product?
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
              We can source additional produce varieties based on your requirements. 
              Contact us to discuss your specific needs.
            </p>
            <Link to="/contact">
              <Button variant="default" size="lg">
                Contact Our Team
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
