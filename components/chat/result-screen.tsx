"use client";

import { ChevronLeft, Share2, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { DiagnosisResult } from "./types";

interface ResultScreenProps {
  result: DiagnosisResult;
  onBack: () => void;
  onReset: () => void;
  onShare?: () => void;
}

export function ResultScreen({
  result,
  onBack,
  onReset,
  onShare,
}: ResultScreenProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-card/95 backdrop-blur-sm border-b border-border px-4 py-3">
        <div className="flex items-center justify-between">
          <Button
            variant="ghost"
            size="icon"
            className="-ml-2"
            onClick={onBack}
            aria-label="戻る"
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>

          <h1 className="font-semibold text-foreground">診断結果</h1>

          <div className="flex gap-1">
            {onShare && (
              <Button
                variant="ghost"
                size="icon"
                onClick={onShare}
                aria-label="共有"
              >
                <Share2 className="w-4 h-4" />
              </Button>
            )}
            <Button
              variant="ghost"
              size="icon"
              className="-mr-2"
              onClick={onReset}
              aria-label="もう一度診断する"
            >
              <RotateCcw className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Title Card */}
        <Card className="border-2 border-primary/20 bg-primary/5">
          <CardHeader className="pb-2">
            <div className="w-16 h-16 mx-auto rounded-full bg-primary/20 flex items-center justify-center mb-2">
              <span className="text-3xl">🌿</span>
            </div>
            <CardTitle className="text-xl text-center text-foreground">
              {result.title}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground text-center text-sm leading-relaxed">
              {result.summary}
            </p>
          </CardContent>
        </Card>

        {/* Result Sections */}
        {result.sections.map((section, index) => (
          <Card key={index}>
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                  {index + 1}
                </span>
                {section.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-wrap">
                {section.content}
              </p>
            </CardContent>
          </Card>
        ))}

        {/* Chart Placeholder */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">体質バランス</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="aspect-square max-w-[200px] mx-auto rounded-2xl bg-muted flex items-center justify-center">
              <p className="text-sm text-muted-foreground text-center p-4">
                グラフ表示エリア
                <br />
                （後で実装）
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Actions */}
      <div className="sticky bottom-0 bg-card/95 backdrop-blur-sm border-t border-border p-4 space-y-2">
        <Button className="w-full" onClick={onReset}>
          もう一度診断する
        </Button>
        <Button variant="outline" className="w-full bg-transparent" onClick={onBack}>
          トップに戻る
        </Button>
      </div>
    </div>
  );
}
