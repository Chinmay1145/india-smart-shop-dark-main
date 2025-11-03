
import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { productsData } from "@/data/products";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/hooks/useCart";
import { MinusIcon, PlusIcon, ShoppingCart, BadgeIndianRupee, ArrowLeft } from "lucide-react";
import ProductCard from "@/components/ProductCard";

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  
  const product = productsData.find((p) => p.id === id);
  
  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center py-24">
        <h1 className="text-2xl font-bold mb-4">Product not found</h1>
        <p className="text-muted-foreground mb-6">The product you're looking for doesn't exist or has been removed.</p>
        <Link to="/products">
          <Button>Return to Products</Button>
        </Link>
      </div>
    );
  }
  
  // Find similar products (same brand, exclude current product)
  const similarProducts = productsData
    .filter((p) => p.brand === product.brand && p.id !== product.id)
    .slice(0, 4);
  
  const handleAddToCart = () => {
    addToCart(product, quantity);
  };
  
  const decreaseQuantity = () => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  };
  
  const increaseQuantity = () => {
    setQuantity((prev) => prev + 1);
  };
  
  return (
    <div>
      <Link to="/products" className="flex items-center text-sm hover:text-primary mb-6">
        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Products
      </Link>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Product Image */}
        <div className="bg-transparent rounded-2xl p-8 flex items-center justify-center">
          <img 
            src={product.image} 
            alt={product.name} 
            className="max-h-[500px] object-contain"
          />
        </div>
        
        {/* Product Details */}
        <div>
          <div className="mb-2">
            <Badge variant="outline">{product.brand}</Badge>
            {product.isNewArrival && (
              <Badge variant="secondary" className="ml-2">
                NEW
              </Badge>
            )}
          </div>
          
          <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
          
          <div className="flex items-baseline gap-3 mb-6">
            <div className="flex items-center">
              <BadgeIndianRupee className="mr-1 h-6 w-6" />
              <span className="text-3xl font-bold">{product.price.toLocaleString()}</span>
            </div>
            {product.originalPrice && (
              <>
                <span className="text-muted-foreground line-through text-xl">
                  ₹{product.originalPrice.toLocaleString()}
                </span>
                <Badge variant="destructive">
                  {product.discount}% OFF
                </Badge>
              </>
            )}
          </div>
          
          <p className="text-muted-foreground mb-6">
            {product.description}
          </p>
          
          {/* Key Specifications */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="border rounded-lg p-4">
              <p className="text-sm text-muted-foreground">Processor</p>
              <p className="font-medium">{product.processor}</p>
            </div>
            <div className="border rounded-lg p-4">
              <p className="text-sm text-muted-foreground">Display</p>
              <p className="font-medium">{product.display}</p>
            </div>
            <div className="border rounded-lg p-4">
              <p className="text-sm text-muted-foreground">Camera</p>
              <p className="font-medium">{product.camera}</p>
            </div>
            <div className="border rounded-lg p-4">
              <p className="text-sm text-muted-foreground">Battery</p>
              <p className="font-medium">{product.battery}</p>
            </div>
          </div>
          
          <div className="space-y-6">
            {/* Memory & Storage */}
            <div className="flex items-center gap-4">
              <div className="border rounded-lg p-3 flex-grow text-center">
                <p className="text-sm text-muted-foreground mb-1">RAM</p>
                <p className="font-medium">{product.ram}</p>
              </div>
              <div className="border rounded-lg p-3 flex-grow text-center">
                <p className="text-sm text-muted-foreground mb-1">Storage</p>
                <p className="font-medium">{product.storage}</p>
              </div>
            </div>
            
            {/* Colors */}
            {product.colors && product.colors.length > 0 && (
              <div>
                <p className="text-sm text-muted-foreground mb-2">Available Colors</p>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((color) => (
                    <Badge key={color} variant="outline">
                      {color}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
            
            {/* Quantity & Add to Cart */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex border rounded-md">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={decreaseQuantity}
                  disabled={quantity <= 1}
                >
                  <MinusIcon className="h-4 w-4" />
                </Button>
                <div className="flex items-center justify-center w-12">
                  {quantity}
                </div>
                <Button variant="ghost" size="icon" onClick={increaseQuantity}>
                  <PlusIcon className="h-4 w-4" />
                </Button>
              </div>
              
              <Button onClick={handleAddToCart} className="flex-1">
                <ShoppingCart className="mr-2 h-4 w-4" />
                Add to Cart
              </Button>
              
              <Link to="/checkout" className="flex-1">
                <Button className="w-full" variant="secondary">
                  Buy Now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
      
      {/* Similar Products */}
      {similarProducts.length > 0 && (
        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-6">Similar Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {similarProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
