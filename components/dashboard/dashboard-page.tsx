"use client";

import React from "react"

import Image from "next/image";
import Link from "next/link";
import {
  ClipboardCheck,
  Zap,
  FileText,
  ChevronRight,
  FolderOpen,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

/* ─────────────── Section Header ─────────────── */
function SectionHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <div className="mb-4">
      <h2 className="text-base font-semibold text-foreground tracking-tight">
        {title}
      </h2>
      <p className="text-sm text-muted-foreground mt-0.5">{subtitle}</p>
    </div>
  );
}

/* ─────────────── Check Card ─────────────── */
function CheckCard({
  title,
  href,
  icon: Icon,
  imageSrc,
  imageAlt,
  badge,
  onClick,
}: {
  title: string;
  href: string;
  icon: React.ElementType;
  imageSrc: string;
  imageAlt: string;
  badge?: string;
  onClick?: () => void;
}) {
  return (
    <Link href={href} onClick={onClick} className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xl">
      <Card className="relative overflow-hidden transition-all duration-200 border border-border hover:border-primary/30 hover:shadow-md active:scale-[0.98]">
        <CardContent className="p-0">
          {/* Illustration */}
          <div className="relative w-full aspect-[3/2] bg-accent/30 overflow-hidden">
            <Image
              src={imageSrc || "/placeholder.svg"}
              alt={imageAlt}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            {/* Badge overlay */}
            {badge && (
              <div className="absolute top-3 left-3">
                <Badge variant="secondary" className="text-xs backdrop-blur-sm bg-card/80">
                  {badge}
                </Badge>
              </div>
            )}
          </div>

          {/* Bottom content */}
          <div className="flex items-center gap-4 p-5">
            <div className="w-12 h-12 rounded-lg bg-accent flex items-center justify-center shrink-0">
              <Icon className="w-6 h-6 text-accent-foreground" />
            </div>
            <div className="flex-1 min-w-0">
              <span className="text-xl font-bold text-foreground">{title}</span>
            </div>
            <ChevronRight className="w-6 h-6 text-muted-foreground shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

/* ─────────────── Report Banner ─────────────── */
function ReportBanner({ hasHistory = false }: { hasHistory?: boolean }) {
  if (!hasHistory) {
    return (
      <Card className="border border-dashed border-border">
        <CardContent className="flex flex-col items-center justify-center py-10 px-6 text-center">
          <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mb-3">
            <FolderOpen className="w-6 h-6 text-muted-foreground" />
          </div>
          <p className="text-sm text-muted-foreground">
            {/* TODO: 文言差し替え可能 */}
            診断履歴がありません
          </p>
          <p className="text-xs text-muted-foreground/70 mt-1">
            体質チェックを行うとレポートを作成できます
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
      <Link href="/report" className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xl">
        <Card className="relative overflow-hidden transition-all duration-200 border border-border hover:border-primary/30 hover:shadow-md active:scale-[0.98]">
          <CardContent className="p-0">
            {/* Illustration */}
            <div className="relative w-full aspect-[3/2] bg-accent/30 overflow-hidden flex items-center justify-center">
              <div className="w-48 h-48 rounded-full overflow-hidden bg-card/20 animate-mascot">
                <div className="relative w-full h-full">
                  <Image
                    src="/images/report-hero.jpg"
                    alt="体質レポート"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Bottom content */}
            <div className="p-5">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-accent flex items-center justify-center shrink-0">
                  <FileText className="w-6 h-6 text-accent-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-xl font-bold text-foreground">レポートを作成</span>
                  <p className="text-base text-muted-foreground mt-0.5">過去の結果から分析</p>
                </div>
                <ChevronRight className="w-6 h-6 text-muted-foreground shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
              </div>
            </div>
          </CardContent>
        </Card>
      </Link>
    </div>
  );
}

/* ─────────────── Main Dashboard ─────────────── */
interface DashboardPageProps {
  onSelectMode?: (mode: "free" | "diagnosis") => void;
}

export function DashboardPage({ onSelectMode }: DashboardPageProps) {
  return (
    <div className="space-y-8">
      {/* ── Section: 体質チェック ── */}
      <section>
        <SectionHeader
          title="体質チェック"
          subtitle="体質をセルフチェックします"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <CheckCard
            title="体質分析20問"
            href="/check/taishitsu"
            icon={ClipboardCheck}
            imageSrc="/images/diagnosis-full.jpg"
            imageAlt="体質分析20問"
            badge="20問"
            onClick={() => onSelectMode?.("diagnosis")}
          />
          <CheckCard
            title="スピード分析20問"
            href="/check/speed"
            icon={Zap}
            imageSrc="/images/diagnosis-quick.jpg"
            imageAlt="スピード分析20問"
            badge="20問"
            onClick={() => onSelectMode?.("diagnosis")}
          />
        </div>
      </section>

      <Separator />

      {/* ── Section: 体質レポート ── */}
      <section>
        <SectionHeader
          title="体質レポート（準備中）"
          subtitle="過去の履歴を選んでまとめてレポートを作成します"
        />
        <ReportBanner hasHistory={true} />
      </section>

      <Separator />

      {/* ── Section: その他コンテンツ (拡張用) ── */}
      <section>
        <SectionHeader
          title="その他"
          subtitle="コンテンツ"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
          {/* TODO: 将来コンテンツを追加 */}
          <Card className="border border-dashed border-border">
            <CardContent className="flex flex-col items-center justify-center aspect-[3/2] px-6">
              <p className="text-sm text-muted-foreground">Coming soon</p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
