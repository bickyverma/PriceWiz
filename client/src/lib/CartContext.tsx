import React, { createContext, useContext, useState, ReactNode } from "react";
import { Product } from "@/lib/mockData";
import { toast } from "@/hooks/use-toast";

interface CartItem {
  product: Product;
  quantity: number;
  store: string;
  price: number;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product, store: string, price: number) => void;
  removeFromCart: (productId: string, store: string) => void;
  updateQuantity: (productId: string, store: string, quantity: number) => void;
  cartTotal: number;
  itemCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (product: Product, store: string, price: number) => {
    setCart((prev) => {
      const existing = prev.find(
        (item) => item.product.id === product.id && item.store === store
      );
      
      if (existing) {
        toast({
          title: "Updated Cart",
          description: `Increased quantity of ${product.name} from ${store}`,
        });
        return prev.map((item) =>
          item.product.id === product.id && item.store === store
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      
      toast({
        title: "Added to Cart",
        description: `${product.name} from ${store} added to your cart`,
      });
      return [...prev, { product, quantity: 1, store, price }];
    });
  };

  const removeFromCart = (productId: string, store: string) => {
    setCart((prev) => prev.filter(
      (item) => !(item.product.id === productId && item.store === store)
    ));
    toast({
      variant: "destructive",
      title: "Removed from Cart",
      description: "Item removed from your shopping cart",
    });
  };

  const updateQuantity = (productId: string, store: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, store);
      return;
    }
    
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId && item.store === store
          ? { ...item, quantity }
          : item
      )
    );
  };

  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const itemCount = cart.reduce((count, item) => count + item.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, cartTotal, itemCount }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
