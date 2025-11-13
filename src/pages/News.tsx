import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const newsArticles = [
  {
    title: "Kenya's Tech Hub Expands with New Innovation Center",
    description: "Nairobi solidifies its position as East Africa's Silicon Savannah with the opening of a state-of-the-art innovation center.",
    date: "Today",
    category: "Technology",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800",
  },
  {
    title: "Kenyan Athletes Dominate Regional Championships",
    description: "Kenyan runners continue their legacy of excellence, sweeping medals at the East African Athletics Championships.",
    date: "Yesterday",
    category: "Sports",
    image: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=800",
  },
  {
    title: "Coastal Tourism Sees Record Growth",
    description: "Mombasa and Diani Beach experience unprecedented visitor numbers as international tourism rebounds.",
    date: "2 days ago",
    category: "Tourism",
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800",
  },
  {
    title: "New Conservation Efforts Protect Wildlife Corridors",
    description: "Kenya launches ambitious project to secure wildlife migration routes across the Maasai Mara ecosystem.",
    date: "3 days ago",
    category: "Environment",
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800",
  },
];

const News = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="bg-gradient-to-br from-accent/10 via-background to-secondary/10 py-20">
          <div className="container">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">News & Media</h1>
            <p className="text-xl text-muted-foreground">Stay updated with the latest from Kenya</p>
          </div>
        </div>

        <div className="container py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {newsArticles.map((article, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video relative overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="object-cover w-full h-full hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary">{article.category}</Badge>
                    <span className="text-sm text-muted-foreground">{article.date}</span>
                  </div>
                  <CardTitle className="text-2xl">{article.title}</CardTitle>
                  <CardDescription className="text-base">{article.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Click to read the full story about {article.category.toLowerCase()} developments in Kenya.
                  </p>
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

export default News;
