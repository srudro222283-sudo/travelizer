
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import { AuthProvider } from "./context/AuthContext";
import UserProfile from "./components/UserProfile";
import LoginForm from "./components/LoginForm";
import TripPlanner from "./components/TripPlanner";
import TransportBooking from "./components/TransportBooking";
import FoodFinder from "./components/FoodFinder";
import FanStoryWall from "./components/FanStoryWall";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/profile" element={<UserProfile />} />
            <Route path="/login" element={<LoginForm />} />
            <Route path="/trip-planner" element={<TripPlanner />} />
            <Route path="/transport-booking" element={<TransportBooking />} />
            <Route path="/food-finder" element={<FoodFinder />} />
            <Route path="/fan-stories" element={<FanStoryWall />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
