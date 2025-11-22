import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Mwangi",
    role: "Small Business Owner",
    content: "Kenya Connect Hub helped me reach customers I never thought possible. My sales have tripled!",
    avatar: "SM"
  },
  {
    name: "David Omondi",
    role: "Job Seeker",
    content: "Found my dream job in tech through this platform. The application process was seamless.",
    avatar: "DO"
  },
  {
    name: "Grace Njeri",
    role: "Event Organizer",
    content: "Our cultural events now get 10x more attendance. This platform is a game-changer!",
    avatar: "GN"
  },
  {
    name: "Michael Kamau",
    role: "Artist",
    content: "As a painter, this platform gave me visibility. I now ship my art across East Africa!",
    avatar: "MK"
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-16 bg-gradient-to-br from-accent/5 via-background to-secondary/5">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">What Our Community Says</h2>
          <p className="text-xl text-muted-foreground">Real stories from real Kenyans</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="hover:shadow-lg transition-all hover:scale-105 animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
              <CardContent className="pt-6">
                <Quote className="h-8 w-8 text-accent mb-4" />
                <p className="text-sm mb-6 italic">"{testimonial.content}"</p>
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback className="bg-gradient-to-br from-accent to-secondary text-white">
                      {testimonial.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;