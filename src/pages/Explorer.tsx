import { useState } from "react";
import { SpaceBackground } from "@/components/SpaceBackground";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Info, Sparkles, CheckCircle2, XCircle } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const Explorer = () => {
  const [formData, setFormData] = useState({
    orbitalPeriod: "",
    planetRadius: "",
    stellarMass: "",
    equilibriumTemp: "",
    transitDepth: "",
  });
  const [result, setResult] = useState<{
    classification: "confirmed" | "false-positive" | null;
    confidence: number;
  }>({ classification: null, confidence: 0 });
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsAnalyzing(true);
    setShowResult(false);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Mock result
    const mockClassification = Math.random() > 0.5 ? "confirmed" : "false-positive";
    const mockConfidence = Math.floor(Math.random() * 20) + 75;

    setResult({
      classification: mockClassification,
      confidence: mockConfidence,
    });
    setIsAnalyzing(false);
    setShowResult(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      <SpaceBackground />

      <div className="relative z-10 container mx-auto px-6 pt-32 pb-20">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-orbitron font-black mb-4 heading-animate neon-blue text-center">
            The Explorer
          </h1>
          <p className="text-center text-cool-gray mb-12 animate-fade-slide-down" style={{ animationDelay: "0.3s" }}>
            Enter exoplanet parameters to classify your discovery
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Input Form */}
            <GlassCard variant="strong" className="animate-fade-slide-down" style={{ animationDelay: "0.5s" }}>
              <h2 className="text-2xl font-orbitron font-bold mb-6 neon-blue flex items-center gap-2">
                <Sparkles className="w-6 h-6" />
                Exoplanet Finder
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Label htmlFor="orbitalPeriod" className="text-cool-gray">
                      Orbital Period (days)
                    </Label>
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger>
                          <Info className="w-4 h-4 text-electric-blue" />
                        </TooltipTrigger>
                        <TooltipContent className="glass-strong border-electric-blue/30">
                          <p className="text-sm">Time for the planet to complete one orbit</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>
                  <Input
                    id="orbitalPeriod"
                    name="orbitalPeriod"
                    type="number"
                    step="0.01"
                    value={formData.orbitalPeriod}
                    onChange={handleChange}
                    className="input-focus-glow bg-input/50 border-border text-foreground"
                    placeholder="e.g., 365.25"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Label htmlFor="planetRadius" className="text-cool-gray">
                      Planet Radius (Earth radii)
                    </Label>
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger>
                          <Info className="w-4 h-4 text-electric-blue" />
                        </TooltipTrigger>
                        <TooltipContent className="glass-strong border-electric-blue/30">
                          <p className="text-sm">Size relative to Earth</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>
                  <Input
                    id="planetRadius"
                    name="planetRadius"
                    type="number"
                    step="0.01"
                    value={formData.planetRadius}
                    onChange={handleChange}
                    className="input-focus-glow bg-input/50 border-border text-foreground"
                    placeholder="e.g., 1.0"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Label htmlFor="stellarMass" className="text-cool-gray">
                      Stellar Mass (Solar masses)
                    </Label>
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger>
                          <Info className="w-4 h-4 text-electric-blue" />
                        </TooltipTrigger>
                        <TooltipContent className="glass-strong border-electric-blue/30">
                          <p className="text-sm">Mass of the host star</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>
                  <Input
                    id="stellarMass"
                    name="stellarMass"
                    type="number"
                    step="0.01"
                    value={formData.stellarMass}
                    onChange={handleChange}
                    className="input-focus-glow bg-input/50 border-border text-foreground"
                    placeholder="e.g., 1.0"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Label htmlFor="equilibriumTemp" className="text-cool-gray">
                      Equilibrium Temperature (K)
                    </Label>
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger>
                          <Info className="w-4 h-4 text-electric-blue" />
                        </TooltipTrigger>
                        <TooltipContent className="glass-strong border-electric-blue/30">
                          <p className="text-sm">Estimated surface temperature</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>
                  <Input
                    id="equilibriumTemp"
                    name="equilibriumTemp"
                    type="number"
                    step="0.1"
                    value={formData.equilibriumTemp}
                    onChange={handleChange}
                    className="input-focus-glow bg-input/50 border-border text-foreground"
                    placeholder="e.g., 288"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Label htmlFor="transitDepth" className="text-cool-gray">
                      Transit Depth (ppm)
                    </Label>
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger>
                          <Info className="w-4 h-4 text-electric-blue" />
                        </TooltipTrigger>
                        <TooltipContent className="glass-strong border-electric-blue/30">
                          <p className="text-sm">Dimming during planet transit</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>
                  <Input
                    id="transitDepth"
                    name="transitDepth"
                    type="number"
                    step="1"
                    value={formData.transitDepth}
                    onChange={handleChange}
                    className="input-focus-glow bg-input/50 border-border text-foreground"
                    placeholder="e.g., 84"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  variant="hero"
                  className="w-full"
                  disabled={isAnalyzing}
                >
                  {isAnalyzing ? (
                    <>
                      <div className="w-4 h-4 border-2 border-electric-blue border-t-transparent rounded-full animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      Classify Exoplanet
                    </>
                  )}
                </Button>
              </form>
            </GlassCard>

            {/* Results Panel */}
            <div className="space-y-6">
              {showResult && result.classification && (
                <>
                  <GlassCard
                    variant="strong"
                    className={`animate-scanline ${
                      result.classification === "confirmed"
                        ? "border-electric-blue/50"
                        : "border-destructive/50"
                    }`}
                  >
                    <div className="text-center">
                      <div className="mb-4">
                        {result.classification === "confirmed" ? (
                          <CheckCircle2 className="w-16 h-16 mx-auto text-electric-blue drop-shadow-[0_0_20px_rgba(0,223,255,0.8)]" />
                        ) : (
                          <XCircle className="w-16 h-16 mx-auto text-destructive drop-shadow-[0_0_20px_rgba(239,68,68,0.8)]" />
                        )}
                      </div>
                      <h3 className="text-2xl font-orbitron font-bold mb-2">
                        {result.classification === "confirmed" ? (
                          <span className="neon-blue">Confirmed Exoplanet</span>
                        ) : (
                          <span className="text-destructive">False Positive</span>
                        )}
                      </h3>
                      <p className="text-cool-gray">Classification Result</p>
                    </div>
                  </GlassCard>

                  <GlassCard variant="strong" className="animate-fade-slide-down">
                    <div className="text-center">
                      <p className="text-sm text-cool-gray uppercase tracking-wider mb-3">
                        Confidence Score
                      </p>
                      <div className="text-6xl font-orbitron font-black neon-purple mb-2 animate-pulse">
                        {result.confidence}%
                      </div>
                      <div className="w-full bg-input/30 rounded-full h-3 overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-neon-purple to-electric-blue transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(163,62,255,0.8)]"
                          style={{ width: `${result.confidence}%` }}
                        />
                      </div>
                    </div>
                  </GlassCard>

                  <GlassCard className="animate-fade-slide-down" style={{ animationDelay: "0.2s" }}>
                    <h4 className="font-orbitron text-sm uppercase tracking-wider text-electric-blue mb-3">
                      Data Visualization
                    </h4>
                    <div className="aspect-video bg-input/20 rounded-lg border border-electric-blue/20 flex items-center justify-center">
                      <p className="text-cool-gray text-sm">
                        Interactive plot placeholder
                      </p>
                    </div>
                  </GlassCard>
                </>
              )}

              {!showResult && !isAnalyzing && (
                <GlassCard variant="strong" className="text-center py-12 animate-float">
                  <Sparkles className="w-12 h-12 mx-auto text-electric-blue/50 mb-4" />
                  <p className="text-cool-gray">
                    Enter exoplanet parameters and click classify to see results
                  </p>
                </GlassCard>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Explorer;
