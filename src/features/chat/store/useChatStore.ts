import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ChatState } from "@/features/chat/types/message";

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
