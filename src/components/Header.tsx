import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, MapPin, Clock } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center space-x-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-secondary-foreground font-bold text-xl">
            K
          </div>
          <span className="text-xl font-bold">Kenya Connect Hub</span>
        </Link>

        <nav className="hidden md:flex items-center space-x-6">
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center space-x-1 text-sm font-medium hover:text-accent transition-colors">
              <span>Explore Kenya</span>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuItem asChild>
                <Link to="/news">News & Media</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/articles">Articles</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/creativity">Creativity</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/events">Events</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/marketplace">Marketplace</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/lodging">Lodging</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/restaurants">Restaurants</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/artisans">Artisans</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/diaspora">Diaspora</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <div className="flex items-center space-x-2 text-sm">
            <MapPin className="h-4 w-4" />
            <span>Kenya</span>
          </div>

          <div className="flex items-center space-x-2 text-sm">
            <Clock className="h-4 w-4" />
            <span>Airtime</span>
          </div>

          <Button variant="ghost" size="sm">
            Sign In
          </Button>
        </nav>

        <DropdownMenu>
          <DropdownMenuTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon">
              <Menu className="h-5 w-5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuItem asChild>
              <Link to="/news">News & Media</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link to="/articles">Articles</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link to="/creativity">Creativity</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link to="/events">Events</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link to="/marketplace">Marketplace</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link to="/lodging">Lodging</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link to="/restaurants">Restaurants</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link to="/artisans">Artisans</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link to="/diaspora">Diaspora</Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
};

export default Header;
