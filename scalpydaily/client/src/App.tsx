import { useEffect } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Dashboard from "@/pages/Dashboard";
import CalendarPage from "@/pages/CalendarPage";
import SettingsPage from "@/pages/SettingsPage";
import NotFound from "@/pages/not-found";
import BottomNav from "@/components/BottomNav";
import ThemeToggle from "@/components/ThemeToggle";
import { checkAndShowReminders } from "@/lib/notifications";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/calendar" component={CalendarPage} />
      <Route path="/settings" component={SettingsPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  // Check for reminders periodically
  useEffect(() => {
    // Check immediately after a short delay
    const initialTimer = setTimeout(() => {
      checkAndShowReminders();
    }, 1000);

    // Check every minute for reminders
    const intervalId = setInterval(() => {
      checkAndShowReminders();
    }, 60000); // 60 seconds

    return () => {
      clearTimeout(initialTimer);
      clearInterval(intervalId);
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-background">
          {/* Header */}
          <header className="sticky top-0 z-40 bg-card border-b border-border">
            <div className="max-w-md mx-auto px-4 h-14 flex items-center justify-between">
              <h1 className="text-lg font-bold text-primary">Scalp Tracker</h1>
              <ThemeToggle />
            </div>
          </header>

          {/* Main Content */}
          <main className="min-h-[calc(100vh-3.5rem)]">
            <Router />
          </main>

          {/* Bottom Navigation */}
          <BottomNav />
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
