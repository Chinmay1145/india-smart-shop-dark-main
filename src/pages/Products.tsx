
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { productsData, brands, Product } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Search, FilterX } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const allCategories = ["Smartphones", "Foldables", "Gaming Phones"];
const priceRanges = [
  { min: 0, max: 15000 },
  { min: 15000, max: 30000 },
  { min: 30000, max: 50000 },
  { min: 50000, max: 100000 },
  { min: 100000, max: Infinity },
];

const ramOptions = ["4GB", "6GB", "8GB", "12GB", "16GB", "18GB"];
const storageOptions = ["64GB", "128GB", "256GB", "512GB"];

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(productsData);
  const [searchQuery, setSearchQuery] = useState("");
  
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedRam, setSelectedRam] = useState<string[]>([]);
  const [selectedStorage, setSelectedStorage] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 200000]);
  const [sortBy, setSortBy] = useState<string>("featured");
  
  // Handle filter changes from URL
  useEffect(() => {
    const query = searchParams.get("search") || "";
    const brand = searchParams.get("brand") || "";
    const filter = searchParams.get("filter") || "";
    
    setSearchQuery(query);
    
    if (brand) {
      setSelectedBrands([brand]);
    }
    
    // Special filters like new-arrivals or top-deals
    if (filter === "new-arrivals") {
      setSortBy("new");
    } else if (filter === "top-deals") {
      setSortBy("discount");
    }
    
    filterProducts(query, brand ? [brand] : selectedBrands, selectedRam, selectedStorage, priceRange, filter);
    
  }, [searchParams]);
  
  const filterProducts = (
    query: string = searchQuery,
    brands: string[] = selectedBrands,
    ram: string[] = selectedRam,
    storage: string[] = selectedStorage,
    price: [number, number] = priceRange,
    specialFilter: string = ""
  ) => {
    let results = productsData;
    
    // Handle special filters
    if (specialFilter === "new-arrivals") {
      results = results.filter(product => product.isNewArrival);
    } else if (specialFilter === "top-deals") {
      results = results.filter(product => product.discount && product.discount > 0)
                       .sort((a, b) => (b.discount || 0) - (a.discount || 0));
    }
    
    // Apply search query
    if (query) {
      const lowerQuery = query.toLowerCase();
      results = results.filter(
        product => 
          product.name.toLowerCase().includes(lowerQuery) ||
          product.brand.toLowerCase().includes(lowerQuery) ||
          product.description.toLowerCase().includes(lowerQuery)
      );
    }
    
    // Apply brand filter
    if (brands.length > 0) {
      results = results.filter(product => 
        brands.includes(product.brand.toLowerCase())
      );
    }
    
    // Apply RAM filter
    if (ram.length > 0) {
      results = results.filter(product => 
        ram.includes(product.ram)
      );
    }
    
    // Apply Storage filter
    if (storage.length > 0) {
      results = results.filter(product => 
        storage.includes(product.storage)
      );
    }
    
    // Apply price range
    results = results.filter(
      product => product.price >= price[0] && product.price <= price[1]
    );
    
    // Apply sorting
    switch (sortBy) {
      case "price-low":
        results.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        results.sort((a, b) => b.price - a.price);
        break;
      case "new":
        // Sort by new arrivals first, then latest
        results.sort((a, b) => {
          if (a.isNewArrival === b.isNewArrival) return 0;
          return a.isNewArrival ? -1 : 1;
        });
        break;
      case "discount":
        results.sort((a, b) => (b.discount || 0) - (a.discount || 0));
        break;
      case "featured":
      default:
        // Sort by featured first, then alphabetically
        results.sort((a, b) => {
          if (a.isFeatured === b.isFeatured) {
            return a.name.localeCompare(b.name);
          }
          return a.isFeatured ? -1 : 1;
        });
    }
    
    setFilteredProducts(results);
  };
  
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    filterProducts();
    
    // Update URL
    searchParams.set("search", searchQuery);
    setSearchParams(searchParams);
  };
  
  const handleBrandChange = (brand: string) => {
    const lowerBrand = brand.toLowerCase();
    const newSelectedBrands = selectedBrands.includes(lowerBrand)
      ? selectedBrands.filter(b => b !== lowerBrand)
      : [...selectedBrands, lowerBrand];
    
    setSelectedBrands(newSelectedBrands);
    filterProducts(searchQuery, newSelectedBrands, selectedRam, selectedStorage, priceRange);
  };
  
  const handleRamChange = (ram: string) => {
    const newSelectedRam = selectedRam.includes(ram)
      ? selectedRam.filter(r => r !== ram)
      : [...selectedRam, ram];
    
    setSelectedRam(newSelectedRam);
    filterProducts(searchQuery, selectedBrands, newSelectedRam, selectedStorage, priceRange);
  };
  
  const handleStorageChange = (storage: string) => {
    const newSelectedStorage = selectedStorage.includes(storage)
      ? selectedStorage.filter(s => s !== storage)
      : [...selectedStorage, storage];
    
    setSelectedStorage(newSelectedStorage);
    filterProducts(searchQuery, selectedBrands, selectedRam, newSelectedStorage, priceRange);
  };
  
  const handlePriceChange = (values: number[]) => {
    const newPriceRange: [number, number] = [values[0], values[1]];
    setPriceRange(newPriceRange);
    filterProducts(searchQuery, selectedBrands, selectedRam, selectedStorage, newPriceRange);
  };
  
  const handleSort = (value: string) => {
    setSortBy(value);
    filterProducts(searchQuery, selectedBrands, selectedRam, selectedStorage, priceRange);
  };
  
  const resetFilters = () => {
    setSearchQuery("");
    setSelectedBrands([]);
    setSelectedRam([]);
    setSelectedStorage([]);
    setPriceRange([0, 200000]);
    setSortBy("featured");
    filterProducts("", [], [], [], [0, 200000]);
    
    // Clear URL params
    setSearchParams({});
  };
  
  const hasActiveFilters = searchQuery || selectedBrands.length || selectedRam.length || selectedStorage.length || (priceRange[0] > 0 || priceRange[1] < 200000);
  
  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
      {/* Filters - Desktop */}
      <div className="hidden lg:block space-y-6">
        <div className="sticky top-24">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-medium text-lg">Filters</h2>
            {hasActiveFilters && (
              <Button variant="ghost" size="sm" onClick={resetFilters}>
                <FilterX className="mr-2 h-4 w-4" />
                Reset
              </Button>
            )}
          </div>
          
          {/* Search */}
          <div className="mb-6">
            <form onSubmit={handleSearch}>
              <div className="relative">
                <Input
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pr-10"
                />
                <Button 
                  type="submit" 
                  size="icon" 
                  variant="ghost" 
                  className="absolute right-0 top-0"
                >
                  <Search className="h-4 w-4" />
                </Button>
              </div>
            </form>
          </div>
          
          {/* Brand Filter */}
          <div className="mb-6">
            <h3 className="font-medium mb-2">Brand</h3>
            <div className="space-y-2">
              {brands.map((brand) => (
                <div key={brand.id} className="flex items-center">
                  <Checkbox
                    id={`brand-${brand.id}`}
                    checked={selectedBrands.includes(brand.id)}
                    onCheckedChange={() => handleBrandChange(brand.id)}
                  />
                  <Label htmlFor={`brand-${brand.id}`} className="ml-2">
                    {brand.name}
                  </Label>
                </div>
              ))}
            </div>
          </div>
          
          {/* Price Range */}
          <div className="mb-6">
            <h3 className="font-medium mb-2">Price Range</h3>
            <Slider
              value={[priceRange[0], priceRange[1]]}
              min={0}
              max={200000}
              step={1000}
              onValueChange={handlePriceChange}
              className="mb-2"
            />
            <div className="flex justify-between text-sm">
              <span>₹{priceRange[0].toLocaleString()}</span>
              <span>₹{priceRange[1] === 200000 ? "200,000+" : priceRange[1].toLocaleString()}</span>
            </div>
          </div>
          
          {/* RAM */}
          <div className="mb-6">
            <h3 className="font-medium mb-2">RAM</h3>
            <div className="space-y-2">
              {ramOptions.map((ram) => (
                <div key={ram} className="flex items-center">
                  <Checkbox
                    id={`ram-${ram}`}
                    checked={selectedRam.includes(ram)}
                    onCheckedChange={() => handleRamChange(ram)}
                  />
                  <Label htmlFor={`ram-${ram}`} className="ml-2">
                    {ram}
                  </Label>
                </div>
              ))}
            </div>
          </div>
          
          {/* Storage */}
          <div className="mb-6">
            <h3 className="font-medium mb-2">Storage</h3>
            <div className="space-y-2">
              {storageOptions.map((storage) => (
                <div key={storage} className="flex items-center">
                  <Checkbox
                    id={`storage-${storage}`}
                    checked={selectedStorage.includes(storage)}
                    onCheckedChange={() => handleStorageChange(storage)}
                  />
                  <Label htmlFor={`storage-${storage}`} className="ml-2">
                    {storage}
                  </Label>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      {/* Products Grid */}
      <div className="lg:col-span-3">
        {/* Mobile filters and sort */}
        <div className="flex flex-col gap-4 lg:hidden mb-6">
          <div className="flex gap-2">
            <form onSubmit={handleSearch} className="flex-1">
              <div className="relative">
                <Input
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pr-10 w-full"
                />
                <Button 
                  type="submit" 
                  size="icon" 
                  variant="ghost" 
                  className="absolute right-0 top-0"
                >
                  <Search className="h-4 w-4" />
                </Button>
              </div>
            </form>
            
            <Button onClick={() => alert("Mobile filters dialog would open here")}>
              Filters
            </Button>
          </div>
          
          {hasActiveFilters && (
            <div className="flex justify-between">
              <div className="flex gap-2 overflow-x-auto pb-2">
                {selectedBrands.map(brand => (
                  <Badge key={brand} variant="secondary" className="capitalize">
                    {brand}
                    <button className="ml-1" onClick={() => handleBrandChange(brand)}>×</button>
                  </Badge>
                ))}
                {selectedRam.map(ram => (
                  <Badge key={ram} variant="secondary">
                    {ram}
                    <button className="ml-1" onClick={() => handleRamChange(ram)}>×</button>
                  </Badge>
                ))}
                {selectedStorage.map(storage => (
                  <Badge key={storage} variant="secondary">
                    {storage}
                    <button className="ml-1" onClick={() => handleStorageChange(storage)}>×</button>
                  </Badge>
                ))}
              </div>
              <Button variant="ghost" size="sm" onClick={resetFilters}>
                <FilterX className="mr-2 h-4 w-4" />
                Reset
              </Button>
            </div>
          )}
        </div>
          
        {/* Results Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-semibold">All Products</h2>
            <p className="text-muted-foreground">{filteredProducts.length} products</p>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="text-sm hidden md:inline">Sort by:</span>
            <select
              className="text-sm border rounded px-2 py-1 bg-background"
              value={sortBy}
              onChange={(e) => handleSort(e.target.value)}
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="new">New Arrivals</option>
              <option value="discount">Best Discount</option>
            </select>
          </div>
        </div>
        
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-10">
            <h3 className="text-lg font-medium mb-2">No products found</h3>
            <p className="text-muted-foreground mb-6">
              Try adjusting your search or filter criteria
            </p>
            <Button onClick={resetFilters}>Reset Filters</Button>
          </div>
        )}
      </div>
    </div>
  );
}
