interface ProbabilityBarProps {
  percentage: number;
}

const ProbabilityBar = ({ percentage }: ProbabilityBarProps) => {
  return (
    <div>
      <div className="flex items-baseline justify-between mb-2">
        <span className="text-sm text-muted-foreground">AI Probability</span>
        <span className="font-display font-700 text-2xl text-foreground">
          {percentage}%
        </span>
      </div>
      <div className="h-3 bg-muted rounded-full overflow-hidden">
        <div
          className="h-full bg-primary rounded-full transition-all duration-700 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

export default ProbabilityBar;
