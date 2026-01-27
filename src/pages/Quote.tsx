import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Send, Building2, Package, Calendar, MessageSquare, Truck } from "lucide-react";

// All products from your products page
const products = [
  { id: "avocados", name: "Hass Avocados" },
  { id: "french-beans", name: "French Beans" },
  { id: "tomatoes", name: "Fresh Tomatoes" },
  { id: "snow-peas", name: "Snow Peas" },
  { id: "baby-corn", name: "Baby Corn" },
  { id: "bell-peppers", name: "Bell Peppers" },
  { id: "courgettes", name: "Courgettes/Zucchini" },
  { id: "bananas", name: "Bananas" },
  { id: "mangoes", name: "Mangoes" },
  { id: "passion-fruit", name: "Passion Fruit" },
  { id: "pawpaw", name: "Pawpaw/Papaya" },
  { id: "sweet-potatoes", name: "Sweet Potatoes" },
  { id: "kale", name: "Kale/Sukuma Wiki" },
  { id: "cabbage", name: "Cabbage" },
  { id: "spinach", name: "Spinach" },
  { id: "irish-potatoes", name: "Irish Potatoes" },
  { id: "carrots", name: "Carrots" },
  { id: "goat-meat", name: "Goat Meat" },
  { id: "chicken", name: "Chicken (Broilers)" },
  { id: "eggs", name: "Eggs" },
  { id: "pigs", name: "Pigs" },
  { id: "rabbit-meat", name: "Rabbit Meat" },
  { id: "goats", name: "Goats" },
  { id: "rice", name: "Mwea Rice" },
  { id: "dry-beans", name: "Dry Beans" },
  { id: "green-grams", name: "Green Grams" },
  { id: "other", name: "Other (specify in notes)" },
];

