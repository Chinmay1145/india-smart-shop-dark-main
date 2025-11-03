
import { Link } from "react-router-dom";
import { useTheme } from "./ThemeProvider";
import { Moon, Sun, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/useCart";
import { Badge } from "@/components/ui/badge";

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const { theme, setTheme } = useTheme();
  const { cartItems } = useCart();
  
  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-6">
            <Link to="/" className="flex items-center space-x-2 font-bold text-xl">
              <span className="hidden sm:inline-block">IndiaSmart</span>
              <span className="text-primary">Shop</span>
            </Link>
            
            <nav className="hidden md:flex gap-4">
              <Link to="/" className="text-sm font-medium hover:underline underline-offset-4">
                Home
              </Link>
              <Link to="/products" className="text-sm font-medium hover:underline underline-offset-4">
                All Products
              </Link>
              <Link to="/brands" className="text-sm font-medium hover:underline underline-offset-4">
                Brands
              </Link>
            </nav>
          </div>
          
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            >
              {theme === "dark" ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
              <span className="sr-only">Toggle theme</span>
            </Button>
            
            <Link to="/cart">
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="h-5 w-5" />
                {totalItems > 0 && (
                  <Badge variant="destructive" className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center p-0">
                    {totalItems}
                  </Badge>
                )}
                <span className="sr-only">Cart</span>
              </Button>
            </Link>
          </div>
        </div>
      </header>
      
      <main className="flex-1 container py-6">{children}</main>
      
      <footer className="border-t py-6 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-3">IndiaSmart Shop</h3>
              <p className="text-sm text-muted-foreground">
                Your one-stop destination for the latest smartphones in India.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link to="/" className="hover:underline">Home</Link>
                </li>
                <li>
                  <Link to="/products" className="hover:underline">Products</Link>
                </li>
                <li>
                  <Link to="/brands" className="hover:underline">Brands</Link>
                </li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-3">Customer Service</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link to="/contact" className="hover:underline">Contact Us</Link>
                </li>
                <li>
                  <Link to="/shipping" className="hover:underline">Shipping Policy</Link>
                </li>
                <li>
                  <Link to="/returns" className="hover:underline">Returns & Refunds</Link>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="mt-8 border-t pt-4 text-center text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} IndiaSmart Shop. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
