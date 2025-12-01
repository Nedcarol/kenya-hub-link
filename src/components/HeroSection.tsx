import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Award, Heart, Sun, Moon } from "lucide-react";
import { useState } from "react";
import heroImage from "@/assets/hero-youth-entrepreneurs.jpg";

const HeroSection = () => {
  const [isDark, setIsDark] = useState(true);
  
  return (
    <div className={`relative min-h-[600px] flex items-center justify-center overflow-hidden ${
      isDark 
        ? 'bg-gradient-to-br from-black via-kenya-black to-kenya-green/20' 
        : 'bg-gradient-to-br from-background via-muted/30 to-background'
    }`}>
      <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{ backgroundImage: `url(${heroImage})` }} />
      
      <Button 
        onClick={() => setIsDark(!isDark)}
        size="icon"
        variant="outline"
        className="absolute top-4 right-4 z-20 rounded-full"
      >
        {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
      </Button>
      
      <div className={`container relative z-10 text-center py-20 ${isDark ? 'text-white' : ''}`}>
        <div className="flex flex-wrap items-center justify-center gap-6 mb-8">
          <div className="flex items-center gap-2">
            <span className="text-4xl font-bold text-secondary">15,000+</span>
            <span className="text-muted-foreground">• Creators</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-4xl font-bold text-accent">500+</span>
            <span className="text-muted-foreground">• Events</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-4xl font-bold text-secondary">2,000+</span>
            <span className="text-muted-foreground">• Products</span>
          </div>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          <span className="text-accent">Showcase Your Business</span> to{" "}
          <span className="text-secondary">Thousands of Kenyans</span>
        </h1>

        <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
          Your Business Directory for SMEs — Connect with customers across Kenya
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
          <Button asChild size="lg" className="bg-secondary hover:bg-secondary/90">
            <Link to="/explore">Explore Content</Link>
          </Button>
          <Button asChild size="lg" className="bg-gradient-to-r from-[#B91C1C] to-[#16A34A] hover:from-[#991B1B] hover:to-[#15803D] text-white font-semibold">
            <Link to="/create">Submit Your Listing</Link>
          </Button>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
          <Badge variant="secondary" className="px-4 py-2">
            <CheckCircle className="h-4 w-4 mr-2" />
            100% Kenyan-Owned
          </Badge>
          <Badge variant="secondary" className="px-4 py-2">
            <Award className="h-4 w-4 mr-2" />
            Verified Creators
          </Badge>
          <Badge variant="secondary" className="px-4 py-2">
            <Heart className="h-4 w-4 mr-2" />
            Supporting Local Talent
          </Badge>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
