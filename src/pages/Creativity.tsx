import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const creativeWorks = [
  {
    title: "Maasai Beadwork Collection",
    artist: "Mama Nyambura",
    description: "Traditional Maasai jewelry handcrafted with vibrant beads",
    category: "Crafts",
    image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=800",
  },
  {
    title: "Nairobi Skyline Series",
    artist: "David Kamau",
    description: "Contemporary paintings capturing the essence of modern Nairobi",
    category: "Visual Art",
    image: "https://images.unsplash.com/photo-1549887534-1541e9326642?w=800",
  },
  {
    title: "Swahili Poetry Anthology",
    artist: "Amina Hassan",
    description: "A collection of modern Swahili verses celebrating coastal culture",
    category: "Literature",
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800",
  },
  {
    title: "Kenyan Soundscapes Album",
    artist: "The Rift Valley Band",
    description: "Traditional instruments meet contemporary beats",
    category: "Music",
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800",
  },
];

const Creativity = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="bg-gradient-to-br from-secondary/10 via-background to-accent/10 py-20">
          <div className="container">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">Creativity</h1>
            <p className="text-xl text-muted-foreground">Explore 15,000+ creative works by Kenyan artists</p>
          </div>
        </div>

        <div className="container py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {creativeWorks.map((work, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-square relative overflow-hidden">
                  <img
                    src={work.image}
                    alt={work.title}
                    className="object-cover w-full h-full hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardHeader>
                  <Badge variant="secondary" className="w-fit mb-2">{work.category}</Badge>
                  <CardTitle className="text-xl">{work.title}</CardTitle>
                  <CardDescription>by {work.artist}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{work.description}</p>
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

export default Creativity;
