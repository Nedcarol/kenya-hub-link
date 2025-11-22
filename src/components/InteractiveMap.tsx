import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Building2, Users, ShoppingCart } from "lucide-react";

const regions = [
  { name: "Nairobi", businesses: 2847, jobs: 156, color: "from-red-500 to-green-600" },
  { name: "Mombasa", businesses: 1243, jobs: 89, color: "from-blue-500 to-green-500" },
  { name: "Kisumu", businesses: 876, jobs: 45, color: "from-purple-500 to-pink-500" },
  { name: "Nakuru", businesses: 654, jobs: 34, color: "from-orange-500 to-yellow-500" },
  { name: "Eldoret", businesses: 432, jobs: 28, color: "from-teal-500 to-cyan-500" },
];

const InteractiveMap = () => {
  return (
    <section className="container py-16">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4">Explore Kenya by Region</h2>
        <p className="text-xl text-muted-foreground">Connect with opportunities across the country</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {regions.map((region, index) => (
          <Card 
            key={region.name} 
            className="hover:shadow-xl transition-all hover:scale-105 cursor-pointer animate-fade-in"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <CardHeader>
              <div className={`h-24 w-full rounded-lg bg-gradient-to-br ${region.color} flex items-center justify-center mb-4`}>
                <MapPin className="h-12 w-12 text-white" />
              </div>
              <CardTitle className="text-xl">{region.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm">
                  <Building2 className="h-4 w-4" />
                  <span>Businesses</span>
                </div>
                <Badge variant="secondary">{region.businesses}</Badge>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm">
                  <ShoppingCart className="h-4 w-4" />
                  <span>Job Openings</span>
                </div>
                <Badge variant="secondary">{region.jobs}</Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default InteractiveMap;