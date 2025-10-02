import { useState } from "react";
import { SpaceBackground } from "@/components/SpaceBackground";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Upload,
  FlaskConical,
  Cpu,
  TrendingUp,
  Settings,
  Zap,
  Target,
  Activity,
} from "lucide-react";
import { Progress } from "@/components/ui/progress";

const Lab = () => {
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isTraining, setIsTraining] = useState(false);
  const [modelAccuracy] = useState(92.8);
  const [selectedModel, setSelectedModel] = useState("random-forest");
  const [hyperparameters, setHyperparameters] = useState({
    learningRate: 0.01,
    maxDepth: 10,
    minSamples: 2,
  });

  const features = [
    "Orbital Period",
    "Planet Radius",
    "Stellar Mass",
    "Equilibrium Temperature",
    "Transit Depth",
    "Transit Duration",
    "Impact Parameter",
  ];

  const [selectedFeatures, setSelectedFeatures] = useState<Record<string, boolean>>({
    "Orbital Period": true,
    "Planet Radius": true,
    "Stellar Mass": true,
    "Equilibrium Temperature": true,
    "Transit Depth": true,
    "Transit Duration": false,
    "Impact Parameter": false,
  });

  const handleFileUpload = () => {
    setUploadProgress(0);
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const handleTrainModel = () => {
    setIsTraining(true);
    setTimeout(() => {
      setIsTraining(false);
    }, 3000);
  };

  const confusionMatrix = [
    [245, 12],
    [8, 235],
  ];

  const featureImportance = [
    { name: "Transit Depth", value: 0.28 },
    { name: "Planet Radius", value: 0.22 },
    { name: "Orbital Period", value: 0.18 },
    { name: "Stellar Mass", value: 0.16 },
    { name: "Equilibrium Temp", value: 0.16 },
  ];

  return (
    <div className="min-h-screen relative overflow-hidden">
      <SpaceBackground />

      <div className="relative z-10 container mx-auto px-6 pt-32 pb-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-orbitron font-black mb-4 heading-animate neon-purple">
              The Lab
            </h1>
            <p className="text-cool-gray animate-fade-slide-down" style={{ animationDelay: "0.3s" }}>
              Advanced research tools and model management
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Left Column - Data Management */}
            <div className="space-y-6">
              <GlassCard variant="strong" className="animate-fade-slide-down" style={{ animationDelay: "0.4s" }}>
                <h2 className="text-xl font-orbitron font-bold mb-4 neon-blue flex items-center gap-2">
                  <Upload className="w-5 h-5" />
                  Data Management
                </h2>

                <div className="space-y-6">
                  {/* File Upload */}
                  <div>
                    <Label className="text-cool-gray mb-2 block">Ingest New Exoplanet Data</Label>
                    <div className="border-2 border-dashed border-electric-blue/30 rounded-lg p-8 text-center hover:border-electric-blue/60 transition-all duration-300 cursor-pointer group relative overflow-hidden">
                      <div className="absolute inset-0 border-2 border-electric-blue/50 rounded-lg animate-border-crawl opacity-0 group-hover:opacity-100" />
                      <Upload className="w-8 h-8 mx-auto mb-2 text-electric-blue group-hover:scale-110 transition-transform" />
                      <p className="text-sm text-cool-gray">
                        Drop CSV file or click to browse
                      </p>
                      <input
                        type="file"
                        className="absolute inset-0 opacity-0 cursor-pointer"
                        onChange={handleFileUpload}
                        accept=".csv"
                      />
                    </div>

                    {uploadProgress > 0 && (
                      <div className="mt-4 space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-cool-gray">Uploading...</span>
                          <span className="neon-blue">{uploadProgress}%</span>
                        </div>
                        <Progress value={uploadProgress} className="h-2" />
                      </div>
                    )}
                  </div>

                  {/* Feature Toggles */}
                  <div>
                    <Label className="text-cool-gray mb-3 block">Feature Selection</Label>
                    <div className="space-y-3 max-h-64 overflow-y-auto custom-scrollbar">
                      {features.map((feature) => (
                        <div
                          key={feature}
                          className="flex items-center justify-between p-3 glass rounded-lg hover:border-electric-blue/30 transition-all"
                        >
                          <span className="text-sm text-foreground">{feature}</span>
                          <Switch
                            checked={selectedFeatures[feature]}
                            onCheckedChange={(checked) =>
                              setSelectedFeatures({ ...selectedFeatures, [feature]: checked })
                            }
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Train Button */}
                  <Button
                    variant="lab"
                    className="w-full"
                    onClick={handleTrainModel}
                    disabled={isTraining}
                  >
                    {isTraining ? (
                      <>
                        <div className="w-4 h-4 border-2 border-neon-purple border-t-transparent rounded-full animate-spin" />
                        Training Model...
                      </>
                    ) : (
                      <>
                        <FlaskConical className="w-5 h-5" />
                        Train Model v2.2
                      </>
                    )}
                  </Button>
                </div>
              </GlassCard>
            </div>

            {/* Center Column - Performance Metrics */}
            <div className="space-y-6">
              <GlassCard variant="strong" className="animate-fade-slide-down" style={{ animationDelay: "0.5s" }}>
                <h2 className="text-xl font-orbitron font-bold mb-4 neon-blue flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  Model Performance
                </h2>

                {/* Accuracy Gauge */}
                <div className="text-center mb-6">
                  <div className="relative w-48 h-48 mx-auto">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle
                        cx="96"
                        cy="96"
                        r="80"
                        stroke="hsl(var(--input))"
                        strokeWidth="12"
                        fill="none"
                      />
                      <circle
                        cx="96"
                        cy="96"
                        r="80"
                        stroke="hsl(var(--neon-purple))"
                        strokeWidth="12"
                        fill="none"
                        strokeDasharray={`${2 * Math.PI * 80}`}
                        strokeDashoffset={`${2 * Math.PI * 80 * (1 - modelAccuracy / 100)}`}
                        className="transition-all duration-1000 ease-out drop-shadow-[0_0_10px_rgba(163,62,255,0.8)]"
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <div className="text-5xl font-orbitron font-black neon-purple animate-pulse">
                        {modelAccuracy}
                      </div>
                      <div className="text-sm text-cool-gray uppercase tracking-wider mt-1">
                        F1-Score
                      </div>
                    </div>
                  </div>
                </div>

                {/* Confusion Matrix */}
                <div>
                  <Label className="text-cool-gray mb-3 block flex items-center gap-2">
                    <Target className="w-4 h-4" />
                    Confusion Matrix
                  </Label>
                  <div className="grid grid-cols-2 gap-2">
                    {confusionMatrix.map((row, i) =>
                      row.map((value, j) => (
                        <div
                          key={`${i}-${j}`}
                          className={`glass-strong p-4 text-center rounded-lg border transition-all hover:scale-105 cursor-pointer ${
                            i === j ? "border-electric-blue/50" : "border-border/30"
                          }`}
                        >
                          <div className="text-2xl font-orbitron font-bold neon-blue">
                            {value}
                          </div>
                          <div className="text-xs text-cool-gray mt-1">
                            {i === 0 ? "True" : "False"} {j === 0 ? "Neg" : "Pos"}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </GlassCard>

              {/* Feature Importance */}
              <GlassCard variant="strong" className="animate-fade-slide-down" style={{ animationDelay: "0.6s" }}>
                <h3 className="text-lg font-orbitron font-bold mb-4 neon-blue flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Feature Importance
                </h3>
                <div className="space-y-3">
                  {featureImportance.map((feature, index) => (
                    <div key={feature.name}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-cool-gray">{feature.name}</span>
                        <span className="neon-blue">{(feature.value * 100).toFixed(0)}%</span>
                      </div>
                      <div className="w-full bg-input/30 rounded-full h-2 overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-electric-blue to-neon-purple transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(0,223,255,0.5)]"
                          style={{
                            width: `${feature.value * 100}%`,
                            animationDelay: `${index * 0.1}s`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </div>

            {/* Right Column - Hyperparameter Tuning */}
            <div className="space-y-6">
              <GlassCard variant="strong" className="animate-fade-slide-down" style={{ animationDelay: "0.7s" }}>
                <h2 className="text-xl font-orbitron font-bold mb-4 neon-purple flex items-center gap-2">
                  <Settings className="w-5 h-5" />
                  Hyperparameter Tuning
                </h2>

                <div className="space-y-6">
                  {/* Model Selector */}
                  <div>
                    <Label className="text-cool-gray mb-2 block flex items-center gap-2">
                      <Cpu className="w-4 h-4" />
                      Model Architecture
                    </Label>
                    <Select value={selectedModel} onValueChange={setSelectedModel}>
                      <SelectTrigger className="glass border-electric-blue/30 text-foreground">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="glass-strong border-electric-blue/30">
                        <SelectItem value="random-forest">Random Forest</SelectItem>
                        <SelectItem value="gradient-boost">Gradient Boosting</SelectItem>
                        <SelectItem value="neural-net">Neural Network</SelectItem>
                        <SelectItem value="svm">Support Vector Machine</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Learning Rate Slider */}
                  <div>
                    <div className="flex justify-between mb-2">
                      <Label className="text-cool-gray">Learning Rate</Label>
                      <span className="text-electric-blue font-mono text-sm">
                        {hyperparameters.learningRate}
                      </span>
                    </div>
                    <Slider
                      value={[hyperparameters.learningRate * 100]}
                      onValueChange={(value) =>
                        setHyperparameters({ ...hyperparameters, learningRate: value[0] / 100 })
                      }
                      max={10}
                      min={1}
                      step={0.1}
                      className="mb-2"
                    />
                  </div>

                  {/* Max Depth Slider */}
                  <div>
                    <div className="flex justify-between mb-2">
                      <Label className="text-cool-gray">Max Depth</Label>
                      <span className="text-electric-blue font-mono text-sm">
                        {hyperparameters.maxDepth}
                      </span>
                    </div>
                    <Slider
                      value={[hyperparameters.maxDepth]}
                      onValueChange={(value) =>
                        setHyperparameters({ ...hyperparameters, maxDepth: value[0] })
                      }
                      max={50}
                      min={1}
                      step={1}
                      className="mb-2"
                    />
                  </div>

                  {/* Min Samples Slider */}
                  <div>
                    <div className="flex justify-between mb-2">
                      <Label className="text-cool-gray">Min Samples Split</Label>
                      <span className="text-electric-blue font-mono text-sm">
                        {hyperparameters.minSamples}
                      </span>
                    </div>
                    <Slider
                      value={[hyperparameters.minSamples]}
                      onValueChange={(value) =>
                        setHyperparameters({ ...hyperparameters, minSamples: value[0] })
                      }
                      max={20}
                      min={2}
                      step={1}
                      className="mb-2"
                    />
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-3 pt-4">
                    <Button variant="hero" className="w-full">
                      <Zap className="w-5 h-5" />
                      Quick Validate
                    </Button>
                    <Button variant="lab" className="w-full">
                      <FlaskConical className="w-5 h-5" />
                      Deploy New Model
                    </Button>
                  </div>
                </div>
              </GlassCard>

              {/* System Status */}
              <GlassCard className="animate-fade-slide-down" style={{ animationDelay: "0.8s" }}>
                <h3 className="text-sm font-orbitron uppercase tracking-wider text-electric-blue mb-3">
                  System Status
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-cool-gray">GPU Utilization</span>
                    <span className="text-sm neon-blue">76%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-cool-gray">Training Queue</span>
                    <span className="text-sm neon-purple">2 jobs</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-cool-gray">Last Backup</span>
                    <span className="text-sm text-cool-gray">2h ago</span>
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Lab;
