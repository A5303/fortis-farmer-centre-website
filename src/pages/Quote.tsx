import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Send, Building2, Package, Calendar, MessageSquare } from "lucide-react";

const products = [
  { id: "avocados", name: "Hass Avocados" },
  { id: "beans", name: "French Beans" },
  { id: "tomatoes", name: "Fresh Tomatoes" },
  { id: "other", name: "Other (specify below)" },
];

export default function Quote() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    companyName: "",
    contactName: "",
    email: "",
    phone: "",
    products: [] as string[],
    volumeMonthly: "",
    contractLength: "",
    deliveryLocation: "",
    additionalNotes: "",
  });

  const handleProductToggle = (productId: string) => {
    setFormData(prev => ({
      ...prev,
      products: prev.products.includes(productId)
        ? prev.products.filter(p => p !== productId)
        : [...prev.products, productId]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.companyName.trim() || !formData.email.trim() || !formData.phone.trim()) {
      toast({
        title: "Please fill in required fields",
        description: "Company name, email, and phone are required.",
        variant: "destructive",
      });
      return;
    }

    if (formData.products.length === 0) {
      toast({
        title: "Please select at least one product",
        variant: "destructive",
      });
      return;
    }

    // Simulate form submission
    toast({
      title: "Quote Request Submitted!",
      description: "Our team will contact you within 24 hours.",
    });

    // Reset form
    setFormData({
      companyName: "",
      contactName: "",
      email: "",
      phone: "",
      products: [],
      volumeMonthly: "",
      contractLength: "",
      deliveryLocation: "",
      additionalNotes: "",
    });
  };

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-24">
        {/* Hero Section */}
        <section className="py-16 bg-primary">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <span className="text-gold font-semibold text-sm uppercase tracking-wider"></span>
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
              <form onSubmit={handleSubmit} className="bg-card rounded-2xl p-8 shadow-elevated">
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
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Company Name *
                      </label>
                      <input
                        type="text"
                        value={formData.companyName}
                        onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                        className="w-full h-12 px-4 rounded-lg border border-input bg-background text-foreground"
                        placeholder="Your Company Ltd"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Contact Name
                      </label>
                      <input
                        type="text"
                        value={formData.contactName}
                        onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                        className="w-full h-12 px-4 rounded-lg border border-input bg-background text-foreground"
                        placeholder="John Doe"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full h-12 px-4 rounded-lg border border-input bg-background text-foreground"
                        placeholder="john@company.com"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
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
                      <button
                        key={product.id}
                        type="button"
                        onClick={() => handleProductToggle(product.id)}
                        className={`p-4 rounded-lg border-2 text-sm font-medium transition-all ${
                          formData.products.includes(product.id)
                            ? "border-gold bg-gold/10 text-foreground"
                            : "border-border bg-background text-muted-foreground hover:border-gold/50"
                        }`}
                      >
                        {product.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Volume & Contract */}
                <div className="space-y-6 mb-8">
                  <h3 className="font-semibold text-foreground flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-gold" />
                    Volume & Contract Details
                  </h3>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Estimated Monthly Volume (kg)
                      </label>
                      <select
                        value={formData.volumeMonthly}
                        onChange={(e) => setFormData({ ...formData, volumeMonthly: e.target.value })}
                        className="w-full h-12 px-4 rounded-lg border border-input bg-background text-foreground"
                      >
                        <option value="">Select volume range</option>
                        <option value="1000-5000">1,000 - 5,000 kg</option>
                        <option value="5000-10000">5,000 - 10,000 kg</option>
                        <option value="10000-25000">10,000 - 25,000 kg</option>
                        <option value="25000-50000">25,000 - 50,000 kg</option>
                        <option value="50000+">50,000+ kg</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Preferred Contract Length
                      </label>
                      <select
                        value={formData.contractLength}
                        onChange={(e) => setFormData({ ...formData, contractLength: e.target.value })}
                        className="w-full h-12 px-4 rounded-lg border border-input bg-background text-foreground"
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

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Delivery Location
                    </label>
                    <input
                      type="text"
                      value={formData.deliveryLocation}
                      onChange={(e) => setFormData({ ...formData, deliveryLocation: e.target.value })}
                      className="w-full h-12 px-4 rounded-lg border border-input bg-background text-foreground"
                      placeholder="City, Country or Port"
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
                    value={formData.additionalNotes}
                    onChange={(e) => setFormData({ ...formData, additionalNotes: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground resize-none"
                    placeholder="Any specific requirements, quality standards, packaging preferences, etc."
                  />
                </div>

                <Button type="submit" className="w-full bg-gold hover:bg-gold/90 text-foreground font-semibold h-12">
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
