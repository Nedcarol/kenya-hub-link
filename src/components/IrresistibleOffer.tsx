import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, TrendingUp, Users, Zap, Globe } from "lucide-react";

const IrresistibleOffer = () => {
  const benefits = [
    "Connect with 10,000+ Kenyan businesses",
    "Exclusive marketplace access",
    "Free premium listing for 3 months",
    "Verified badge for credibility",
    "24/7 customer support",
    "Analytics dashboard included"
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-[#B91C1C]/10 via-background to-[#16A34A]/10">
      <div className="container">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-gradient-to-r from-[#B91C1C] to-[#16A34A] text-white border-0">
            LIMITED TIME OFFER
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-[#B91C1C] to-[#16A34A] bg-clip-text text-transparent">
            Launch Your Business on Kenya's #1 Platform
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Join thousands of successful Kenyan entrepreneurs and take your business to the next level
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center max-w-6xl mx-auto">
          <Card className="border-2 border-[#16A34A] shadow-2xl hover:shadow-3xl transition-shadow duration-300">
            <CardContent className="p-8">
              <div className="flex items-center gap-2 mb-6">
                <div className="h-12 w-12 rounded-full bg-gradient-to-br from-[#B91C1C] to-[#16A34A] flex items-center justify-center">
                  <Zap className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Premium Membership</h3>
                  <p className="text-muted-foreground">Everything you need to succeed</p>
                </div>
              </div>

              <div className="mb-6">
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-5xl font-bold bg-gradient-to-r from-[#B91C1C] to-[#16A34A] bg-clip-text text-transparent">
                    KSh 4,999
                  </span>
                  <span className="text-muted-foreground line-through">KSh 9,999</span>
                </div>
                <Badge variant="secondary" className="bg-[#16A34A]/10 text-[#16A34A]">
                  Save 50% - First 100 members only!
                </Badge>
              </div>

              <ul className="space-y-3 mb-8">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-[#16A34A] flex-shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>

              <Button 
                size="lg" 
                className="w-full bg-gradient-to-r from-[#B91C1C] to-[#16A34A] hover:from-[#991B1B] hover:to-[#15803D] text-white font-bold text-lg h-14 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
              >
                Get Started Now - Only 23 Spots Left!
              </Button>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card className="bg-gradient-to-br from-background to-accent/5 border-accent">
              <CardContent className="p-6 flex items-start gap-4">
                <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-[#B91C1C] to-[#16A34A] flex items-center justify-center flex-shrink-0">
                  <Users className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">10,000+ Active Members</h4>
                  <p className="text-muted-foreground">Join Kenya's fastest growing business community</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-background to-secondary/5 border-secondary">
              <CardContent className="p-6 flex items-start gap-4">
                <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-[#B91C1C] to-[#16A34A] flex items-center justify-center flex-shrink-0">
                  <TrendingUp className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">300% Average Growth</h4>
                  <p className="text-muted-foreground">Members report 3x revenue increase in first year</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-background to-accent/5 border-accent">
              <CardContent className="p-6 flex items-start gap-4">
                <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-[#B91C1C] to-[#16A34A] flex items-center justify-center flex-shrink-0">
                  <Globe className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Global Reach</h4>
                  <p className="text-muted-foreground">Connect with Kenyan diaspora and international partners</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="text-center mt-12">
          <p className="text-sm text-muted-foreground">
            🔒 100% Secure Payment • 30-Day Money-Back Guarantee • No Hidden Fees
          </p>
        </div>
      </div>
    </section>
  );
};

export default IrresistibleOffer;
