import { useState } from "react";
import { useTheme } from "@/hooks/use-theme";
import { Link, useLocation } from "wouter";

export function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const [location] = useLocation();

  const navigationItems = [
    { name: "Dashboard", path: "/", icon: "fas fa-tachometer-alt" },
    { name: "AI Trip Planner", path: "/trip-planner", icon: "fas fa-robot" },
    { name: "AR/VR Preview", path: "/ar-preview", icon: "fas fa-vr-cardboard" },
    { name: "Eco Challenge", path: "/eco-challenge", icon: "fas fa-leaf" },
    { name: "Artisan Marketplace", path: "/marketplace", icon: "fas fa-shopping-bag" },
    { name: "Attractions", path: "/attractions", icon: "fas fa-mountain" }
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 nav-blur border-b border-border/50" data-testid="navigation">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <i className="fas fa-mountain text-2xl text-primary"></i>
            <span className="text-xl font-bold font-serif">Jharkhand Tourism</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-6">
            {navigationItems.map((item) => (
              <Link 
                key={item.path} 
                href={item.path}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all font-medium ${
                  location === item.path 
                    ? "bg-primary text-primary-foreground" 
                    : "hover:text-primary hover:bg-primary/10"
                }`}
                data-testid={`nav-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <i className={`${item.icon} text-sm`}></i>
                <span className="hidden lg:inline">{item.name}</span>
              </Link>
            ))}
          </div>
          
          <div className="flex items-center space-x-4">
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-muted hover:bg-primary hover:text-primary-foreground transition-all"
              data-testid="theme-toggle"
            >
              <i className={`fas ${theme === "dark" ? "fa-sun" : "fa-moon"}`}></i>
            </button>
            <button 
              className="md:hidden p-2 rounded-lg bg-muted hover:bg-primary hover:text-primary-foreground transition-all"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="mobile-menu-toggle"
            >
              <i className="fas fa-bars"></i>
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-card border-t border-border" data-testid="mobile-menu">
          <div className="px-4 py-3 space-y-2">
            {navigationItems.map((item) => (
              <Link 
                key={item.path} 
                href={item.path}
                className={`flex items-center space-x-3 py-3 px-2 rounded-lg transition-all font-medium w-full ${
                  location === item.path 
                    ? "bg-primary text-primary-foreground" 
                    : "hover:text-primary hover:bg-primary/10"
                }`}
                data-testid={`mobile-nav-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <i className={item.icon}></i>
                <span>{item.name}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
