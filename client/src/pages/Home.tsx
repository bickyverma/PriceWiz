import { useState } from "react";
import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import { ArrowRight, TrendingDown, ShieldCheck, Truck } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-muted/30 py-20 sm:py-32">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center rounded-full border bg-background px-3 py-1 text-sm font-medium text-muted-foreground mb-6 shadow-sm">
              <span className="flex h-2 w-2 rounded-full bg-green-500 mr-2"></span>
              Live Price Tracking
            </div>
            <h1 className="text-4xl sm:text-6xl font-display font-bold tracking-tight text-foreground mb-6">
              Don't overpay. <br />
              <span className="text-primary">PriceWiz finds the best price.</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-lg">
              Compare prices from Amazon, BestBuy, Walmart, and 50+ other retailers instantly. Stop checking multiple tabs.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/categories">
                <Button size="lg" className="h-12 px-8 text-base">
                  Start Saving <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/deals">
                <Button size="lg" variant="outline" className="h-12 px-8 text-base">
                  Daily Deals
                </Button>
              </Link>
            </div>
          </div>
        </div>
        
        {/* Abstract bg decoration */}
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/4 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -z-10 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[600px] h-[600px] bg-blue-400/5 rounded-full blur-3xl -z-10 pointer-events-none"></div>
      </section>

      {/* Features Strip */}
      <section className="border-y bg-background">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <TrendingDown className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold">Real-time Updates</h3>
                <p className="text-sm text-muted-foreground">Prices updated every hour</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold">Verified Sellers</h3>
                <p className="text-sm text-muted-foreground">Only trusted stores listed</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Truck className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold">Shipping Included</h3>
                <p className="text-sm text-muted-foreground">Costs factored into comparison</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Products */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-3xl font-display font-bold">Trending Deals</h2>
            <Link href="/deals">
              <a className="text-primary font-medium hover:underline">View all</a>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.slice(0, 8).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="bg-muted/30 py-12 border-t">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>© 2024 PriceWiz Inc. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
