import { useState } from "react";
import ImageAnalysis from "@/components/ImageAnalysis";
import VideoAnalysis from "@/components/VideoAnalysis";
import AnalysisHistory from "@/components/AnalysisHistory";
import { ScanSearch, FileCheck, Brain, Shield, Link } from "lucide-react";

type AnalysisTab = "Image Analysis" | "Video Analysis" | "Analysis History";

const Index = () => {
  const [activeTab, setActiveTab] = useState<AnalysisTab>("Image Analysis");
  const [url, setUrl] = useState("");

  return (
    <div className="min-h-screen bg-background grid-wrapper">
      {/* Grid Background Pattern */}
      <div className="grid-background"></div>
      
      {/* Content */}
      <div className="relative z-10">
      <div className="border-b-[3px] border-primary bg-white shadow-md">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center justify-between h-16 gap-6">
            <h1 className="font-display font-900 text-2xl tracking-tight text-primary flex-shrink-0">
              AI-FORENSIC
            </h1>
            
            {/* URL Input */}
            <div className="flex-1 max-w-md">
              <div className="relative">
                <Link className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="Enter URL to analyze..."
                  className="w-full h-9 pl-10 pr-4 rounded-lg border border-border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                />
              </div>
            </div>

            <nav className="flex gap-2 flex-shrink-0">
              {(["Image Analysis", "Video Analysis", "Analysis History"] as AnalysisTab[]).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`relative px-5 py-4 text-sm font-semibold transition-all duration-200 ${
                    activeTab === tab
                      ? "text-primary"
                      : "text-muted-foreground hover:text-primary hover:scale-105"
                  }`}
                >
                  {tab}
                  {activeTab === tab && (
                    <span className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[hsl(var(--orange-dark))] via-primary to-[hsl(var(--orange-light))] rounded-t-full" />
                  )}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </div>
      
      <main className="px-6 py-16">
        {activeTab === "Image Analysis" && <ImageAnalysis />}
        {activeTab === "Video Analysis" && <VideoAnalysis />}
        {activeTab === "Analysis History" && <AnalysisHistory />}

        {/* Informational Section */}
        <div className="max-w-6xl mx-auto mt-32">
          <div className="text-center mb-16">
            <h2 className="heading-section mb-4">
              How AI-FORENSIC Analyzes Content
            </h2>
            <p className="text-base text-muted-foreground font-medium max-w-2xl mx-auto">
              Every file is examined through multiple forensic layers to determine authenticity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {/* Block 1 */}
            <div className="feature-card rounded-xl p-8 bg-white hover:shadow-2xl transition-all">
              <div className="w-16 h-16 rounded-xl bg-[hsl(var(--orange-light))] flex items-center justify-center mb-6 shadow-lg shadow-primary/20">
                <ScanSearch className="w-8 h-8 text-[hsl(var(--orange-dark))]" />
              </div>
              <h3 className="font-display font-700 text-base mb-3">
                Structural Pattern Detection
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Analyzes pixel patterns, frame artifacts, AI model fingerprints, and synthetic inconsistencies.
              </p>
            </div>

            {/* Block 2 */}
            <div className="feature-card rounded-xl p-8 bg-white hover:shadow-2xl transition-all">
              <div className="w-16 h-16 rounded-xl bg-[hsl(var(--orange-light))] flex items-center justify-center mb-6 shadow-lg shadow-primary/20">
                <FileCheck className="w-8 h-8 text-[hsl(var(--orange-dark))]" />
              </div>
              <h3 className="font-display font-700 text-base mb-3">
                Metadata Integrity Check
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Validates EXIF data, timestamps, compression signatures, and hidden structural modifications.
              </p>
            </div>

            {/* Block 3 */}
            <div className="feature-card rounded-xl p-8 bg-white hover:shadow-2xl transition-all">
              <div className="w-16 h-16 rounded-xl bg-[hsl(var(--orange-light))] flex items-center justify-center mb-6 shadow-lg shadow-primary/20">
                <Brain className="w-8 h-8 text-[hsl(var(--orange-dark))]" />
              </div>
              <h3 className="font-display font-700 text-base mb-3">
                Behavioral & Model Signatures
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Detects GAN patterns, diffusion artifacts, stylometric signals, voice cloning traces, and automation indicators.
              </p>
            </div>

            {/* Block 4 */}
            <div className="feature-card rounded-xl p-8 bg-white hover:shadow-2xl transition-all">
              <div className="w-16 h-16 rounded-xl bg-[hsl(var(--orange-light))] flex items-center justify-center mb-6 shadow-lg shadow-primary/20">
                <Shield className="w-8 h-8 text-[hsl(var(--orange-dark))]" />
              </div>
              <h3 className="font-display font-700 text-base mb-3">
                Risk Classification Engine
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Combines multiple forensic signals into a unified authenticity score with confidence metrics.
              </p>
            </div>
          </div>

          {/* Supported Formats Strip */}
          <div className="text-center py-6 border-t-2 border-[hsl(var(--orange-light))] mt-8">
            <p className="text-sm text-muted-foreground font-semibold">
              Supported formats: Image • Video • Text • Documents • URLs
            </p>
          </div>
        </div>
      </main>

      {/* Orange Footer Section */}
      <footer className="bg-gradient-to-br from-[hsl(var(--orange-dark))] to-primary text-primary-foreground mt-32 shadow-2xl">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="text-center">
            <h3 className="font-display font-900 text-2xl mb-3 text-white">
              AI-FORENSIC
            </h3>
            <p className="text-base font-semibold opacity-95 mb-6">
              Advanced AI Detection & Media Authentication Platform
            </p>
            <div className="flex justify-center gap-8 text-sm font-medium opacity-90">
              <span>© 2026 AI-FORENSIC</span>
              <span>•</span>
              <span>Powered by Multi-Layer Forensic Analysis</span>
            </div>
          </div>
        </div>
      </footer>
      </div>
    </div>
  );
};

export default Index;
