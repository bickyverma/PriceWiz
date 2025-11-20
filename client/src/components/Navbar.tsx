import { Link, useLocation } from "wouter";
import { Search, ShoppingCart, User, Menu, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { useCart } from "@/lib/CartContext";
import { Badge } from "@/components/ui/badge";

export default function Navbar() {
  const [location, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const { itemCount } = useCart();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setLocation("/categories"); 
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
        
        {/* Logo */}
        <Link href="/">
          <a className="flex items-center gap-2 group" data-testid="link-home">
            <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold text-xl group-hover:rotate-12 transition-transform">
              P
            </div>
            <span className="font-display font-bold text-xl hidden sm:inline-block tracking-tight">PriceWiz</span>
          </a>
        </Link>

        {/* Navigation Links (Desktop) */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link href="/categories">
            <a className={`transition-colors hover:text-primary ${location === '/categories' ? 'text-primary' : 'text-muted-foreground'}`}>
              Categories
            </a>
          </Link>
          <Link href="/deals">
            <a className={`flex items-center gap-1 transition-colors hover:text-primary ${location === '/deals' ? 'text-primary' : 'text-muted-foreground'}`}>
              <Tag className="h-3 w-3" /> Deals
            </a>
          </Link>
        </nav>

        {/* Search Bar - Desktop */}
        <div className="hidden md:flex flex-1 max-w-xs lg:max-w-md relative ml-4">
          <form onSubmit={handleSearch} className="w-full">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input 
              type="search" 
              placeholder="Search products..." 
              className="pl-9 bg-muted/50 border-transparent focus:bg-background focus:border-input transition-all w-full rounded-full"
              data-testid="input-search-desktop"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </form>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Link href="/cart">
            <Button variant="ghost" size="icon" className="hidden sm:flex relative" data-testid="button-cart">
              <ShoppingCart className="h-5 w-5" />
              {itemCount > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center rounded-full bg-primary text-primary-foreground text-[10px]">
                  {itemCount}
                </Badge>
              )}
              <span className="sr-only">Cart</span>
            </Button>
          </Link>
          
          <Link href="/profile">
            <Button variant="ghost" size="icon" className="hidden sm:flex" data-testid="button-profile">
              <User className="h-5 w-5" />
              <span className="sr-only">Profile</span>
            </Button>
          </Link>

          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden" data-testid="button-menu">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="flex flex-col gap-4 mt-4">
                <Link href="/">
                  <a className="text-lg font-semibold hover:text-primary">Home</a>
                </Link>
                <Link href="/categories">
                  <a className="text-lg font-semibold hover:text-primary">Categories</a>
                </Link>
                <Link href="/deals">
                  <a className="text-lg font-semibold hover:text-primary">Deals</a>
                </Link>
                <Link href="/cart">
                  <a className="text-lg font-semibold hover:text-primary">Cart ({itemCount})</a>
                </Link>
                <Link href="/profile">
                  <a className="text-lg font-semibold hover:text-primary">Profile</a>
                </Link>
                <div className="relative mt-2">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input 
                    type="search" 
                    placeholder="Search..." 
                    className="pl-9 rounded-full"
                    data-testid="input-search-mobile"
                  />
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
