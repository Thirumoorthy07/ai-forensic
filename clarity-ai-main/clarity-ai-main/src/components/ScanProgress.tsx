import { useState, useEffect } from "react";

interface ScanProgressProps {
  onComplete: () => void;
}

const diagnosticSteps = [
  "Checking metadata integrity",
  "Analyzing structural consistency",
  "Detecting GAN signatures",
  "Running frequency analysis",
  "Evaluating noise patterns",
  "Cross-referencing known templates",
  "Compiling forensic report",
];

const ScanProgress = ({ onComplete }: ScanProgressProps) => {
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 400);
          return 100;
        }
        return p + 2;
      });
    }, 60);
    return () => clearInterval(interval);
  }, [onComplete]);

  useEffect(() => {
    const stepIndex = Math.floor((progress / 100) * diagnosticSteps.length);
    if (stepIndex !== currentStep && stepIndex < diagnosticSteps.length) {
      setCurrentStep(stepIndex);
      setLogs((prev) => [...prev, diagnosticSteps[stepIndex]]);
    }
  }, [progress, currentStep]);

  return (
    <div className="max-w-md mx-auto text-center">
      {/* Progress ring */}
      <div className="relative w-32 h-32 mx-auto mb-8">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50" cy="50" r="42"
            fill="none"
            stroke="hsl(var(--border))"
            strokeWidth="4"
          />
          <circle
            cx="50" cy="50" r="42"
            fill="none"
            stroke="hsl(var(--primary))"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={`${2 * Math.PI * 42}`}
            strokeDashoffset={`${2 * Math.PI * 42 * (1 - progress / 100)}`}
            className="transition-all duration-100"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-display font-700 text-2xl text-foreground">
            {progress}%
          </span>
        </div>
      </div>

      <p className="text-sm font-medium text-foreground mb-6">Analyzing content...</p>

      {/* Diagnostic logs */}
      <div className="text-left bg-card border border-border rounded-lg p-4 max-h-48 overflow-y-auto">
        {logs.map((log, i) => (
          <div key={i} className="flex items-center gap-2 py-1">
            <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
            <span className="text-xs text-muted-foreground">{log}</span>
          </div>
        ))}
        {progress < 100 && (
          <div className="flex items-center gap-2 py-1">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse flex-shrink-0" />
            <span className="text-xs text-muted-foreground animate-pulse">Processing...</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default ScanProgress;
