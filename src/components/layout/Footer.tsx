import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white text-foreground border-t border-border">
      {/* Main Footer */}
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 group mb-6">
              <img
                src={logo}
                alt="Idev Printers"
                className="h-14 w-auto object-cover"
              />
            </Link>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              With over 20+ years of industry experience, we provide reliable printer rental
              and printing solutions for corporates, architects, and engineers.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-foreground text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {[
                { name: "Home", path: "/" },
                { name: "About Us", path: "/about" },
                { name: "Our Printers", path: "/printers" },
                { name: "Contact Us", path: "/contact" },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors group"
                  >
                    <ArrowRight className="w-4 h-4 text-accent group-hover:translate-x-1 transition-transform" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-bold text-foreground text-lg mb-6">Our Services</h4>
            <ul className="space-y-4">
              {[
                "Printer on Rent",
                "Black & White Printing",
                "Scanner & Xerox",
                "Network Printers",
                "Large Format Printing",
              ].map((service) => (
                <li key={service}>
                  <span className="flex items-center gap-2 text-muted-foreground">
                    <ArrowRight className="w-4 h-4 text-accent" />
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display font-bold text-foreground text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:+919876543210"
                  className="flex items-start gap-3 text-muted-foreground hover:text-accent transition-colors"
                >
                  <Phone className="w-5 h-5 mt-0.5 flex-shrink-0 text-accent" />
                  <span>+91 80804 66633</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:idevprint@gmail.com"
                  className="flex items-start gap-3 text-muted-foreground hover:text-accent transition-colors"
                >
                  <Mail className="w-5 h-5 mt-0.5 flex-shrink-0 text-accent" />
                  <span>idevprint@gmail.com</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0 text-accent" />
                <span>Taloja, MIDC Kohinoor Ind Complex - B 213, Navi Mumbai, Maharashtra</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border">
        <div className="container mx-auto px-4 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-sm text-muted-foreground">
            <p>© {currentYear} Idev Printers. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
