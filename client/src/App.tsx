import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Navigation, MobileNav } from "@/components/Navigation";
import NotFound from "@/pages/not-found";

// Pages
import Dashboard from "@/pages/Dashboard";
import { CategoryPage } from "@/pages/CategoryPage";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/daily">
        {() => (
          <CategoryPage 
            type="daily" 
            title="Daily Log" 
            description="Capture your day, one thought at a time. What happened today?"
            gradient="bg-gradient-to-r from-blue-400 to-cyan-300"
          />
        )}
      </Route>
      <Route path="/dotted">
        {() => (
          <CategoryPage 
            type="dotted" 
            title="Dotted Journal" 
            description="Unleash your creativity on the dots. Sketch, plan, or write freely."
            gradient="bg-gradient-to-r from-amber-400 to-orange-300"
          />
        )}
      </Route>
      <Route path="/manifestation">
        {() => (
          <CategoryPage 
            type="manifestation" 
            title="Manifestation" 
            description="Focus on your dreams and attract what you desire into your life."
            gradient="bg-gradient-to-r from-pink-400 to-purple-400"
          />
        )}
      </Route>
      <Route path="/gratitude">
        {() => (
          <CategoryPage 
            type="gratitude" 
            title="Gratitude" 
            description="Cultivate happiness by appreciating the small wins and big blessings."
            gradient="bg-gradient-to-r from-rose-400 to-red-300"
          />
        )}
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="flex min-h-screen bg-background text-foreground font-body">
          <Navigation />
          <main className="flex-1 pb-20 md:pb-0 overflow-y-auto h-screen scroll-smooth">
            <Router />
          </main>
          <MobileNav />
          <Toaster />
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
