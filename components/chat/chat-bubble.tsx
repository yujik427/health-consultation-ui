"use client";

import { cn } from "@/lib/utils";

interface ChatBubbleProps {
  role: "user" | "assistant";
  content: string;
  isTyping?: boolean;
  avatarUrl?: string;
}

export function ChatBubble({
  role,
  content,
  isTyping,
  avatarUrl,
}: ChatBubbleProps) {
  const isUser = role === "user";

  return (
    <div
      className={cn("flex gap-2 px-4", isUser ? "flex-row-reverse" : "flex-row")}
    >
      {!isUser && (
        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-1 overflow-hidden">
          {avatarUrl ? (
            <img
              src={avatarUrl || "/placeholder.svg"}
              alt="アシスタント"
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-sm">🌿</span>
          )}
        </div>
      )}

      <div
        className={cn(
          "max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
          isUser
            ? "bg-primary text-primary-foreground rounded-br-md"
            : "bg-muted text-foreground rounded-bl-md"
        )}
      >
        {isTyping ? (
          <div className="flex gap-1 items-center h-5">
            <span className="w-2 h-2 rounded-full bg-current opacity-60 animate-bounce [animation-delay:-0.3s]" />
            <span className="w-2 h-2 rounded-full bg-current opacity-60 animate-bounce [animation-delay:-0.15s]" />
            <span className="w-2 h-2 rounded-full bg-current opacity-60 animate-bounce" />
          </div>
        ) : (
          <p className="whitespace-pre-wrap">{content}</p>
        )}
      </div>
    </div>
  );
}
