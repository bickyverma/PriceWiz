import { Link } from "wouter";
import { Star, ArrowRight } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Product } from "@/lib/mockData";
import { Badge } from "@/components/ui/badge";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const lowestPrice = Math.min(...product.prices.map(p => p.price));
  const priceCount = product.prices.length;

  return (
    <Link href={`/product/${product.id}`}>
      <a className="block h-full group" data-testid={`card-product-${product.id}`}>
        <Card className="h-full overflow-hidden border-transparent shadow-none hover:shadow-xl hover:border-border transition-all duration-300 bg-card">
          <div className="relative aspect-square overflow-hidden bg-secondary/20">
            <img 
              src={product.image} 
              alt={product.name}
              className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
              data-testid={`img-product-${product.id}`}
            />
            <Badge className="absolute top-3 right-3 bg-white/90 text-black hover:bg-white/100 backdrop-blur-sm shadow-sm">
              {priceCount} Stores
            </Badge>
          </div>
          <CardContent className="p-5">
            <div className="flex items-center gap-1 mb-2 text-yellow-500">
              <Star className="h-4 w-4 fill-current" />
              <span className="text-sm font-medium text-muted-foreground">{product.rating}</span>
            </div>
            <h3 className="font-display font-bold text-lg leading-tight mb-2 group-hover:text-primary transition-colors line-clamp-2">
              {product.name}
            </h3>
            <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
              {product.description}
            </p>
          </CardContent>
          <CardFooter className="p-5 pt-0 flex items-center justify-between mt-auto">
            <div>
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Best Price</p>
              <p className="text-xl font-bold text-primary">${lowestPrice.toFixed(2)}</p>
            </div>
            <Button variant="outline" size="sm" className="group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
              Compare <ArrowRight className="ml-2 h-3 w-3" />
            </Button>
          </CardFooter>
        </Card>
      </a>
    </Link>
  );
}
