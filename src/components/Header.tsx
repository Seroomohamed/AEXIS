import { Link, useLocation } from "react-router-dom";
import { Telescope } from "lucide-react";

export const Header = () => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-electric-blue/20">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-3 text-2xl font-orbitron font-bold neon-blue hover-glow-blue"
          >
            <Telescope className="w-8 h-8" />
            AEXIS
          </Link>

          <div className="flex items-center gap-8">
            <Link
              to="/"
              className={`font-orbitron text-sm tracking-wider transition-all duration-300 ${
                isActive("/")
                  ? "neon-blue"
                  : "text-cool-gray hover:text-electric-blue hover:drop-shadow-[0_0_10px_rgba(0,223,255,0.5)]"
              }`}
            >
              HOME
            </Link>
            <Link
              to="/explore"
              className={`font-orbitron text-sm tracking-wider transition-all duration-300 ${
                isActive("/explore")
                  ? "neon-blue"
                  : "text-cool-gray hover:text-electric-blue hover:drop-shadow-[0_0_10px_rgba(0,223,255,0.5)]"
              }`}
            >
              EXPLORER
            </Link>
            <Link
              to="/lab"
              className={`font-orbitron text-sm tracking-wider transition-all duration-300 ${
                isActive("/lab")
                  ? "neon-blue"
                  : "text-cool-gray hover:text-electric-blue hover:drop-shadow-[0_0_10px_rgba(0,223,255,0.5)]"
              }`}
            >
              THE LAB
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
};
