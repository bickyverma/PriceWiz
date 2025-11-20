import { Link } from "wouter";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Package, Settings, Heart, CreditCard, LogOut } from "lucide-react";

export default function UserProfile() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Sidebar */}
          <div className="w-full md:w-64 space-y-4">
            <Card>
              <CardContent className="p-6 flex flex-col items-center text-center">
                <Avatar className="h-24 w-24 mb-4">
                  <AvatarImage src="https://github.com/shadcn.png" />
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
                <h2 className="font-bold text-xl">John Doe</h2>
                <p className="text-sm text-muted-foreground mb-4">john.doe@example.com</p>
                <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20">Premium Member</Badge>
              </CardContent>
            </Card>

            <nav className="space-y-1">
              <Button variant="ghost" className="w-full justify-start bg-muted/50 font-medium">
                <Package className="mr-2 h-4 w-4" /> Orders
              </Button>
              <Button variant="ghost" className="w-full justify-start">
                <Heart className="mr-2 h-4 w-4" /> Wishlist
              </Button>
              <Button variant="ghost" className="w-full justify-start">
                <CreditCard className="mr-2 h-4 w-4" /> Payment Methods
              </Button>
              <Button variant="ghost" className="w-full justify-start">
                <Settings className="mr-2 h-4 w-4" /> Settings
              </Button>
              <Button variant="ghost" className="w-full justify-start text-destructive hover:text-destructive hover:bg-destructive/10">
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

            <Tabs defaultValue="orders" className="space-y-6">
              <TabsList>
                <TabsTrigger value="orders">Recent Orders</TabsTrigger>
                <TabsTrigger value="saved">Saved Items</TabsTrigger>
              </TabsList>

              <TabsContent value="orders" className="space-y-4">
                {[1, 2].map((order) => (
                  <Card key={order}>
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="text-base font-medium">Order #{4000 + order}</CardTitle>
                          <p className="text-sm text-muted-foreground">Placed on March {10 + order}, 2024</p>
                        </div>
                        <Button variant="outline" size="sm">View Details</Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-4 py-2">
                        <div className="h-16 w-16 bg-muted rounded-md"></div>
                        <div className="flex-1">
                          <p className="font-medium">SonicMaster Pro Noise Cancelling Headphones</p>
                          <p className="text-sm text-muted-foreground">Qty: 1 • $299.99</p>
                        </div>
                        <div className="text-right">
                          <Badge variant="secondary" className="bg-green-100 text-green-700">Delivered</Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>
              
              <TabsContent value="saved">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Placeholder for saved items logic */}
                  <div className="p-8 text-center text-muted-foreground border-2 border-dashed rounded-xl">
                    No saved items yet.
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}
