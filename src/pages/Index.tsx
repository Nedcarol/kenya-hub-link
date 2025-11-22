import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import CategoryGrid from "@/components/CategoryGrid";
import IrresistibleOffer from "@/components/IrresistibleOffer";
import StatsSection from "@/components/StatsSection";
import InteractiveMap from "@/components/InteractiveMap";
import TrendingSection from "@/components/TrendingSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Globe, ArrowRight, Briefcase } from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />

        <div className="container py-8">
          <Card className="bg-gradient-to-r from-secondary/20 to-accent/20 border-2">
            <CardHeader>
              <div className="flex items-center gap-2 mb-2">
                <Globe className="h-5 w-5" />
                <Badge variant="secondary">Diaspora</Badge>
              </div>
              <CardTitle className="text-2xl">Welcome from Abroad!</CardTitle>
              <CardDescription className="text-base">
                Connect with home. Support Kenyan creators, discover events, and shop authentic products from anywhere in the world.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        <CategoryGrid />

        <StatsSection />

        <section className="container py-16 bg-gradient-to-br from-secondary/5 to-accent/5">
          <Card className="bg-gradient-to-r from-blue-500/10 to-green-500/10 border-2 border-accent">
            <CardHeader>
              <div className="flex items-center gap-2 mb-2">
                <Briefcase className="h-6 w-6 text-accent" />
                <Badge variant="secondary" className="bg-accent text-white">New</Badge>
              </div>
              <CardTitle className="text-3xl">Looking for Work or Hiring?</CardTitle>
              <CardDescription className="text-base">
                Explore 350+ active job listings from top Kenyan companies. Post your vacancy or find your next opportunity.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild size="lg" className="bg-gradient-to-r from-[#B91C1C] to-[#16A34A] hover:from-[#991B1B] hover:to-[#15803D]">
                <Link to="/jobs">
                  Browse All Jobs <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </section>

        <TrendingSection />

        <InteractiveMap />

        <TestimonialsSection />

        <IrresistibleOffer />

        <section className="container py-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Featured Highlights</h2>
            <p className="text-xl text-muted-foreground">Discover the best from every category</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-square relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=800"
                  alt="Music Festival"
                  className="object-cover w-full h-full hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Dec 20</span>
                  <span className="text-sm font-medium">2.8K interested</span>
                </div>
                <CardTitle className="text-xl">Nairobi Jazz Festival 2024</CardTitle>
                <CardDescription>by Event by Kenya Events Co</CardDescription>
              </CardHeader>
            </Card>

            <Card className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-square relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?w=800"
                  alt="Kikoy Collection"
                  className="object-cover w-full h-full hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="secondary" className="text-base">KSh 2,500</Badge>
                  <span className="text-sm font-medium">420 sold</span>
                </div>
                <CardTitle className="text-xl">Handwoven Kikoy Collection</CardTitle>
                <CardDescription>Sold by Coastal Crafts</CardDescription>
              </CardHeader>
            </Card>

            <Card className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-square relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800"
                  alt="Restaurant"
                  className="object-cover w-full h-full hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-lg font-bold">4.9★</span>
                  <span className="text-sm font-medium">1.5K reviews</span>
                </div>
                <CardTitle className="text-xl">Best Nyama Choma in Nairobi</CardTitle>
                <CardDescription>Restaurant in Kilimani</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
