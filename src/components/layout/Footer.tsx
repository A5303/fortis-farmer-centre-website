import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";

export default function Footer() {
  const handleWhatsAppClick = () => {
    const phoneNumber = "254722221133";
    const message = encodeURIComponent("Hello, I'm interested in bulk produce from Direct Farm Supply.");
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}

          {/* Quick Links */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { name: "Products", href: "/products" },
                { name: "36-Month Program", href: "/program" },
                { name: "Traceability", href: "/traceability" },
                { name: "Quality Standards", href: "/quality" },
                { name: "Request Quote", href: "/quote" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    onClick={scrollToTop}
                    className="text-primary-foreground/80 hover:text-gold transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Farm Regions */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-6">Our Farm Regions</h4>
            <ul className="space-y-3">
              {[
                "Kirinyaga County",
                "Murang'a County",
                "Kiambu County",
                "Nyandarua County",
                "Embu County",
                "Nyeri County",
                "Meru County",
                "Tharaka Nithi County",
              ].map((region) => (
                <li key={region} className="flex items-center gap-2 text-primary-foreground/80 text-sm">
                  <MapPin className="w-4 h-4 text-gold" />
                  {region}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li>
                <button
                  onClick={handleWhatsAppClick}
                  className="flex items-center gap-3 text-primary-foreground/80 hover:text-gold transition-colors text-sm"
                >
                  <MessageCircle className="w-5 h-5 text-gold" />
                  +254 722 221 133
                </button>
              </li>
              <li className="flex items-center gap-3 text-primary-foreground/80 text-sm">
                <Phone className="w-5 h-5 text-gold" />
                +254 723 351 172
              </li>
              <li className="flex items-center gap-3 text-primary-foreground/80 text-sm">
                <Mail className="w-5 h-5 text-gold" />
                connect@fortisfarmers.co.ke
              </li>
              <li className="flex items-start gap-3 text-primary-foreground/80 text-sm">
                <MapPin className="w-5 h-5 text-gold shrink-0" />
                Murang'a, Kenya<br />
                Fortis Business Park, Maragwa<br />
                Off Kenol-Murang'a Road<br />
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/20">
          {/* Copyright centered */}
          <p className="text-primary-foreground/60 text-sm text-center mb-4">
            © 2026 Fortis Farmers Centre. All rights reserved.
          </p>
          
          {/* Links centered below */}
          <div className="flex justify-center items-center gap-6 text-sm text-primary-foreground/60">
            <Link to="/privacy-policy" className="hover:text-gold transition-colors">Privacy Policy</Link>
            <Link to="/terms-of-service" className="hover:text-gold transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}