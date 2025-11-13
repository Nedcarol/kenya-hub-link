import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t bg-muted/30 mt-20">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-secondary-foreground font-bold text-xl">
                K
              </div>
              <span className="text-xl font-bold">Kenya.com</span>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Discover, Create & Connect with All Things Kenyan
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-muted-foreground hover:text-accent transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-accent transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-accent transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-accent transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Explore</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/news" className="text-muted-foreground hover:text-accent transition-colors">
                  News & Media
                </Link>
              </li>
              <li>
                <Link to="/creativity" className="text-muted-foreground hover:text-accent transition-colors">
                  Creativity
                </Link>
              </li>
              <li>
                <Link to="/events" className="text-muted-foreground hover:text-accent transition-colors">
                  Events
                </Link>
              </li>
              <li>
                <Link to="/marketplace" className="text-muted-foreground hover:text-accent transition-colors">
                  Marketplace
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/lodging" className="text-muted-foreground hover:text-accent transition-colors">
                  Lodging
                </Link>
              </li>
              <li>
                <Link to="/restaurants" className="text-muted-foreground hover:text-accent transition-colors">
                  Restaurants
                </Link>
              </li>
              <li>
                <Link to="/artisans" className="text-muted-foreground hover:text-accent transition-colors">
                  Artisans
                </Link>
              </li>
              <li>
                <Link to="/diaspora" className="text-muted-foreground hover:text-accent transition-colors">
                  Diaspora
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/about" className="text-muted-foreground hover:text-accent transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-muted-foreground hover:text-accent transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-muted-foreground hover:text-accent transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-muted-foreground hover:text-accent transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Kenya.com. All rights reserved. 100% Kenyan-Owned.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
