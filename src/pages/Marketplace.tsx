import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart } from "lucide-react";

const products = [
  {
    title: "Handwoven Kikoy Collection",
    price: "KSh 2,500",
    seller: "Coastal Crafts Kenya",
    sold: "450 sold",
    description: "Authentic kikoy wraps in traditional patterns",
    image: "https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?w=800",
  },
  {
    title: "Kenyan Coffee Selection",
    price: "KSh 1,200",
    seller: "Highlands Roasters",
    sold: "1.2K sold",
    description: "Premium Arabica beans from Nyeri highlands",
    image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800",
  },
  {
    title: "Maasai Shuka Blankets",
    price: "KSh 3,000",
    seller: "Maasai Markets",
    sold: "680 sold",
    description: "Traditional red checked fabric, perfect as throws",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800",
  },
  {
    title: "Soapstone Sculptures",
    price: "KSh 1,800",
    seller: "Kisii Artisans",
    sold: "320 sold",
    description: "Hand-carved soapstone figurines from Kisii",
    image: "https://images.unsplash.com/photo-1578632292335-df3abbb0d586?w=800",
  },
];

const Marketplace = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="bg-gradient-to-br from-secondary/10 via-background to-accent/10 py-20">
          <div className="container">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">Marketplace</h1>
            <p className="text-xl text-muted-foreground">Shop 2,000+ authentic Kenyan products</p>
          </div>
        </div>

        <div className="container py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {products.map((product, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-square relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="object-cover w-full h-full hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary" className="text-lg font-bold">{product.price}</Badge>
                    <span className="text-sm text-muted-foreground">{product.sold}</span>
                  </div>
                  <CardTitle className="text-xl">{product.title}</CardTitle>
                  <CardDescription>by {product.seller}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">{product.description}</p>
                  <div className="flex items-center gap-2 text-accent font-medium">
                    <ShoppingCart className="h-4 w-4" />
                    <span>View Product</span>
                  </div>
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

export default Marketplace;
