import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Wanjiku",
    role: "Restaurant Owner, Nairobi",
    content: "Kenya Connect Hub helped me reach 500+ new customers in just 3 months. My restaurant is now fully booked every weekend!",
    rating: 5,
    initials: "SW"
  },
  {
    name: "David Omondi",
    role: "Tour Guide, Mombasa",
    content: "I've connected with tourists from all over the world. This platform transformed my small tour business into a thriving operation.",
    rating: 5,
    initials: "DO"
  },
  {
    name: "Grace Njeri",
    role: "Artisan, Kisumu",
    content: "My handcrafted jewelry now sells internationally! The exposure from Kenya Connect Hub has been life-changing.",
    rating: 5,
    initials: "GN"
  },
  {
    name: "James Kariuki",
    role: "Lodge Owner, Nakuru",
    content: "Bookings increased by 300% after joining. The platform's reach to diaspora Kenyans is incredible!",
    rating: 5,
    initials: "JK"
  }
];

export const AuthTestimonials = () => {
  return (
    <div className="w-full max-w-md mx-auto">
      <h3 className="text-center text-lg font-semibold mb-4 bg-gradient-to-r from-[#B91C1C] to-[#16A34A] bg-clip-text text-transparent">
        Success Stories from Our Community
      </h3>
      <Carousel className="w-full">
        <CarouselContent>
          {testimonials.map((testimonial, index) => (
            <CarouselItem key={index}>
              <Card className="border-2">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Avatar className="h-12 w-12 bg-gradient-to-br from-[#B91C1C] to-[#16A34A]">
                      <AvatarFallback className="bg-transparent text-white font-semibold">
                        {testimonial.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold text-foreground">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                  <div className="flex gap-1 mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-[#F59E0B] text-[#F59E0B]" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground italic">
                    "{testimonial.content}"
                  </p>
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  );
};
