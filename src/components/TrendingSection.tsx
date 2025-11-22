import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Flame, Star, Zap } from "lucide-react";
import { Link } from "react-router-dom";

const trending = [
  {
    category: "Tech Jobs",
    count: 45,
    trend: "+125%",
    icon: TrendingUp,
    link: "/jobs",
    color: "text-blue-500"
  },
  {
    category: "Art & Crafts",
    count: 230,
    trend: "+89%",
    icon: Flame,
    link: "/marketplace",
    color: "text-orange-500"
  },
  {
    category: "Music Events",
    count: 68,
    trend: "+67%",
    icon: Star,
    link: "/events",
    color: "text-yellow-500"
  },
  {
    category: "Coastal Tourism",
    count: 156,
    trend: "+95%",
    icon: Zap,
    link: "/lodging",
    color: "text-green-500"
  },
];

const TrendingSection = () => {
  return (
    <section className="container py-16">
      <div className="text-center mb-12">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Flame className="h-8 w-8 text-orange-500" />
          <h2 className="text-4xl font-bold">Trending Now</h2>
        </div>
        <p className="text-xl text-muted-foreground">What's hot in Kenya right now</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {trending.map((item, index) => (
          <Link key={index} to={item.link}>
            <Card className="hover:shadow-xl transition-all hover:scale-105 cursor-pointer h-full animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <div className={`h-12 w-12 rounded-full bg-gradient-to-br from-accent/20 to-secondary/20 flex items-center justify-center ${item.color}`}>
                    <item.icon className="h-6 w-6" />
                  </div>
                  <Badge className="bg-green-500 text-white">{item.trend}</Badge>
                </div>
                <CardTitle className="text-xl">{item.category}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold mb-2">{item.count}</div>
                <div className="text-sm text-muted-foreground">Active listings</div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default TrendingSection;