import { useState } from "react";
import { Upload } from "lucide-react";
import { cn } from "@/lib/utils";

interface UploadZoneProps {
  onScan: () => void;
}

const UploadZone = ({ onScan }: UploadZoneProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const [url, setUrl] = useState("");

  return (
    <div className="max-w-2xl mx-auto text-center">
      <h2 className="font-display font-700 text-3xl text-foreground mb-2">
        Analyze Content Authenticity
      </h2>
      <p className="text-muted-foreground mb-8">
        Detect AI-generated content, manipulated media, and forged documents.
      </p>

      <div
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => { e.preventDefault(); setIsDragging(false); onScan(); }}
        onClick={onScan}
        className={cn(
          "border rounded-lg p-12 cursor-pointer transition-all duration-200",
          isDragging
            ? "border-primary bg-primary/5"
            : "border-border hover:border-primary"
        )}
      >
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
            <Upload className="w-5 h-5 text-primary" />
          </div>
          <p className="text-sm text-foreground font-medium">
            Drop file, paste text, or enter URL
          </p>
          <p className="text-xs text-muted-foreground">
            Supports images, documents, audio, and web pages
          </p>
        </div>
      </div>

      <div className="mt-4 flex gap-2">
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Or paste a URL to scan..."
          className="flex-1 h-10 px-4 rounded-lg border border-border bg-card text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
        />
        <button
          onClick={onScan}
          className="h-10 px-6 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
        >
          Scan
        </button>
      </div>
    </div>
  );
};

export default UploadZone;
