import { Link, useLocation } from "wouter";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Package, Settings, Heart, CreditCard, LogOut, Moon, Sun, Phone, CheckCircle2, AlertCircle } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import { useTheme } from "@/components/ThemeProvider";
import { useState, useEffect } from "react";
import { toast } from "@/hooks/use-toast";

export default function UserProfile() {
  const { user, logout, isAuthenticated } = useAuth();
  const [location, setLocation] = useLocation();
  const { theme, setTheme } = useTheme();
  const [requestSent, setRequestSent] = useState(false);
  const [activeTab, setActiveTab] = useState("orders");

  // Protect route
  useEffect(() => {
    if (!isAuthenticated) {
      setLocation("/login");
    }
  }, [isAuthenticated, setLocation]);

  if (!user) return null;

  const handleRequestCall = (e: React.FormEvent) => {
    e.preventDefault();
    setRequestSent(true);
    toast({
      title: "Request Received",
      description: "Our support team will call you shortly.",
    });
    setTimeout(() => setRequestSent(false), 3000);
  };

  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Sidebar */}
          <div className="w-full md:w-64 space-y-4 flex-shrink-0">
            <Card>
              <CardContent className="p-6 flex flex-col items-center text-center">
                <Avatar className="h-24 w-24 mb-4 ring-2 ring-primary/20">
                  <AvatarImage src={user.avatar} />
                  <AvatarFallback>{user.name.substring(0, 2).toUpperCase()}</AvatarFallback>
                </Avatar>
                <h2 className="font-bold text-xl">{user.name}</h2>
                <p className="text-sm text-muted-foreground mb-4">{user.email}</p>
                <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20">Premium Member</Badge>
              </CardContent>
            </Card>

            <nav className="space-y-1">
              <Button 
                variant={activeTab === "orders" ? "secondary" : "ghost"} 
                className="w-full justify-start font-medium"
                onClick={() => setActiveTab("orders")}
              >
                <Package className="mr-2 h-4 w-4" /> Orders
              </Button>
              <Button 
                variant={activeTab === "wishlist" ? "secondary" : "ghost"} 
                className="w-full justify-start"
                onClick={() => setActiveTab("wishlist")}
              >
                <Heart className="mr-2 h-4 w-4" /> Wishlist
              </Button>
              <Button 
                variant={activeTab === "payment" ? "secondary" : "ghost"} 
                className="w-full justify-start"
                onClick={() => setActiveTab("payment")}
              >
                <CreditCard className="mr-2 h-4 w-4" /> Payment Methods
              </Button>
              <Button 
                variant={activeTab === "settings" ? "secondary" : "ghost"} 
                className="w-full justify-start"
                onClick={() => setActiveTab("settings")}
              >
                <Settings className="mr-2 h-4 w-4" /> Settings
              </Button>
              <Button 
                variant="ghost" 
                className="w-full justify-start text-destructive hover:text-destructive hover:bg-destructive/10 mt-4"
                onClick={logout}
              >
                <LogOut className="mr-2 h-4 w-4" /> Sign Out
              </Button>
            </nav>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            <div className="mb-6">
              <h1 className="text-3xl font-display font-bold">My Account</h1>
              <p className="text-muted-foreground">Manage your orders and preferences.</p>
            </div>

            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
              
              {/* Orders Tab */}
              <TabsContent value="orders" className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                {[1, 2].map((order) => (
                  <Card key={order}>
                    <CardHeader className="pb-3 border-b bg-muted/30">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <CardTitle className="text-base font-bold">Order #{4000 + order}</CardTitle>
                          <p className="text-sm text-muted-foreground">Placed on March {10 + order}, 2024</p>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">Invoice</Button>
                          <Button variant="outline" size="sm">Track Order</Button>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-4">
                      <div className="flex items-start gap-4">
                        <div className="h-16 w-16 bg-muted rounded-md flex-shrink-0"></div>
                        <div className="flex-1">
                          <p className="font-medium">SonicMaster Pro Noise Cancelling Headphones</p>
                          <p className="text-sm text-muted-foreground">Qty: 1 • $299.99</p>
                        </div>
                        <div className="text-right">
                          <Badge variant="secondary" className="bg-green-100 text-green-700 hover:bg-green-200 border-none">
                            <CheckCircle2 className="w-3 h-3 mr-1" /> Delivered
                          </Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>
              
              {/* Wishlist Tab */}
              <TabsContent value="wishlist" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[1, 2, 3].map((item) => (
                    <Card key={item} className="overflow-hidden group">
                      <div className="aspect-video bg-muted relative">
                        <Button size="icon" variant="destructive" className="absolute top-2 right-2 h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Heart className="h-4 w-4 fill-current" />
                        </Button>
                      </div>
                      <CardContent className="p-4">
                        <h3 className="font-bold truncate">Wishlist Item {item}</h3>
                        <p className="text-sm text-muted-foreground mb-4">$199.00</p>
                        <Button className="w-full">Add to Cart</Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              {/* Payment Methods */}
              <TabsContent value="payment" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <Card>
                  <CardHeader>
                    <CardTitle>Saved Cards</CardTitle>
                    <CardDescription>Manage your payment methods for faster checkout.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="h-8 w-12 bg-slate-800 rounded flex items-center justify-center text-white text-[10px] font-bold">VISA</div>
                        <div>
                          <p className="font-medium">Visa ending in 4242</p>
                          <p className="text-sm text-muted-foreground">Expires 12/24</p>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" className="text-destructive">Remove</Button>
                    </div>
                    <Button variant="outline" className="w-full border-dashed">
                      <Plus className="mr-2 h-4 w-4" /> Add New Card
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Settings Tab */}
              <TabsContent value="settings" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                
                {/* Appearance */}
                <Card>
                  <CardHeader>
                    <CardTitle>Appearance</CardTitle>
                    <CardDescription>Customize how PriceWiz looks on your device.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Theme Mode</Label>
                        <p className="text-sm text-muted-foreground">Switch between light and dark mode.</p>
                      </div>
                      <div className="flex items-center bg-muted p-1 rounded-full border">
                        <Button 
                          variant={theme === 'light' ? 'default' : 'ghost'} 
                          size="sm" 
                          className="rounded-full h-8 px-3"
                          onClick={() => setTheme('light')}
                        >
                          <Sun className="h-4 w-4 mr-2" /> Light
                        </Button>
                        <Button 
                          variant={theme === 'dark' ? 'default' : 'ghost'} 
                          size="sm" 
                          className="rounded-full h-8 px-3"
                          onClick={() => setTheme('dark')}
                        >
                          <Moon className="h-4 w-4 mr-2" /> Dark
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Request Call */}
                <Card>
                  <CardHeader>
                    <CardTitle>Support</CardTitle>
                    <CardDescription>Need help with an order? Request a callback.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {requestSent ? (
                      <div className="flex flex-col items-center justify-center p-6 text-center text-green-600 bg-green-50 rounded-lg dark:bg-green-900/20 dark:text-green-400">
                        <CheckCircle2 className="h-12 w-12 mb-2" />
                        <h3 className="font-bold text-lg">Request Sent!</h3>
                        <p>An agent will call you within 15 minutes.</p>
                      </div>
                    ) : (
                      <form onSubmit={handleRequestCall} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="phone">Phone Number</Label>
                            <Input id="phone" placeholder="+1 (555) 000-0000" required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="time">Best Time to Call</Label>
                            <Input id="time" placeholder="Immediate" />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="reason">Reason for Call</Label>
                          <Textarea id="reason" placeholder="Briefly describe your issue..." />
                        </div>
                        <Button type="submit">
                          <Phone className="mr-2 h-4 w-4" /> Request Call
                        </Button>
                      </form>
                    )}
                  </CardContent>
                </Card>

                {/* Danger Zone */}
                <Card className="border-destructive/20">
                  <CardHeader>
                    <CardTitle className="text-destructive">Danger Zone</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Delete Account</p>
                        <p className="text-sm text-muted-foreground">Permanently remove your account and all data.</p>
                      </div>
                      <Button variant="destructive">Delete Account</Button>
                    </div>
                  </CardContent>
                </Card>

              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper Icon
function Plus({ className }: { className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  );
}
