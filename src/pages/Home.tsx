import { Link } from "react-router-dom";
import { SpaceBackground } from "@/components/SpaceBackground";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Sparkles, FlaskConical } from "lucide-react";

const Home = () => {
  return (
    <div className="min-h-screen relative overflow-hidden">
      <SpaceBackground />

      <div className="relative z-10 container mx-auto px-6 pt-32 pb-20">
        <div className="max-w-5xl mx-auto text-center">
          {/* Main Title */}
          <h1 className="text-7xl md:text-8xl font-orbitron font-black mb-6 heading-animate">
            <span className="neon-blue">AEXIS</span>
          </h1>
          <h2 className="text-2xl md:text-3xl font-orbitron font-light mb-4 heading-animate text-cool-gray" style={{ animationDelay: "0.3s" }}>
            Exoplanets Haunter
          </h2>
          <p className="text-lg text-cool-gray max-w-2xl mx-auto mb-16 animate-fade-slide-down" style={{ animationDelay: "0.5s" }}>
            Advanced AI-powered exoplanet classification system. Choose your path to explore the cosmos.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col md:flex-row gap-6 justify-center items-center mb-20" style={{ animationDelay: "0.7s" }}>
            <Link to="/explore">
              <Button variant="hero" size="lg" className="w-80 group relative overflow-hidden">
                <Sparkles className="w-6 h-6 mr-2" />
                Start Exploring
                <span className="absolute inset-0 bg-electric-blue opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
              </Button>
            </Link>
            <Link to="/lab">
              <Button variant="lab" size="lg" className="w-80 group relative overflow-hidden">
                <FlaskConical className="w-6 h-6 mr-2" />
                Go to The Lab
                <span className="absolute inset-0 bg-neon-purple opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
              </Button>
            </Link>
          </div>

          {/* Stats Card */}
          <div className="max-w-md mx-auto animate-float" style={{ animationDelay: "0.9s" }}>
            <GlassCard variant="strong" className="text-center">
              <div className="flex items-center justify-center gap-4">
                <div className="w-3 h-3 rounded-full bg-electric-blue animate-pulse shadow-[0_0_20px_rgba(0,223,255,0.8)]" />
                <div>
                  <p className="text-sm text-cool-gray uppercase tracking-wider mb-1">System Status</p>
                  <p className="text-2xl font-orbitron font-bold neon-blue">Model v2.1 Online</p>
                  <p className="text-lg text-cool-gray mt-1">Accuracy: <span className="neon-purple font-semibold">92.8%</span></p>
                </div>
              </div>
            </GlassCard>
          </div>

          {/* Feature Pills */}
          <div className="flex flex-wrap gap-4 justify-center mt-16 animate-fade-slide-down" style={{ animationDelay: "1.1s" }}>
            <div className="glass px-6 py-3 rounded-full border border-electric-blue/30">
              <span className="text-sm text-cool-gray">AI-Powered Classification</span>
            </div>
            <div className="glass px-6 py-3 rounded-full border border-electric-blue/30">
              <span className="text-sm text-cool-gray">Real-Time Analysis</span>
            </div>
            <div className="glass px-6 py-3 rounded-full border border-neon-purple/30">
              <span className="text-sm text-cool-gray">Advanced Research Tools</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
