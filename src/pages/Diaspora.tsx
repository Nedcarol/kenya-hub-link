import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Globe, Heart, ShoppingBag, Calendar } from "lucide-react";

const Diaspora = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="bg-gradient-to-br from-secondary/10 via-background to-accent/10 py-20">
          <div className="container">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">Diaspora Hub</h1>
            <p className="text-xl text-muted-foreground">Connect with home from anywhere in the world</p>
          </div>
        </div>

        <div className="container py-12">
          <Card className="mb-12 bg-gradient-to-r from-secondary/20 to-accent/20 border-2">
            <CardHeader>
              <div className="flex items-center gap-2 mb-2">
                <Globe className="h-6 w-6" />
                <Badge variant="secondary">Special Hub</Badge>
              </div>
              <CardTitle className="text-3xl">Welcome Kenyan Diaspora!</CardTitle>
              <CardDescription className="text-lg">
                Connect with home. Support Kenyan creators, discover events, and shop authentic products from anywhere in the world.
              </CardDescription>
            </CardHeader>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Heart className="h-12 w-12 text-accent mb-4" />
                <CardTitle>Support Local Creators</CardTitle>
                <CardDescription>
                  Directly support Kenyan artists, musicians, and craftspeople by purchasing their work online
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Browse thousands of authentic Kenyan products and creative works, all available for international shipping.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <ShoppingBag className="h-12 w-12 text-secondary mb-4" />
                <CardTitle>Shop Authentic Products</CardTitle>
                <CardDescription>
                  Get genuine Kenyan products delivered to your doorstep, wherever you are in the world
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  From traditional crafts to modern fashion, coffee to art - stay connected to Kenyan culture.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Calendar className="h-12 w-12 text-accent mb-4" />
                <CardTitle>Virtual Events</CardTitle>
                <CardDescription>
                  Join online events and stay updated with what's happening back home
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Attend virtual concerts, workshops, and community gatherings from anywhere in the world.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="overflow-hidden">
              <div className="aspect-video relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1489392191049-fc10c97e64b6?w=800"
                  alt="Kenyan diaspora"
                  className="object-cover w-full h-full"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-2xl">Stay Connected</CardTitle>
                <CardDescription>
                  Join our global community of Kenyans abroad. Share experiences, find resources, and maintain your connection to home.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="overflow-hidden">
              <div className="aspect-video relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800"
                  alt="Kenya culture"
                  className="object-cover w-full h-full"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-2xl">Plan Your Visit</CardTitle>
                <CardDescription>
                  Planning a trip back home? Explore lodging options, book restaurants, and discover events happening during your visit.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Diaspora;
