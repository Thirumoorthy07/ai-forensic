import { useState } from "react";
import { ChevronDown, RotateCcw } from "lucide-react";
import ProbabilityBar from "./ProbabilityBar";
import RiskBadge from "./RiskBadge";
import ForensicCard from "./ForensicCard";
import { cn } from "@/lib/utils";

interface ResultsDashboardProps {
  onReset: () => void;
}

const metadata = [
  { label: "File Type", value: "JPEG Image" },
  { label: "Resolution", value: "1920 × 1080" },
  { label: "Creation Tool", value: "Unknown (stripped)" },
  { label: "EXIF Data", value: "Partially Missing" },
];

const patterns = [
  { label: "GAN Artifacts", value: "Detected", flagged: true },
  { label: "Noise Consistency", value: "Irregular", flagged: true },
  { label: "Edge Coherence", value: "Normal", flagged: false },
  { label: "Color Distribution", value: "Synthetic Pattern", flagged: true },
];

const tamperIndicators = [
  { label: "Compression Analysis", value: "Double Compressed", flagged: true },
  { label: "ELA Consistency", value: "Anomalies Found", flagged: true },
  { label: "Clone Detection", value: "None", flagged: false },
  { label: "Splicing Evidence", value: "Possible", flagged: true },
];

const websiteData = [
  { metric: "Domain Age", status: "14 Days", flagged: true },
  { metric: "SSL Status", status: "Valid", flagged: false },
  { metric: "AI Template Pattern", status: "Detected", flagged: true },
  { metric: "Content Originality", status: "23%", flagged: true },
  { metric: "Link Integrity", status: "Broken Links Found", flagged: true },
];

const ResultsDashboard = ({ onReset }: ResultsDashboardProps) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Top bar */}
      <div className="flex items-center justify-between">
        <h2 className="font-display font-700 text-xl text-foreground">
          Analysis Results
        </h2>
        <button
          onClick={onReset}
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          New Scan
        </button>
      </div>

      {/* Probability + Risk row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2">
          <ForensicCard title="AI Probability Meter">
            <ProbabilityBar percentage={78} />
          </ForensicCard>
        </div>
        <ForensicCard title="Risk Assessment">
          <div className="flex flex-col gap-3">
            <RiskBadge level="suspicious" />
            <div>
              <p className="text-xs text-muted-foreground">Confidence</p>
              <p className="text-sm font-medium text-foreground">High (92%)</p>
            </div>
          </div>
        </ForensicCard>
      </div>

      {/* Detail cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <ForensicCard title="Metadata">
          <div className="space-y-2">
            {metadata.map((m) => (
              <div key={m.label} className="flex justify-between text-xs">
                <span className="text-muted-foreground">{m.label}</span>
                <span className="text-foreground font-medium">{m.value}</span>
              </div>
            ))}
          </div>
        </ForensicCard>

        <ForensicCard title="Pattern Detection">
          <div className="space-y-2">
            {patterns.map((p) => (
              <div key={p.label} className="flex justify-between text-xs">
                <span className="text-muted-foreground">{p.label}</span>
                <span className={cn("font-medium", p.flagged ? "text-primary" : "text-foreground")}>
                  {p.value}
                </span>
              </div>
            ))}
          </div>
        </ForensicCard>

        <ForensicCard title="Tamper Analysis">
          <div className="space-y-2">
            {tamperIndicators.map((t) => (
              <div key={t.label} className="flex justify-between text-xs">
                <span className="text-muted-foreground">{t.label}</span>
                <span className={cn("font-medium", t.flagged ? "text-primary" : "text-foreground")}>
                  {t.value}
                </span>
              </div>
            ))}
          </div>
        </ForensicCard>
      </div>

      {/* Website scan table */}
      <ForensicCard title="Website Scanner Results">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 font-semibold text-foreground">Metric</th>
                <th className="text-left py-2 font-semibold text-foreground">Status</th>
              </tr>
            </thead>
            <tbody>
              {websiteData.map((row) => (
                <tr key={row.metric} className="border-b border-border last:border-0">
                  <td className="py-2 text-muted-foreground">{row.metric}</td>
                  <td className={cn("py-2 font-medium", row.flagged ? "text-primary" : "text-foreground")}>
                    {row.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ForensicCard>

      {/* Expandable technical explanation */}
      <div className="bg-card border border-border rounded-lg overflow-hidden shadow-sm">
        <div className="h-1 bg-primary" />
        <button
          onClick={() => setExpanded(!expanded)}
          className="w-full flex items-center justify-between p-5"
        >
          <h3 className="font-display font-600 text-sm text-foreground">
            Technical Explanation
          </h3>
          <ChevronDown className={cn("w-4 h-4 text-muted-foreground transition-transform", expanded && "rotate-180")} />
        </button>
        {expanded && (
          <div className="px-5 pb-5 text-xs text-muted-foreground leading-relaxed space-y-2">
            <p>
              The analyzed content exhibits several indicators consistent with AI-generated media. 
              GAN (Generative Adversarial Network) artifacts were detected in the frequency domain, 
              suggesting the image was synthesized rather than captured by a physical camera.
            </p>
            <p>
              Noise pattern analysis reveals irregular distributions inconsistent with natural sensor noise. 
              The compression artifacts suggest the file has been processed multiple times, 
              which is common in AI-generated content that undergoes post-processing.
            </p>
            <p>
              Color channel analysis shows synthetic distribution patterns that deviate from 
              natural photography baselines. Combined with the missing EXIF metadata, 
              these factors contribute to the 78% AI probability score.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResultsDashboard;
