import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, MapPin, Utensils } from "lucide-react";

const restaurants = [
  {
    title: "Mama Oliech Restaurant",
    cuisine: "Traditional Kenyan",
    rating: "4.9",
    location: "South B, Nairobi",
    reviews: "2.1K reviews",
    description: "Famous for authentic fish and nyama choma",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800",
  },
  {
    title: "Tamarind Restaurant",
    cuisine: "Seafood",
    rating: "4.8",
    location: "Mombasa",
    reviews: "1.5K reviews",
    description: "Coastal delicacies with ocean views",
    image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800",
  },
  {
    title: "The Talisman",
    cuisine: "International Fusion",
    rating: "4.7",
    location: "Karen, Nairobi",
    reviews: "980 reviews",
    description: "Garden dining with global cuisine",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800",
  },
  {
    title: "Carnivore Restaurant",
    cuisine: "Nyama Choma",
    rating: "4.9",
    location: "Langata, Nairobi",
    reviews: "3.2K reviews",
    description: "World-famous all-you-can-eat BBQ experience",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800",
  },
];

const Restaurants = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="bg-gradient-to-br from-secondary/10 via-background to-accent/10 py-20">
          <div className="container">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">Restaurants</h1>
            <p className="text-xl text-muted-foreground">Find 200+ great restaurants across Kenya</p>
          </div>
        </div>

        <div className="container py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {restaurants.map((restaurant, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video relative overflow-hidden">
                  <img
                    src={restaurant.image}
                    alt={restaurant.title}
                    className="object-cover w-full h-full hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary" className="flex items-center gap-1">
                      <Utensils className="h-3 w-3" />
                      {restaurant.cuisine}
                    </Badge>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-accent text-accent" />
                      <span className="font-semibold">{restaurant.rating}</span>
                    </div>
                  </div>
                  <CardTitle className="text-2xl">{restaurant.title}</CardTitle>
                  <CardDescription className="space-y-1">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      <span>{restaurant.location}</span>
                    </div>
                    <div className="text-sm">{restaurant.reviews}</div>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{restaurant.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Restaurants;
