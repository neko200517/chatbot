import { create } from "zustand";
import { persist } from "zustand/middleware";
import { DEFAULT_AI_NAME, DEFAULT_USER_NAME } from "@/constants/app";

export interface UserSettings {
  aiName: string;
  userName: string;
  setAiName: (name: string) => void;
  setUserName: (name: string) => void;
}

export const useSettingsStore = create<UserSettings>()(
  persist(
    (set) => ({
      aiName: DEFAULT_AI_NAME,
      userName: DEFAULT_USER_NAME,
      setAiName: (name) => set({ aiName: name }),
      setUserName: (name) => set({ userName: name }),
    }),
    {
      name: "user-settings",
    }
  )
);
