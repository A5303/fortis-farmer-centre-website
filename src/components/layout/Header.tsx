import { useState, useEffect } from "react"; // ADD useEffect here
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, MessageCircle, ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const navigation = [
  { name: "Home", href: "/" },
  { name: "Products", href: "/products" },
  { name: "Supply Circuit", href: "/program" },
  { name: "Traceability", href: "/traceability" },
  { name: "Quality", href: "/quality" },
  { 
    name: "Ecosystem", 
    href: "/#/ecosystem",
    dropdown: [
      { name: "Farmers", href: "/#/ecosystem", sectionId: "farmers" },
      { name: "Consumers", href: "/#/ecosystem", sectionId: "consumers" },
      { name: "Support System", href: "/#/ecosystem", sectionId: "service-providers" },
    ]
  },
  { name: "Contact", href: "/contact" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const handleWhatsAppClick = () => {
    const phoneNumber = "254704123456";
    const message = encodeURIComponent("Hello, I'm interested in Fortis Farmer Centre's enclosed supply circuit.");
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  const isActive = (href: string) => {
    return location.hash === href || location.pathname + location.hash === href;
  };

  // Function to handle smooth scroll to sections
  const handleEcosystemSectionClick = (href: string, sectionId?: string) => {
    setMobileMenuOpen(false);
    
    if (href === '/#/ecosystem') {
      if (window.location.hash === '#/ecosystem' && sectionId) {
        // Already on ecosystem page, scroll to section
        setTimeout(() => {
          const element = document.getElementById(sectionId);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 100);
      } else {
        // Navigate to ecosystem page first
        if (sectionId) {
          // Store sectionId to scroll after page loads
          sessionStorage.setItem('scrollToSection', sectionId);
          window.location.href = '/#/ecosystem';
        } else {
          window.location.href = '/#/ecosystem';
        }
      }
    }
  };

  // Check for scroll after navigation
  useEffect(() => {
    if (location.hash === '#/ecosystem') {
      const sectionId = sessionStorage.getItem('scrollToSection');
      if (sectionId) {
        setTimeout(() => {
          const element = document.getElementById(sectionId);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
            sessionStorage.removeItem('scrollToSection');
          }
        }, 500);
      }
    }
  }, [location.hash]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-md border-b border-border">
      <nav className="container mx-auto flex items-center justify-between py-4 px-4 lg:px-8">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-serif font-bold text-lg">FFC</span>
          </div>
          <div className="flex flex-col">
            <span className="font-serif font-bold text-lg text-foreground leading-tight">Fortis Farmer Centre</span>
            <span className="text-xs text-muted-foreground">Farm to Table, Organized & Fair</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-1">
          {navigation.map((item) => (
            item.dropdown ? (
              <DropdownMenu key={item.name}>
                <DropdownMenuTrigger asChild>
                  <button
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors inline-flex items-center gap-1 ${
                      isActive(item.href)
                        ? "bg-secondary text-primary"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                    }`}
                  >
                    {item.name}
                    <ChevronDown className="w-4 h-4" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-48 bg-card border border-border shadow-lg">
                  {item.dropdown.map((subItem) => (
                    <DropdownMenuItem key={subItem.name} asChild>
                      <Link 
                        to={subItem.href}
                        onClick={(e) => {
                          e.preventDefault();
                          handleEcosystemSectionClick(subItem.href, subItem.sectionId);
                        }}
                        className="w-full cursor-pointer"
                      >
                        {subItem.name}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link
                key={item.name}
                to={item.href}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive(item.href)
                    ? "bg-secondary text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                }`}
              >
                {item.name}
              </Link>
            )
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <Button variant="whatsapp" size="sm" onClick={handleWhatsAppClick}>
            <MessageCircle className="w-4 h-4" />
            WhatsApp
          </Button>
          <Link to="/quote">
            <Button variant="gold" size="sm">
              Partner With Us
            </Button>
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          className="lg:hidden p-2 rounded-lg hover:bg-secondary"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-card border-b border-border">
          <div className="container mx-auto px-4 py-4 space-y-2">
            {navigation.map((item) => (
              item.dropdown ? (
                <div key={item.name} className="space-y-1">
                  <Link
                    to={item.href}
                    className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                      isActive(item.href)
                        ? "bg-secondary text-primary"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                  <div className="pl-4 space-y-1">
                    {item.dropdown.map((subItem) => (
                      <Link
                        key={subItem.name}
                        to={subItem.href}
                        onClick={(e) => {
                          e.preventDefault();
                          handleEcosystemSectionClick(subItem.href, subItem.sectionId);
                          setMobileMenuOpen(false);
                        }}
                        className="block px-4 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                      >
                        {subItem.name}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    isActive(item.href)
                      ? "bg-secondary text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              )
            ))}
            <div className="pt-4 flex flex-col gap-2">
              <Button variant="whatsapp" onClick={handleWhatsAppClick}>
                <MessageCircle className="w-4 h-4" />
                WhatsApp Us
              </Button>
              <Link to="/quote">
                <Button variant="gold" className="w-full" onClick={() => setMobileMenuOpen(false)}>
                  Partner With Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}