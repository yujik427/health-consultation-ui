"use client";

import type { Progress } from "./types";

interface DiagnosisProgressProps {
  progress: Progress;
}

export function DiagnosisProgress({ progress }: DiagnosisProgressProps) {
  const percentage = (progress.current / progress.total) * 100;

  return (
    <div className="px-4 py-3 bg-card border-b border-border">
      <div className="flex items-center justify-between text-sm mb-2">
        <span className="text-muted-foreground">進捗</span>
        <span className="font-medium text-foreground">
          {progress.current} / {progress.total}
        </span>
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <div
          className="h-full bg-primary rounded-full transition-all duration-300 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
