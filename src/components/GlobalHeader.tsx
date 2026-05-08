import { Link, useLocation } from "react-router-dom";
import { MapPin } from "lucide-react";

const GlobalHeader = () => {
  const location = useLocation();

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/explore", label: "Explore" }, // The user might want the Index page split, but for now we'll anchor to the explore section or assume "/" handles it.
    { path: "/plan", label: "Budget Planner" },
    { path: "/coverage", label: "Coverage" },
    { path: "/currency", label: "Currency" },
  ];

  // Quick fix: Map /explore back to / if we are just scrolling, or handle it differently.
  // The reference screenshots show 'Home' on hero and 'Explore' on the search view.
  // We'll highlight 'Home' for '/' and 'Explore' maybe if they scroll or just keep it simple.
  
  const getIsActive = (path: string) => {
    if (path === '/explore' && location.pathname === '/') return false; // Will highlight Explore if we actually make an Explore page or use hash.
    if (path === '/' && location.pathname === '/') return true;
    return location.pathname.startsWith(path) && path !== '/';
  };

  return (
    <header className="sticky top-0 left-0 right-0 z-50 bg-white border-b border-border py-4 shadow-sm">
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* Logo Section */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white shadow-md transform group-hover:scale-105 transition-transform">
            <MapPin className="w-6 h-6" />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-xl leading-tight text-foreground">
              Tourmate India
            </span>
            <span className="font-body text-[11px] font-medium text-primary tracking-wide">
              Smart Travel Guidance
            </span>
          </div>
        </Link>

        {/* Navigation Section */}
        <nav className="hidden md:flex items-center gap-2">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`px-4 py-2 rounded-lg font-body font-semibold text-sm transition-all duration-200 ${
                getIsActive(link.path)
                  ? "bg-primary text-white shadow-md"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default GlobalHeader;
