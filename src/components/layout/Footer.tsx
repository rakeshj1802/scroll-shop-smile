import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-secondary border-t border-border mt-auto">
      <div className="container px-4 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <h4 className="font-semibold text-foreground mb-3">Shop</h4>
            <nav className="flex flex-col gap-2">
              <Link to="/collections" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                All Products
              </Link>
              <Link to="/collections?category=trending" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Trending
              </Link>
            </nav>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-3">Support</h4>
            <nav className="flex flex-col gap-2">
              <Link to="/contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Contact Us
              </Link>
              <Link to="/faq" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                FAQ
              </Link>
            </nav>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-3">Policies</h4>
            <nav className="flex flex-col gap-2">
              <Link to="/shipping" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Shipping
              </Link>
              <Link to="/returns" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Returns
              </Link>
            </nav>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-3">Legal</h4>
            <nav className="flex flex-col gap-2">
              <Link to="/privacy" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Terms of Service
              </Link>
            </nav>
          </div>
        </div>

        <div className="border-t border-border mt-6 pt-6 text-center">
          <p className="text-sm text-muted-foreground">
            © 2024 TrendyFinds. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
