import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  Database, 
  Upload, 
  BarChart3, 
  Code, 
  Cpu,
  Menu,
  X,
  Sparkles
} from "lucide-react";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { to: "/", label: "Home", icon: Database },
    { to: "/upload", label: "Upload", icon: Upload },
    { to: "/dashboard", label: "Dashboard", icon: BarChart3 },
    { to: "/api-explorer", label: "API Explorer", icon: Code },
    { to: "/microservices", label: "Microservices", icon: Cpu },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="glass-card border-b sticky top-0 z-50 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group hover-lift smooth-transition">
            <div className="relative p-2.5 rounded-xl gradient-primary shadow-lg group-hover:shadow-xl smooth-transition">
              <Database className="h-6 w-6 text-white" />
              <Sparkles className="absolute -top-1 -right-1 h-3 w-3 text-yellow-300" />
            </div>
            <div>
              <span className="font-bold text-xl bg-gradient-hero bg-clip-text text-transparent">
                Legacy Modernizer
              </span>
              <div className="text-xs text-muted-foreground font-medium">AI-Powered Transformation</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-2">
            {navItems.map(({ to, label, icon: Icon }) => (
              <Link key={to} to={to}>
                <Button
                  variant={isActive(to) ? "default" : "ghost"}
                  size="sm"
                  className={`flex items-center space-x-2 smooth-transition hover-lift ${
                    isActive(to) 
                      ? "gradient-primary shadow-md text-white" 
                      : "hover:bg-secondary/80 text-foreground"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="font-medium">{label}</span>
                </Button>
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden hover:bg-secondary/80"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col space-y-2">
              {navItems.map(({ to, label, icon: Icon }) => (
                <Link key={to} to={to} onClick={() => setIsOpen(false)}>
                  <Button
                    variant={isActive(to) ? "default" : "ghost"}
                    size="sm"
                    className={`w-full justify-start space-x-3 ${
                      isActive(to) 
                        ? "gradient-primary shadow-md text-white" 
                        : "hover:bg-secondary/80 text-foreground"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="font-medium">{label}</span>
                  </Button>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;