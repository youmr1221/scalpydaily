import { Link, useLocation } from "wouter";
import { BarChart3, Calendar, Settings } from "lucide-react";

export default function BottomNav() {
  const [location] = useLocation();

  const navItems = [
    { path: "/", icon: BarChart3, label: "Dashboard" },
    { path: "/calendar", icon: Calendar, label: "Calendar" },
    { path: "/settings", icon: Settings, label: "Settings" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border z-50" data-testid="nav-bottom">
      <div className="max-w-md mx-auto px-4 pb-safe">
        <div className="grid grid-cols-3 gap-2 h-16">
          {navItems.map((item) => {
            const isActive = location === item.path;
            const Icon = item.icon;

            return (
              <Link
                key={item.path}
                href={item.path}
                data-testid={`link-${item.label.toLowerCase()}`}
              >
                <button
                  className={`
                    w-full h-full flex flex-col items-center justify-center gap-1 transition-colors rounded-md
                    hover-elevate active-elevate-2
                    ${isActive ? "text-primary" : "text-muted-foreground"}
                  `}
                >
                  <Icon className={`w-5 h-5 ${isActive ? "fill-current" : ""}`} />
                  <span className="text-xs font-medium">{item.label}</span>
                </button>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
