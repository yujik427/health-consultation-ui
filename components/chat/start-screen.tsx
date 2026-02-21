"use client";

import Image from "next/image";
import { FileText, ClipboardList, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedMascot } from "@/components/animated-mascot"; // Import AnimatedMascot

interface StartScreenProps {
  onSelectMode: (mode: "free" | "diagnosis") => void;
}

export function StartScreen({ onSelectMode }: StartScreenProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Section Header */}
      <div className="px-5 pt-12 pb-3 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-primary">体質チェック</h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            体質をセルフチェックします
          </p>
        </div>
        <ChevronRight className="w-5 h-5 text-primary" />
      </div>

      {/* Diagnosis Cards */}
      <div className="px-5 pb-8 grid grid-cols-2 gap-3">
        <div 
          className="group relative overflow-hidden rounded-2xl cursor-pointer transition-all duration-300 ease-out hover:shadow-lg hover:-translate-y-1 active:scale-[0.95] active:shadow-sm h-36"
          style={{
            background: "linear-gradient(145deg, oklch(0.60 0.10 175) 0%, oklch(0.70 0.12 185) 100%)"
          }}
          onClick={() => onSelectMode("diagnosis")}
        >
          <div className="absolute top-2 left-2 w-5 h-5 rounded-full bg-card/30 flex items-center justify-center transition-transform duration-300 group-hover:rotate-12">
            <ClipboardList className="w-3 h-3 text-card" />
          </div>
          {/* Illustration */}
          <div className="absolute top-2 right-2 w-18 h-18 rounded-full overflow-hidden bg-card/20 transition-transform duration-300 ease-out group-hover:scale-110 group-active:scale-90">
            <Image
              src="/images/diagnosis-full.jpg"
              alt="体質分析20問"
              fill
              className="object-cover"
            />
          </div>
          <div className="absolute bottom-3 left-3 right-3 transition-transform duration-300 group-hover:translate-y-[-2px]">
            <div className="bg-card rounded-lg px-3 py-2 shadow-sm transition-shadow duration-300 group-hover:shadow-md">
              <span className="text-sm font-semibold text-foreground">
                体質分析20問
              </span>
            </div>
          </div>
        </div>

        <div 
          className="group relative overflow-hidden rounded-2xl cursor-pointer transition-all duration-300 ease-out hover:shadow-lg hover:-translate-y-1 active:scale-[0.95] active:shadow-sm h-36"
          style={{
            background: "linear-gradient(145deg, oklch(0.55 0.08 200) 0%, oklch(0.65 0.10 210) 100%)"
          }}
          onClick={() => onSelectMode("diagnosis")}
        >
          <div className="absolute top-2 left-2 w-5 h-5 rounded-full bg-card/30 flex items-center justify-center transition-transform duration-300 group-hover:rotate-12">
            <ClipboardList className="w-3 h-3 text-card" />
          </div>
          {/* Illustration */}
          <div className="absolute top-2 right-2 w-18 h-18 rounded-full overflow-hidden bg-card/20 transition-transform duration-300 ease-out group-hover:scale-110 group-active:scale-90">
            <Image
              src="/images/diagnosis-quick.jpg"
              alt="スピード分析20問"
              fill
              className="object-cover"
            />
          </div>
          <div className="absolute bottom-3 left-3 right-3 transition-transform duration-300 group-hover:translate-y-[-2px]">
            <div className="bg-card rounded-lg px-3 py-2 shadow-sm transition-shadow duration-300 group-hover:shadow-md">
              <span className="text-sm font-semibold text-foreground">
                スピード分析20問
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Report Section Header */}
      <div className="px-5 pb-3 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-primary">体質レポート</h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            過去の履歴を選んでまとめてレポートを作成します
          </p>
        </div>
        <ChevronRight className="w-5 h-5 text-primary" />
      </div>

      {/* Hero Card - Report CTA */}
      <div className="px-5 pb-6">
        <div 
          className="group relative overflow-hidden rounded-3xl p-5 cursor-pointer transition-all duration-300 ease-out hover:shadow-xl hover:-translate-y-1 active:scale-[0.97] active:shadow-md"
          style={{
            background: "linear-gradient(135deg, oklch(0.55 0.12 175) 0%, oklch(0.65 0.14 180) 50%, oklch(0.70 0.10 185) 100%)"
          }}
          onClick={() => onSelectMode("free")}
        >
          <div className="relative z-10">
            <p className="text-card font-medium text-base leading-relaxed mb-4">
              過去の診断結果から<br />
              あなただけのレポートを作成
            </p>
            <Button 
              size="lg"
              className="bg-card/20 hover:bg-card/30 text-card border-0 rounded-full px-6 backdrop-blur-sm transition-transform duration-300 group-hover:scale-105"
            >
              <FileText className="w-5 h-5 mr-2" />
              レポートを作成する
            </Button>
          </div>
          
          {/* Hero Illustration */}
          <div className="absolute right-3 top-1/2 -translate-y-1/2 w-28 h-28 transition-transform duration-300 ease-out group-hover:scale-110 group-active:scale-95">
            <div className="animate-mascot w-full h-full rounded-full overflow-hidden bg-card/20">
              <Image
                src="/images/report-hero.jpg"
                alt="体質レポート"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Footer Section */}
      <div className="px-5 pb-8">
        <div className="rounded-2xl bg-muted/50 p-4">
          <p className="text-sm text-muted-foreground text-center">
            診断結果に基づいて、あなたに合った<br />
            健康アドバイスをお届けします
          </p>
        </div>
      </div>
    </div>
  );
}
