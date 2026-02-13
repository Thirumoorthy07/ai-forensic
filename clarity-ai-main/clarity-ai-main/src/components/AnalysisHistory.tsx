import { useState, useEffect } from "react";
import { Trash2, Image, Video, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import ForensicCard from "./ForensicCard";

interface AnalysisRecord {
  id: string;
  type: "Image" | "Video";
  timestamp: number;
  filename: string;
  thumbnail?: string;
  result: {
    type: "Real" | "AI Generated" | "Likely Real" | "Likely AI Generated / Deepfake";
    score: number;
  };
  fullData: any;
}

const AnalysisHistory = () => {
  const [history, setHistory] = useState<AnalysisRecord[]>([]);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // Load history from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem("ai-forensic-history");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setHistory(parsed);
      } catch (err) {
        console.error("Failed to load history:", err);
      }
    }
  }, []);

  const clearHistory = () => {
    if (confirm("Are you sure you want to clear all analysis history?")) {
      localStorage.removeItem("ai-forensic-history");
      setHistory([]);
      setExpandedId(null);
    }
  };

  const deleteRecord = (id: string) => {
    const updated = history.filter((record) => record.id !== id);
    setHistory(updated);
    localStorage.setItem("ai-forensic-history", JSON.stringify(updated));
    if (expandedId === id) {
      setExpandedId(null);
    }
  };

  const formatTimestamp = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins} minute${diffMins !== 1 ? "s" : ""} ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours !== 1 ? "s" : ""} ago`;
    if (diffDays < 7) return `${diffDays} day${diffDays !== 1 ? "s" : ""} ago`;
    
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: date.getFullYear() !== now.getFullYear() ? "numeric" : undefined,
    });
  };

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  if (history.length === 0) {
    return (
      <div className="max-w-2xl mx-auto text-center py-20">
        <div className="w-20 h-20 rounded-full bg-[hsl(var(--orange-light))] flex items-center justify-center mx-auto mb-6 shadow-lg shadow-primary/20">
          <Image className="w-10 h-10 text-[hsl(var(--orange-dark))]" />
        </div>
        <h2 className="font-display font-800 text-3xl mb-3">
          No Analysis History
        </h2>
        <p className="text-base text-muted-foreground font-medium">
          Your analysis results will appear here once you start analyzing images or videos.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-display font-800 text-2xl">
            Analysis History
          </h2>
          <p className="text-sm text-muted-foreground font-semibold mt-2">
            {history.length} analysis result{history.length !== 1 ? "s" : ""}
          </p>
        </div>
        <button
          onClick={clearHistory}
          className="flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-red-500 hover:text-red-400 border-2 border-red-500/20 hover:border-red-500/40 rounded-xl transition-all hover:scale-105 hover:shadow-lg"
        >
          <Trash2 className="w-4 h-4" />
          Clear History
        </button>
      </div>

      {/* History List */}
      <div className="space-y-3">
        {history
          .sort((a, b) => b.timestamp - a.timestamp)
          .map((record) => {
            const isExpanded = expandedId === record.id;
            const Icon = record.type === "Image" ? Image : Video;

            return (
              <div
                key={record.id}
                className="bg-card border border-border rounded-lg overflow-hidden shadow-sm"
              >
                <div className="h-1 bg-primary" />
                
                {/* Summary Row */}
                <div className="p-4">
                  <div className="flex items-start gap-4">
                    {/* Thumbnail */}
                    <div className="relative w-20 h-20 flex-shrink-0 bg-background border border-border rounded-lg overflow-hidden">
                      {record.thumbnail ? (
                        <img
                          src={record.thumbnail}
                          alt={record.filename}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Icon className="w-8 h-8 text-muted-foreground" />
                        </div>
                      )}
                      <div className="absolute top-1 right-1 flex items-center gap-1 px-1.5 py-0.5 bg-background/90 rounded text-xs">
                        <Icon className="w-3 h-3 text-muted-foreground" />
                      </div>
                    </div>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate mb-1">
                        {record.filename}
                      </p>
                      <div className="flex items-center gap-2 mb-2">
                        <span
                          className={cn(
                            "inline-flex px-2 py-0.5 rounded-full text-xs font-semibold",
                            record.result.type.toLowerCase().includes("real") &&
                              !record.result.type.toLowerCase().includes("ai")
                              ? "bg-green-500/10 text-green-500"
                              : "bg-red-500/10 text-red-500"
                          )}
                        >
                          {record.result.type}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          Score: {record.result.score}/100
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {formatTimestamp(record.timestamp)}
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <button
                        onClick={() => toggleExpand(record.id)}
                        className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                        title={isExpanded ? "Collapse" : "Expand"}
                      >
                        <ChevronDown
                          className={cn(
                            "w-4 h-4 transition-transform",
                            isExpanded && "rotate-180"
                          )}
                        />
                      </button>
                      <button
                        onClick={() => deleteRecord(record.id)}
                        className="p-2 text-muted-foreground hover:text-red-500 transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Expanded Details */}
                {isExpanded && record.fullData && (
                  <div className="px-4 pb-4 border-t border-border">
                    <div className="pt-4 space-y-4">
                      {/* Evidence */}
                      {record.fullData.evidence && (
                        <div>
                          <p className="text-xs font-semibold text-foreground mb-2">
                            Evidence:
                          </p>
                          <ul className="space-y-1">
                            {(Array.isArray(record.fullData.evidence)
                              ? record.fullData.evidence
                              : record.fullData.evidence.map((e: any) => e.description)
                            ).slice(0, 5).map((item: any, idx: number) => (
                              <li key={idx} className="flex items-start gap-2">
                                <span className="w-1 h-1 rounded-full bg-primary flex-shrink-0 mt-1.5" />
                                <span className="text-xs text-muted-foreground">
                                  {typeof item === "string" ? item : item.description || item}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Video-specific stats */}
                      {record.type === "Video" && record.fullData.framesAnalyzed && (
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <p className="text-xs text-muted-foreground">Frames Analyzed</p>
                            <p className="text-sm font-medium text-foreground">
                              {record.fullData.framesAnalyzed}
                            </p>
                          </div>
                          {record.fullData.dominantFrameType && (
                            <div>
                              <p className="text-xs text-muted-foreground">Dominant Type</p>
                              <p className="text-sm font-medium text-foreground">
                                {record.fullData.dominantFrameType}
                              </p>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Image-specific subscores */}
                      {record.type === "Image" && record.fullData.subscores && (
                        <div>
                          <p className="text-xs font-semibold text-foreground mb-2">
                            Subscores:
                          </p>
                          <div className="grid grid-cols-2 gap-2 text-xs">
                            {Object.entries(record.fullData.subscores)
                              .slice(0, 4)
                              .map(([key, value]) => (
                                <div key={key} className="flex justify-between">
                                  <span className="text-muted-foreground capitalize">
                                    {key.replace(/([A-Z])/g, " $1").trim()}:
                                  </span>
                                  <span className="text-foreground font-medium">{value as number}/100</span>
                                </div>
                              ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default AnalysisHistory;

// Helper function to save analysis to history (export for use in other components)
export const saveToHistory = (
  type: "Image" | "Video",
  filename: string,
  result: any,
  thumbnail?: string
) => {
  try {
    const stored = localStorage.getItem("ai-forensic-history");
    const history: AnalysisRecord[] = stored ? JSON.parse(stored) : [];

    const record: AnalysisRecord = {
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      type,
      timestamp: Date.now(),
      filename,
      thumbnail,
      result: {
        type: result.imageType || result.videoType || "Unknown",
        score: result.authenticityScore || 0,
      },
      fullData: result,
    };

    history.push(record);

    // Keep only last 50 records
    if (history.length > 50) {
      history.shift();
    }

    localStorage.setItem("ai-forensic-history", JSON.stringify(history));
  } catch (err) {
    console.error("Failed to save to history:", err);
  }
};
