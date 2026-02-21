"use client";

import { Button } from "@/components/ui/button";

interface DiagnosisOptionsProps {
  options: string[];
  onSelect: (option: string) => void;
  disabled?: boolean;
}

export function DiagnosisOptions({
  options,
  onSelect,
  disabled = false,
}: DiagnosisOptionsProps) {
  return (
    <div className="sticky bottom-0 bg-card/95 backdrop-blur-sm border-t border-border p-4">
      <div className="space-y-2">
        {options.map((option, index) => (
          <Button
            key={index}
            variant="outline"
            className="w-full justify-start text-left h-auto py-3 px-4 font-normal hover:bg-primary/5 hover:border-primary/30 active:scale-[0.98] transition-all bg-transparent"
            onClick={() => onSelect(option)}
            disabled={disabled}
          >
            {option}
          </Button>
        ))}
      </div>
    </div>
  );
}
