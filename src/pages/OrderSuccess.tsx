
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";

export default function OrderSuccessPage() {
  // Generate random order number
  const orderNumber = `ISS-${Math.floor(Math.random() * 100000)}`;
  
  useEffect(() => {
    // Scroll to top
    window.scrollTo(0, 0);
  }, []);
  
  return (
    <div className="max-w-xl mx-auto py-16 text-center">
      <div className="flex justify-center mb-6">
        <CheckCircle className="h-20 w-20 text-green-500" />
      </div>
      
      <h1 className="text-3xl md:text-4xl font-bold mb-4">Order Successful!</h1>
      
      <p className="text-xl mb-2">Thank you for your purchase</p>
      <p className="text-lg text-muted-foreground mb-8">
        Your order has been placed successfully.
      </p>
      
      <div className="bg-card border rounded-lg p-6 mb-8">
        <p className="text-lg mb-2">Order Number</p>
        <p className="text-2xl font-bold">{orderNumber}</p>
        <p className="text-sm text-muted-foreground mt-1">
          Please save this order number for your reference
        </p>
      </div>
      
      <div className="space-y-4">
        <p className="text-muted-foreground">
          A confirmation email has been sent to your email address.
          You can track your order status from your email.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-6">
          <Link to="/">
            <Button className="w-full sm:w-auto" variant="default">
              Back to Home
            </Button>
          </Link>
          
          <Link to="/products">
            <Button className="w-full sm:w-auto" variant="outline">
              Continue Shopping
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
