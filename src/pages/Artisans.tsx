import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Wrench } from "lucide-react";

const artisans = [
  {
    title: "Expert Plumbing Services",
    name: "John Mwangi",
    rate: "KSh 2,000/hr",
    rating: "4.9",
    reviews: "156 reviews",
    specialization: "Plumbing",
    description: "Certified plumber with 15 years experience",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800",
  },
  {
    title: "Professional Electrician",
    name: "David Omondi",
    rate: "KSh 2,500/hr",
    rating: "4.8",
    reviews: "203 reviews",
    specialization: "Electrical",
    description: "Licensed electrician for residential and commercial",
    image: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=800",
  },
  {
    title: "Carpentry & Furniture Making",
    name: "James Kamau",
    rate: "KSh 1,800/hr",
    rating: "4.9",
    reviews: "98 reviews",
    specialization: "Carpentry",
    description: "Custom furniture and woodwork specialist",
    image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=800",
  },
  {
    title: "House Painting Services",
    name: "Peter Odhiambo",
    rate: "KSh 1,500/hr",
    rating: "4.7",
    reviews: "134 reviews",
    specialization: "Painting",
    description: "Interior and exterior painting expert",
    image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=800",
  },
];

const Artisans = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="bg-gradient-to-br from-accent/10 via-background to-secondary/10 py-20">
          <div className="container">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">Artisans</h1>
            <p className="text-xl text-muted-foreground">Hire 150+ skilled workers across Kenya</p>
          </div>
        </div>

        <div className="container py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {artisans.map((artisan, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video relative overflow-hidden">
                  <img
                    src={artisan.image}
                    alt={artisan.title}
                    className="object-cover w-full h-full hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary" className="text-lg font-bold">{artisan.rate}</Badge>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-accent text-accent" />
                      <span className="font-semibold">{artisan.rating}</span>
                    </div>
                  </div>
                  <CardTitle className="text-2xl">{artisan.title}</CardTitle>
                  <CardDescription className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Wrench className="h-4 w-4" />
                      <span>{artisan.specialization} • {artisan.name}</span>
                    </div>
                    <div className="text-sm">{artisan.reviews}</div>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{artisan.description}</p>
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

export default Artisans;