export default function Quote() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-24">
        {/* Hero Section */}
        <section className="py-16 bg-primary">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <span className="text-gold font-semibold text-sm uppercase tracking-wider">Get a Quote</span>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-primary-foreground mt-4 mb-6">
                Partner With Us
              </h1>
              <p className="text-primary-foreground/80 text-lg leading-relaxed">
                Tell us about your requirements and we'll show you how our enclosed supply circuit 
                can serve your needs. Fair pricing, consistent quality, full traceability.
              </p>
            </div>
          </div>
        </section>

        {/* Quote Form */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <form 
                action="https://formspree.io/f/mzdegzow" 
                method="POST"
                className="bg-card rounded-2xl p-8 shadow-elevated"
              >
                <h2 className="font-serif text-2xl font-bold text-foreground mb-8">
                  Partnership Inquiry Form
                </h2>

                {/* Company Info */}
                <div className="space-y-6 mb-8">
                  <h3 className="font-semibold text-foreground flex items-center gap-2">
                    <Building2 className="w-5 h-5 text-gold" />
                    Company Information
                  </h3>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="companyName" className="block text-sm font-medium text-foreground mb-2">
                        Company Name *
                      </label>
                      <input
                        id="companyName"
                        name="companyName"
                        type="text"
                        className="w-full h-12 px-4 rounded-lg border border-input bg-background text-foreground"
                        placeholder="Your Company Ltd"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="contactName" className="block text-sm font-medium text-foreground mb-2">
                        Contact Name
                      </label>
                      <input
                        id="contactName"
                        name="contactName"
                        type="text"
                        className="w-full h-12 px-4 rounded-lg border border-input bg-background text-foreground"
                        placeholder="John Doe"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                        Email Address *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        className="w-full h-12 px-4 rounded-lg border border-input bg-background text-foreground"
                        placeholder="john@company.com"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        className="w-full h-12 px-4 rounded-lg border border-input bg-background text-foreground"
                        placeholder="+254 700 000 000"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Product Selection */}
                <div className="space-y-4 mb-8">
                  <h3 className="font-semibold text-foreground flex items-center gap-2">
                    <Package className="w-5 h-5 text-gold" />
                    Products of Interest *
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {products.map((product) => (
                      <div key={product.id} className="relative">
                        <input
                          type="checkbox"
                          id={`product-${product.id}`}
                          name="products"
                          value={product.name}
                          className="hidden peer"
                        />
                        <label
                          htmlFor={`product-${product.id}`}
                          className="block p-4 rounded-lg border-2 text-sm font-medium text-center cursor-pointer transition-all border-border bg-background text-muted-foreground hover:border-gold/50 peer-checked:border-gold peer-checked:bg-gold/10 peer-checked:text-foreground"
                        >
                          {product.name}
                        </label>
                      </div>
                    ))}
                  </div>
                  <input type="hidden" name="formType" value="quote" />
                </div>

                {/* Volume & Contract */}
                <div className="space-y-6 mb-8">
                  <h3 className="font-semibold text-foreground flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-gold" />
                    Volume & Contract Details
                  </h3>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="volumeMonthly" className="block text-sm font-medium text-foreground mb-2">
                        Estimated Monthly Volume *
                      </label>
                      <select
                        id="volumeMonthly"
                        name="volumeMonthly"
                        className="w-full h-12 px-4 rounded-lg border border-input bg-background text-foreground"
                        required
                      >
                        <option value="">Select volume range</option>
                        <option value="0-1000">0 - 1,000 tonnes</option>
                        <option value="1000-5000">1,000 - 5,000 tonnes</option>
                        <option value="5000-10000">5,000 - 10,000 tonnes</option>
                        <option value="10000-25000">10,000 - 25,000 tonnes</option>
                        <option value="25000-50000">25,000 - 50,000 tonnes</option>
                        <option value="50000-75000">50,000 - 75,000 tonnes</option>
                        <option value="75000-100000">75,000 - 100,000 tonnes</option>
                        <option value="100000+">100,000+ tonnes</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="contractLength" className="block text-sm font-medium text-foreground mb-2">
                        Preferred Contract Length *
                      </label>
                      <select
                        id="contractLength"
                        name="contractLength"
                        className="w-full h-12 px-4 rounded-lg border border-input bg-background text-foreground"
                        required
                      >
                        <option value="">Select duration</option>
                        <option value="spot">Spot Purchase</option>
                        <option value="6">6 Months</option>
                        <option value="12">12 Months</option>
                        <option value="24">24 Months</option>
                        <option value="36">36 Months</option>
                      </select>
                    </div>
                  </div>

                  {/* NEW: Supply Frequency Section */}
                  <div>
                    <h3 className="font-semibold text-foreground flex items-center gap-2 mb-4">
                      <Truck className="w-5 h-5 text-gold" />
                      Supply Frequency *
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      <div className="relative">
                        <input
                          type="radio"
                          id="frequency-daily"
                          name="supplyFrequency"
                          value="daily"
                          className="hidden peer"
                          required
                        />
                        <label
                          htmlFor="frequency-daily"
                          className="block p-4 rounded-lg border-2 text-sm font-medium text-center cursor-pointer transition-all border-border bg-background text-muted-foreground hover:border-gold/50 peer-checked:border-gold peer-checked:bg-gold/10 peer-checked:text-foreground"
                        >
                          Daily
                        </label>
                      </div>
                      <div className="relative">
                        <input
                          type="radio"
                          id="frequency-weekly"
                          name="supplyFrequency"
                          value="weekly"
                          className="hidden peer"
                          required
                        />
                        <label
                          htmlFor="frequency-weekly"
                          className="block p-4 rounded-lg border-2 text-sm font-medium text-center cursor-pointer transition-all border-border bg-background text-muted-foreground hover:border-gold/50 peer-checked:border-gold peer-checked:bg-gold/10 peer-checked:text-foreground"
                        >
                          Weekly
                        </label>
                      </div>
                      <div className="relative">
                        <input
                          type="radio"
                          id="frequency-biweekly"
                          name="supplyFrequency"
                          value="biweekly"
                          className="hidden peer"
                          required
                        />
                        <label
                          htmlFor="frequency-biweekly"
                          className="block p-4 rounded-lg border-2 text-sm font-medium text-center cursor-pointer transition-all border-border bg-background text-muted-foreground hover:border-gold/50 peer-checked:border-gold peer-checked:bg-gold/10 peer-checked:text-foreground"
                        >
                          Bi‑Weekly
                        </label>
                      </div>
                      <div className="relative">
                        <input
                          type="radio"
                          id="frequency-monthly"
                          name="supplyFrequency"
                          value="monthly"
                          className="hidden peer"
                          required
                        />
                        <label
                          htmlFor="frequency-monthly"
                          className="block p-4 rounded-lg border-2 text-sm font-medium text-center cursor-pointer transition-all border-border bg-background text-muted-foreground hover:border-gold/50 peer-checked:border-gold peer-checked:bg-gold/10 peer-checked:text-foreground"
                        >
                          Monthly
                        </label>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="deliveryLocation" className="block text-sm font-medium text-foreground mb-2">
                      Delivery Location *
                    </label>
                    <input
                      id="deliveryLocation"
                      name="deliveryLocation"
                      type="text"
                      className="w-full h-12 px-4 rounded-lg border border-input bg-background text-foreground"
                      placeholder="City, Country or Port"
                      required
                    />
                  </div>
                </div>

                {/* Additional Notes */}
                <div className="space-y-4 mb-8">
                  <h3 className="font-semibold text-foreground flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-gold" />
                    Additional Requirements
                  </h3>
                  <textarea
                    id="additionalNotes"
                    name="additionalNotes"
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground resize-none"
                    placeholder="Any specific requirements, quality standards, packaging preferences, etc."
                  />
                </div>

                <Button 
                  type="submit" 
                  className="w-full bg-gold hover:bg-gold/90 text-foreground font-semibold h-12"
                >
                  <Send className="w-5 h-5 mr-2" />
                  Submit Partnership Request
                </Button>
              </form>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}