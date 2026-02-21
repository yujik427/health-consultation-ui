"use client";

import { useRef, useEffect } from "react";
import { ChatHeader } from "./chat-header";
import { ChatBubble } from "./chat-bubble";
import { ChatInput } from "./chat-input";
import type { Message } from "./types";

interface FreeChatScreenProps {
  messages: Message[];
  isTyping?: boolean;
  isListening?: boolean;
  avatarUrl?: string;
  onSendMessage: (message: string) => void;
  onToggleMic: () => void;
  onReset: () => void;
  onBack: () => void;
}

export function FreeChatScreen({
  messages,
  isTyping = false,
  isListening = false,
  avatarUrl,
  onSendMessage,
  onToggleMic,
  onReset,
  onBack,
}: FreeChatScreenProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <ChatHeader
        title="フリー相談"
        subtitle="何でもお気軽にご相談ください"
        avatarUrl={avatarUrl}
        onBack={onBack}
        onReset={onReset}
      />

      <div ref={scrollRef} className="flex-1 overflow-y-auto py-4 space-y-3">
        {messages.length === 0 && (
          <div className="text-center py-12 px-6">
            <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <span className="text-2xl">👋</span>
            </div>
            <p className="text-muted-foreground text-sm">
              こんにちは！体調や症状について
              <br />
              お気軽にご相談ください。
            </p>
          </div>
        )}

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
      </div>

      <ChatInput
        onSend={onSendMessage}
        onToggleMic={onToggleMic}
        isListening={isListening}
        disabled={isTyping}
      />
    </div>
  );
}
