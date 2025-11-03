
import { useParams, Link } from "react-router-dom";
import { productsData, brands } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import { ArrowLeft } from "lucide-react";

export default function BrandDetailPage() {
  const { id } = useParams<{ id: string }>();
  
  const brand = brands.find((b) => b.id === id);
  const brandProducts = productsData.filter((p) => p.brand.toLowerCase() === brand?.name.toLowerCase());
  
  if (!brand) {
    return (
      <div className="flex flex-col items-center justify-center py-24">
        <h1 className="text-2xl font-bold mb-4">Brand not found</h1>
        <Link to="/brands" className="text-primary hover:underline">
          Return to Brands
        </Link>
      </div>
    );
  }
  
  return (
    <div>
      <Link to="/brands" className="flex items-center text-sm hover:text-primary mb-6">
        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Brands
      </Link>
      
      <div className="flex items-center gap-6 mb-8">
        <div className="bg-transparent p-4 rounded-lg w-20 h-20 flex items-center justify-center">
          <img
            src={brand.image}
            alt={brand.name}
            className="max-h-full max-w-full object-contain"
          />
        </div>
        <div>
          <h1 className="text-3xl font-bold">{brand.name}</h1>
          <p className="text-muted-foreground mt-1">{brand.description}</p>
        </div>
      </div>
      
      {/* Products */}
      <div>
        <h2 className="text-2xl font-bold mb-6">
          {brand.name} Products ({brandProducts.length})
        </h2>
        
        {brandProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {brandProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="py-8 text-center text-muted-foreground">
            No products available for this brand at the moment.
          </p>
        )}
      </div>
    </div>
  );
}
