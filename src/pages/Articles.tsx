import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, User, Filter, ArrowUpDown } from "lucide-react";
import { useState, useMemo } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const articles = [
  {
    title: "The Rise of Tech Innovation in Nairobi's Silicon Savannah",
    description: "Exploring how Kenya's capital has become a hub for technology startups and innovation, attracting global investors and creating thousands of jobs.",
    author: "James Kamau",
    date: "December 10, 2024",
    readTime: "8 min read",
    category: "Technology",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800",
  },
  {
    title: "Preserving Kenya's Cultural Heritage Through Art",
    description: "A deep dive into how contemporary Kenyan artists are blending traditional techniques with modern expression to preserve and celebrate cultural identity.",
    author: "Aisha Njeri",
    date: "December 8, 2024",
    readTime: "6 min read",
    category: "Culture",
    image: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=800",
  },
  {
    title: "Sustainable Tourism: Kenya's Eco-Lodges Leading the Way",
    description: "How Kenya's hospitality industry is pioneering sustainable practices while offering world-class experiences in some of Africa's most stunning landscapes.",
    author: "David Omondi",
    date: "December 5, 2024",
    readTime: "10 min read",
    category: "Tourism",
    image: "https://images.unsplash.com/photo-1489392191049-fc10c97e64b6?w=800",
  },
  {
    title: "From Farm to Table: Kenya's Agricultural Revolution",
    description: "Examining the transformation of Kenya's agricultural sector through technology, sustainable practices, and direct farmer-to-consumer connections.",
    author: "Grace Wanjiku",
    date: "December 3, 2024",
    readTime: "7 min read",
    category: "Agriculture",
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800",
  },
  {
    title: "The Power of Kenyan Storytelling in Modern Cinema",
    description: "How Kenyan filmmakers are gaining international recognition by telling authentic African stories that resonate globally.",
    author: "Michael Otieno",
    date: "November 30, 2024",
    readTime: "9 min read",
    category: "Entertainment",
    image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800",
  },
  {
    title: "Empowering Women Entrepreneurs in Rural Kenya",
    description: "Success stories of women-led businesses transforming communities through innovation, collaboration, and access to microfinance.",
    author: "Linda Muthoni",
    date: "November 28, 2024",
    readTime: "5 min read",
    category: "Business",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800",
  },
];

const Articles = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("date");

  const categories = ["all", ...Array.from(new Set(articles.map(a => a.category)))];

  const filteredAndSortedArticles = useMemo(() => {
    let filtered = selectedCategory === "all" 
      ? articles 
      : articles.filter(a => a.category === selectedCategory);

    return filtered.sort((a, b) => {
      if (sortBy === "date") {
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      } else if (sortBy === "readTime") {
        return parseInt(a.readTime) - parseInt(b.readTime);
      }
      return 0;
    });
  }, [selectedCategory, sortBy]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="bg-gradient-to-br from-accent/10 via-background to-secondary/10 py-20">
          <div className="container">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">Blog</h1>
            <p className="text-xl text-muted-foreground">In-depth stories and insights from Kenya</p>
          </div>
        </div>

        <div className="container py-12">
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4" />
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filter by category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat === "all" ? "All Categories" : cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="flex items-center gap-2">
              <ArrowUpDown className="h-4 w-4" />
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="date">Newest First</SelectItem>
                  <SelectItem value="readTime">Read Time</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAndSortedArticles.map((article, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow flex flex-col">
                <div className="aspect-video relative overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="object-cover w-full h-full hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardHeader className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary">{article.category}</Badge>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Clock className="h-3 w-3 mr-1" />
                      {article.readTime}
                    </div>
                  </div>
                  <CardTitle className="text-xl mb-2">{article.title}</CardTitle>
                  <CardDescription className="text-sm line-clamp-3">{article.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <User className="h-3 w-3 mr-1" />
                      {article.author}
                    </div>
                    <span>{article.date}</span>
                  </div>
                  <Button className="w-full" variant="default">
                    Read Article
                  </Button>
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

export default Articles;
