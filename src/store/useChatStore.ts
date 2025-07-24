import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ChatState } from "@/types/message";
import { DEFAULT_AI_NAME, DEFAULT_USER_NAME } from "@/constants/app";

export interface UserSettings {
  aiName: string;
  userName: string;
  setAiName: (name: string) => void;
  setUserName: (name: string) => void;
}

export const useChatStore = create<ChatState & UserSettings>()(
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
      aiName: DEFAULT_AI_NAME,
      userName: DEFAULT_USER_NAME,
      setAiName: (name) => set({ aiName: name }),
      setUserName: (name) => set({ userName: name }),
    }),
    {
      name: "chat-messages",
    }
  )
);
