"use client";

import { ChevronLeft, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ChatHeaderProps {
  title: string;
  subtitle?: string;
  avatarUrl?: string;
  onBack: () => void;
  onReset: () => void;
}

export function ChatHeader({
  title,
  subtitle,
  avatarUrl,
  onBack,
  onReset,
}: ChatHeaderProps) {
  return (
    <header className="sticky top-0 z-10 bg-card/95 backdrop-blur-sm border-b border-border px-4 py-3">
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          className="shrink-0 -ml-2"
          onClick={onBack}
          aria-label="戻る"
        >
          <ChevronLeft className="w-5 h-5" />
        </Button>

        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 overflow-hidden">
          {avatarUrl ? (
            <img
              src={avatarUrl || "/placeholder.svg"}
              alt="アバター"
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-lg">🌿</span>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <h1 className="font-semibold text-foreground truncate">{title}</h1>
          {subtitle && (
            <p className="text-xs text-muted-foreground">{subtitle}</p>
          )}
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="shrink-0 -mr-2"
          onClick={onReset}
          aria-label="リセット"
        >
          <RotateCcw className="w-4 h-4" />
        </Button>
      </div>
    </header>
  );
}
