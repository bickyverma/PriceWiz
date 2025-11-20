import { useState } from "react";
import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import { ArrowRight, Tag } from "lucide-react";

export default function Deals() {
  const onSaleProducts = products.filter(p => p.onSale);

  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center rounded-full border bg-red-50 px-3 py-1 text-sm font-medium text-red-600 mb-4">
            <Tag className="mr-2 h-3 w-3" />
            Limited Time Offers
          </div>
          <h1 className="text-4xl font-bold mb-4">Daily Deals</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Don't miss out on the biggest price drops of the day. We track thousands of products to find you the best discounts.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {onSaleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {onSaleProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-muted-foreground">No specific deals found right now. Check back later!</p>
          </div>
        )}
      </div>
    </div>
  );
}
