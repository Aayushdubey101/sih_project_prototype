import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import TripPlanner from "@/pages/trip-planner";
import ARPreview from "@/pages/ar-preview";
import EcoChallenge from "@/pages/eco-challenge";
import Marketplace from "@/pages/marketplace";
import Attractions from "@/pages/attractions";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/trip-planner" component={TripPlanner} />
      <Route path="/ar-preview" component={ARPreview} />
      <Route path="/eco-challenge" component={EcoChallenge} />
      <Route path="/marketplace" component={Marketplace} />
      <Route path="/attractions" component={Attractions} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
