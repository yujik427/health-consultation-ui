"use client";

import { useRef, useEffect } from "react";
import { ChatHeader } from "./chat-header";
import { ChatBubble } from "./chat-bubble";
import { DiagnosisProgress } from "./diagnosis-progress";
import { DiagnosisOptions } from "./diagnosis-options";
import type { Message, Progress } from "./types";

interface DiagnosisScreenProps {
  messages: Message[];
  progress: Progress;
  currentQuestion: string;
  options: string[];
  isTyping?: boolean;
  avatarUrl?: string;
  onSelectOption: (option: string) => void;
  onReset: () => void;
  onBack: () => void;
}

export function DiagnosisScreen({
  messages,
  progress,
  currentQuestion,
  options,
  isTyping = false,
  avatarUrl,
  onSelectOption,
  onReset,
  onBack,
}: DiagnosisScreenProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <ChatHeader
        title="体質診断"
        subtitle={`質問 ${progress.current} / ${progress.total}`}
        avatarUrl={avatarUrl}
        onBack={onBack}
        onReset={onReset}
      />

      <DiagnosisProgress progress={progress} />

      <div ref={scrollRef} className="flex-1 overflow-y-auto py-4 space-y-3">
        {messages.map((message, index) => (
          <ChatBubble
            key={index}
            role={message.role}
            content={message.content}
            avatarUrl={avatarUrl}
          />
        ))}

        {isTyping && (
          <ChatBubble
            role="assistant"
            content=""
            isTyping
            avatarUrl={avatarUrl}
          />
        )}

        {!isTyping && currentQuestion && (
          <ChatBubble
            role="assistant"
            content={currentQuestion}
            avatarUrl={avatarUrl}
          />
        )}
      </div>

      <DiagnosisOptions
        options={options}
        onSelect={onSelectOption}
        disabled={isTyping}
      />
    </div>
  );
}
