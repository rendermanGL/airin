import { Route, Switch } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Portfolio from "@/pages/Portfolio";
import StrategicMarketing from "@/pages/StrategicMarketing";
import CustomerEngagement from "@/pages/CustomerEngagement";
import BrandStorytelling from "@/pages/BrandStorytelling";
import AwardsRecognition from "@/pages/AwardsRecognition";
import GoToMarketPage from "@/pages/portfolio/GoToMarketPage";
import ContentWritingSamples from "@/pages/ContentWritingSamples";
import DocumentViewer from "@/pages/DocumentViewer";
import AdminLogin from "@/pages/AdminLogin";
import AdminDashboard from "@/pages/AdminDashboard";
import { motion, AnimatePresence } from "framer-motion";
import InteractionRoot from "@/components/interactions/InteractionRoot";
import StagingBadge from "@/components/StagingBadge";

function Router() {
  return (
    <AnimatePresence mode="wait">
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/portfolio" component={Portfolio} />
        <Route path="/portfolio/go-to-market" component={GoToMarketPage} />
        <Route path="/portfolio/strategic-marketing" component={StrategicMarketing} />
        <Route path="/portfolio/customer-engagement" component={CustomerEngagement} />
        <Route path="/portfolio/brand-storytelling" component={BrandStorytelling} />
        <Route path="/portfolio/awards-recognition" component={AwardsRecognition} />
        <Route path="/portfolio/content-writing" component={ContentWritingSamples} />
        <Route path="/portfolio/content-writing/:id" component={DocumentViewer} />
        <Route path="/admin/login" component={AdminLogin} />
        <Route path="/admin/dashboard" component={AdminDashboard} />
        <Route component={NotFound} />
      </Switch>
    </AnimatePresence>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <InteractionRoot />
        <StagingBadge />
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
