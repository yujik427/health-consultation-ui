"use client";

import { useState, useCallback } from "react";
import { AppShell } from "@/components/layout";
import { DashboardPage } from "@/components/dashboard/dashboard-page";
import { ChatApp } from "@/components/chat";
import type { Mode, Message, Progress, DiagnosisResult } from "@/components/chat";

// Sample diagnosis questions
const DIAGNOSIS_QUESTIONS = [
  { question: "朝起きるのが辛いと感じますか？", options: ["はい、とても辛い", "少し辛い", "特に辛くない", "むしろ朝型"] },
  { question: "食欲はありますか？", options: ["とてもある", "普通", "あまりない", "ほとんどない"] },
  { question: "睡眠の質はいかがですか？", options: ["よく眠れる", "まあまあ", "あまり良くない", "不眠気味"] },
  { question: "日中、疲れやすいと感じますか？", options: ["あまり感じない", "時々感じる", "よく感じる", "常に疲れている"] },
  { question: "ストレスを感じることは多いですか？", options: ["ほとんどない", "時々ある", "よくある", "常にある"] },
];

// Sample result
const SAMPLE_RESULT: DiagnosisResult = {
  title: "気虚タイプ",
  summary: "エネルギーが不足しがちな体質です。疲れやすく、風邪をひきやすい傾向があります。",
  sections: [
    {
      title: "体質の特徴",
      content: "気虚タイプの方は、体のエネルギー（気）が不足している状態です。疲れやすい、息切れしやすい、汗をかきやすい、風邪をひきやすいなどの特徴があります。",
    },
    {
      title: "おすすめの食材",
      content: "・山芋、長芋\n・鶏肉\n・きのこ類\n・なつめ\n・はちみつ\n\nこれらの食材は「気」を補う効果があります。",
    },
    {
      title: "生活習慣のアドバイス",
      content: "・十分な睡眠を心がける\n・激しい運動は避け、ウォーキングやヨガなど穏やかな運動を\n・冷たい食べ物や飲み物は控えめに\n・規則正しい生活リズムを維持する",
    },
  ],
};

export default function Home() {
  const [mode, setMode] = useState<Mode>("start");
  const [messages, setMessages] = useState<Message[]>([]);
  const [progress, setProgress] = useState<Progress>({ current: 1, total: DIAGNOSIS_QUESTIONS.length });
  const [questionIndex, setQuestionIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [result, setResult] = useState<DiagnosisResult | null>(null);

  const currentQuestion = DIAGNOSIS_QUESTIONS[questionIndex]?.question || "";
  const options = DIAGNOSIS_QUESTIONS[questionIndex]?.options || [];

  const simulateResponse = useCallback((userMessage: string) => {
    setIsTyping(true);
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `「${userMessage}」についてのご相談ですね。\n\n体調管理には、十分な睡眠と適度な運動、バランスの良い食事が大切です。具体的なアドバイスが必要でしたら、詳しくお聞かせください。`,
        },
      ]);
      setIsTyping(false);
    }, 1500);
  }, []);

  const handleSelectMode = useCallback((selectedMode: "free" | "diagnosis") => {
    setMode(selectedMode);
    setMessages([]);
    setQuestionIndex(0);
    setProgress({ current: 1, total: DIAGNOSIS_QUESTIONS.length });
    setResult(null);

    if (selectedMode === "free") {
      setMessages([
        {
          role: "assistant",
          content: "こんにちは！体質相談チャットです。\n\n体調や症状について、お気軽にご相談ください。できる限りお答えいたします。",
        },
      ]);
    }
  }, []);

  const handleSendMessage = useCallback((message: string) => {
    setMessages((prev) => [...prev, { role: "user", content: message }]);
    simulateResponse(message);
  }, [simulateResponse]);

  const handleSelectOption = useCallback((option: string) => {
    setMessages((prev) => [...prev, { role: "user", content: option }]);

    const nextIndex = questionIndex + 1;

    if (nextIndex >= DIAGNOSIS_QUESTIONS.length) {
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        setResult(SAMPLE_RESULT);
        setMode("result");
      }, 1500);
    } else {
      setIsTyping(true);
      setTimeout(() => {
        setQuestionIndex(nextIndex);
        setProgress({ current: nextIndex + 1, total: DIAGNOSIS_QUESTIONS.length });
        setIsTyping(false);
      }, 800);
    }
  }, [questionIndex]);

  const handleReset = useCallback(() => {
    if (mode === "diagnosis") {
      setMessages([]);
      setQuestionIndex(0);
      setProgress({ current: 1, total: DIAGNOSIS_QUESTIONS.length });
    } else if (mode === "free") {
      setMessages([
        {
          role: "assistant",
          content: "チャットをリセットしました。\n\n新しくご相談をお聞かせください。",
        },
      ]);
    } else if (mode === "result") {
      setMode("diagnosis");
      setMessages([]);
      setQuestionIndex(0);
      setProgress({ current: 1, total: DIAGNOSIS_QUESTIONS.length });
      setResult(null);
    }
  }, [mode]);

  const handleToggleMic = useCallback(() => {
    setIsListening((prev) => !prev);
  }, []);

  const handleBackToStart = useCallback(() => {
    setMode("start");
    setMessages([]);
    setQuestionIndex(0);
    setProgress({ current: 1, total: DIAGNOSIS_QUESTIONS.length });
    setResult(null);
  }, []);

  // When in "start" mode, show the dashboard inside the App Shell
  if (mode === "start") {
    return (
      <AppShell title="ダッシュボード">
        <DashboardPage onSelectMode={handleSelectMode} />
      </AppShell>
    );
  }

  // When in chat/diagnosis/result mode, show the ChatApp (full screen)
  return (
    <AppShell title={mode === "free" ? "フリー相談" : mode === "diagnosis" ? "体質チェック" : "診断結果"}>
      <div className="max-w-2xl mx-auto">
        <ChatApp
          mode={mode}
          messages={messages}
          progress={progress}
          currentQuestion={currentQuestion}
          options={options}
          result={result}
          isTyping={isTyping}
          isListening={isListening}
          onSelectMode={handleSelectMode}
          onSendMessage={handleSendMessage}
          onSelectOption={handleSelectOption}
          onReset={handleReset}
          onToggleMic={handleToggleMic}
          onBackToStart={handleBackToStart}
        />
      </div>
    </AppShell>
  );
}
