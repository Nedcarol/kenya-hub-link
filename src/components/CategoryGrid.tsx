import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, TrendingUp, Star, Flame } from "lucide-react";

const categories = [
  {
    title: "News & Media",
    description: "Latest headlines",
    link: "/news",
    count: "Daily Updates",
    badge: "Trending",
    icon: Flame,
  },
  {
    title: "Creativity",
    description: "Showcase your art",
    link: "/creativity",
    count: "15K+ Works",
    badge: null,
    icon: null,
  },
  {
    title: "Events",
    description: "Discover & host events",
    link: "/events",
    count: "500+ Events",
    badge: "Trending",
    icon: Flame,
  },
  {
    title: "Marketplace",
    description: "Buy & sell products",
    link: "/marketplace",
    count: "2K+ Products",
    badge: "Featured",
    icon: Star,
  },
  {
    title: "Lodging",
    description: "Book unique stays",
    link: "/lodging",
    count: "350+ Properties",
    badge: null,
    icon: null,
  },
  {
    title: "Restaurants",
    description: "Find great food",
    link: "/restaurants",
    count: "200+ Restaurants",
    badge: null,
    icon: null,
  },
  {
    title: "Artisans",
    description: "Hire skilled workers",
    link: "/artisans",
    count: "150+ Artisans",
    badge: null,
    icon: null,
  },
  {
    title: "Diaspora",
    description: "Connect from abroad",
    link: "/diaspora",
    count: "Special Hub",
    badge: null,
    icon: null,
  },
];

const CategoryGrid = () => {
  return (
    <section className="container py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((category) => (
          <Link key={category.title} to={category.link}>
            <Card className="h-full hover:shadow-lg transition-all hover:scale-105 border-2 hover:border-accent">
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <div className="text-sm font-medium text-muted-foreground">
                    {category.badge && (
                      <Badge variant="secondary" className="mb-2">
                        {category.icon && <category.icon className="h-3 w-3 mr-1" />}
                        {category.badge}
                      </Badge>
                    )}
                    <div className="mt-2">{category.count}</div>
                  </div>
                </div>
                <CardTitle className="text-2xl">{category.title}</CardTitle>
                <CardDescription>{category.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center text-accent font-medium">
                  View {category.title} <ArrowRight className="ml-2 h-4 w-4" />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default CategoryGrid;
