import { Users, Briefcase, ShoppingBag, Calendar, TrendingUp, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const stats = [
  { icon: Users, value: "15,000+", label: "Active Users", trend: "+23%" },
  { icon: Briefcase, value: "350+", label: "Job Listings", trend: "+18%" },
  { icon: ShoppingBag, value: "2,000+", label: "Products", trend: "+45%" },
  { icon: Calendar, value: "500+", label: "Events Monthly", trend: "+12%" },
  { icon: TrendingUp, value: "98%", label: "Satisfaction", trend: "+5%" },
  { icon: Award, value: "120+", label: "Verified Vendors", trend: "+30%" },
];

const StatsSection = () => {
  return (
    <section className="py-16 bg-gradient-to-br from-background via-accent/5 to-background">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Platform by the Numbers</h2>
          <p className="text-xl text-muted-foreground">Growing every day with our community</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {stats.map((stat, index) => (
            <Card key={index} className="hover:shadow-lg transition-all hover:scale-105 animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
              <CardContent className="pt-6 text-center">
                <div className="flex justify-center mb-3">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-accent to-secondary flex items-center justify-center">
                    <stat.icon className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div className="text-3xl font-bold mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground mb-2">{stat.label}</div>
                <div className="text-xs text-green-600 font-medium">{stat.trend}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;