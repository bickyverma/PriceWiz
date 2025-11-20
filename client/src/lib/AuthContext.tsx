import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useLocation } from "wouter";
import { toast } from "@/hooks/use-toast";

interface User {
  name: string;
  email: string;
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => void;
  signup: (name: string, email: string, password: string) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [location, setLocation] = useLocation();

  // Check local storage on load to persist mock session
  useEffect(() => {
    const storedUser = localStorage.getItem("mock_user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = (email: string, password: string) => {
    // Mock login logic
    if (email && password) {
      const mockUser = {
        name: "Alex Johnson",
        email: email,
        avatar: "https://github.com/shadcn.png"
      };
      setUser(mockUser);
      localStorage.setItem("mock_user", JSON.stringify(mockUser));
      toast({
        title: "Welcome back!",
        description: "You have successfully logged in.",
      });
      setLocation("/profile");
    } else {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Please enter valid credentials.",
      });
    }
  };

  const signup = (name: string, email: string, password: string) => {
    // Mock signup logic
    if (name && email && password) {
      const mockUser = {
        name: name,
        email: email,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`
      };
      setUser(mockUser);
      localStorage.setItem("mock_user", JSON.stringify(mockUser));
      toast({
        title: "Account created!",
        description: "Welcome to PriceWiz.",
      });
      setLocation("/profile");
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("mock_user");
    toast({
      title: "Logged out",
      description: "See you next time!",
    });
    setLocation("/");
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
