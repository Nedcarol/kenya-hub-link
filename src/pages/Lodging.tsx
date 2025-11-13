import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, MapPin } from "lucide-react";

const properties = [
  {
    title: "Luxury Safari Lodge - Maasai Mara",
    price: "KSh 12,000/night",
    rating: "4.9",
    location: "Maasai Mara",
    reviews: "230 reviews",
    description: "Experience the wild in luxury with stunning savanna views",
    image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800",
  },
  {
    title: "Beachfront Villa - Diani",
    price: "KSh 18,000/night",
    rating: "4.8",
    location: "Diani Beach",
    reviews: "156 reviews",
    description: "Private beach access with panoramic ocean views",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800",
  },
  {
    title: "Mountain Retreat - Mt. Kenya",
    price: "KSh 8,500/night",
    rating: "4.7",
    location: "Mt. Kenya",
    reviews: "98 reviews",
    description: "Cozy cabin nestled in the forests of Mt. Kenya",
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800",
  },
  {
    title: "Urban Penthouse - Nairobi",
    price: "KSh 15,000/night",
    rating: "4.9",
    location: "Westlands, Nairobi",
    reviews: "342 reviews",
    description: "Modern luxury apartment in the heart of Nairobi",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800",
  },
];

const Lodging = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="bg-gradient-to-br from-accent/10 via-background to-secondary/10 py-20">
          <div className="container">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">Lodging</h1>
            <p className="text-xl text-muted-foreground">Book 350+ unique stays across Kenya</p>
          </div>
        </div>

        <div className="container py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {properties.map((property, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video relative overflow-hidden">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="object-cover w-full h-full hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary" className="text-lg font-bold">{property.price}</Badge>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-accent text-accent" />
                      <span className="font-semibold">{property.rating}</span>
                    </div>
                  </div>
                  <CardTitle className="text-2xl">{property.title}</CardTitle>
                  <CardDescription className="space-y-1">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      <span>{property.location}</span>
                    </div>
                    <div className="text-sm">{property.reviews}</div>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{property.description}</p>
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

export default Lodging;
