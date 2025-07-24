import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Message = {
  message: string;
  isUser: boolean;
  timestamp: number;
};

interface ChatState {
  messages: Message[];
  addMessage: (msg: Message) => void;
  clearMessages: () => void;
}

export const useChatStore = create<ChatState>()(
  persist(
    (set) => ({
      messages: [
        {
          message: "こんにちは！ご用件をどうぞ。",
          isUser: false,
          timestamp:
            typeof window !== "undefined" ? Date.now() : new Date().getTime(),
        },
      ],
      addMessage: (msg) =>
        set((state) => ({ messages: [...state.messages, msg] })),
      clearMessages: () =>
        set({
          messages: [
            {
              message: "こんにちは！ご用件をどうぞ。",
              isUser: false,
              timestamp:
                typeof window !== "undefined"
                  ? Date.now()
                  : new Date().getTime(),
            },
          ],
        }),
    }),
    {
      name: "chat-messages",
    }
  )
);
