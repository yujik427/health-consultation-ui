"use client";

import { StartScreen } from "./start-screen";
import { FreeChatScreen } from "./free-chat-screen";
import { DiagnosisScreen } from "./diagnosis-screen";
import { ResultScreen } from "./result-screen";
import type { Mode, Message, Progress, DiagnosisResult } from "./types";

interface ChatAppProps {
  mode: Mode;
  messages: Message[];
  progress: Progress;
  currentQuestion: string;
  options: string[];
  result: DiagnosisResult | null;
  isTyping?: boolean;
  isListening?: boolean;
  avatarUrl?: string;
  onSelectMode: (mode: "free" | "diagnosis") => void;
  onSendMessage: (message: string) => void;
  onSelectOption: (option: string) => void;
  onReset: () => void;
  onToggleMic: () => void;
  onBackToStart: () => void;
  onShare?: () => void;
}

export function ChatApp({
  mode,
  messages,
  progress,
  currentQuestion,
  options,
  result,
  isTyping = false,
  isListening = false,
  avatarUrl,
  onSelectMode,
  onSendMessage,
  onSelectOption,
  onReset,
  onToggleMic,
  onBackToStart,
  onShare,
}: ChatAppProps) {
  switch (mode) {
    case "start":
      return <StartScreen onSelectMode={onSelectMode} />;

    case "free":
      return (
        <FreeChatScreen
          messages={messages}
          isTyping={isTyping}
          isListening={isListening}
          avatarUrl={avatarUrl}
          onSendMessage={onSendMessage}
          onToggleMic={onToggleMic}
          onReset={onReset}
          onBack={onBackToStart}
        />
      );

    case "diagnosis":
      return (
        <DiagnosisScreen
          messages={messages}
          progress={progress}
          currentQuestion={currentQuestion}
          options={options}
          isTyping={isTyping}
          avatarUrl={avatarUrl}
          onSelectOption={onSelectOption}
          onReset={onReset}
          onBack={onBackToStart}
        />
      );

    case "result":
      return result ? (
        <ResultScreen
          result={result}
          onBack={onBackToStart}
          onReset={onReset}
          onShare={onShare}
        />
      ) : null;

    default:
      return <StartScreen onSelectMode={onSelectMode} />;
  }
}
