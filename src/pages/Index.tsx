
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { productsData, brands } from "@/data/products";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { ArrowRight } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/autoplay";

export default function HomePage() {
  const featuredProducts = productsData.filter(product => product.isFeatured).slice(0, 4);
  const newArrivals = productsData.filter(product => product.isNewArrival).slice(0, 8);

  // Get top deals (products with highest discount percentage)
  const topDeals = [...productsData]
    .filter(product => product.discount && product.discount > 0)
    .sort((a, b) => (b.discount || 0) - (a.discount || 0))
    .slice(0, 8);
  
  return (
    <div className="space-y-12 pb-8">
      {/* Hero Banner */}
      <section className="relative h-[500px] overflow-hidden rounded-2xl">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000 }}
          loop={true}
          className="h-full"
        >
          {featuredProducts.map((product) => (
            <SwiperSlide key={product.id}>
              <div className="relative h-full w-full bg-gradient-to-r from-black/80 to-transparent">
                <div className="absolute inset-0 flex flex-col justify-center p-10 md:p-16 z-10">
                  <div className="max-w-lg space-y-4">
                    <Badge className="mb-2">{product.brand}</Badge>
                    <h1 className="text-3xl md:text-5xl font-bold text-white">{product.name}</h1>
                    <p className="text-white/80 hidden md:block">{product.description}</p>
                    <div className="flex items-baseline gap-3 mt-2">
                      <span className="text-2xl md:text-3xl font-bold text-white">₹{product.price.toLocaleString()}</span>
                      {product.originalPrice && (
                        <span className="text-lg text-white/70 line-through">₹{product.originalPrice.toLocaleString()}</span>
                      )}
                    </div>
                    <div className="pt-4">
                      <Link to={`/product/${product.id}`}>
                        <Button size="lg">Shop Now</Button>
                      </Link>
                    </div>
                  </div>
                </div>
                <img
                  src={product.image}
                  alt={product.name}
                  className="absolute top-0 right-0 h-full w-full md:w-1/2 object-cover object-center"
                  style={{ right: 0 }}
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* Brands */}
      <section className="pt-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="section-title">Shop by Brand</h2>
          <Link to="/brands" className="text-muted-foreground hover:text-primary flex items-center">
            View All <ArrowRight className="ml-1 w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {brands.map((brand) => (
            <Link to={`/brand/${brand.id}`} key={brand.id} className="card-hover-effect">
              <div className="border rounded-xl bg-card p-6 h-32 flex flex-col items-center justify-center text-center shadow-sm">
                <div className="h-12 flex items-center justify-center">
                  <img src={brand.image} alt={brand.name} className="h-full object-contain" />
                </div>
                <h3 className="mt-3 font-medium">{brand.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* New Arrivals */}
      <section className="pt-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="section-title">New Arrivals</h2>
          <Link to="/products?filter=new-arrivals" className="text-muted-foreground hover:text-primary flex items-center">
            View All <ArrowRight className="ml-1 w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Top Deals */}
      <section className="pt-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="section-title">Top Deals</h2>
          <Link to="/products?filter=top-deals" className="text-muted-foreground hover:text-primary flex items-center">
            View All <ArrowRight className="ml-1 w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {topDeals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Banner */}
      <section className="pt-8">
        <div className="rounded-2xl overflow-hidden relative h-64 md:h-80">
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent z-10"></div>
          <div className="absolute inset-0 flex flex-col justify-center p-8 md:p-12 z-20">
            <div className="max-w-lg">
              <Badge className="mb-2">Limited Time</Badge>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
                Special Diwali Offers
              </h2>
              <p className="text-white/80 hidden md:block mb-4">
                Enjoy exclusive discounts on premium smartphones this festive season!
              </p>
              <Button size="lg">Shop Offers</Button>
            </div>
          </div>
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrfOktNS1VFuB5hAQ8y5oAInfzB2TiGtTdCFfkZZtxQv0v6GuyfvWTGzE1ZWB2DydO_u0&usqp=CAU"
            alt="Diwali Sale"
            className="h-full w-full object-cover"
          />
        </div>
      </section>
    </div>
  );
}
