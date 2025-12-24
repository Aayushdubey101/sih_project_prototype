// Main application component for the Jharkhand Tourism Portal
// Sets up routing, state management, and UI providers

import { Switch, Route } from "wouter"; // Lightweight client-side router
import { queryClient } from "./lib/queryClient"; // TanStack Query client for server state management
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster"; // Toast notification system
import { TooltipProvider } from "@/components/ui/tooltip"; // Tooltip context provider
import NotFound from "@/pages/not-found"; // 404 error page
import Home from "@/pages/home"; // Landing page component
import TripPlanner from "@/pages/trip-planner"; // Trip planning interface
import ARPreview from "@/pages/ar-preview"; // Augmented reality preview page
import EcoChallenge from "@/pages/eco-challenge"; // Eco-tourism challenge page
import Marketplace from "@/pages/marketplace"; // Local marketplace page
import Attractions from "@/pages/attractions"; // Tourist attractions page

// Router component defining all application routes
// Uses wouter for client-side routing with Switch for exclusive routing
function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} /> {/* Home/landing page */}
      <Route path="/trip-planner" component={TripPlanner} /> {/* AI-powered trip planning */}
      <Route path="/ar-preview" component={ARPreview} /> {/* AR tourism experiences */}
      <Route path="/eco-challenge" component={EcoChallenge} /> {/* Eco-tourism activities */}
      <Route path="/marketplace" component={Marketplace} /> {/* Local artisan marketplace */}
      <Route path="/attractions" component={Attractions} /> {/* Jharkhand attractions showcase */}
      <Route component={NotFound} /> {/* Catch-all for unmatched routes */}
    </Switch>
  );
}

// Root App component providing context and rendering the router
// Wraps the entire app with necessary providers for state management and UI
function App() {
  return (
    <QueryClientProvider client={queryClient}> {/* Server state management */}
      <TooltipProvider> {/* Tooltip functionality across the app */}
        <Toaster /> {/* Global toast notifications */}
        <Router /> {/* Application routing */}
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
