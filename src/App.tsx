import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import News from "./pages/News";
import Articles from "./pages/Articles";
import Creativity from "./pages/Creativity";
import Events from "./pages/Events";
import Marketplace from "./pages/Marketplace";
import Lodging from "./pages/Lodging";
import Restaurants from "./pages/Restaurants";
import Artisans from "./pages/Artisans";
import Diaspora from "./pages/Diaspora";
import Auth from "./pages/Auth";
import Jobs from "./pages/Jobs";
import PostJob from "./pages/PostJob";
import JobDetail from "./pages/JobDetail";
import NotFound from "./pages/NotFound";
import { ProtectedRoute } from "./components/ProtectedRoute";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/news" element={<News />} />
          <Route path="/blog" element={<Articles />} />
          <Route path="/articles" element={<Articles />} />
          <Route path="/creativity" element={<Creativity />} />
          <Route path="/events" element={<Events />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/lodging" element={<Lodging />} />
          <Route path="/restaurants" element={<Restaurants />} />
          <Route path="/artisans" element={<Artisans />} />
          <Route path="/diaspora" element={<Diaspora />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/jobs/:id" element={<JobDetail />} />
          <Route path="/post-job" element={<ProtectedRoute><PostJob /></ProtectedRoute>} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/explore" element={<Index />} />
          <Route path="/create" element={<Index />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
