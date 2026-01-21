import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { MessageCircle, ArrowRight } from "lucide-react";

export default function ContactCTA() {
  const handleWhatsAppClick = () => {
    const phoneNumber = "254700000000";
    const message = encodeURIComponent("Hello, I'm interested in bulk produce from Direct Farm Supply. Please provide more information.");
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
            Ready to Secure Your Supply?
          </h2>
          <p className="text-muted-foreground text-lg mb-10 max-w-2xl mx-auto">
            Get a personalized quote for your bulk produce needs. Our team responds within 24 hours, 
            and we're always available on WhatsApp for urgent inquiries.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/quote">
              <Button variant="gold" size="xl">
                Request Bulk Quote
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Button variant="whatsapp" size="xl" onClick={handleWhatsAppClick}>
              <MessageCircle className="w-5 h-5" />
              Chat on WhatsApp
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
