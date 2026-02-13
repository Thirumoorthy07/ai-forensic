import { cn } from "@/lib/utils";

type RiskLevel = "safe" | "suspicious" | "manipulated" | "high-threat";

interface RiskBadgeProps {
  level: RiskLevel;
  className?: string;
}

const config: Record<RiskLevel, { label: string; className: string }> = {
  safe: {
    label: "Safe",
    className: "bg-success/10 text-success",
  },
  suspicious: {
    label: "Suspicious",
    className: "bg-warning/20 text-warning-foreground",
  },
  manipulated: {
    label: "Manipulated",
    className: "bg-primary/15 text-foreground",
  },
  "high-threat": {
    label: "High Threat",
    className: "bg-destructive/10 text-destructive",
  },
};

const RiskBadge = ({ level, className }: RiskBadgeProps) => {
  const { label, className: badgeClass } = config[level];
  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 rounded-full text-xs font-medium",
        badgeClass,
        className
      )}
    >
      {label}
    </span>
  );
};

export default RiskBadge;
