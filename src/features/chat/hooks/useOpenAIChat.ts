import { useState } from "react";
import { getAIResponse } from "@/features/chat";
import { useSettingsStore } from "@/features/settings";

export const useOpenAIChat = () => {
  const [loading, setLoading] = useState(false);
  const aiName = useSettingsStore((state) => state.aiName);
  const userName = useSettingsStore((state) => state.userName);

  const sendMessage = async (userMessage: string): Promise<string> => {
    setLoading(true);
    try {
      const aiMsg = await getAIResponse(userMessage, aiName, userName);
      return aiMsg;
    } finally {
      setLoading(false);
    }
  };

  return { sendMessage, loading };
};
