import { Link } from "wouter";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Trash2, ArrowRight, ShoppingBag } from "lucide-react";
import { products } from "@/lib/mockData";

export default function Cart() {
  // Mock cart items
  const cartItems = [
    { product: products[0], quantity: 1, store: 'Amazon' },
    { product: products[2], quantity: 1, store: 'Zappos' }
  ];

  const subtotal = cartItems.reduce((acc, item) => {
    const price = item.product.prices.find(p => p.store === item.store)?.price || 0;
    return acc + (price * item.quantity);
  }, 0);

  const shipping = 0; // Free shipping for these
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-display font-bold mb-8">Shopping Cart</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.length > 0 ? (
              cartItems.map((item, idx) => {
                const priceObj = item.product.prices.find(p => p.store === item.store);
                const price = priceObj?.price || 0;

                return (
                  <Card key={idx} className="overflow-hidden">
                    <CardContent className="p-4 flex gap-4 items-start sm:items-center">
                      <div className="h-24 w-24 flex-shrink-0 bg-muted rounded-md overflow-hidden">
                        <img 
                          src={item.product.image} 
                          alt={item.product.name} 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium truncate">{item.product.name}</h3>
                        <p className="text-sm text-muted-foreground mb-1">Sold by: <span className="font-semibold text-foreground">{item.store}</span></p>
                        <p className="text-sm text-green-600 font-medium">{priceObj?.shipping}</p>
                      </div>

                      <div className="text-right">
                        <p className="font-bold text-lg">${price.toFixed(2)}</p>
                        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })
            ) : (
              <div className="text-center py-20 border-2 border-dashed rounded-xl">
                <ShoppingBag className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-xl font-medium mb-2">Your cart is empty</h3>
                <Link href="/">
                  <Button>Start Shopping</Button>
                </Link>
              </div>
            )}
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardContent className="p-6 space-y-4">
                <h2 className="font-bold text-lg">Order Summary</h2>
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="text-green-600 font-medium">Free</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tax (8%)</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                </div>
                
                <Separator />
                
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>

                <div className="pt-4 space-y-3">
                  <div className="flex gap-2">
                    <Input placeholder="Promo code" />
                    <Button variant="outline">Apply</Button>
                  </div>
                  
                  <Button className="w-full h-12 text-base">
                    Checkout <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
              <CardFooter className="bg-muted/30 p-4 text-xs text-muted-foreground text-center">
                Secure checkout provided by PriceWiz.
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
