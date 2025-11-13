import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Users } from "lucide-react";

const events = [
  {
    title: "Nairobi Jazz Festival 2024",
    date: "Dec 20, 2024",
    location: "Uhuru Gardens",
    attendees: "3.2K interested",
    description: "Annual celebration of jazz music featuring local and international artists",
    image: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=800",
  },
  {
    title: "Maasai Mara Photography Workshop",
    date: "Jan 5, 2025",
    location: "Maasai Mara",
    attendees: "150 spots",
    description: "Learn wildlife photography from professionals in the heart of the Mara",
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800",
  },
  {
    title: "Coastal Food Festival",
    date: "Jan 15, 2025",
    location: "Mombasa",
    attendees: "5K+ expected",
    description: "Taste the flavors of the Kenyan coast with traditional Swahili cuisine",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800",
  },
  {
    title: "Tech Innovation Summit",
    date: "Feb 1, 2025",
    location: "Nairobi",
    attendees: "2K attendees",
    description: "East Africa's premier technology and startup conference",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800",
  },
];

const Events = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="bg-gradient-to-br from-accent/10 via-background to-secondary/10 py-20">
          <div className="container">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">Events</h1>
            <p className="text-xl text-muted-foreground">Discover and host 500+ exciting events across Kenya</p>
          </div>
        </div>

        <div className="container py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {events.map((event, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video relative overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="object-cover w-full h-full hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-2xl">{event.title}</CardTitle>
                  <CardDescription className="space-y-2 text-base">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      <span>{event.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4" />
                      <span>{event.attendees}</span>
                    </div>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{event.description}</p>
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

export default Events;
