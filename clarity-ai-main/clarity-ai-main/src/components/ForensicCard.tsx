import { ReactNode } from "react";

interface ForensicCardProps {
  title: string;
  children: ReactNode;
}

const ForensicCard = ({ title, children }: ForensicCardProps) => {
  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden shadow-sm">
      <div className="h-1 bg-primary" />
      <div className="p-5">
        <h3 className="font-display font-600 text-sm text-foreground mb-3">
          {title}
        </h3>
        {children}
      </div>
    </div>
  );
};

export default ForensicCard;
