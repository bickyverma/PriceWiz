import { useRoute, Link } from "wouter";
import { products } from "@/lib/mockData";
import Navbar from "@/components/Navbar";
import PriceComparison from "@/components/PriceComparison";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Star, Share2, Heart } from "lucide-react";
import NotFound from "@/pages/not-found";
import { useWishlist } from "@/lib/WishlistContext";
import { cn } from "@/lib/utils";

export default function ProductDetail() {
  const [match, params] = useRoute("/product/:id");
  const { isInWishlist, toggleWishlist } = useWishlist();
  
  if (!match) return <NotFound />;

  const product = products.find(p => p.id === params.id);
  
  if (!product) return <NotFound />;

  const lowestPrice = Math.min(...product.prices.map(p => p.price));
  const highestPrice = Math.max(...product.prices.map(p => p.price));
  const savings = highestPrice - lowestPrice;
  const isWishlisted = isInWishlist(product.id);

  return (
    <div className="min-h-screen bg-background font-sans pb-20">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb / Back */}
        <div className="mb-8">
          <Link href="/">
            <a className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to Browse
            </a>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left: Image */}
          <div className="space-y-4">
            <div className="rounded-2xl overflow-hidden bg-white border shadow-sm p-8 flex items-center justify-center aspect-square relative">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-contain max-h-[500px]"
                data-testid="img-product-detail"
              />
               {product.onSale && (
                <Badge className="absolute top-4 right-4 text-lg px-3 py-1 bg-secondary text-secondary-foreground hover:bg-secondary/90 shadow-sm border-none">
                  Sale
                </Badge>
              )}
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="rounded-lg border aspect-square bg-muted/20 cursor-pointer hover:border-primary transition-colors"></div>
              ))}
            </div>
          </div>

          {/* Right: Info & Comparison */}
          <div className="space-y-8">
            <div>
              <div className="flex items-center justify-between mb-4">
                <Badge variant="secondary" className="px-3 py-1">{product.category}</Badge>
                <div className="flex gap-2">
                  <Button variant="ghost" size="icon" className="rounded-full">
                    <Share2 className="h-5 w-5 text-muted-foreground" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className={cn("rounded-full", isWishlisted && "text-red-500 hover:text-red-600")}
                    onClick={() => toggleWishlist(product)}
                  >
                    <Heart className={cn("h-5 w-5", isWishlisted ? "fill-current" : "text-muted-foreground")} />
                  </Button>
                </div>
              </div>
              
              <h1 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-4" data-testid="text-product-name">
                {product.name}
              </h1>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center text-yellow-500">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star 
                      key={star} 
                      className={`h-5 w-5 ${star <= Math.round(product.rating) ? 'fill-current' : 'text-muted'}`} 
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">{product.reviews} reviews</span>
              </div>

              <p className="text-lg text-muted-foreground leading-relaxed">
                {product.description}
              </p>
            </div>

            <Separator />

            {/* Price Highlight */}
            <div className="bg-primary/5 rounded-xl p-6 border border-primary/10">
              <p className="text-sm font-medium text-muted-foreground mb-1">Best Price Available</p>
              <div className="flex items-end gap-3">
                <span className="text-4xl font-bold text-primary" data-testid="text-best-price">${lowestPrice.toFixed(2)}</span>
                {savings > 0 && (
                  <span className="text-sm text-green-600 font-semibold mb-2 bg-green-100 px-2 py-0.5 rounded-full">
                    Save ${savings.toFixed(2)}
                  </span>
                )}
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Lowest price found across {product.prices.length} stores. Last updated 15 mins ago.
              </p>
            </div>

            {/* The Comparison Table */}
            <div className="pt-4">
              <PriceComparison prices={product.prices} product={product} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
