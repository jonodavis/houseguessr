interface ScoreDisplayProps {
  score: number;
  label?: string;
  size?: "sm" | "md" | "lg";
  variant?: "default" | "success" | "warning";
  className?: string;
}

export function ScoreDisplay({
  score,
  label = "Score",
  size = "md",
  variant = "default",
  className = "",
}: ScoreDisplayProps) {
  const sizeClasses = {
    sm: "text-sm",
    md: "text-lg",
    lg: "text-2xl",
  };

  const variantClasses = {
    default: "text-gray-800 dark:text-white",
    success: "text-green-600 dark:text-green-400",
    warning: "text-orange-600 dark:text-orange-400",
  };

  const formatScore = (score: number) => {
    return score.toLocaleString();
  };

  return (
    <div className={`text-center ${className}`}>
      <div
        className={`font-bold ${sizeClasses[size]} ${variantClasses[variant]}`}
      >
        {formatScore(score)}
      </div>
      <div className="text-sm text-gray-600 dark:text-gray-400">{label}</div>
    </div>
  );
}
