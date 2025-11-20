import { useState } from "react";
import { Link } from "wouter";
import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";
import { products, categories } from "@/lib/mockData";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export default function Categories() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [priceRange, setPriceRange] = useState([0, 2000]);
  const [showOnSale, setShowOnSale] = useState(false);

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory ? product.category.toLowerCase() === selectedCategory.toLowerCase() : true;
    
    const lowestPrice = Math.min(...product.prices.map(p => p.price));
    const matchesPrice = lowestPrice >= priceRange[0] && lowestPrice <= priceRange[1];
    
    const matchesSale = showOnSale ? product.onSale : true;
    
    return matchesSearch && matchesCategory && matchesPrice && matchesSale;
  });

  const FilterSidebar = () => (
    <div className="space-y-8">
      <div>
        <h3 className="font-semibold mb-4">Categories</h3>
        <div className="space-y-2">
          <div className="flex items-center">
            <Button 
              variant={selectedCategory === null ? "secondary" : "ghost"} 
              className="w-full justify-start"
              onClick={() => setSelectedCategory(null)}
            >
              All Categories
            </Button>
          </div>
          {categories.map((cat) => (
            <div key={cat.id} className="flex items-center">
              <Button 
                variant={selectedCategory === cat.id ? "secondary" : "ghost"} 
                className="w-full justify-start"
                onClick={() => setSelectedCategory(cat.id)}
              >
                {cat.name}
              </Button>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-semibold mb-4">Price Range</h3>
        <div className="px-2">
          <Slider
            defaultValue={[0, 2000]}
            max={2000}
            step={10}
            value={priceRange}
            onValueChange={setPriceRange}
            className="mb-4"
          />
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>${priceRange[0]}</span>
            <span>${priceRange[1]}+</span>
          </div>
        </div>
      </div>

      <div>
        <h3 className="font-semibold mb-4">Filters</h3>
        <div className="flex items-center space-x-2">
          <Checkbox 
            id="sale" 
            checked={showOnSale}
            onCheckedChange={(checked) => setShowOnSale(checked as boolean)}
          />
          <Label htmlFor="sale">On Sale Only</Label>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-semibold mb-2">Browse Products</h1>
            <p className="text-muted-foreground">Find the best prices across all departments.</p>
          </div>
          
          <div className="flex w-full md:w-auto gap-2">
            <div className="relative flex-1 md:w-80">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search products..." 
                className="pl-9"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="lg:hidden">
                  <SlidersHorizontal className="h-4 w-4" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <div className="mt-6">
                  <FilterSidebar />
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Desktop Sidebar */}
          <div className="hidden lg:block w-64 flex-shrink-0">
            <FilterSidebar />
          </div>

          {/* Results */}
          <div className="flex-1">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <h3 className="text-xl font-medium mb-2">No products found</h3>
                <p className="text-muted-foreground">Try adjusting your search or filters.</p>
                <Button 
                  variant="link" 
                  onClick={() => { 
                    setSearchQuery(""); 
                    setSelectedCategory(null);
                    setPriceRange([0, 2000]);
                    setShowOnSale(false);
                  }}
                  className="mt-4"
                >
                  Clear all filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
