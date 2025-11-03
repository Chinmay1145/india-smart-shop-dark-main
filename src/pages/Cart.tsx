
import { Link } from "react-router-dom";
import { useCart } from "@/hooks/useCart";
import { Button } from "@/components/ui/button";
import { MinusIcon, PlusIcon, Trash2, ArrowRight, ShoppingCart } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function CartPage() {
  const { cartItems, total, updateQuantity, removeFromCart } = useCart();
  
  if (cartItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16">
        <div className="rounded-full bg-muted p-6 mb-6">
          <ShoppingCart className="h-10 w-10 text-muted-foreground" />
        </div>
        <h1 className="text-2xl font-bold mb-2">Your cart is empty</h1>
        <p className="text-muted-foreground mb-6">
          Looks like you haven't added anything to your cart yet.
        </p>
        <Link to="/products">
          <Button>Continue Shopping</Button>
        </Link>
      </div>
    );
  }
  
  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Your Cart</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="border rounded-xl p-4 bg-card flex flex-col sm:flex-row gap-4"
            >
              {/* Product Image */}
              <div className="sm:w-24 h-24 bg-transparent rounded-md flex items-center justify-center">
                <img
                  src={item.image}
                  alt={item.name}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              
              {/* Product Details */}
              <div className="flex-1 space-y-2">
                <div className="flex justify-between">
                  <Link to={`/product/${item.id}`} className="hover:text-primary">
                    <h3 className="font-medium">{item.name}</h3>
                  </Link>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeFromCart(item.id)}
                    className="h-8 w-8"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="outline">{item.brand}</Badge>
                  <span className="text-sm text-muted-foreground">
                    {item.ram} • {item.storage}
                  </span>
                </div>
                
                <div className="flex flex-wrap justify-between items-center gap-4 pt-2">
                  <div className="flex items-center">
                    <p className="price mr-2">₹{item.price.toLocaleString()}</p>
                    {item.originalPrice && (
                      <p className="text-sm text-muted-foreground line-through">
                        ₹{item.originalPrice.toLocaleString()}
                      </p>
                    )}
                  </div>
                  
                  <div className="flex border rounded-md">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                      className="h-8 w-8"
                    >
                      <MinusIcon className="h-3 w-3" />
                    </Button>
                    <div className="flex items-center justify-center w-8 text-sm">
                      {item.quantity}
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="h-8 w-8"
                    >
                      <PlusIcon className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Order Summary */}
        <div>
          <div className="border rounded-xl p-6 bg-card sticky top-24">
            <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span>₹{total.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span>Free</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">GST (18%)</span>
                <span>₹{Math.round(total * 0.18).toLocaleString()}</span>
              </div>
              
              <div className="border-t pt-3 mt-3">
                <div className="flex justify-between font-medium">
                  <span>Total</span>
                  <span>₹{Math.round(total * 1.18).toLocaleString()}</span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Including all taxes & delivery charges
                </p>
              </div>
            </div>
            
            <div className="mt-6 space-y-3">
              <Link to="/checkout">
                <Button className="w-full">
                  Proceed to Checkout
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              
              <Link to="/products">
                <Button variant="outline" className="w-full">
                  Continue Shopping
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
