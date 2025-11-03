
import { Link } from "react-router-dom";
import { brands } from "@/data/products";

export default function BrandsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Shop by Brand</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {brands.map((brand) => (
          <Link
            key={brand.id}
            to={`/brand/${brand.id}`}
            className="group border rounded-xl overflow-hidden flex bg-card shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="w-1/3 p-6 flex items-center justify-center bg-muted">
              <img
                src={brand.image}
                alt={brand.name}
                className="max-h-20 max-w-full object-contain transition-transform duration-300 group-hover:scale-110"
              />
            </div>
            <div className="w-2/3 p-6">
              <h2 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                {brand.name}
              </h2>
              <p className="text-muted-foreground">{brand.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
