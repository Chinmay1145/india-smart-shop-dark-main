
import { Link } from "react-router-dom";
import { Product } from "@/data/products";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/useCart";
import { ShoppingCart } from "lucide-react";
import { Badge as BadgeIcon } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <div className="product-card group border rounded-xl overflow-hidden bg-card shadow-sm h-full flex flex-col">
      <Link 
        to={`/product/${product.id}`} 
        className="relative overflow-hidden"
      >
        <div className="aspect-square overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="object-contain w-full h-full transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        
        {product.discount && product.discount > 0 && (
          <Badge 
            variant="destructive" 
            className="absolute top-2 right-2 px-2 py-1"
          >
            {product.discount}% OFF
          </Badge>
        )}
        
        {product.isNewArrival && (
          <Badge 
            variant="secondary" 
            className="absolute top-2 left-2 px-2 py-1"
          >
            NEW
          </Badge>
        )}
      </Link>
      
      <div className="p-4 flex flex-col flex-grow">
        <Link to={`/product/${product.id}`}>
          <div className="mb-1">
            <Badge variant="outline" className="text-xs font-normal">
              {product.brand}
            </Badge>
          </div>
          <h3 className="font-medium mb-2 line-clamp-2 hover:text-primary transition-colors">
            {product.name}
          </h3>
        </Link>
        
        <div className="space-y-2 mt-auto">
          <div className="flex items-baseline gap-2">
            <span className="price">₹{product.price.toLocaleString()}</span>
            {product.originalPrice && (
              <span className="text-muted-foreground line-through text-sm">₹{product.originalPrice.toLocaleString()}</span>
            )}
          </div>
          
          <div className="flex items-center text-xs text-muted-foreground space-x-2">
            <span>{product.ram}</span>
            <span>•</span>
            <span>{product.storage}</span>
          </div>
          
          <Button 
            onClick={() => addToCart(product)} 
            variant="default" 
            size="sm" 
            className="w-full mt-2"
          >
            <ShoppingCart className="mr-2 h-4 w-4" />
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
}
