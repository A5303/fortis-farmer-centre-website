import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Package } from "lucide-react";

// Import images for all products
import avocadosImage from "@/assets/avocados.jpg";
import frenchBeansImage from "@/assets/frenchbeans.jpg";
import tomatoesImage from "@/assets/tomatoes.jpg";
import snowPeasImage from "@/assets/snowpeas.jpg";
import babyCornImage from "@/assets/corn.jpg";
import capsicumImage from "@/assets/bellpeppers.jpg";
import courgettesImage from "@/assets/zucchini.jpg";
import bananasImage from "@/assets/bananas.jpg";
import mangoesImage from "@/assets/mangoes.jpg";
import passionFruitImage from "@/assets/passionfruits.jpg";
import pawpawImage from "@/assets/pawpaw.jpg";
import sweetPotatoesImage from "@/assets/sweetpotatoes.jpg";
import kaleImage from "@/assets/kales.jpg";
import cabbageImage from "@/assets/cabbages.jpg";
import spinachImage from "@/assets/spinach.jpg";
import irishPotatoesImage from "@/assets/potatoes.jpg";
import carrotsImage from "@/assets/carrots.jpg";
import goatMeatImage from "@/assets/goatmeat.jpg";
import chickenImage from "@/assets/chicken.jpg";
import eggsImage from "@/assets/eggs.jpg";
//import porkImage from "@/assets/pigs.jpg";
import rabbitMeatImage from "@/assets/rabbitmeat.jpg";
import goatMilkImage from "@/assets/goatmilk.jpg";
import riceImage from "@/assets/mwearice.jpg";
import dryBeansImage from "@/assets/drybeans.jpg";
import greenGramsImage from "@/assets/greengrams.jpg";
import dairyImage from "@/assets/dairy.jpg"; 
import ducksImage from "@/assets/ducks.jpg"; 
import exoticHerbsImage from "@/assets/exoticherbs.jpg"; 
import sorghumImage from "@/assets/sorghum.jpg"; 
import turkeysImage from "@/assets/turkeys.jpg";
import sesameImage from "@/assets/sesame.jpg";
// All products in a single array
const allProducts = [
  {
    id: "avocados",
    name: "Hass Avocados",
    image: avocadosImage,
    description: "Premium export-quality Hass avocados with creamy texture and high oil content.",
  },
  {
    id: "french-beans",
    name: "French Beans",
    image: frenchBeansImage,
    description: "Premium export-grade French beans, tender and fresh.",
  },
  {
    id: "tomatoes",
    name: "Fresh Tomatoes",
    image: tomatoesImage,
    description: "Vine-ripened tomatoes for fresh market and processing.",
  },
  {
    id: "snow-peas",
    name: "Snow Peas",
    image: snowPeasImage,
    description: "Sweet, crisp snow peas perfect for export markets.",
  },
  {
    id: "baby-corn",
    name: "Baby Corn",
    image: babyCornImage,
    description: "Tender baby corn for canning and fresh export.",
  },
  {
    id: "capsicum",
    name: "Bell Peppers",
    image: capsicumImage,
    description: "Colorful bell peppers in red, yellow, and green varieties.",
  },
  {
    id: "courgettes",
    name: "Courgettes/Zucchini",
    image: courgettesImage,
    description: "Fresh courgettes for export and local markets.",
  },
  {
    id: "bananas",
    name: "Bananas",
    image: bananasImage,
    description: "Cavendish & Apple bananas, sweet and fresh.",
  },
  {
    id: "mangoes",
    name: "Mangoes",
    image: mangoesImage,
    description: "Ngowe, Apple, and Kent varieties, sweet and juicy.",
  },
  {
    id: "passion-fruit",
    name: "Passion Fruit",
    image: passionFruitImage,
    description: "Purple and yellow varieties with high juice content.",
  },
  {
    id: "pawpaw",
    name: "Pawpaw/Papaya",
    image: pawpawImage,
    description: "Sweet, ripe pawpaw for fresh consumption.",
  },
  {
    id: "sweet-potatoes",
    name: "Sweet Potatoes",
    image: sweetPotatoesImage,
    description: "Orange, purple, and white flesh varieties.",
  },
  {
    id: "kale",
    name: "Kale/Sukuma Wiki",
    image: kaleImage,
    description: "Fresh, leafy kale for daily consumption.",
  },
  {
    id: "cabbage",
    name: "Cabbage",
    image: cabbageImage,
    description: "Fresh cabbage heads in various sizes.",
  },
  {
    id: "spinach",
    name: "Spinach",
    image: spinachImage,
    description: "Fresh spinach leaves for cooking and salads.",
  },
  {
    id: "irish-potatoes",
    name: "Irish Potatoes",
    image: irishPotatoesImage,
    description: "Various potato varieties for cooking and processing.",
  },
  {
    id: "carrots",
    name: "Carrots",
    image: carrotsImage,
    description: "Fresh, crunchy carrots rich in beta-carotene.",
  },
  {
    id: "goat-meat",
    name: "Goat Meat",
    image: goatMeatImage,
    description: "Fresh, organic goat meat from free-range farms.",
  },
  {
    id: "chicken",
    name: "Chicken (Broilers)",
    image: chickenImage,
    description: "21-45 day old broilers raised on natural feed.",
  },
  {
    id: "ducks",
    name: "Ducks",
    image: ducksImage,
    description: "Fresh duck meat and eggs from free-range farms.",
  },
   {
    id: "turkeys",
    name: "Turkeys",
    image: turkeysImage,
    description: "Fresh turkey meat for holidays and special occasions.",
  },
  {
    id: "eggs",
    name: "Eggs",
    image: eggsImage,
    description: "Fresh chicken eggs from free-range farms.",
  },
  {
    id: "rabbit-meat",
    name: "Rabbit Meat",
    image: rabbitMeatImage,
    description: "Lean, healthy rabbit meat, high protein alternative.",
  },
  {
    id: "goat-milk",
    name: "Goats",
    image: goatMilkImage,
    description: "Fresh goat milk, easier to digest and rich in nutrients.",
  },
  {
    id: "dairy",
    name: "Dairy Products",
    image: dairyImage,
    description: "Fresh milk, yogurt, and cheese from grass-fed cows.",
  },
  {
    id: "rice",
    name: "Mwea Rice",
    image: riceImage,
    description: "Premium rice from Mwea irrigation scheme.",
  },
  {
    id: "dry-beans",
    name: "Dry Beans",
    image: dryBeansImage,
    description: "Various bean varieties like rose coco and mwitemania.",
  },
  {
    id: "green-grams",
    name: "Green Grams",
    image: greenGramsImage,
    description: "Dried green grams perfect for cooking.",
  },
  {
    id: "exotic-herbs",
    name: "Exotic Herbs",
    image: exoticHerbsImage,
    description: "Premium herbs like rosemary, thyme, basil, and mint.",
  },
  {
    id: "sorghum",
    name: "Sorghum",
    image: sorghumImage,
    description: "Nutritious sorghum grain for flour and animal feed.",
  },
  {
    id: "sesame",  
    name: "Sesame",
    image: sesameImage,
    description: "High-quality sesame seeds for oil and culinary uses.",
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

              <p className="text-primary-foreground/80 text-lg leading-relaxed mt-4">
                ASK FORTIS
              </p>

              <p className="text-primary-foreground/80 text-lg leading-relaxed mt-2">
                For any crop, fruit, herbs or livestock that can do well in Murang'a or Kirinyaga, 
                take away your stresses and enjoy peace of mind for 36 months:
              </p>
                <ul className="text-primary-foreground/80 text-lg leading-relaxed mt-4 space-y-2 ml-6 list-disc">
                  <li>Fortis is ready to grow any crop for 36 months</li>
                  <li>Fortis is ready to do livestock (Dairy, goat, duck, poultry etc) for 36 months</li>
                </ul>

                <p className="text-primary-foreground/80 text-lg leading-relaxed mt-4">
                  Just do it with Fortis and enjoy top quality and top prices all through.
                </p>
            </div>
          </div>
        </section>

        {/* All Products Grid */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
                Browse Products
              </h2>
              <p className="text-muted-foreground max-w-3xl mx-auto">
                Sourced directly from certified farms. Explore our extensive range of fresh produce, meats, and grains-all meeting international quality standards.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {allProducts.map((product) => (
                <div key={product.id} className="bg-card rounded-xl overflow-hidden border border-border hover:border-primary/30 transition-all duration-300 group">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-base text-foreground group-hover:text-primary transition-colors mb-2">
                      {product.name}
                    </h3>
                    
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                      {product.description}
                    </p>
                    
                    <Link to={`/quote?product=${product.id}`} className="block">
                      <Button variant="outline" size="sm" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        <Package className="w-3 h-3" />
                        Request Quote
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-secondary">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
              Need Multiple/Custom Products?
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
              Get a combined quote for all your produce needs from us today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/quote">
                <Button variant="gold" size="lg">
                  <Package className="w-4 h-4" />
                  Get Bulk Quote
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="outline" size="lg">
                  Contact Our Team
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}