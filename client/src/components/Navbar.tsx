import { Link, useLocation } from "wouter";
import { Search, ShoppingCart, User, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { useState } from "react";

export default function Navbar() {
  const [location, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // In a real app, this might navigate with query params
      // For now, let's just go to categories page where search exists
      setLocation("/categories"); 
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
        
        {/* Logo */}
        <Link href="/">
          <a className="flex items-center gap-2" data-testid="link-home">
            <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold text-xl">
              P
            </div>
            <span className="font-display font-bold text-xl hidden sm:inline-block">PriceWiz</span>
          </a>
        </Link>

        {/* Navigation Links (Desktop) */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link href="/categories">
            <a className={`transition-colors hover:text-primary ${location === '/categories' ? 'text-primary' : 'text-muted-foreground'}`}>
              Categories
            </a>
          </Link>
          <Link href="/categories">
            <a className="text-muted-foreground transition-colors hover:text-primary">
              Deals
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
              className="pl-9 bg-muted/50 border-transparent focus:bg-background focus:border-input transition-all w-full"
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
              <span className="absolute top-2 right-2 h-2 w-2 bg-primary rounded-full"></span>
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
                <Link href="/cart">
                  <a className="text-lg font-semibold hover:text-primary">Cart</a>
                </Link>
                <Link href="/profile">
                  <a className="text-lg font-semibold hover:text-primary">Profile</a>
                </Link>
                <div className="relative mt-2">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input 
                    type="search" 
                    placeholder="Search..." 
                    className="pl-9"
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
