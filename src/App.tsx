import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navigation from "./components/Navigation";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import FittingRoomDashboard from "./components/FittingRoomDashboard";
import NotFound from "./pages/NotFound";
import { AvatarBuilder } from "./components/AvatarBuilder";
import "./i18n/config";
import MixamoStaticTryOn from "./components/three/MixamoStaticTryOn";
import SkinnedTryOn from "./components/three/SkinnedTryOn";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <div className="min-h-screen">
          <Navigation />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/avatar" element={<AvatarBuilder />} />
            <Route path="/fitting-room" element={<FittingRoomDashboard />} />
            <Route path="/mixamo" element={<MixamoStaticTryOn />} />
            <Route path="/skinned" element={<SkinnedTryOn />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
