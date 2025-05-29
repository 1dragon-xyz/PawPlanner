import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import WalkerProfile from "@/pages/walker-profile";
import Booking from "@/pages/booking";
import BookingConfirmation from "@/pages/booking-confirmation";
import Profile from "@/pages/profile";
import Tips from "@/pages/tips";
import TipDetail from "@/pages/tip-detail";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/walker/:id" component={WalkerProfile} />
      <Route path="/booking" component={Booking} />
      <Route path="/booking-confirmation" component={BookingConfirmation} />
      <Route path="/profile" component={Profile} />
      <Route path="/tips" component={Tips} />
      <Route path="/tip/:id" component={TipDetail} />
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
