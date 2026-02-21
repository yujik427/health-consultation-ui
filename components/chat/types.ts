export type Mode = "start" | "free" | "diagnosis" | "result";

export interface Message {
  role: "user" | "assistant";
  content: string;
}

export interface Progress {
  current: number;
  total: number;
}

export interface ChatHandlers {
  onSelectMode: (mode: "free" | "diagnosis") => void;
  onSendMessage: (message: string) => void;
  onSelectOption: (option: string) => void;
  onReset: () => void;
  onToggleMic: () => void;
  onBackToStart: () => void;
}

export interface DiagnosisResult {
  title: string;
  summary: string;
  sections: {
    title: string;
    content: string;
  }[];
}
