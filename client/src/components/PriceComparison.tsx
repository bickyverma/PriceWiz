import { ExternalLink, ShoppingCart, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PricePoint, Product } from "@/lib/mockData";
import { cn } from "@/lib/utils";
import { useCart } from "@/lib/CartContext";

interface PriceComparisonProps {
  prices: PricePoint[];
  product: Product;
}

export default function PriceComparison({ prices, product }: PriceComparisonProps) {
  const { addToCart } = useCart();
  
  // Sort prices low to high
  const sortedPrices = [...prices].sort((a, b) => a.price - b.price);
  const lowestPrice = sortedPrices[0].price;

  return (
    <div className="w-full bg-card rounded-xl border shadow-sm overflow-hidden">
      <div className="bg-muted/50 p-4 border-b flex items-center justify-between">
        <h3 className="font-semibold text-lg">Price Comparison</h3>
        <span className="text-sm text-muted-foreground">{prices.length} Sellers Found</span>
      </div>
      
      <div className="divide-y">
        {sortedPrices.map((price, index) => {
          const isLowest = price.price === lowestPrice;
          
          return (
            <div 
              key={price.store} 
              className={cn(
                "p-4 flex flex-col sm:flex-row items-center justify-between gap-4 transition-colors hover:bg-muted/20",
                isLowest ? "bg-primary/5" : ""
              )}
              data-testid={`row-price-${price.store}`}
            >
              <div className="flex items-center gap-4 w-full sm:w-auto">
                <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center font-bold text-muted-foreground text-xs uppercase">
                  {price.store.substring(0, 2)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-foreground">{price.store}</span>
                    {isLowest && (
                      <span className="px-2 py-0.5 rounded-full bg-green-100 text-green-700 text-xs font-bold dark:bg-green-900/30 dark:text-green-400">
                        Best Deal
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mt-0.5">
                    {price.inStock ? (
                      <span className="flex items-center text-green-600 dark:text-green-500">
                        <Check className="h-3 w-3 mr-1" /> In Stock
                      </span>
                    ) : (
                      <span className="flex items-center text-red-500">
                        <X className="h-3 w-3 mr-1" /> Out of Stock
                      </span>
                    )}
                    <span>•</span>
                    <span>{price.shipping}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto">
                <div className="text-right">
                  <span className="block font-bold text-xl">${price.price.toFixed(2)}</span>
                  {isLowest && (
                    <span className="text-xs text-muted-foreground">Save ${(sortedPrices[sortedPrices.length-1].price - price.price).toFixed(2)}</span>
                  )}
                </div>
                <Button 
                  size="sm" 
                  variant={isLowest ? "default" : "outline"}
                  className="min-w-[120px]"
                  disabled={!price.inStock}
                  onClick={() => addToCart(product, price.store, price.price)}
                >
                  {price.inStock ? (
                    <>
                      <ShoppingCart className="mr-2 h-3 w-3" /> Add to Cart
                    </>
                  ) : (
                    "Sold Out"
                  )}
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
